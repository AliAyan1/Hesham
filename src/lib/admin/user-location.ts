import { getPrisma } from "@/lib/db";

export type LocationSource = "login" | "signup" | "profile";
export type UserLocation = { label: string; source: LocationSource; country: string | null };

let regionNames: Intl.DisplayNames | null = null;
function countryName(code: string): string {
  try {
    regionNames ??= new Intl.DisplayNames(["en"], { type: "region" });
    return regionNames.of(code.toUpperCase()) ?? code.toUpperCase();
  } catch {
    return code.toUpperCase();
  }
}

function geoLabel(json: unknown): { label: string; country: string } | null {
  if (!json || typeof json !== "object") return null;
  const o = json as Record<string, unknown>;
  const cc = typeof o.country === "string" && /^[A-Za-z]{2}$/.test(o.country) ? o.country : null;
  if (!cc) return null;
  const name = countryName(cc);
  let city = typeof o.city === "string" ? o.city.trim() : "";
  try {
    if (city.includes("%")) city = decodeURIComponent(city);
  } catch {
    /* keep raw */
  }
  return { label: city ? `${city}, ${name}` : name, country: name };
}

/**
 * Best known location per user:
 * 1) latest login (IP geo) 2) sign-up (IP geo) 3) self-reported (job seeker profile / employer office).
 * Users with none of these are simply absent from the returned map.
 */
export async function resolveUserLocations(userIds: string[]): Promise<Map<string, UserLocation>> {
  const out = new Map<string, UserLocation>();
  if (userIds.length === 0) return out;
  const prisma = getPrisma();

  const [logins, signups, profiles, employers] = await Promise.all([
    prisma.auditLog.findMany({
      where: { action: "USER_LOGIN", entity: "User", entityId: { in: userIds } },
      orderBy: { createdAt: "desc" },
      distinct: ["entityId"],
      select: { entityId: true, newData: true },
    }),
    prisma.auditLog.findMany({
      where: { action: "USER_REGISTER", entity: "User", entityId: { in: userIds } },
      orderBy: { createdAt: "asc" },
      distinct: ["entityId"],
      select: { entityId: true, newData: true },
    }),
    prisma.profile.findMany({
      where: { userId: { in: userIds }, location: { not: null } },
      select: { userId: true, location: true },
    }),
    prisma.employerProfile.findMany({
      where: { userId: { in: userIds }, officeLocation: { not: null } },
      select: { userId: true, officeLocation: true },
    }),
  ]);

  for (const r of profiles) {
    const t = r.location?.trim();
    if (t) out.set(r.userId, { label: t, source: "profile", country: null });
  }
  for (const r of employers) {
    const t = r.officeLocation?.trim();
    if (t) out.set(r.userId, { label: t, source: "profile", country: null });
  }
  for (const r of signups) {
    const g = r.entityId ? geoLabel(r.newData) : null;
    if (g && r.entityId) out.set(r.entityId, { label: g.label, source: "signup", country: g.country });
  }
  for (const r of logins) {
    const g = r.entityId ? geoLabel(r.newData) : null;
    if (g && r.entityId) out.set(r.entityId, { label: g.label, source: "login", country: g.country });
  }
  return out;
}

/** Dashboard widget: users grouped by country (geo) or self-reported place; rest = "Not recorded". */
export async function fetchLocationBreakdown(): Promise<{
  rows: { label: string; count: number }[];
  total: number;
  known: number;
}> {
  const prisma = getPrisma();
  const users = await prisma.user.findMany({ select: { id: true }, take: 20000 });
  const locs = await resolveUserLocations(users.map((u) => u.id));
  const counts = new Map<string, number>();
  for (const u of users) {
    const l = locs.get(u.id);
    const key = l ? (l.country ?? l.label) : "Not recorded";
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const unknown = counts.get("Not recorded") ?? 0;
  counts.delete("Not recorded");
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, 8).map(([label, count]) => ({ label, count }));
  const rest = sorted.slice(8).reduce((s, [, c]) => s + c, 0);
  if (rest > 0) top.push({ label: "Other places", count: rest });
  if (unknown > 0) top.push({ label: "Not recorded", count: unknown });
  return { rows: top, total: users.length, known: users.length - unknown };
}
