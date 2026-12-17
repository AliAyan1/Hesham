import { PaymentStatus, PaymentType, SessionStatus, type PrismaClient } from "@prisma/client";
import {
  riyadhAddMonths,
  riyadhMonthLabel,
  riyadhStartOfMonth,
  subscriptionAmountForTier,
} from "@/lib/admin/revenue";

/**
 * Single source of truth for every revenue number shown in the admin panel
 * (dashboard cards, revenue page, analytics, subscriptions page, CSV exports).
 *
 * Money rules
 * -----------
 * 1. The `Payment` table is the ledger. Every checkout provider (N-Genius, Tabby,
 *    Tamara, Moyasar) writes a `Payment` row with status PAID in
 *    `recordPaymentAndFulfill()`. Only PAID rows count; REFUNDED / FAILED / PENDING never do.
 * 2. Legacy fallbacks (rows that predate the `Payment` table or were written by older code):
 *      - `RecruitmentPayment` PAID with no PAID `Payment` for the same obligation
 *      - `MentorSession` COMPLETED with no PAID `Payment` for the same session
 *    These are real money, so they stay in the total, tagged source="legacy".
 * 3. Subscriptions without any PAID `Payment` (tier granted by an admin, seeded, or set
 *    before payments existed) are an ESTIMATE based on the tier price. They are tagged
 *    source="estimated" and reported separately; they are included in `total` only when
 *    `includeEstimated` is true (default false = money actually collected).
 * 4. All amounts are SAR as stored (`totalAmount`, VAT included). Nothing is divided by 100:
 *    `Payment.totalAmount` is written from `intent.totalAmount` (SAR), halalas are only used
 *    for gateway amount comparisons.
 * 5. Months are Asia/Riyadh calendar months.
 */

export type LedgerKind = "SUBSCRIPTION" | "RECRUITMENT" | "SESSION";
export type LedgerSource = "payment" | "legacy" | "estimated";

export type LedgerEntry = {
  id: string;
  userId: string;
  date: Date;
  kind: LedgerKind;
  source: LedgerSource;
  party: string;
  base: number;
  total: number;
  status: "PAID";
};

export type RevenueLedger = {
  entries: LedgerEntry[];
  refundedTotal: number;
  refundedCount: number;
};

const KIND_BY_PAYMENT_TYPE: Record<PaymentType, LedgerKind> = {
  SUBSCRIPTION: "SUBSCRIPTION",
  RECRUITMENT_FEE: "RECRUITMENT",
  MENTOR_SESSION: "SESSION",
};

export async function loadRevenueLedger(
  prisma: PrismaClient,
  opts: { userId?: string } = {},
): Promise<RevenueLedger> {
  const { userId } = opts;
  const [payments, refunded, recruitment, sessions, subUsers] = await Promise.all([
    prisma.payment.findMany({
      where: { status: PaymentStatus.PAID, ...(userId ? { userId } : {}) },
      select: {
        id: true,
        type: true,
        userId: true,
        obligationId: true,
        sessionId: true,
        amount: true,
        totalAmount: true,
        paidAt: true,
        createdAt: true,
        user: { select: { name: true, email: true } },
      },
    }),
    prisma.payment.aggregate({
      where: { status: PaymentStatus.REFUNDED, ...(userId ? { userId } : {}) },
      _sum: { totalAmount: true },
      _count: true,
    }),
    prisma.recruitmentPayment.findMany({
      where: { status: PaymentStatus.PAID, ...(userId ? { employerId: userId } : {}) },
      select: {
        id: true,
        employerId: true,
        obligationId: true,
        amount: true,
        totalAmount: true,
        paidAt: true,
        createdAt: true,
        employer: { select: { name: true, email: true } },
      },
    }),
    prisma.mentorSession.findMany({
      where: { status: SessionStatus.COMPLETED, ...(userId ? { menteeId: userId } : {}) },
      select: {
        id: true,
        menteeId: true,
        price: true,
        endedAt: true,
        createdAt: true,
        mentor: { select: { user: { select: { name: true } } } },
        mentee: { select: { name: true } },
      },
    }),
    prisma.user.findMany({
      where: {
        subscriptionTier: { in: ["PROFESSIONAL", "PREMIUM"] },
        subscriptionStart: { not: null },
        ...(userId ? { id: userId } : {}),
      },
      select: {
        id: true,
        name: true,
        email: true,
        subscriptionTier: true,
        subscriptionStart: true,
      },
    }),
  ]);

  const entries: LedgerEntry[] = [];
  const paidObligations = new Set<string>();
  const paidSessions = new Set<string>();
  const paidSubscribers = new Set<string>();

  for (const p of payments) {
    const kind = KIND_BY_PAYMENT_TYPE[p.type];
    if (p.obligationId) paidObligations.add(p.obligationId);
    if (p.sessionId) paidSessions.add(p.sessionId);
    if (kind === "SUBSCRIPTION") paidSubscribers.add(p.userId);
    entries.push({
      id: `pay-${p.id}`,
      userId: p.userId,
      date: p.paidAt ?? p.createdAt,
      kind,
      source: "payment",
      party: p.user.name ?? p.user.email,
      base: p.amount,
      total: p.totalAmount,
      status: "PAID",
    });
  }

  for (const r of recruitment) {
    if (paidObligations.has(r.obligationId)) continue;
    entries.push({
      id: `rec-${r.id}`,
      userId: r.employerId,
      date: r.paidAt ?? r.createdAt,
      kind: "RECRUITMENT",
      source: "legacy",
      party: r.employer.name ?? r.employer.email,
      base: r.amount,
      total: r.totalAmount,
      status: "PAID",
    });
  }

  for (const s of sessions) {
    if (paidSessions.has(s.id) || s.price <= 0) continue;
    entries.push({
      id: `ses-${s.id}`,
      userId: s.menteeId,
      date: s.endedAt ?? s.createdAt,
      kind: "SESSION",
      source: "legacy",
      party: s.mentor.user.name ?? s.mentee.name ?? "Session",
      base: s.price,
      total: s.price,
      status: "PAID",
    });
  }

  for (const u of subUsers) {
    if (paidSubscribers.has(u.id) || !u.subscriptionStart) continue;
    const amount = subscriptionAmountForTier(u.subscriptionTier);
    if (amount <= 0) continue;
    entries.push({
      id: `sub-${u.id}`,
      userId: u.id,
      date: u.subscriptionStart,
      kind: "SUBSCRIPTION",
      source: "estimated",
      party: u.name ?? u.email,
      base: amount,
      total: amount,
      status: "PAID",
    });
  }

  entries.sort((a, b) => b.date.getTime() - a.date.getTime());

  return {
    entries,
    refundedTotal: refunded._sum.totalAmount ?? 0,
    refundedCount: refunded._count,
  };
}

export type RevenueTotals = {
  subscriptions: number;
  recruitment: number;
  sessions: number;
  total: number;
  /** Portion of `total` that is an estimate (tier-based, no payment record). */
  estimated: number;
};

export function sumLedger(
  entries: LedgerEntry[],
  opts: { start?: Date; end?: Date; includeEstimated?: boolean } = {},
): RevenueTotals {
  const { start, end, includeEstimated = false } = opts;
  const out: RevenueTotals = {
    subscriptions: 0,
    recruitment: 0,
    sessions: 0,
    total: 0,
    estimated: 0,
  };
  for (const e of entries) {
    if (start && e.date < start) continue;
    if (end && e.date >= end) continue;
    if (e.source === "estimated") {
      out.estimated += e.total;
      if (!includeEstimated) continue;
    }
    if (e.kind === "SUBSCRIPTION") out.subscriptions += e.total;
    else if (e.kind === "RECRUITMENT") out.recruitment += e.total;
    else out.sessions += e.total;
    out.total += e.total;
  }
  return out;
}

export function monthlySeries(
  entries: LedgerEntry[],
  months: number,
  now = new Date(),
  includeEstimated = false,
): { month: string; subscriptions: number; recruitmentFees: number; mentorSessions: number }[] {
  const current = riyadhStartOfMonth(now);
  const out = [];
  for (let i = months - 1; i >= 0; i--) {
    const start = riyadhAddMonths(current, -i);
    const end = riyadhAddMonths(start, 1);
    const t = sumLedger(entries, { start, end, includeEstimated });
    out.push({
      month: riyadhMonthLabel(start),
      subscriptions: Math.round(t.subscriptions),
      recruitmentFees: Math.round(t.recruitment),
      mentorSessions: Math.round(t.sessions),
    });
  }
  return out;
}
