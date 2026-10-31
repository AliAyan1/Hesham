import { PublicLayout } from "@/components/layout/PublicLayout";
import { BasalimPageHero } from "@/components/basalim/BasalimPageHero";
import { InsightsPageClient } from "@/components/basalim/InsightsPageClient";
import { INSIGHTS_PAGE } from "@/lib/basalim/v2-copy";

export default async function InsightsIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <PublicLayout locale={locale}>
      <BasalimPageHero
        locale={locale}
        titleEn={INSIGHTS_PAGE.titleEn}
        titleAr={INSIGHTS_PAGE.titleAr}
        subtitleEn={INSIGHTS_PAGE.introEn}
        subtitleAr={INSIGHTS_PAGE.introAr}
      />
      <InsightsPageClient locale={locale} />
    </PublicLayout>
  );
}
