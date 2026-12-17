import { NextResponse, type NextRequest } from "next/server";
import { adminCacheHeaders, requireAdminApi } from "@/lib/admin/require-admin";
import {
  exportAdminUsersCsv,
  fetchAdminUserDirectory,
  type DirectoryParams,
} from "@/lib/admin/users-service";

function filtersFrom(sp: URLSearchParams): Omit<DirectoryParams, "page" | "pageSize"> {
  const get = (k: string) => sp.get(k)?.trim() || undefined;
  return {
    search: get("search"),
    role: get("role"),
    plan: get("plan"),
    status: get("status"),
    verified: get("verified"),
    country: get("country"),
    joinedAfter: get("joinedAfter"),
    joinedBefore: get("joinedBefore"),
    sort: get("sort"),
  };
}

/** GET /api/admin/users/directory — paginated list of every user, or ?format=csv for an export. */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const authResult = await requireAdminApi();
  if (authResult instanceof NextResponse) return authResult;

  const sp = request.nextUrl.searchParams;
  const filters = filtersFrom(sp);

  try {
    if (sp.get("format") === "csv") {
      const csv = await exportAdminUsersCsv(filters);
      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="users-${new Date().toISOString().slice(0, 10)}.csv"`,
          "Cache-Control": "no-store",
        },
      });
    }

    const page = Math.max(1, Number(sp.get("page") ?? "1") || 1);
    const pageSize = Math.min(100, Math.max(1, Number(sp.get("pageSize") ?? "25") || 25));
    const data = await fetchAdminUserDirectory({ ...filters, page, pageSize });
    return NextResponse.json({ success: true, data }, { headers: adminCacheHeaders() });
  } catch (err) {
    console.error("[admin/users/directory]", err);
    return NextResponse.json({ error: "Failed to load users" }, { status: 500 });
  }
}
