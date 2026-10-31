import {
  BookOpen,
  Briefcase,
  Building2,
  Crown,
  Hotel,
  Layers,
  Search,
  ArrowRight,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { BasalimPageHero } from "@/components/basalim/BasalimPageHero";
import { BasalimCta } from "@/components/basalim/BasalimCta";
import { SERVICES_OVERVIEW_CARDS } from "@/lib/basalim/services-data";
import { SERVICES_OVERVIEW_PAGE } from "@/lib/basalim/v2-copy";

const ICONS = {
  building: Building2,
  search: Search,
  book: BookOpen,
  crown: Crown,
  hotel: Hotel,
  layers: Layers,
  briefcase: Briefcase,
} as const;

type ServicesOverviewPageProps = { locale: string };

export function ServicesOverviewPage({ locale }: ServicesOverviewPageProps) {
  const isAr = locale === "ar";

  return (
    <>
      <BasalimPageHero
        locale={locale}
        titleEn="Services"
        titleAr="خدماتنا"
        subtitleEn="We provide specialized HR services spanning organizational planning, recruitment, training, leadership development, and HR function setup to help companies manage and develop their people."
        subtitleAr="نوفر خدمات متخصصة في الموارد البشرية تشمل التخطيط التنظيمي، والتوظيف، والتدريب، وتطوير القيادات، وتأسيس إدارات الموارد البشرية، لمساعدة الشركات على إدارة موظفيها وتطوير أدائهم."
      />

      <section className="bg-white px-4 py-16 md:px-6 md:py-20">
        <p className="mx-auto mb-12 max-w-3xl text-lg text-[#6B7280]">
          {isAr ? SERVICES_OVERVIEW_PAGE.introAr : SERVICES_OVERVIEW_PAGE.introEn}
        </p>
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          {SERVICES_OVERVIEW_CARDS.map((card) => {
            const Icon = ICONS[card.icon as keyof typeof ICONS] ?? Building2;
            return (
              <article
                key={card.slug}
                className="rounded-2xl border border-gray-100 p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <Icon className="h-10 w-10 text-[#1A6B5A]" aria-hidden />
                <h2 className="mt-4 text-xl font-bold text-[#0D1F2D]">
                  {isAr ? card.hero.ar : card.hero.en}
                </h2>
                <p className="mt-2 text-[#6B7280]">
                  {isAr ? card.hero.subtitleAr : card.hero.subtitleEn}
                </p>
                <ul className="mt-6 space-y-2 text-sm text-[#374151]">
                  {card.bullets.map((b) => (
                    <li key={b.en} className="flex gap-2">
                      <span className="text-[#1A6B5A]" aria-hidden>
                        •
                      </span>
                      {isAr ? b.ar : b.en}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/services/${card.slug}`}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[#1A6B5A] hover:underline"
                >
                  {isAr ? "استكشف الخدمة ←" : "Explore Service →"}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <BasalimCta
        locale={locale}
        titleEn={SERVICES_OVERVIEW_PAGE.ctaTitleEn}
        titleAr={SERVICES_OVERVIEW_PAGE.ctaTitleAr}
        subtitleEn={SERVICES_OVERVIEW_PAGE.ctaBodyEn}
        subtitleAr={SERVICES_OVERVIEW_PAGE.ctaBodyAr}
        buttonEn="Book a Consultation"
        buttonAr="احجز استشارة"
      />
    </>
  );
}
