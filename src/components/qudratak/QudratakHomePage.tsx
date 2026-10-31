import { Check } from "lucide-react";
import { PlatformButton } from "@/components/qudratak/PlatformCta";
import { QudratakPlatformPricingSection } from "@/components/qudratak/QudratakPlatformPricingSection";
import { QUDRATAK_MARKETING } from "@/lib/basalim/qudratak-data";
import { QudrahtechRegisterUrl } from "@/lib/basalim-public";

type Props = { locale: string };

export function QudratakHomePage({ locale }: Props) {
  const isAr = locale === "ar";
  const m = QUDRATAK_MARKETING;
  const registerUrl = QudrahtechRegisterUrl(locale, { plan: "free" });
  const employerUrl = QudrahtechRegisterUrl(locale, { role: "employer" });

  return (
    <>
      <section className="bg-gradient-to-br from-[#0D1F2D] to-[#1A3A2A] px-4 py-24 text-white md:px-6 md:py-32">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold md:text-5xl">Qudrahtech</h1>
          <p className="mt-6 text-lg leading-relaxed text-white/85">
            {isAr ? m.heroIntroAr : m.heroIntroEn}
          </p>
          <PlatformButton href={registerUrl} variant="gold" className="mt-10">
            {isAr ? m.joinCtaAr : m.joinCtaEn}
          </PlatformButton>
        </div>
      </section>

      <section className="bg-white px-4 py-16 md:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-2xl font-bold text-[#0D1F2D] md:text-3xl">
            {isAr ? m.whoForTitleAr : m.whoForTitleEn}
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {m.audiences.map((a) => (
              <article key={a.titleEn} className="rounded-xl border border-gray-100 p-6 shadow-sm">
                <h3 className="font-bold text-[#1A6B5A]">{isAr ? a.titleAr : a.titleEn}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
                  {isAr ? a.descAr : a.descEn}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3EE] px-4 py-16 md:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-[#0D1F2D]">
            {isAr ? m.platformServicesTitleAr : m.platformServicesTitleEn}
          </h2>
          <ul className="mt-8 space-y-3">
            {(isAr ? m.platformServicesAr : m.platformServicesEn).map((line) => (
              <li key={line} className="flex gap-3 text-[#374151]">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#1A6B5A]" aria-hidden />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white px-4 py-16 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-[#0D1F2D]">
              {isAr ? m.jobSeekersTitleAr : m.jobSeekersTitleEn}
            </h2>
            <p className="mt-4 text-[#6B7280]">{isAr ? m.jobSeekersIntroAr : m.jobSeekersIntroEn}</p>
            <ul className="mt-6 space-y-2 text-sm text-[#374151]">
              {(isAr ? m.jobSeekersBulletsAr : m.jobSeekersBulletsEn).map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="text-[#1A6B5A]">•</span>
                  {line}
                </li>
              ))}
            </ul>
            <PlatformButton href={registerUrl} variant="dark" className="mt-8">
              {isAr ? m.jobSeekersCtaAr : m.jobSeekersCtaEn}
            </PlatformButton>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#0D1F2D]">
              {isAr ? m.employersTitleAr : m.employersTitleEn}
            </h2>
            <p className="mt-4 text-[#6B7280]">{isAr ? m.employersIntroAr : m.employersIntroEn}</p>
            <ul className="mt-6 space-y-2 text-sm text-[#374151]">
              {(isAr ? m.employersBulletsAr : m.employersBulletsEn).map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="text-[#1A6B5A]">•</span>
                  {line}
                </li>
              ))}
            </ul>
            <PlatformButton href={employerUrl} variant="dark" className="mt-8">
              {isAr ? m.employersCtaAr : m.employersCtaEn}
            </PlatformButton>
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24">
        <div className="bg-[#0D1F2D] px-4 py-12 text-center text-white md:px-6">
          <h2 className="text-2xl font-bold">{isAr ? "الأسعار والباقات" : "Pricing and Plans"}</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/75">
            {isAr ? m.pricingIntroAr : m.pricingIntroEn}
          </p>
        </div>
        <QudratakPlatformPricingSection locale={locale} />
      </section>

      <section className="bg-[#F5F3EE] px-4 py-20 text-center md:px-6">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-bold text-[#0D1F2D] md:text-3xl">
            {isAr ? m.getStartedTitleAr : m.getStartedTitleEn}
          </h2>
          <p className="mt-4 text-[#6B7280]">{isAr ? m.getStartedBodyAr : m.getStartedBodyEn}</p>
          <PlatformButton href={registerUrl} variant="gold" className="mt-8">
            {isAr ? m.getStartedCtaAr : m.getStartedCtaEn}
          </PlatformButton>
        </div>
      </section>
    </>
  );
}
