import { headers } from "next/headers";
import { logAudit } from "@/lib/audit";

/**
 * Lightweight per-user activity trail (sign-up + every sign-in) stored in the existing
 * AuditLog table, so it needs NO database migration:
 *   action = "USER_REGISTER" | "USER_LOGIN", entity = "User", entityId = <user id>,
 *   newData = { country, city, provider }, plus ipAddress / userAgent columns.
 *
 * Country/city come from Vercel's edge geo headers (x-vercel-ip-country / -city).
 * They are absent on localhost and for requests that do not pass through Vercel.
 */

export type UserEventAction = "USER_REGISTER" | "USER_LOGIN";

export type RequestGeo = {
  country: string | null;
  city: string | null;
  ip: string | null;
  userAgent: string | null;
};

function safeDecode(v: string | null): string | null {
  if (!v) return null;
  try {
    return decodeURIComponent(v);
  } catch {
    return v;
  }
}

export function geoFromHeaders(h: Headers): RequestGeo {
  const country = h.get("x-vercel-ip-country")?.trim().toUpperCase() || null;
  const forwarded = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  return {
    country: country && /^[A-Z]{2}$/.test(country) ? country : null,
    city: safeDecode(h.get("x-vercel-ip-city")),
    ip: forwarded || h.get("x-real-ip") || null,
    userAgent: h.get("user-agent")?.slice(0, 300) ?? null,
  };
}

export async function recordUserEvent(input: {
  userId: string;
  action: UserEventAction;
  provider: string;
  /** Pass the request headers when you have them; otherwise next/headers is used. */
  requestHeaders?: Headers;
}): Promise<void> {
  try {
    const h = input.requestHeaders ?? (await headers());
    const geo = geoFromHeaders(h);
    await logAudit({
      userId: input.userId,
      action: input.action,
      entity: "User",
      entityId: input.userId,
      newData: { country: geo.country, city: geo.city, provider: input.provider },
      ipAddress: geo.ip,
      userAgent: geo.userAgent,
    });
  } catch (err) {
    console.error("[user-activity]", err);
  }
}
