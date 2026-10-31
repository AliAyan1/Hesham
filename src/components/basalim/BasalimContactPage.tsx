import { Link } from "@/i18n/navigation";
import { BasalimPageHero } from "@/components/basalim/BasalimPageHero";
import { BasalimContactForm } from "@/components/basalim/BasalimContactForm";
import { BasalimLinkedInLink } from "@/components/layout/BasalimLinkedInLink";
import { BASALIM_CALENDLY_URL } from "@/lib/basalim-public";
import { CONTACT_PAGE } from "@/lib/basalim/v2-copy";

type Props = {
  locale: string;
  email: string;
  addressEn: string;
  addressAr: string;
};

const CONSULT_CARDS = [
  { en: "Organizational Development", ar: "التطوير التنظيمي", href: "/services/organizational-development" },
  { en: "Talent Acquisition and Recruitment", ar: "التوظيف والاستقطاب", href: "/services/talent-acquisition" },
  { en: "Learning and Development", ar: "التعلم والتطوير", href: "/services/learning-development" },
  { en: "HR Advisory", ar: "استشارات الموارد البشرية", href: "/services/hr-advisory" },
];

export function BasalimContactPage({ locale, email, addressEn, addressAr }: Props) {
  const isAr = locale === "ar";

  return (
    <>
      <BasalimPageHero
        locale={locale}
        titleEn={CONTACT_PAGE.titleEn}
        titleAr={CONTACT_PAGE.titleAr}
        subtitleEn={CONTACT_PAGE.introEn}
        subtitleAr={CONTACT_PAGE.introAr}
        heightClass="min-h-[40vh]"
      />

      <section className="bg-[#F5F3EE] px-4 py-16 md:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <aside className="rounded-2xl bg-[#0D1F2D] p-6 text-white sm:p-8 md:p-10">
            <h2 className="text-xl font-bold">
              {isAr ? CONTACT_PAGE.getInTouchAr : CONTACT_PAGE.getInTouchEn}
            </h2>
            <ul className="mt-8 space-y-6 text-sm">
              <li>
                <p className="font-semibold">
                  {isAr ? CONTACT_PAGE.locationAr : CONTACT_PAGE.locationEn}
                </p>
                <p className="mt-1 text-white/75">{isAr ? addressAr : addressEn}</p>
              </li>
              <li>
                <p className="font-semibold">{isAr ? CONTACT_PAGE.emailAr : CONTACT_PAGE.emailEn}</p>
                <a href={`mailto:${email}`} className="mt-1 block text-[#C9A84C] hover:underline">
                  {email}
                </a>
              </li>
              <li>
                <p className="font-semibold">
                  {isAr ? CONTACT_PAGE.hoursLabelAr : CONTACT_PAGE.hoursLabelEn}
                </p>
                <p className="mt-1 text-white/75">
                  {isAr ? CONTACT_PAGE.hoursAr : CONTACT_PAGE.hoursEn}
                </p>
              </li>
            </ul>
            <div className="mt-8">
              <BasalimLinkedInLink className="text-white/70 hover:text-white" />
            </div>
            <a
              href={BASALIM_CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-center rounded-md bg-[#1A6B5A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#155A4A]"
            >
              {isAr ? CONTACT_PAGE.bookAr : CONTACT_PAGE.bookEn}
            </a>
            <p className="mt-4 text-xs text-white/60">
              {isAr ? CONTACT_PAGE.bookIntroAr : CONTACT_PAGE.bookIntroEn}
            </p>
          </aside>

          <div>
            <h2 className="text-xl font-bold text-[#0D1F2D]">
              {isAr ? CONTACT_PAGE.sendInquiryAr : CONTACT_PAGE.sendInquiryEn}
            </h2>
            <p className="mt-2 text-sm text-[#6B7280]">
              {isAr ? CONTACT_PAGE.formIntroAr : CONTACT_PAGE.formIntroEn}
            </p>
            <div className="mt-6">
              <BasalimContactForm locale={locale} />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-16 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONSULT_CARDS.map((c) => (
            <Link
              key={c.en}
              href={c.href}
              className="rounded-xl border border-gray-200 bg-white p-6 text-center font-semibold text-[#0D1F2D] shadow-sm transition-shadow hover:shadow-md"
            >
              {isAr ? c.ar : c.en}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
