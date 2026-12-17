import { NextResponse, type NextRequest } from "next/server";
import { requireAdminApi } from "@/lib/admin/require-admin";
import { fetchAdminUserDetail } from "@/lib/admin/users-service";

/** GET /api/admin/users/:id — full admin profile of one user (no secrets). */
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  const authResult = await requireAdminApi();
  if (authResult instanceof NextResponse) return authResult;

  const { id } = await params;
  try {
    const data = await fetchAdminUserDetail(id);
    if (!data) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(
      { success: true, data },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (err) {
    console.error("[admin/users/:id]", err);
    return NextResponse.json({ error: "Failed to load user" }, { status: 500 });
  }
}
