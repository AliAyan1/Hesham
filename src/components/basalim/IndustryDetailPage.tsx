import { BasalimPageHero } from "@/components/basalim/BasalimPageHero";
import { BasalimCta } from "@/components/basalim/BasalimCta";
import { INDUSTRIES_PAGE } from "@/lib/basalim/v2-copy";
import type { IndustryDetail } from "@/lib/basalim/industries-data";

type Props = { locale: string; industry: IndustryDetail };

export function IndustryDetailPage({ locale, industry }: Props) {
  const isAr = locale === "ar";

  return (
    <>
      <BasalimPageHero
        locale={locale}
        titleEn={industry.titleEn}
        titleAr={industry.titleAr}
        subtitleEn={industry.descEn}
        subtitleAr={industry.descAr}
        heightClass="min-h-[45vh]"
      />

      <section className="bg-white px-4 py-16 md:px-6">
        <div className="mx-auto max-w-3xl">
          <p className="text-lg leading-relaxed text-[#374151]">
            {isAr ? industry.bodyAr : industry.bodyEn}
          </p>
        </div>
      </section>

      <BasalimCta
        locale={locale}
        titleEn={INDUSTRIES_PAGE.ctaTitleEn}
        titleAr={INDUSTRIES_PAGE.ctaTitleAr}
        subtitleEn={INDUSTRIES_PAGE.ctaBodyEn}
        subtitleAr={INDUSTRIES_PAGE.ctaBodyAr}
        buttonEn={INDUSTRIES_PAGE.ctaButtonEn}
        buttonAr={INDUSTRIES_PAGE.ctaButtonAr}
      />
    </>
  );
}
