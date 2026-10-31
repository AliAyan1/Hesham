import { QudratakInnerHero } from "@/components/qudratak/QudratakInnerHero";
import { PlatformButton } from "@/components/qudratak/PlatformCta";
import { QUDRATAK_MARKETING } from "@/lib/basalim/qudratak-data";
import { QudrahtechRegisterUrl } from "@/lib/basalim-public";

type Props = { locale: string };

export function QudratakMentorsPage({ locale }: Props) {
  const isAr = locale === "ar";
  const m = QUDRATAK_MARKETING;
  const mentorApply = QudrahtechRegisterUrl(locale, { role: "mentor" });

  return (
    <>
      <QudratakInnerHero
        locale={locale}
        titleEn={m.mentorsHeroEn}
        titleAr={m.mentorsHeroAr}
        subtitleEn={m.mentorsIntroEn}
        subtitleAr={m.mentorsIntroAr}
      />

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-3 md:px-6">
        {m.mentorBlocks.map((block) => (
          <article
            key={block.titleEn}
            className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
          >
            <h3 className="text-lg font-bold text-[#0D1F2D]">
              {isAr ? block.titleAr : block.titleEn}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#6B7280]">
              {isAr ? block.descAr : block.descEn}
            </p>
          </article>
        ))}
      </section>

      <section className="bg-[#0D1F2D] px-4 py-16 text-center text-white md:px-6">
        <p className="mx-auto max-w-xl text-white/80">
          {isAr
            ? "احسب أرباحك الشهرية التقديرية بعد خصم رسوم المنصة البالغة 25%."
            : "Estimate your monthly earnings after the platform's 25% fee."}
        </p>
        <PlatformButton href={mentorApply} variant="gold" className="mt-8">
          {isAr ? "انضم كمرشد" : "Join as Mentor"}
        </PlatformButton>
      </section>
    </>
  );
}
