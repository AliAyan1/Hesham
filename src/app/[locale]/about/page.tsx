import type { Metadata } from "next";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { AboutBasalimPage } from "@/components/basalim/AboutBasalimPage";
import { ABOUT_INTRO, BASALIM_BRAND } from "@/lib/basalim/v2-copy";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === "ar";
  const title = isAr ? `من نحن | ${BASALIM_BRAND.ar}` : `About Us | ${BASALIM_BRAND.en}`;
  const description = isAr ? ABOUT_INTRO.ar : ABOUT_INTRO.en;
  return {
    title,
    description,
    openGraph: { title, description },
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <PublicLayout locale={locale}>
      <AboutBasalimPage locale={locale} />
    </PublicLayout>
  );
}
