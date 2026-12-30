"use client";

import { MapPin } from "lucide-react";

type Props = {
  data: { rows: { label: string; count: number }[]; total: number; known: number };
};

export function AdminLocationCard({ data }: Props) {
  const max = Math.max(1, ...data.rows.map((r) => r.count));
  return (
    <section className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-lg font-bold text-[#0D1F2D]">
          <MapPin className="h-5 w-5 text-[#1A6B5A]" /> Where users are from
        </h2>
        <p className="text-xs text-[#6B7280]">
          {data.known} of {data.total} users have a known place (last login, sign-up, or their own profile)
        </p>
      </div>
      {data.rows.length === 0 ? (
        <p className="mt-4 text-sm text-[#6B7280]">No location data yet.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {data.rows.map((r) => (
            <li key={r.label} className="flex items-center gap-3 text-sm">
              <span className="w-44 shrink-0 truncate" title={r.label}>
                {r.label}
              </span>
              <div className="h-2 flex-1 rounded-full bg-[#EEF2F7]">
                <div
                  className={`h-2 rounded-full ${r.label === "Not recorded" ? "bg-gray-300" : "bg-[#1A6B5A]"}`}
                  style={{ width: `${(r.count / max) * 100}%` }}
                />
              </div>
              <span className="w-8 shrink-0 text-end tabular-nums font-semibold">{r.count}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
