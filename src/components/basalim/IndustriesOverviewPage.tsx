import {
  Building2,
  Hotel,
  Landmark,
  Rocket,
  Stethoscope,
  Users,
  ArrowRight,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { BasalimPageHero } from "@/components/basalim/BasalimPageHero";
import { BasalimCta } from "@/components/basalim/BasalimCta";
import { INDUSTRY_CARDS } from "@/lib/basalim/industries-data";
import { INDUSTRIES_PAGE } from "@/lib/basalim/v2-copy";

const ICONS = {
  hotel: Hotel,
  building: Building2,
  health: Stethoscope,
  rocket: Rocket,
  landmark: Landmark,
  users: Users,
} as const;

type Props = { locale: string };

export function IndustriesOverviewPage({ locale }: Props) {
  const isAr = locale === "ar";

  return (
    <>
      <BasalimPageHero
        locale={locale}
        titleEn={INDUSTRIES_PAGE.titleEn}
        titleAr={INDUSTRIES_PAGE.titleAr}
        subtitleEn={INDUSTRIES_PAGE.introEn}
        subtitleAr={INDUSTRIES_PAGE.introAr}
      />

      <section className="bg-white px-4 py-16 md:px-6 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRY_CARDS.map((card) => {
            const Icon = ICONS[card.icon as keyof typeof ICONS] ?? Building2;
            const featured = card.featured;
            return (
              <Link
                key={card.slug}
                href={`/industries/${card.slug}`}
                className={[
                  "group rounded-2xl border p-8 transition-shadow hover:shadow-lg",
                  featured
                    ? "border-[#1A6B5A] bg-[#1A6B5A] text-white"
                    : "border-gray-100 bg-white text-[#0D1F2D]",
                ].join(" ")}
              >
                <Icon
                  className={featured ? "h-10 w-10 text-[#C9A84C]" : "h-10 w-10 text-[#1A6B5A]"}
                  aria-hidden
                />
                <h2 className="mt-4 text-xl font-bold">{isAr ? card.titleAr : card.titleEn}</h2>
                <p className={featured ? "mt-2 text-white/85" : "mt-2 text-[#6B7280]"}>
                  {isAr ? card.descAr : card.descEn}
                </p>
                <span
                  className={[
                    "mt-4 inline-flex items-center gap-1 text-sm font-semibold",
                    featured ? "text-[#C9A84C]" : "text-[#1A6B5A]",
                  ].join(" ")}
                >
                  {isAr ? "تفاصيل القطاع ←" : "View sector →"}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            );
          })}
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
