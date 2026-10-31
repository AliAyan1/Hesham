import { Link } from "@/i18n/navigation";
import {
  ArrowRight,
  Building2,
  Globe2,
  Handshake,
  Heart,
  Hotel,
  Landmark,
  Rocket,
  Search,
  BookOpen,
  Crown,
  Stethoscope,
  Target,
  Users,
} from "lucide-react";
import { INDUSTRY_CARDS } from "@/lib/basalim/industries-data";
import { HeshamFounderPhoto } from "@/components/basalim/HeshamFounderPhoto";
import { QudrahtechHomeSplitSection } from "@/components/basalim/QudrahtechHomeSplitSection";
import { BookConsultationButton } from "@/components/basalim/BookConsultationButton";
import { JoinQudrahtechButton } from "@/components/basalim/JoinQudrahtechButton";
import { HESHAM_LINKEDIN_URL, qudratakMarketingHref } from "@/lib/basalim-public";
import {
  BASALIM_BRAND,
  FOUNDER_HOME,
  HOME_ACHIEVEMENTS,
  HOME_CTA,
  HOME_CLIENTS,
  HOME_HERO,
  HOME_INDUSTRIES,
  HOME_INSIGHTS,
  HOME_SERVICES,
  CLIENT_LOGOS,
  WHY_BASALIM,
  WHY_BASALIM_INTRO,
} from "@/lib/basalim/v2-copy";
import { INSIGHT_ARTICLES } from "@/lib/basalim/insights-articles";

type BasalimHomePageProps = {
  locale: string;
};

export function BasalimHomePage({ locale }: BasalimHomePageProps) {
  const isAr = locale === "ar";

  const stats = HOME_ACHIEVEMENTS.stats.map((s) => ({
    n: s.n,
    l: isAr ? s.labelAr : s.labelEn,
  }));

  const serviceIcons: Record<string, typeof Building2> = {
    "organizational-development": Building2,
    "talent-acquisition": Search,
    "learning-development": BookOpen,
    "leadership-development": Crown,
    "hospitality-tourism": Hotel,
    "people-function": Building2,
    "hr-advisory": Handshake,
  };
  const services = HOME_SERVICES.cards.map((card) => ({
    icon: serviceIcons[card.slug] ?? Building2,
    titleEn: card.titleEn,
    titleAr: card.titleAr,
    descEn: card.descEn,
    descAr: card.descAr,
    href: `/services/${card.slug}`,
    featured: false,
  }));

  const whyIcons = [Globe2, Target, Heart, Handshake] as const;
  const values = WHY_BASALIM.map((item, i) => ({
    icon: whyIcons[i] ?? Target,
    titleEn: item.en,
    titleAr: item.ar,
    descEn: item.descEn,
    descAr: item.descAr,
  }));

  const insights = INSIGHT_ARTICLES.slice(0, 3).map((a) => ({
    catEn: a.categoryLabelEn,
    catAr: a.categoryLabelAr,
    titleEn: a.titleEn,
    titleAr: a.titleAr,
    excerptEn: a.excerptEn,
    excerptAr: a.excerptAr,
    date: a.date,
    href: `/insights/${a.slug}`,
  }));

  const industryIcons: Record<string, typeof Building2> = {
    hotel: Hotel,
    building: Building2,
    health: Stethoscope,
    rocket: Rocket,
    landmark: Landmark,
    users: Users,
  };

  const qudratakHref = qudratakMarketingHref();

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100dvh] flex-col justify-center bg-gradient-to-br from-[#0D1F2D] to-[#1A3A2A] px-4 pb-36 pt-[max(6rem,env(safe-area-inset-top,0px)+4.5rem)] sm:pb-32 md:px-6 md:pb-28 md:pt-24">
        <div className="mx-auto w-full max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C9A84C]">
            {isAr ? BASALIM_BRAND.ar : BASALIM_BRAND.en}
          </p>
          <h1 className="mt-4 max-w-3xl text-[2rem] font-extrabold leading-[1.08] text-white sm:text-[2.75rem] md:text-[4.5rem] md:leading-[1.05]">
            {isAr ? HOME_HERO.titleAr : HOME_HERO.titleEn}
          </h1>
          <p className="mt-6 max-w-[640px] text-base text-white/80 sm:text-lg">
            {isAr ? HOME_HERO.subtitleAr : HOME_HERO.subtitleEn}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-stretch sm:gap-4">
            <BookConsultationButton className="w-full sm:w-auto" />
            <JoinQudrahtechButton className="w-full sm:w-auto" />
            <Link
              href="/services"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md border-2 border-white px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              {isAr ? "استكشف خدماتنا" : "Explore Our Services"}
            </Link>
          </div>
          <p className="mt-4 text-sm text-white/65">
            {isAr ? (
              <>
                تبحث عن المنصة؟{" "}
                <Link href={qudratakHref} className="font-semibold text-[#C9A84C] underline-offset-2 hover:underline">
                  تعرّف على Qudrahtech
                </Link>
              </>
            ) : (
              <>
                Want the full platform tour?{" "}
                <Link href={qudratakHref} className="font-semibold text-[#C9A84C] underline-offset-2 hover:underline">
                  Explore Qudrahtech
                </Link>
              </>
            )}
          </p>
        </div>

        <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-[rgba(13,31,45,0.9)]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-4 safe-bottom sm:gap-6 sm:py-6 md:grid-cols-4 md:px-6">
            {stats.map((s) => (
              <div key={s.l} className="min-w-0 text-center md:text-start">
                <p className="text-xl font-bold text-[#C9A84C] sm:text-[1.75rem]">{s.n}</p>
                <p className="mt-1 text-[0.65rem] leading-snug text-white/70 sm:text-xs">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white px-4 py-20 md:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#1A6B5A]">
            {isAr ? HOME_SERVICES.titleAr : HOME_SERVICES.titleEn}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#0D1F2D] sm:text-3xl md:text-[2.625rem]">
            {isAr ? HOME_SERVICES.titleAr : HOME_SERVICES.titleEn}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-[#6B7280]">
            {isAr ? HOME_SERVICES.introAr : HOME_SERVICES.introEn}
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((card) => {
              const Icon = card.icon;
              const featured = card.featured;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className={[
                    "group rounded-xl border p-6 transition-all duration-200",
                    featured
                      ? "border-[#0D1F2D] bg-[#0D1F2D] text-white shadow-lg"
                      : "border-gray-100 bg-white shadow-sm hover:border-l-[#1A6B5A] hover:shadow-md border-l-[3px] border-l-transparent",
                  ].join(" ")}
                >
                  <Icon
                    className={featured ? "h-8 w-8 text-[#C9A84C]" : "h-8 w-8 text-[#1A6B5A]"}
                    aria-hidden
                  />
                  <h3 className="mt-4 text-lg font-bold">
                    {isAr ? card.titleAr : card.titleEn}
                  </h3>
                  <p className={featured ? "mt-2 text-sm text-white/75" : "mt-2 text-sm text-[#6B7280]"}>
                    {isAr ? card.descAr : card.descEn}
                  </p>
                  <span
                    className={[
                      "mt-4 inline-flex items-center gap-1 text-sm font-semibold",
                      featured ? "text-[#C9A84C]" : "text-[#1A6B5A]",
                    ].join(" ")}
                  >
                    {isAr ? "تفاصيل الخدمة" : "View Service"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex rounded-md bg-[#1A6B5A] px-8 py-3 text-sm font-semibold text-white hover:bg-[#155A4A]"
            >
              {isAr ? "استعرض جميع الخدمات" : "Explore All Services"}
            </Link>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="bg-[#F5F3EE] px-4 py-20 md:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#1A6B5A]">
            {isAr ? HOME_INDUSTRIES.titleAr : HOME_INDUSTRIES.titleEn}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-[#0D1F2D] sm:text-3xl md:text-[2.625rem]">
            {isAr ? HOME_INDUSTRIES.titleAr : HOME_INDUSTRIES.titleEn}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-[#6B7280]">
            {isAr ? HOME_INDUSTRIES.introAr : HOME_INDUSTRIES.introEn}
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_CARDS.map((card) => {
              const Icon = industryIcons[card.icon] ?? Building2;
              return (
                <Link
                  key={card.slug}
                  href={`/industries/${card.slug}`}
                  className="group rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <Icon className="h-8 w-8 text-[#1A6B5A]" aria-hidden />
                  <h3 className="mt-4 text-lg font-bold text-[#0D1F2D]">
                    {isAr ? card.titleAr : card.titleEn}
                  </h3>
                  <p className="mt-2 text-sm text-[#6B7280]">
                    {isAr ? card.descAr : card.descEn}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1A6B5A]">
                    {isAr ? "تفاصيل القطاع" : "View sector"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
          <div className="mt-10">
            <Link
              href="/industries"
              className="inline-flex rounded-md border-2 border-[#0D1F2D] px-8 py-3 text-sm font-semibold text-[#0D1F2D] hover:bg-white/50"
            >
              {isAr ? "استعرض القطاعات" : "Explore Industries"}
            </Link>
          </div>
        </div>
      </section>

      {/* Hesham message */}
      <section className="bg-[#F5F3EE] px-4 py-20 md:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[45%_55%]">
          <HeshamFounderPhoto
            locale={locale}
            className="aspect-[3/4] w-full max-w-md justify-self-center lg:max-h-[480px] lg:justify-self-auto"
          />
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#1A6B5A]">
              {isAr ? FOUNDER_HOME.sectionAr : FOUNDER_HOME.sectionEn}
            </p>
            <h2 className="mt-2 text-[1.75rem] font-bold text-[#0D1F2D]">{FOUNDER_HOME.name}</h2>
            <p className="text-[#1A6B5A]">{isAr ? FOUNDER_HOME.roleAr : FOUNDER_HOME.roleEn}</p>
            <p className="mt-6 text-5xl leading-none text-[#1A6B5A]/30" aria-hidden>
              &ldquo;
            </p>
            <blockquote className="text-lg leading-relaxed text-[#374151]">
              {isAr ? FOUNDER_HOME.quoteAr : FOUNDER_HOME.quoteEn}
            </blockquote>
            <p className="mt-4 text-[#6B7280]">{isAr ? FOUNDER_HOME.bodyAr : FOUNDER_HOME.bodyEn}</p>
            <a
              href={HESHAM_LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1 font-semibold text-[#1A6B5A] hover:underline"
            >
              {isAr ? "اقرأ قصته على لينكدإن ←" : "Read his story on LinkedIn →"}
            </a>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="border-y border-gray-100 bg-white px-4 py-12 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#6B7280]">
            {isAr ? HOME_CLIENTS.titleAr : HOME_CLIENTS.titleEn}
          </p>
          <p className="mt-3 text-[#6B7280]">{isAr ? HOME_CLIENTS.bodyAr : HOME_CLIENTS.bodyEn}</p>
        </div>
        <div className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-8 md:gap-12">
          {CLIENT_LOGOS.map((logo) => (
            <span
              key={logo.shortEn}
              className="rounded border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-400 opacity-60"
            >
              {isAr ? logo.shortAr : logo.shortEn}
            </span>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/clients" className="text-sm font-semibold text-[#1A6B5A] hover:underline">
            {isAr ? `${HOME_CLIENTS.linkAr} ←` : `${HOME_CLIENTS.linkEn} →`}
          </Link>
        </div>
      </section>

      {/* Why Basalim */}
      <section className="bg-[#0D1F2D] px-4 py-20 text-white md:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="max-w-3xl text-3xl font-bold md:text-[2.625rem]">
            {isAr ? "لماذا باسالم؟" : "Why Basalim?"}
          </h2>
          <p className="mt-4 max-w-3xl text-white/75">
            {isAr ? WHY_BASALIM_INTRO.ar : WHY_BASALIM_INTRO.en}
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.titleEn}
                  className="rounded-xl border border-white/10 bg-white/5 p-8"
                >
                  <Icon className="h-8 w-8 text-[#1A6B5A]" aria-hidden />
                  <h3 className="mt-4 font-bold">{isAr ? v.titleAr : v.titleEn}</h3>
                  <p className="mt-2 text-sm text-white/70">{isAr ? v.descAr : v.descEn}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <QudrahtechHomeSplitSection locale={locale} />

      {/* Insights */}
      <section className="bg-white px-4 py-20 md:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#1A6B5A]">
            {isAr ? HOME_INSIGHTS.titleAr : HOME_INSIGHTS.titleEn}
          </p>
          <h2 className="mt-2 text-3xl font-bold text-[#0D1F2D] md:text-[2.625rem]">
            {isAr ? HOME_INSIGHTS.titleAr : HOME_INSIGHTS.titleEn}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-[#6B7280]">
            {isAr ? HOME_INSIGHTS.introAr : HOME_INSIGHTS.introEn}
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {insights.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-xl border border-gray-100 p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="text-xs font-semibold uppercase text-[#1A6B5A]">
                  {isAr ? item.catAr : item.catEn}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#0D1F2D] group-hover:text-[#1A6B5A]">
                  {isAr ? item.titleAr : item.titleEn}
                </h3>
                <p className="mt-3 text-sm text-[#6B7280]">
                  {isAr ? item.excerptAr : item.excerptEn}
                </p>
                <p className="mt-4 text-xs text-[#9CA3AF]">{item.date}</p>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/insights"
              className="inline-flex rounded-md bg-[#1A6B5A] px-8 py-3 text-sm font-semibold text-white hover:bg-[#155A4A]"
            >
              {isAr ? "استعرض المقالات ←" : "Explore Articles →"}
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#F5F3EE] px-4 py-20 text-center md:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-[#0D1F2D] md:text-[2.625rem]">
            {isAr ? HOME_CTA.titleAr : HOME_CTA.titleEn}
          </h2>
          <p className="mt-4 text-lg text-[#6B7280]">
            {isAr ? HOME_CTA.bodyAr : HOME_CTA.bodyEn}
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <BookConsultationButton className="w-full sm:w-auto" />
            <JoinQudrahtechButton className="w-full sm:w-auto" />
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-md border-2 border-[#0D1F2D] px-8 py-3.5 text-sm font-semibold text-[#0D1F2D] hover:bg-white/50 sm:w-auto"
            >
              {isAr ? "تواصل معنا" : "Contact Us"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
