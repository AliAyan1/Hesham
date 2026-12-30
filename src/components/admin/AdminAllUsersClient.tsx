"use client";

import { useCallback, useEffect, useState } from "react";
import { Download } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { InitialsAvatar } from "@/components/dashboard/InitialsAvatar";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { useAdminPolling } from "@/hooks/useAdminPolling";
import { Link } from "@/i18n/navigation";
import type { DirectoryPayload, DirectoryRow } from "@/lib/admin/users-service";

type Filters = {
  search: string;
  role: string;
  plan: string;
  status: string;
  verified: string;
  country: string;
  joinedAfter: string;
  joinedBefore: string;
  sort: string;
};

const EMPTY: Filters = {
  search: "",
  role: "",
  plan: "",
  status: "",
  verified: "",
  country: "",
  joinedAfter: "",
  joinedBefore: "",
  sort: "newest",
};

const ROLE_LABEL: Record<string, string> = {
  JOBSEEKER: "Job seeker",
  EMPLOYER: "Employer",
  MENTOR: "Mentor",
  ADMIN: "Admin",
};
const PLAN_LABEL: Record<string, string> = { FREE: "Free", PROFESSIONAL: "Pro", PREMIUM: "Premium" };

function qs(f: Filters, extra: Record<string, string> = {}): string {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(f)) if (v) p.set(k, v);
  for (const [k, v] of Object.entries(extra)) p.set(k, v);
  return p.toString();
}

function fmtDate(iso: string | null): string {
  return iso ? new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : "—";
}

function fmtDateTime(iso: string | null): string {
  return iso
    ? new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
    : "Never";
}

export function AdminAllUsersClient() {
  const [data, setData] = useState<DirectoryPayload | null>(null);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [draft, setDraft] = useState<Filters>(EMPTY);
  const [applied, setApplied] = useState<Filters>(EMPTY);

  const load = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/users/directory?${qs(applied, { page: String(page), pageSize: "25" })}`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error(String(res.status));
      const json = (await res.json()) as { success?: boolean; data?: DirectoryPayload };
      if (json.success && json.data) {
        setData(json.data);
        setError(false);
      } else setError(true);
    } catch {
      setError(true);
    }
  }, [applied, page]);

  const { lastUpdated, isLoading, refresh } = useAdminPolling(load, 60000);

  useEffect(() => {
    void refresh();
  }, [applied, page, refresh]);

  const apply = () => {
    setPage(1);
    setApplied(draft);
  };
  const reset = () => {
    setPage(1);
    setDraft(EMPTY);
    setApplied(EMPTY);
  };
  const set = (k: keyof Filters) => (e: { target: { value: string } }) =>
    setDraft((d) => ({ ...d, [k]: e.target.value }));

  if (error && !data) {
    return <ErrorState title="Could not load users" onRetry={() => void refresh()} retryLabel="Retry" />;
  }
  if (!data) return <LoadingSpinner size="full" label="Loading…" />;

  const pages = Math.max(1, Math.ceil(data.total / data.pageSize));
  const input = "min-h-10 rounded-lg border border-[#D1D5DB] bg-white px-3 text-sm";

  return (
    <div className="space-y-6">
      <AdminPageHeader title="All users" lastUpdated={lastUpdated} isLoading={isLoading} onRefresh={refresh} pollIntervalSec={60} />

      <p className="text-sm font-medium text-[#6B7280]">
        Total {data.summary.total} · Job seekers {data.summary.jobSeekers} · Employers {data.summary.employers} · Mentors{" "}
        {data.summary.mentors} · Admins {data.summary.admins}
      </p>

      <div className="space-y-3 rounded-xl border bg-white p-4 shadow-sm">
        <div className="flex flex-wrap gap-2">
          <input
            className={`${input} min-w-[220px] flex-1`}
            placeholder="Search name or email"
            value={draft.search}
            onChange={set("search")}
            onKeyDown={(e) => e.key === "Enter" && apply()}
          />
          <select className={input} value={draft.role} onChange={set("role")} aria-label="Role">
            <option value="">All roles</option>
            <option value="JOBSEEKER">Job seekers</option>
            <option value="EMPLOYER">Employers</option>
            <option value="MENTOR">Mentors</option>
            <option value="ADMIN">Admins</option>
          </select>
          <select className={input} value={draft.plan} onChange={set("plan")} aria-label="Plan">
            <option value="">All plans</option>
            <option value="free">Free</option>
            <option value="pro">Pro</option>
            <option value="premium">Premium</option>
          </select>
          <select className={input} value={draft.status} onChange={set("status")} aria-label="Status">
            <option value="">Any status</option>
            <option value="active">Active</option>
            <option value="suspended">Suspended</option>
          </select>
          <select className={input} value={draft.verified} onChange={set("verified")} aria-label="Email verified">
            <option value="">Email: any</option>
            <option value="yes">Verified</option>
            <option value="no">Not verified</option>
          </select>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <label className="text-xs text-[#6B7280]">
            Joined from
            <input type="date" className={`${input} mt-1 block`} value={draft.joinedAfter} onChange={set("joinedAfter")} />
          </label>
          <label className="text-xs text-[#6B7280]">
            Joined to
            <input type="date" className={`${input} mt-1 block`} value={draft.joinedBefore} onChange={set("joinedBefore")} />
          </label>
          <label className="text-xs text-[#6B7280]">
            Sign-up country (ISO, e.g. SA)
            <input
              className={`${input} mt-1 block w-24 uppercase`}
              maxLength={2}
              value={draft.country}
              onChange={set("country")}
            />
          </label>
          <select className={input} value={draft.sort} onChange={set("sort")} aria-label="Sort">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Name A–Z</option>
          </select>
          <button type="button" onClick={apply} className="rounded-lg bg-[#0F4C75] px-4 py-2 text-sm font-semibold text-white">
            Apply
          </button>
          <button type="button" onClick={reset} className="rounded-lg border px-4 py-2 text-sm font-semibold text-[#0D2137]">
            Reset
          </button>
          <a
            href={`/api/admin/users/directory?${qs(applied, { format: "csv" })}`}
            className="ms-auto inline-flex items-center gap-2 rounded-lg border border-[#0F4C75] px-4 py-2 text-sm font-semibold text-[#0F4C75]"
          >
            <Download className="h-4 w-4" aria-hidden /> Export CSV
          </a>
        </div>
        <p className="text-xs text-[#6B7280]">
          {data.total} match{data.total === 1 ? "" : "es"}. Location = last login place, else sign-up place, else what the user wrote in their profile. Login places are recorded from
          the day this feature went live, so older users fill in as they sign in again.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-[#F8FAFC] text-xs font-bold uppercase text-[#6B7280]">
            <tr>
              <th className="px-3 py-2 text-start">User</th>
              <th className="px-3 py-2 text-start">Role / plan</th>
              <th className="px-3 py-2 text-start">Location</th>
              <th className="px-3 py-2 text-start">Joined</th>
              <th className="px-3 py-2 text-start">Last login</th>
              <th className="px-3 py-2 text-start">Activity</th>
              <th className="px-3 py-2 text-end">Paid (SAR)</th>
              <th className="px-3 py-2 text-start">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.items.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-3 py-10 text-center text-[#6B7280]">
                  No users match these filters.
                </td>
              </tr>
            ) : (
              data.items.map((u) => <Row key={u.id} u={u} />)
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <button type="button" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="text-sm font-medium text-[#0F4C75] disabled:opacity-40">
          Previous
        </button>
        <span className="text-sm text-[#6B7280]">
          Page {page} of {pages}
        </span>
        <button type="button" disabled={page >= pages} onClick={() => setPage((p) => p + 1)} className="text-sm font-medium text-[#0F4C75] disabled:opacity-40">
          Next
        </button>
      </div>
    </div>
  );
}

function Row({ u }: { u: DirectoryRow }) {
  const activity =
    u.role === "EMPLOYER"
      ? `${u.jobsPosted} jobs`
      : u.role === "JOBSEEKER"
        ? `${u.applications} apps · ${u.assessments} assess. · ${u.interviews} interviews`
        : u.role === "MENTOR"
          ? "Mentor"
          : "—";
  return (
    <tr className="border-t border-[#EEF2F7] align-top hover:bg-[#F8FAFC]">
      <td className="px-3 py-2">
        <Link href={`/dashboard/admin/users/${u.id}`} className="flex items-center gap-2">
          <InitialsAvatar name={u.name} email={u.email} size="sm" />
          <div className="min-w-0">
            <p className="truncate font-medium text-[#0D2137]">{u.name ?? "—"}</p>
            <p className="truncate text-xs text-[#6B7280]">{u.email}</p>
            {!u.emailVerified ? <p className="text-[10px] font-semibold text-amber-600">Email not verified</p> : null}
          </div>
        </Link>
      </td>
      <td className="px-3 py-2">
        <p>{ROLE_LABEL[u.role] ?? u.role}</p>
        <span className="rounded-full bg-[#0F4C75]/10 px-2 py-0.5 text-xs font-semibold text-[#0F4C75]">
          {PLAN_LABEL[u.subscriptionTier] ?? u.subscriptionTier}
        </span>
      </td>
      <td className="px-3 py-2 text-xs">
        {u.location ? (
          <>
            <span>{u.location}</span>
            {u.locationSource === "profile" ? (
              <span className="ms-1 text-[10px] text-[#9CA3AF]">(self-reported)</span>
            ) : null}
          </>
        ) : (
          "—"
        )}
      </td>
      <td className="px-3 py-2 text-xs">{fmtDate(u.joinedAt)}</td>
      <td className="px-3 py-2 text-xs">
        {fmtDateTime(u.lastLoginAt)}
        {u.loginCount > 0 ? <span className="block text-[#6B7280]">{u.loginCount} sign-ins</span> : null}
      </td>
      <td className="px-3 py-2 text-xs">{activity}</td>
      <td className="px-3 py-2 text-end tabular-nums">{u.totalPaid > 0 ? u.totalPaid.toLocaleString() : "—"}</td>
      <td className="px-3 py-2">
        <span className={u.status === "SUSPENDED" ? "text-xs font-semibold text-red-600" : "text-xs font-semibold text-emerald-700"}>
          {u.status === "SUSPENDED" ? "Suspended" : "Active"}
        </span>
      </td>
    </tr>
  );
}
