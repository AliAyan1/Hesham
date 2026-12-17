import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { InitialsAvatar } from "@/components/dashboard/InitialsAvatar";
import { Link } from "@/i18n/navigation";
import type { AdminUserDetail } from "@/lib/admin/users-service";

const ROLE_LABEL: Record<string, string> = {
  JOBSEEKER: "Job seeker",
  EMPLOYER: "Employer",
  MENTOR: "Mentor",
  ADMIN: "Admin",
};
const PLAN_LABEL: Record<string, string> = { FREE: "Free", PROFESSIONAL: "Pro", PREMIUM: "Premium" };

function d(iso: string | null | undefined, withTime = false): string {
  if (!iso) return "—";
  const date = new Date(iso);
  return withTime
    ? date.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Riyadh" })
    : date.toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "Asia/Riyadh" });
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border bg-white p-5 shadow-sm">
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-[#0D2137]">{title}</h2>
      {children}
    </section>
  );
}

function Field({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-[#6B7280]">{label}</dt>
      <dd className="mt-0.5 break-words text-sm font-medium text-[#0D2137]">{value === null || value === "" ? "—" : value}</dd>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-lg border bg-[#F8FAFC] px-4 py-3">
      <p className="text-xs text-[#6B7280]">{label}</p>
      <p className="mt-0.5 text-xl font-bold text-[#0D2137]">{value}</p>
    </div>
  );
}

function Empty({ children }: { children: ReactNode }) {
  return <p className="py-3 text-sm text-[#6B7280]">{children}</p>;
}

function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="text-xs uppercase text-[#6B7280]">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-2 py-1.5 text-start font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

const td = "border-t border-[#EEF2F7] px-2 py-1.5";

export function AdminUserDetailView({ data }: { data: AdminUserDetail }) {
  const { account, subscription, geo, profile, counts } = data;
  const isSeeker = account.role === "JOBSEEKER";
  const isEmployer = account.role === "EMPLOYER";
  const isMentor = account.role === "MENTOR";

  return (
    <div className="space-y-6">
      <Link href="/dashboard/admin/users" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F4C75]">
        <ArrowLeft className="h-4 w-4" aria-hidden /> All users
      </Link>

      <header className="flex flex-wrap items-center gap-4 rounded-xl border bg-white p-5 shadow-sm">
        <InitialsAvatar name={account.name} email={account.email} size="md" />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-2xl font-bold text-[#0D2137]">{account.name ?? account.email}</h1>
          <p className="truncate text-sm text-[#6B7280]">{account.email}</p>
          <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-[#0F4C75]/10 px-2.5 py-0.5 text-[#0F4C75]">{ROLE_LABEL[account.role] ?? account.role}</span>
            <span className="rounded-full bg-[#C9973A]/15 px-2.5 py-0.5 text-[#8a6417]">{PLAN_LABEL[subscription.tier] ?? subscription.tier}</span>
            <span className={account.status === "SUSPENDED" ? "rounded-full bg-red-50 px-2.5 py-0.5 text-red-600" : "rounded-full bg-emerald-50 px-2.5 py-0.5 text-emerald-700"}>
              {account.status === "SUSPENDED" ? "Suspended" : "Active"}
            </span>
            <span className={account.emailVerifiedAt ? "rounded-full bg-emerald-50 px-2.5 py-0.5 text-emerald-700" : "rounded-full bg-amber-50 px-2.5 py-0.5 text-amber-700"}>
              {account.emailVerifiedAt ? "Email verified" : "Email not verified"}
            </span>
          </div>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Account">
          <dl className="grid grid-cols-2 gap-4">
            <Field label="Joined" value={d(account.createdAt, true)} />
            <Field label="Sign-up method" value={geo.signupMethod ?? account.signInMethods.join(", ")} />
            <Field label="Sign-in methods" value={account.signInMethods.join(", ") || "—"} />
            <Field label="Onboarding" value={account.onboardingComplete ? "Complete" : "Not finished"} />
            <Field label="Email verified" value={d(account.emailVerifiedAt, true)} />
            <Field label="Profile updated" value={d(account.updatedAt, true)} />
            <Field label="Assessment consent" value={d(account.consentAssessmentAt)} />
            <Field label="Interview consent" value={d(account.consentInterviewAt)} />
            {account.suspendedUntil ? <Field label="Suspended until" value={d(account.suspendedUntil)} /> : null}
            <Field label="In talent pool" value={account.inTalentPool ? "Yes" : "No"} />
          </dl>
        </Card>

        <Card title="Location & sign-ins">
          <dl className="grid grid-cols-2 gap-4">
            <Field label="Sign-up country" value={[geo.signupCountry, geo.signupCity].filter(Boolean).join(", ")} />
            <Field label="Last login country" value={[geo.lastCountry, geo.lastCity].filter(Boolean).join(", ")} />
            <Field label="Last login" value={geo.lastLoginAt ? d(geo.lastLoginAt, true) : "Not recorded"} />
            <Field label="Sign-ins recorded" value={geo.loginCount} />
            <Field label="Profile location" value={profile.location} />
            <Field label="Nationality" value={profile.nationality} />
            <Field label="Phone" value={profile.phone ?? profile.employer?.contactPhone} />
            <Field label="Language" value={profile.language} />
          </dl>
          <p className="mt-3 text-xs text-[#6B7280]">
            Country is recorded from the Vercel edge location at sign-up / sign-in, so it only exists for activity after this
            feature was deployed.
          </p>
          {geo.recentLogins.length > 0 ? (
            <div className="mt-3">
              <Table head={["When (Riyadh)", "Where", "Via"]}>
                {geo.recentLogins.slice(0, 6).map((l) => (
                  <tr key={l.at}>
                    <td className={td}>{d(l.at, true)}</td>
                    <td className={td}>{[l.country, l.city].filter(Boolean).join(", ") || "—"}</td>
                    <td className={td}>{l.provider ?? "—"}</td>
                  </tr>
                ))}
              </Table>
            </div>
          ) : null}
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {isSeeker ? (
          <>
            <Stat label="Applications" value={counts.applications} />
            <Stat label="Shortlisted" value={counts.shortlisted} />
            <Stat label="Hired" value={counts.hired} />
            <Stat label="Assessments done" value={counts.assessmentsCompleted} />
            <Stat label="AI interviews done" value={counts.interviewsCompleted} />
            <Stat label="Saved jobs" value={counts.savedJobs} />
          </>
        ) : null}
        {isEmployer ? (
          <>
            <Stat label="Jobs posted" value={counts.jobsPosted} />
            <Stat label="Jobs active" value={counts.jobsActive} />
            <Stat label="Hires" value={counts.hired} />
          </>
        ) : null}
        {isMentor ? (
          <>
            <Stat label="Sessions as mentor" value={counts.mentorSessionsAsMentor} />
            <Stat label="Sessions as mentee" value={counts.mentorSessionsAsMentee} />
          </>
        ) : null}
        <Stat label="Messages sent" value={counts.messagesSent} />
        <Stat label="Unread notifications" value={counts.unreadNotifications} />
      </div>

      <Card title="Subscription & payments">
        <dl className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Field label="Plan" value={PLAN_LABEL[subscription.tier] ?? subscription.tier} />
          <Field label="Plan start" value={d(subscription.start)} />
          <Field label="Plan end" value={subscription.end ? d(subscription.end) : "Open"} />
          <Field
            label="Total paid (SAR)"
            value={`${subscription.totalPaid.toLocaleString()}${subscription.estimatedOnly ? " (estimated, no payment record)" : ""}`}
          />
        </dl>
        {subscription.payments.length === 0 ? (
          <Empty>No payments recorded for this user.</Empty>
        ) : (
          <Table head={["Date", "Type", "Plan", "Provider", "Total", "Status"]}>
            {subscription.payments.map((p) => (
              <tr key={p.id}>
                <td className={td}>{d(p.paidAt ?? p.createdAt)}</td>
                <td className={td}>{p.type.replace("_", " ").toLowerCase()}</td>
                <td className={td}>{p.plan ?? "—"}</td>
                <td className={td}>{p.provider}</td>
                <td className={`${td} font-semibold`}>
                  {p.currency} {p.total.toLocaleString()}
                </td>
                <td className={td}>{p.status}</td>
              </tr>
            ))}
          </Table>
        )}
      </Card>

      {profile.cv || profile.employer || profile.mentor || profile.bio ? (
        <Card title={isEmployer ? "Company" : isMentor ? "Mentor profile" : "Profile & CV"}>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {profile.cv ? (
              <>
                <Field label="Professional title" value={profile.cv.title} />
                <Field label="CV completion" value={`${profile.cv.completionPct}%${profile.cv.isComplete ? " (complete)" : ""}`} />
                <Field label="ATS score" value={profile.cv.atsScore} />
              </>
            ) : null}
            {profile.employer ? (
              <>
                <Field label="Company" value={profile.employer.companyName} />
                <Field label="Industry" value={profile.employer.industry} />
                <Field label="Size" value={profile.employer.companySize} />
                <Field label="Website" value={profile.employer.website} />
                <Field label="Contact" value={profile.employer.contactName} />
                <Field label="Contact email" value={profile.employer.contactEmail} />
                <Field label="Office" value={profile.employer.office} />
                <Field label="CR number" value={profile.employer.crNumber} />
              </>
            ) : null}
            {profile.mentor ? (
              <>
                <Field label="Title" value={profile.mentor.title} />
                <Field label="Approved" value={profile.mentor.isApproved ? "Yes" : profile.mentor.rejectedReason ? `Rejected: ${profile.mentor.rejectedReason}` : "Pending"} />
                <Field label="Hourly rate" value={profile.mentor.hourlyRate != null ? `SAR ${profile.mentor.hourlyRate}` : null} />
                <Field label="Sessions" value={profile.mentor.totalSessions} />
                <Field label="Rating" value={profile.mentor.averageRating ? profile.mentor.averageRating.toFixed(1) : "—"} />
                <Field label="Earnings" value={`SAR ${profile.mentor.totalEarnings.toLocaleString()}`} />
                <Field label="Pending payout" value={`SAR ${profile.mentor.pendingPayout.toLocaleString()}`} />
              </>
            ) : null}
          </dl>
          {profile.bio ? <p className="mt-3 whitespace-pre-line text-sm text-[#374151]">{profile.bio}</p> : null}
        </Card>
      ) : null}

      {isSeeker || data.applications.length > 0 ? (
        <Card title={`Applications (${counts.applications})`}>
          {data.applications.length === 0 ? (
            <Empty>No applications yet.</Empty>
          ) : (
            <Table head={["Applied", "Job", "Company", "Match", "Status"]}>
              {data.applications.map((a) => (
                <tr key={a.id}>
                  <td className={td}>{d(a.appliedAt)}</td>
                  <td className={td}>{a.jobTitle}</td>
                  <td className={td}>{a.company ?? "—"}</td>
                  <td className={td}>{a.matchScore != null ? `${a.matchScore}%` : "—"}</td>
                  <td className={td}>{a.status}</td>
                </tr>
              ))}
            </Table>
          )}
        </Card>
      ) : null}

      {isSeeker || data.assessments.length > 0 || data.interviews.length > 0 ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card title="Assessments">
            {data.assessments.length === 0 ? (
              <Empty>None taken.</Empty>
            ) : (
              <Table head={["Date", "Type", "Status", "Score"]}>
                {data.assessments.map((a) => (
                  <tr key={a.id}>
                    <td className={td}>{d(a.at)}</td>
                    <td className={td}>{a.type.toLowerCase().replace("_", " ")}</td>
                    <td className={td}>
                      {a.status}
                      {a.flagged ? <span className="ms-1 font-semibold text-red-600">⚑</span> : null}
                    </td>
                    <td className={td}>{a.score ?? "—"}</td>
                  </tr>
                ))}
              </Table>
            )}
          </Card>
          <Card title="AI interviews">
            {data.interviews.length === 0 ? (
              <Empty>None taken.</Empty>
            ) : (
              <Table head={["Date", "Kind", "Status", "Score"]}>
                {data.interviews.map((i) => (
                  <tr key={i.id}>
                    <td className={td}>{d(i.at)}</td>
                    <td className={td}>{i.kind ?? "—"}</td>
                    <td className={td}>
                      {i.status}
                      {i.flagged ? <span className="ms-1 font-semibold text-red-600">⚑</span> : null}
                    </td>
                    <td className={td}>{i.score ?? "—"}</td>
                  </tr>
                ))}
              </Table>
            )}
          </Card>
        </div>
      ) : null}

      {isEmployer || data.jobs.length > 0 ? (
        <Card title={`Jobs posted (${counts.jobsPosted})`}>
          {data.jobs.length === 0 ? (
            <Empty>No jobs posted yet.</Empty>
          ) : (
            <Table head={["Posted", "Title", "Applications", "Views", "Status"]}>
              {data.jobs.map((j) => (
                <tr key={j.id}>
                  <td className={td}>{d(j.postedAt)}</td>
                  <td className={td}>{j.title}</td>
                  <td className={td}>{j.applications}</td>
                  <td className={td}>{j.views}</td>
                  <td className={td}>{j.isActive ? "Active" : "Inactive"}</td>
                </tr>
              ))}
            </Table>
          )}
        </Card>
      ) : null}

      {data.sessions.length > 0 ? (
        <Card title="Mentor sessions">
          <Table head={["Created", "As", "Status", "Price", "Scheduled"]}>
            {data.sessions.map((s) => (
              <tr key={s.id}>
                <td className={td}>{d(s.createdAt)}</td>
                <td className={td}>{s.role}</td>
                <td className={td}>{s.status}</td>
                <td className={td}>SAR {s.price}</td>
                <td className={td}>{d(s.scheduledAt, true)}</td>
              </tr>
            ))}
          </Table>
        </Card>
      ) : null}

      <Card title="Activity timeline (latest 80)">
        {data.timeline.length === 0 ? (
          <Empty>No activity.</Empty>
        ) : (
          <ol className="space-y-3">
            {data.timeline.map((t) => (
              <li key={t.id} className="flex gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#1D9E75]" aria-hidden />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#0D2137]">{t.title}</p>
                  <p className="text-xs text-[#6B7280]">
                    {d(t.at, true)}
                    {t.detail ? ` · ${t.detail}` : ""}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </Card>
    </div>
  );
}
