import type { SubscriptionTier } from "@prisma/client";

const TIER_MONTHLY_SAR: Record<SubscriptionTier, number> = {
  FREE: 0,
  PROFESSIONAL: 99,
  PREMIUM: 299,
};

export function subscriptionAmountForTier(tier: SubscriptionTier): number {
  return TIER_MONTHLY_SAR[tier] ?? 0;
}

export function monthKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function monthLabel(d: Date, locale = "en"): string {
  return d.toLocaleString(locale, { month: "short", year: "2-digit" });
}

export function startOfDay(d: Date): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

export function startOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

export function addMonths(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth() + n, 1);
}

/* ------------------------------------------------------------------ */
/* Asia/Riyadh month helpers (UTC+3, no DST).                          */
/* Server code runs in UTC on Vercel, so local-time month boundaries   */
/* put payments made in the first 3 hours of a Riyadh month into the  */
/* previous month. All admin revenue buckets use these instead.        */
/* ------------------------------------------------------------------ */

const RIYADH_OFFSET_MS = 3 * 60 * 60 * 1000;

/** First instant (UTC) of the Riyadh calendar month containing `d`. */
export function riyadhStartOfMonth(d: Date): Date {
  const shifted = new Date(d.getTime() + RIYADH_OFFSET_MS);
  return new Date(
    Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), 1) - RIYADH_OFFSET_MS,
  );
}

/** Start (UTC) of the Riyadh month `n` months after the month containing `d`. */
export function riyadhAddMonths(d: Date, n: number): Date {
  const shifted = new Date(d.getTime() + RIYADH_OFFSET_MS);
  return new Date(
    Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth() + n, 1) - RIYADH_OFFSET_MS,
  );
}

export function riyadhMonthLabel(d: Date, locale = "en"): string {
  return d.toLocaleString(locale, {
    month: "short",
    year: "2-digit",
    timeZone: "Asia/Riyadh",
  });
}
