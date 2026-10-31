import { Check } from "lucide-react";
import { HeshamFounderPhoto } from "@/components/basalim/HeshamFounderPhoto";
import { BasalimLinkedInLink } from "@/components/layout/BasalimLinkedInLink";
import { Link } from "@/i18n/navigation";
import { BasalimPageHero } from "@/components/basalim/BasalimPageHero";
import { BasalimStatsRow } from "@/components/basalim/BasalimStatsRow";
import { BasalimCta } from "@/components/basalim/BasalimCta";
import {
  ABOUT_APPROACH,
  ABOUT_INTRO,
  ABOUT_MISSION,
  ABOUT_VALUES,
  ABOUT_VISION,
  FOUNDER_ABOUT,
  FOUNDER_HOME,
  WHY_BASALIM,
} from "@/lib/basalim/v2-copy";

type AboutBasalimPageProps = { locale: string };

export function AboutBasalimPage({ locale }: AboutBasalimPageProps) {
  const isAr = locale === "ar";

  const whyPoints = WHY_BASALIM.map((w) => ({ en: w.en, ar: w.ar }));

  return (
    <>
      <BasalimPageHero
        locale={locale}
        titleEn="About Us"
        titleAr="من نحن"
        subtitleEn={ABOUT_INTRO.en}
        subtitleAr={ABOUT_INTRO.ar}
      />

      <section className="bg-white px-4 py-16 md:px-6 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-[#0D1F2D]">{isAr ? "من نحن" : "Who We Are"}</h2>
            <p className="mt-6 text-lg leading-relaxed text-[#6B7280]">
              {isAr ? ABOUT_INTRO.ar : ABOUT_INTRO.en}
            </p>
          </div>
          <div className="rounded-2xl bg-[#F5F3EE] p-8">
            <HeshamFounderPhoto locale={locale} className="aspect-[3/4] w-full max-w-sm mx-auto" />
            <blockquote className="mt-6 text-lg italic text-[#0D1F2D]">
              {isAr ? FOUNDER_HOME.quoteAr : FOUNDER_HOME.quoteEn}
            </blockquote>
            <p className="mt-2 font-semibold text-[#1A6B5A]">{FOUNDER_HOME.name}</p>
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3EE] px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#0D1F2D]">
            {isAr ? ABOUT_APPROACH.titleAr : ABOUT_APPROACH.titleEn}
          </h2>
          <p className="mt-4 max-w-3xl text-[#6B7280]">
            {isAr ? ABOUT_APPROACH.introAr : ABOUT_APPROACH.introEn}
          </p>
          <ol className="mt-10 grid gap-6 md:grid-cols-5">
            {ABOUT_APPROACH.steps.map((step, i) => (
              <li key={step.en} className="rounded-xl bg-white p-6 shadow-sm">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1A6B5A] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-bold text-[#0D1F2D]">{isAr ? step.ar : step.en}</h3>
                <p className="mt-2 text-sm text-[#6B7280]">{isAr ? step.descAr : step.descEn}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white px-4 py-16 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-[#F5F3EE] p-8">
            <h3 className="text-lg font-bold text-[#1A6B5A]">
              {isAr ? ABOUT_VISION.titleAr : ABOUT_VISION.titleEn}
            </h3>
            <p className="mt-3 text-xl font-semibold text-[#0D1F2D]">
              {isAr ? ABOUT_VISION.ar : ABOUT_VISION.en}
            </p>
          </div>
          <div className="rounded-xl bg-[#F5F3EE] p-8">
            <h3 className="text-lg font-bold text-[#1A6B5A]">
              {isAr ? ABOUT_MISSION.titleAr : ABOUT_MISSION.titleEn}
            </h3>
            <p className="mt-3 text-[#0D1F2D]">{isAr ? ABOUT_MISSION.ar : ABOUT_MISSION.en}</p>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl">
          <h3 className="text-lg font-bold text-[#1A6B5A]">{isAr ? "قيمنا" : "Our Values"}</h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_VALUES.map((v) => (
              <li key={v.en} className="rounded-xl border border-gray-100 p-6">
                <p className="font-bold text-[#0D1F2D]">{isAr ? v.ar : v.en}</p>
                <p className="mt-2 text-sm text-[#6B7280]">{isAr ? v.descAr : v.descEn}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BasalimStatsRow locale={locale} />

      <section className="border-y border-gray-100 bg-white px-4 py-12 text-center md:px-6">
        <p className="text-lg font-semibold text-[#0D1F2D]">
          {isAr ? "شركات عملنا معها" : "Organizations We Have Worked With"}
        </p>
        <div className="mx-auto mt-8 flex max-w-5xl flex-wrap items-center justify-center gap-8 opacity-70 grayscale md:gap-10">
          {["AMARA", "TIME", "CLINIQUE LA PRAIRIE", "wirgan"].map((name) => (
            <span key={name} className="text-xs font-bold tracking-wide text-gray-500 md:text-sm">
              {name}
            </span>
          ))}
        </div>
        <Link
          href="/clients"
          className="mt-8 inline-flex text-sm font-semibold text-[#1A6B5A] hover:underline"
        >
          {isAr ? "استعرض قصص النجاح ←" : "Explore Success Stories →"}
        </Link>
      </section>

      <section className="bg-white px-4 py-16 md:px-6 md:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-2">
          <HeshamFounderPhoto
            locale={locale}
            className="mx-auto aspect-[3/4] w-full max-w-sm lg:max-h-[520px]"
            priority
          />
          <div>
            <h2 className="text-3xl font-bold text-[#0D1F2D]">{FOUNDER_HOME.name}</h2>
            <p className="mt-2 text-[#1A6B5A]">
              {isAr ? FOUNDER_HOME.roleAr : FOUNDER_HOME.roleEn}
            </p>
            <p className="mt-6 leading-relaxed text-[#6B7280]">
              {isAr ? FOUNDER_ABOUT.ar : FOUNDER_ABOUT.en}
            </p>
            <BasalimLinkedInLink
              className="mt-6 text-[#1A6B5A] hover:text-[#155A4A]"
              iconClassName="h-9 w-9"
              showLabel
            />
          </div>
        </div>
      </section>

      <section className="bg-[#0D1F2D] px-4 py-16 text-white md:px-6">
        <div className="mx-auto w-full max-w-3xl text-center">
          <h2 className="text-2xl font-bold md:text-3xl">{isAr ? "لماذا باسالم؟" : "Why Basalim?"}</h2>
          <ul className="mx-auto mt-8 inline-flex w-full max-w-md flex-col items-start gap-4 text-start sm:w-auto">
            {whyPoints.map((p) => (
              <li key={p.en} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#C9A84C]" aria-hidden />
                <span>{isAr ? p.ar : p.en}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BasalimCta
        locale={locale}
        titleEn="Let's Discuss Your Company's Needs"
        titleAr="لنناقش احتياجات شركتك"
        subtitleEn="Contact the Basalim team to discuss your HR challenges and opportunities for development."
        subtitleAr="تواصل مع فريق باسالم لبحث تحديات الموارد البشرية وفرص تطويرها."
        buttonEn="Book a consultation"
        buttonAr="احجز استشارة"
      />
    </>
  );
}
