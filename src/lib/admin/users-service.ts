import {
  ApplicationStatus,
  AssessmentStatus,
  InterviewStatus,
  PaymentStatus,
  UserRole,
  type Prisma,
} from "@prisma/client";
import { getPrisma } from "@/lib/db";
import { resolveUserLocations, type LocationSource } from "@/lib/admin/user-location";
import { loadRevenueLedger, sumLedger } from "@/lib/admin/revenue-ledger";

/**
 * Admin "All users" directory + per-user detail.
 *
 * Security: callers must already have passed requireAdminApi() / ensureAdminPage().
 * This module only ever selects explicit, non-secret columns — never `password`,
 * `verificationCode`, OAuth tokens or reset tokens. `hasPassword` is computed with a
 * count query so the hash is never loaded into memory.
 */

const ROLE_VALUES = Object.values(UserRole) as string[];

export type DirectoryParams = {
  page: number;
  pageSize: number;
  search?: string;
  role?: string;
  plan?: string; // free | pro | premium
  status?: string; // active | suspended
  verified?: string; // yes | no
  country?: string; // ISO-2, matched against sign-up country
  joinedAfter?: string;
  joinedBefore?: string;
  sort?: string; // newest | oldest | name
};

export type DirectoryRow = {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  role: string;
  subscriptionTier: string;
  status: "ACTIVE" | "SUSPENDED";
  emailVerified: boolean;
  onboardingComplete: boolean;
  joinedAt: string;
  signupCountry: string | null;
  lastLoginAt: string | null;
  lastCountry: string | null;
  /** Best known place: last login > sign-up (IP geo) > self-reported profile/office. */
  location: string | null;
  locationSource: LocationSource | null;
  loginCount: number;
  applications: number;
  assessments: number;
  interviews: number;
  jobsPosted: number;
  totalPaid: number;
};

export type DirectoryPayload = {
  items: DirectoryRow[];
  total: number;
  page: number;
  pageSize: number;
  summary: { total: number; jobSeekers: number; employers: number; mentors: number; admins: number };
};

type GeoJson = { country?: string | null; city?: string | null; provider?: string | null } | null;

function geoOf(json: unknown): { country: string | null; city: string | null; provider: string | null } {
  const o = (json && typeof json === "object" ? json : {}) as NonNullable<GeoJson>;
  return {
    country: typeof o.country === "string" ? o.country : null,
    city: typeof o.city === "string" ? o.city : null,
    provider: typeof o.provider === "string" ? o.provider : null,
  };
}

async function buildWhere(p: DirectoryParams): Promise<Prisma.UserWhereInput> {
  const prisma = getPrisma();
  const and: Prisma.UserWhereInput[] = [];

  if (p.search?.trim()) {
    const q = p.search.trim();
    and.push({
      OR: [
        { name: { contains: q, mode: "insensitive" } },
        { email: { contains: q, mode: "insensitive" } },
      ],
    });
  }
  if (p.role && ROLE_VALUES.includes(p.role.toUpperCase())) {
    and.push({ role: p.role.toUpperCase() as UserRole });
  }
  if (p.plan) {
    const tier = p.plan === "pro" ? "PROFESSIONAL" : p.plan === "premium" ? "PREMIUM" : p.plan === "free" ? "FREE" : null;
    if (tier) and.push({ subscriptionTier: tier });
  }
  if (p.status === "suspended") and.push({ proctoringSuspendedUntil: { gt: new Date() } });
  if (p.status === "active") {
    and.push({
      OR: [{ proctoringSuspendedUntil: null }, { proctoringSuspendedUntil: { lte: new Date() } }],
    });
  }
  if (p.verified === "yes") and.push({ emailVerified: { not: null } });
  if (p.verified === "no") and.push({ emailVerified: null });

  const joined: Prisma.DateTimeFilter = {};
  if (p.joinedAfter) {
    const d = new Date(p.joinedAfter);
    if (!Number.isNaN(d.getTime())) joined.gte = d;
  }
  if (p.joinedBefore) {
    const d = new Date(p.joinedBefore);
    if (!Number.isNaN(d.getTime())) joined.lt = new Date(d.getTime() + 24 * 60 * 60 * 1000);
  }
  if (joined.gte || joined.lt) and.push({ createdAt: joined });

  if (p.country && /^[A-Za-z]{2}$/.test(p.country)) {
    const rows = await prisma.auditLog.findMany({
      where: {
        action: "USER_REGISTER",
        entity: "User",
        newData: { path: ["country"], equals: p.country.toUpperCase() },
      },
      select: { entityId: true },
      take: 5000,
    });
    and.push({ id: { in: rows.map((r) => r.entityId).filter((x): x is string => Boolean(x)) } });
  }

  return and.length ? { AND: and } : {};
}

async function enrich(
  users: {
    id: string;
    name: string | null;
    email: string;
    image: string | null;
    role: UserRole;
    subscriptionTier: string;
    proctoringSuspendedUntil: Date | null;
    emailVerified: Date | null;
    onboardingComplete: boolean;
    createdAt: Date;
  }[],
): Promise<DirectoryRow[]> {
  if (users.length === 0) return [];
  const prisma = getPrisma();
  const ids = users.map((u) => u.id);
  const locationBy = await resolveUserLocations(ids);

  const [lastLogins, loginCounts, signups, apps, assessments, interviews, jobs, paid] =
    await Promise.all([
      prisma.auditLog.findMany({
        where: { action: "USER_LOGIN", entity: "User", entityId: { in: ids } },
        orderBy: { createdAt: "desc" },
        distinct: ["entityId"],
        select: { entityId: true, createdAt: true, newData: true },
      }),
      prisma.auditLog.groupBy({
        by: ["entityId"],
        where: { action: "USER_LOGIN", entity: "User", entityId: { in: ids } },
        _count: { _all: true },
      }),
      prisma.auditLog.findMany({
        where: { action: "USER_REGISTER", entity: "User", entityId: { in: ids } },
        orderBy: { createdAt: "asc" },
        distinct: ["entityId"],
        select: { entityId: true, newData: true },
      }),
      prisma.application.groupBy({
        by: ["jobSeekerId"],
        where: { jobSeekerId: { in: ids } },
        _count: { _all: true },
      }),
      prisma.assessment.groupBy({
        by: ["userId"],
        where: { userId: { in: ids }, status: { in: [AssessmentStatus.COMPLETED, AssessmentStatus.FLAGGED] } },
        _count: { _all: true },
      }),
      prisma.videoInterview.groupBy({
        by: ["userId"],
        where: { userId: { in: ids }, status: { in: [InterviewStatus.COMPLETED, InterviewStatus.FLAGGED] } },
        _count: { _all: true },
      }),
      prisma.job.groupBy({
        by: ["employerId"],
        where: { employerId: { in: ids } },
        _count: { _all: true },
      }),
      prisma.payment.groupBy({
        by: ["userId"],
        where: { userId: { in: ids }, status: PaymentStatus.PAID },
        _sum: { totalAmount: true },
      }),
    ]);

  const lastLoginBy = new Map(lastLogins.map((r) => [r.entityId, r]));
  const loginCountBy = new Map(loginCounts.map((r) => [r.entityId, r._count._all]));
  const signupBy = new Map(signups.map((r) => [r.entityId, r]));
  const appBy = new Map(apps.map((r) => [r.jobSeekerId, r._count._all]));
  const assBy = new Map(assessments.map((r) => [r.userId, r._count._all]));
  const intBy = new Map(interviews.map((r) => [r.userId, r._count._all]));
  const jobBy = new Map(jobs.map((r) => [r.employerId, r._count._all]));
  const paidBy = new Map(paid.map((r) => [r.userId, r._sum.totalAmount ?? 0]));

  const now = Date.now();
  return users.map((u) => {
    const last = lastLoginBy.get(u.id);
    const signup = signupBy.get(u.id);
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      image: u.image,
      role: u.role,
      subscriptionTier: u.subscriptionTier,
      status: u.proctoringSuspendedUntil && u.proctoringSuspendedUntil.getTime() > now ? "SUSPENDED" : "ACTIVE",
      emailVerified: Boolean(u.emailVerified),
      onboardingComplete: u.onboardingComplete,
      joinedAt: u.createdAt.toISOString(),
      signupCountry: signup ? geoOf(signup.newData).country : null,
      lastLoginAt: last?.createdAt.toISOString() ?? null,
      lastCountry: last ? geoOf(last.newData).country : null,
      location: locationBy.get(u.id)?.label ?? null,
      locationSource: locationBy.get(u.id)?.source ?? null,
      loginCount: loginCountBy.get(u.id) ?? 0,
      applications: appBy.get(u.id) ?? 0,
      assessments: assBy.get(u.id) ?? 0,
      interviews: intBy.get(u.id) ?? 0,
      jobsPosted: jobBy.get(u.id) ?? 0,
      totalPaid: Math.round((paidBy.get(u.id) ?? 0) * 100) / 100,
    } satisfies DirectoryRow;
  });
}

const USER_LIST_SELECT = {
  id: true,
  name: true,
  email: true,
  image: true,
  role: true,
  subscriptionTier: true,
  proctoringSuspendedUntil: true,
  emailVerified: true,
  onboardingComplete: true,
  createdAt: true,
} satisfies Prisma.UserSelect;

function orderBy(sort?: string): Prisma.UserOrderByWithRelationInput {
  if (sort === "oldest") return { createdAt: "asc" };
  if (sort === "name") return { name: "asc" };
  return { createdAt: "desc" };
}

export async function fetchAdminUserDirectory(p: DirectoryParams): Promise<DirectoryPayload> {
  const prisma = getPrisma();
  const where = await buildWhere(p);
  const [total, users, byRole] = await Promise.all([
    prisma.user.count({ where }),
    prisma.user.findMany({
      where,
      orderBy: orderBy(p.sort),
      skip: (p.page - 1) * p.pageSize,
      take: p.pageSize,
      select: USER_LIST_SELECT,
    }),
    prisma.user.groupBy({ by: ["role"], _count: { _all: true } }),
  ]);
  const roleCount = (r: UserRole) => byRole.find((g) => g.role === r)?._count._all ?? 0;
  return {
    items: await enrich(users),
    total,
    page: p.page,
    pageSize: p.pageSize,
    summary: {
      total: byRole.reduce((s, g) => s + g._count._all, 0),
      jobSeekers: roleCount(UserRole.JOBSEEKER),
      employers: roleCount(UserRole.EMPLOYER),
      mentors: roleCount(UserRole.MENTOR),
      admins: roleCount(UserRole.ADMIN),
    },
  };
}

const CSV_MAX_ROWS = 5000;

/** Neutralise spreadsheet formula injection (cells starting with = + - @) and quote. */
function csvCell(v: string | number | boolean | null | undefined): string {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function exportAdminUsersCsv(p: Omit<DirectoryParams, "page" | "pageSize">): Promise<string> {
  const prisma = getPrisma();
  const where = await buildWhere({ ...p, page: 1, pageSize: CSV_MAX_ROWS });
  const users = await prisma.user.findMany({
    where,
    orderBy: orderBy(p.sort),
    take: CSV_MAX_ROWS,
    select: USER_LIST_SELECT,
  });

  const rows: DirectoryRow[] = [];
  for (let i = 0; i < users.length; i += 500) {
    rows.push(...(await enrich(users.slice(i, i + 500))));
  }

  const header = [
    "name", "email", "role", "plan", "status", "email_verified", "joined_at",
    "location", "location_source", "signup_country", "last_login_at", "last_login_country", "login_count",
    "applications", "assessments_done", "interviews_done", "jobs_posted", "total_paid_sar",
  ];
  const lines = rows.map((r) =>
    [
      r.name, r.email, r.role, r.subscriptionTier, r.status, r.emailVerified, r.joinedAt,
      r.location, r.locationSource, r.signupCountry, r.lastLoginAt, r.lastCountry, r.loginCount,
      r.applications, r.assessments, r.interviews, r.jobsPosted, r.totalPaid,
    ]
      .map(csvCell)
      .join(","),
  );
  return [header.join(","), ...lines].join("\n");
}

/* ------------------------------------------------------------------ */
/* Per-user detail                                                     */
/* ------------------------------------------------------------------ */

export type TimelineItem = {
  id: string;
  at: string;
  kind: "account" | "login" | "application" | "assessment" | "interview" | "job" | "payment" | "session" | "admin";
  title: string;
  detail?: string;
};

export type AdminUserDetail = {
  account: {
    id: string;
    name: string | null;
    email: string;
    image: string | null;
    role: string;
    status: "ACTIVE" | "SUSPENDED";
    suspendedUntil: string | null;
    emailVerifiedAt: string | null;
    onboardingComplete: boolean;
    hasPassword: boolean;
    signInMethods: string[];
    createdAt: string;
    updatedAt: string;
    inTalentPool: boolean;
    consentAssessmentAt: string | null;
    consentInterviewAt: string | null;
  };
  subscription: {
    tier: string;
    start: string | null;
    end: string | null;
    totalPaid: number;
    estimatedOnly: boolean;
    payments: {
      id: string;
      type: string;
      plan: string | null;
      provider: string;
      total: number;
      currency: string;
      status: string;
      paidAt: string | null;
      createdAt: string;
    }[];
  };
  geo: {
    signupCountry: string | null;
    signupCity: string | null;
    signupAt: string | null;
    signupMethod: string | null;
    lastLoginAt: string | null;
    lastCountry: string | null;
    lastCity: string | null;
    loginCount: number;
    recentLogins: { at: string; country: string | null; city: string | null; provider: string | null; ip: string | null }[];
  };
  profile: {
    phone: string | null;
    location: string | null;
    nationality: string | null;
    gender: string | null;
    language: string | null;
    bio: string | null;
    cv: { title: string | null; completionPct: number; isComplete: boolean; atsScore: number | null } | null;
    employer: {
      companyName: string | null;
      industry: string | null;
      companySize: string | null;
      website: string | null;
      contactName: string | null;
      contactEmail: string | null;
      contactPhone: string | null;
      office: string | null;
      crNumber: string | null;
    } | null;
    mentor: {
      title: string | null;
      isApproved: boolean;
      isActive: boolean;
      hourlyRate: number | null;
      totalSessions: number;
      averageRating: number;
      totalEarnings: number;
      pendingPayout: number;
      rejectedReason: string | null;
    } | null;
  };
  counts: {
    applications: number;
    shortlisted: number;
    hired: number;
    assessmentsCompleted: number;
    interviewsCompleted: number;
    savedJobs: number;
    messagesSent: number;
    unreadNotifications: number;
    jobsPosted: number;
    jobsActive: number;
    mentorSessionsAsMentee: number;
    mentorSessionsAsMentor: number;
  };
  applications: { id: string; jobTitle: string; company: string | null; status: string; matchScore: number | null; appliedAt: string }[];
  assessments: { id: string; type: string; status: string; score: number | null; flagged: boolean; retakes: number; at: string }[];
  interviews: { id: string; kind: string | null; status: string; score: number | null; flagged: boolean; durationSec: number | null; at: string }[];
  jobs: { id: string; title: string; isActive: boolean; applications: number; views: number; postedAt: string }[];
  sessions: { id: string; role: "mentee" | "mentor"; status: string; price: number; scheduledAt: string | null; createdAt: string }[];
  timeline: TimelineItem[];
};

function iso(d: Date | null | undefined): string | null {
  return d ? d.toISOString() : null;
}

export async function fetchAdminUserDetail(id: string): Promise<AdminUserDetail | null> {
  const prisma = getPrisma();

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      image: true,
      role: true,
      subscriptionTier: true,
      subscriptionStart: true,
      subscriptionEnd: true,
      onboardingComplete: true,
      emailVerified: true,
      proctoringSuspendedUntil: true,
      inTalentPool: true,
      dataConsentAssessmentAt: true,
      dataConsentInterviewAt: true,
      createdAt: true,
      updatedAt: true,
      accounts: { select: { provider: true } },
      profile: {
        select: { phone: true, location: true, nationality: true, gender: true, language: true, bio: true },
      },
      cv: { select: { professionalTitle: true, completionPct: true, isComplete: true, atsScore: true } },
      employerProfile: {
        select: {
          companyName: true,
          industry: true,
          companySize: true,
          websiteUrl: true,
          contactName: true,
          contactEmail: true,
          contactPhone: true,
          officeLocation: true,
          crNumber: true,
        },
      },
      mentorProfile: {
        select: {
          id: true,
          title: true,
          isApproved: true,
          isActive: true,
          hourlyRate: true,
          totalSessions: true,
          averageRating: true,
          totalEarnings: true,
          pendingPayout: true,
          rejectedReason: true,
        },
      },
    },
  });
  if (!user) return null;

  const mentorId = user.mentorProfile?.id;

  const [
    hasPassword,
    applications,
    appStatusGroups,
    assessments,
    assessmentsDone,
    interviews,
    interviewsDone,
    jobs,
    jobsActive,
    hires,
    savedJobs,
    messagesSent,
    unreadNotifications,
    payments,
    ledger,
    menteeSessions,
    mentorSessions,
    logins,
    loginCount,
    register,
    adminActions,
  ] = await Promise.all([
    prisma.user.count({ where: { id, password: { not: null } } }),
    prisma.application.findMany({
      where: { jobSeekerId: id },
      orderBy: { createdAt: "desc" },
      take: 50,
      select: {
        id: true,
        status: true,
        matchScore: true,
        createdAt: true,
        job: { select: { title: true, employer: { select: { name: true, employerProfile: { select: { companyName: true } } } } } },
      },
    }),
    prisma.application.groupBy({ by: ["status"], where: { jobSeekerId: id }, _count: { _all: true } }),
    prisma.assessment.findMany({
      where: { userId: id },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: { id: true, type: true, status: true, totalScore: true, isFlagged: true, retakeCount: true, completedAt: true, createdAt: true },
    }),
    prisma.assessment.count({ where: { userId: id, status: AssessmentStatus.COMPLETED } }),
    prisma.videoInterview.findMany({
      where: { userId: id },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: { id: true, interviewKind: true, status: true, overallScore: true, isFlagged: true, duration: true, completedAt: true, createdAt: true },
    }),
    prisma.videoInterview.count({ where: { userId: id, status: InterviewStatus.COMPLETED } }),
    prisma.job.findMany({
      where: { employerId: id },
      orderBy: { createdAt: "desc" },
      take: 50,
      select: { id: true, title: true, isActive: true, applicationCount: true, viewCount: true, createdAt: true },
    }),
    prisma.job.count({ where: { employerId: id, isActive: true } }),
    prisma.application.count({ where: { status: ApplicationStatus.HIRED, job: { employerId: id } } }),
    prisma.savedJob.count({ where: { userId: id } }),
    prisma.message.count({ where: { senderId: id } }),
    prisma.notification.count({ where: { userId: id, isRead: false } }),
    prisma.payment.findMany({
      where: { userId: id },
      orderBy: { createdAt: "desc" },
      take: 50,
      select: { id: true, type: true, subscriptionPlan: true, provider: true, totalAmount: true, currency: true, status: true, paidAt: true, createdAt: true },
    }),
    loadRevenueLedger(prisma, { userId: id }),
    prisma.mentorSession.findMany({
      where: { menteeId: id },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: { id: true, status: true, price: true, scheduledAt: true, createdAt: true },
    }),
    mentorId
      ? prisma.mentorSession.findMany({
          where: { mentorId },
          orderBy: { createdAt: "desc" },
          take: 20,
          select: { id: true, status: true, price: true, scheduledAt: true, createdAt: true },
        })
      : Promise.resolve([]),
    prisma.auditLog.findMany({
      where: { action: "USER_LOGIN", entity: "User", entityId: id },
      orderBy: { createdAt: "desc" },
      take: 15,
      select: { id: true, createdAt: true, newData: true, ipAddress: true },
    }),
    prisma.auditLog.count({ where: { action: "USER_LOGIN", entity: "User", entityId: id } }),
    prisma.auditLog.findFirst({
      where: { action: "USER_REGISTER", entity: "User", entityId: id },
      orderBy: { createdAt: "asc" },
      select: { createdAt: true, newData: true },
    }),
    prisma.auditLog.findMany({
      where: {
        OR: [{ userId: id }, { entity: "User", entityId: id }],
        NOT: { action: { in: ["USER_LOGIN", "USER_REGISTER"] } },
      },
      orderBy: { createdAt: "desc" },
      take: 30,
      select: { id: true, action: true, entity: true, createdAt: true },
    }),
  ]);

  const now = Date.now();
  const suspended = Boolean(user.proctoringSuspendedUntil && user.proctoringSuspendedUntil.getTime() > now);
  const statusCount = (s: ApplicationStatus) => appStatusGroups.find((g) => g.status === s)?._count._all ?? 0;

  const lastLogin = logins[0];
  const lastGeo = lastLogin ? geoOf(lastLogin.newData) : null;
  const signupGeo = register ? geoOf(register.newData) : null;

  const signInMethods = [...new Set(user.accounts.map((a) => a.provider))];
  if (hasPassword > 0) signInMethods.unshift("password");

  const ledgerTotals = sumLedger(ledger.entries);
  const totalPaid = ledgerTotals.total;
  const estimatedOnly = ledger.entries.length > 0 && ledger.entries.every((e) => e.source === "estimated");

  const sessions: AdminUserDetail["sessions"] = [
    ...menteeSessions.map((s) => ({ ...s, role: "mentee" as const })),
    ...mentorSessions.map((s) => ({ ...s, role: "mentor" as const })),
  ].map((s) => ({
    id: s.id,
    role: s.role,
    status: s.status,
    price: s.price,
    scheduledAt: iso(s.scheduledAt),
    createdAt: s.createdAt.toISOString(),
  }));

  const timeline: TimelineItem[] = [];
  timeline.push({
    id: "acct-created",
    at: user.createdAt.toISOString(),
    kind: "account",
    title: "Account created",
    detail: signupGeo?.country ? `From ${signupGeo.country}${signupGeo.city ? `, ${signupGeo.city}` : ""}` : undefined,
  });
  if (user.emailVerified) {
    timeline.push({ id: "acct-verified", at: user.emailVerified.toISOString(), kind: "account", title: "Email verified" });
  }
  for (const l of logins) {
    const g = geoOf(l.newData);
    timeline.push({
      id: `login-${l.id}`,
      at: l.createdAt.toISOString(),
      kind: "login",
      title: "Signed in",
      detail: [g.provider, g.country, g.city].filter(Boolean).join(" · ") || undefined,
    });
  }
  for (const a of applications) {
    timeline.push({
      id: `app-${a.id}`,
      at: a.createdAt.toISOString(),
      kind: "application",
      title: `Applied: ${a.job.title}`,
      detail: `Status ${a.status}`,
    });
  }
  for (const a of assessments) {
    timeline.push({
      id: `ass-${a.id}`,
      at: (a.completedAt ?? a.createdAt).toISOString(),
      kind: "assessment",
      title: `Assessment ${a.status.toLowerCase().replace("_", " ")}`,
      detail: a.totalScore != null ? `Score ${a.totalScore}` : undefined,
    });
  }
  for (const i of interviews) {
    timeline.push({
      id: `int-${i.id}`,
      at: (i.completedAt ?? i.createdAt).toISOString(),
      kind: "interview",
      title: `AI interview ${i.status.toLowerCase().replace("_", " ")}`,
      detail: i.overallScore != null ? `Score ${i.overallScore}` : undefined,
    });
  }
  for (const j of jobs) {
    timeline.push({ id: `job-${j.id}`, at: j.createdAt.toISOString(), kind: "job", title: `Posted job: ${j.title}` });
  }
  for (const p of payments) {
    timeline.push({
      id: `pay-${p.id}`,
      at: (p.paidAt ?? p.createdAt).toISOString(),
      kind: "payment",
      title: `Payment ${p.status.toLowerCase()}: ${p.currency} ${p.totalAmount}`,
      detail: [p.type.replace("_", " ").toLowerCase(), p.subscriptionPlan].filter(Boolean).join(" · "),
    });
  }
  for (const s of sessions) {
    timeline.push({
      id: `ses-${s.id}`,
      at: s.createdAt,
      kind: "session",
      title: `Mentor session (${s.role}) ${s.status.toLowerCase().replace("_", " ")}`,
    });
  }
  for (const a of adminActions) {
    timeline.push({ id: `audit-${a.id}`, at: a.createdAt.toISOString(), kind: "admin", title: a.action.replace(/_/g, " ").toLowerCase(), detail: a.entity });
  }
  timeline.sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime());

  return {
    account: {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image,
      role: user.role,
      status: suspended ? "SUSPENDED" : "ACTIVE",
      suspendedUntil: suspended ? iso(user.proctoringSuspendedUntil) : null,
      emailVerifiedAt: iso(user.emailVerified),
      onboardingComplete: user.onboardingComplete,
      hasPassword: hasPassword > 0,
      signInMethods,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
      inTalentPool: user.inTalentPool,
      consentAssessmentAt: iso(user.dataConsentAssessmentAt),
      consentInterviewAt: iso(user.dataConsentInterviewAt),
    },
    subscription: {
      tier: user.subscriptionTier,
      start: iso(user.subscriptionStart),
      end: iso(user.subscriptionEnd),
      totalPaid: Math.round(totalPaid * 100) / 100,
      estimatedOnly,
      payments: payments.map((p) => ({
        id: p.id,
        type: p.type,
        plan: p.subscriptionPlan,
        provider: p.provider,
        total: p.totalAmount,
        currency: p.currency,
        status: p.status,
        paidAt: iso(p.paidAt),
        createdAt: p.createdAt.toISOString(),
      })),
    },
    geo: {
      signupCountry: signupGeo?.country ?? null,
      signupCity: signupGeo?.city ?? null,
      signupAt: iso(register?.createdAt),
      signupMethod: signupGeo?.provider ?? null,
      lastLoginAt: iso(lastLogin?.createdAt),
      lastCountry: lastGeo?.country ?? null,
      lastCity: lastGeo?.city ?? null,
      loginCount,
      recentLogins: logins.map((l) => {
        const g = geoOf(l.newData);
        return { at: l.createdAt.toISOString(), country: g.country, city: g.city, provider: g.provider, ip: l.ipAddress };
      }),
    },
    profile: {
      phone: user.profile?.phone ?? null,
      location: user.profile?.location ?? null,
      nationality: user.profile?.nationality ?? null,
      gender: user.profile?.gender ?? null,
      language: user.profile?.language ?? null,
      bio: user.profile?.bio ?? null,
      cv: user.cv
        ? {
            title: user.cv.professionalTitle,
            completionPct: user.cv.completionPct,
            isComplete: user.cv.isComplete,
            atsScore: user.cv.atsScore,
          }
        : null,
      employer: user.employerProfile
        ? {
            companyName: user.employerProfile.companyName,
            industry: user.employerProfile.industry,
            companySize: user.employerProfile.companySize,
            website: user.employerProfile.websiteUrl,
            contactName: user.employerProfile.contactName,
            contactEmail: user.employerProfile.contactEmail,
            contactPhone: user.employerProfile.contactPhone,
            office: user.employerProfile.officeLocation,
            crNumber: user.employerProfile.crNumber,
          }
        : null,
      mentor: user.mentorProfile
        ? {
            title: user.mentorProfile.title,
            isApproved: user.mentorProfile.isApproved,
            isActive: user.mentorProfile.isActive,
            hourlyRate: user.mentorProfile.hourlyRate,
            totalSessions: user.mentorProfile.totalSessions,
            averageRating: user.mentorProfile.averageRating,
            totalEarnings: user.mentorProfile.totalEarnings,
            pendingPayout: user.mentorProfile.pendingPayout,
            rejectedReason: user.mentorProfile.rejectedReason,
          }
        : null,
    },
    counts: {
      applications: appStatusGroups.reduce((s, g) => s + g._count._all, 0),
      shortlisted: statusCount(ApplicationStatus.SHORTLISTED),
      hired: user.role === UserRole.EMPLOYER ? hires : statusCount(ApplicationStatus.HIRED),
      assessmentsCompleted: assessmentsDone,
      interviewsCompleted: interviewsDone,
      savedJobs,
      messagesSent,
      unreadNotifications,
      jobsPosted: jobs.length,
      jobsActive,
      mentorSessionsAsMentee: menteeSessions.length,
      mentorSessionsAsMentor: mentorSessions.length,
    },
    applications: applications.map((a) => ({
      id: a.id,
      jobTitle: a.job.title,
      company: a.job.employer.employerProfile?.companyName ?? a.job.employer.name,
      status: a.status,
      matchScore: a.matchScore,
      appliedAt: a.createdAt.toISOString(),
    })),
    assessments: assessments.map((a) => ({
      id: a.id,
      type: a.type,
      status: a.status,
      score: a.totalScore,
      flagged: a.isFlagged,
      retakes: a.retakeCount,
      at: (a.completedAt ?? a.createdAt).toISOString(),
    })),
    interviews: interviews.map((i) => ({
      id: i.id,
      kind: i.interviewKind,
      status: i.status,
      score: i.overallScore,
      flagged: i.isFlagged,
      durationSec: i.duration,
      at: (i.completedAt ?? i.createdAt).toISOString(),
    })),
    jobs: jobs.map((j) => ({
      id: j.id,
      title: j.title,
      isActive: j.isActive,
      applications: j.applicationCount,
      views: j.viewCount,
      postedAt: j.createdAt.toISOString(),
    })),
    sessions,
    timeline: timeline.slice(0, 80),
  };
}
