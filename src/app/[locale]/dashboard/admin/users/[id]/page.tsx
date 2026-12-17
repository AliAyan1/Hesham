import { notFound } from "next/navigation";
import { AdminUserDetailView } from "@/components/admin/AdminUserDetailView";
import { ensureAdminPage } from "@/lib/admin/require-admin";
import { fetchAdminUserDetail } from "@/lib/admin/users-service";

export const dynamic = "force-dynamic";

export default async function AdminUserDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  // Defence in depth: the admin layout already guards this, but never rely on a layout alone.
  await ensureAdminPage(locale);

  const data = await fetchAdminUserDetail(id);
  if (!data) notFound();

  return <AdminUserDetailView data={data} />;
}
