import { BasalimPageHero } from "@/components/basalim/BasalimPageHero";
import { BasalimCta } from "@/components/basalim/BasalimCta";
import { CAREERS_PAGE } from "@/lib/basalim/v2-copy";

/** Notion V2: no advertised vacancies unless added in CMS later. */
const JOBS: Array<{
  titleEn: string;
  titleAr: string;
  locationEn: string;
  locationAr: string;
  typeEn: string;
  typeAr: string;
}> = [];

type Props = { locale: string; careersEmail: string };

export function CareersBasalimPage({ locale, careersEmail }: Props) {
  const isAr = locale === "ar";
  const showJobs = JOBS.length > 0;

  return (
    <>
      <BasalimPageHero
        locale={locale}
        titleEn={CAREERS_PAGE.titleEn}
        titleAr={CAREERS_PAGE.titleAr}
        subtitleEn={CAREERS_PAGE.introEn}
        subtitleAr={CAREERS_PAGE.introAr}
      />

      <section className="bg-[#F5F3EE] px-4 py-16 md:px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold text-[#0D1F2D]">
            {isAr ? CAREERS_PAGE.openPositionsAr : CAREERS_PAGE.openPositionsEn}
          </h2>
          <p className="mt-2 text-[#6B7280]">
            {isAr ? CAREERS_PAGE.openPositionsIntroAr : CAREERS_PAGE.openPositionsIntroEn}
          </p>
          {showJobs ? (
            <ul className="mt-8 space-y-4">
              {JOBS.map((job) => (
                <li
                  key={job.titleEn}
                  className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-bold text-[#0D1F2D]">{isAr ? job.titleAr : job.titleEn}</p>
                    <p className="mt-1 text-sm text-[#6B7280]">
                      {isAr ? job.locationAr : job.locationEn} · {isAr ? job.typeAr : job.typeEn}
                    </p>
                  </div>
                  <a
                    href={`mailto:${careersEmail}?subject=${encodeURIComponent(isAr ? job.titleAr : job.titleEn)}`}
                    className="inline-flex justify-center rounded-md bg-[#1A6B5A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#155A4A]"
                  >
                    {isAr ? CAREERS_PAGE.applyAr : CAREERS_PAGE.applyEn}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-[#6B7280]">
              {isAr ? CAREERS_PAGE.noJobsAr : CAREERS_PAGE.noJobsEn}{" "}
              <a href={`mailto:${careersEmail}`} className="font-semibold text-[#1A6B5A]">
                {careersEmail}
              </a>
            </p>
          )}
        </div>
      </section>

      <BasalimCta
        locale={locale}
        titleEn={CAREERS_PAGE.ctaTitleEn}
        titleAr={CAREERS_PAGE.ctaTitleAr}
        buttonEn={CAREERS_PAGE.ctaButtonEn}
        buttonAr={CAREERS_PAGE.ctaButtonAr}
      />
    </>
  );
}
