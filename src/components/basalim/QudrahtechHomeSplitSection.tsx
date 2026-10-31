import { ChevronLeft, ChevronRight, CircleDot } from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  QUDRAH_PLATFORM_NAME,
  QUDRAH_PLATFORM_NAME_AR,
} from "@/lib/basalim-public";
import { QUDRAHTECH_HOME } from "@/lib/basalim/v2-copy";
import { cn } from "@/lib/cn";

type QudrahtechHomeSplitSectionProps = {
  locale: string;
};

export function QudrahtechHomeSplitSection({ locale }: QudrahtechHomeSplitSectionProps) {
  const isAr = locale === "ar";
  const journey = isAr
    ? ["اكتشف", "قيّم", "طور", "تعلّم", "أرشد", "استعد", "طابق", "احصل على الفرصة"]
    : ["Discover", "Assess", "Develop", "Learn", "Mentor", "Prepare", "Match", "Get Hired"];

  const StepArrow = isAr ? ChevronLeft : ChevronRight;

  return (
    <section className="px-4 py-20 md:px-6 md:py-[80px]">
      <div
        className={cn(
          "mx-auto flex max-w-7xl flex-col overflow-hidden rounded-2xl",
          "min-[769px]:flex-row",
          isAr && "min-[769px]:flex-row-reverse",
        )}
      >
        {/* Left — dark teal (60% on desktop) */}
        <div
          className={cn(
            "bg-[#0D3D2E] px-5 py-8 text-white sm:px-8 sm:py-10 md:px-10 md:py-12 min-[769px]:w-[60%]",
            isAr ? "text-right" : "text-left",
          )}
        >
          <span className="inline-block rounded-[20px] bg-[rgba(201,168,76,0.2)] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[2px] text-[#C9A84C]">
            {isAr ? "مبادرة من باسالم لاستشارات الموارد البشرية" : "An Initiative by Basalim HR Consulting"}
          </span>

          <h2 className="mt-4 text-2xl font-bold leading-[1.2] text-white sm:text-3xl md:text-[36px]">
            {isAr ? QUDRAHTECH_HOME.titleAr : QUDRAHTECH_HOME.titleEn}
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-[1.7] text-white/65">
            {isAr ? QUDRAHTECH_HOME.introAr : QUDRAHTECH_HOME.introEn}
          </p>

          <div
            className={cn(
              "mt-6 flex gap-2 overflow-x-auto pb-2 min-[640px]:flex-wrap min-[640px]:overflow-visible",
              isAr ? "flex-row-reverse justify-end" : "",
            )}
          >
            {journey.map((step, i) => (
              <div
                key={step}
                className={cn(
                  "flex shrink-0 items-start gap-1",
                  isAr ? "flex-row-reverse" : "",
                )}
              >
                <div className="flex w-[4.5rem] flex-col items-center sm:w-[5rem]">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-[13px] font-semibold text-white">
                    {i + 1}
                  </div>
                  <span className="mt-1.5 text-center text-[10px] leading-snug text-white/70">
                    {step}
                  </span>
                </div>
                {i < journey.length - 1 ? (
                  <StepArrow
                    className="mt-2.5 h-3 w-3 shrink-0 text-white/30 max-[639px]:hidden"
                    aria-hidden
                  />
                ) : null}
              </div>
            ))}
          </div>

          <div
            className={cn(
              "mt-7 flex flex-wrap gap-3",
              isAr ? "justify-end" : "justify-start",
            )}
          >
            <Link
              href="/auth/register"
              className="inline-flex min-h-[48px] items-center rounded-lg bg-[#C9A84C] px-6 py-3 text-sm font-bold text-[#0D1F2D] transition-opacity hover:opacity-90"
            >
              {isAr
                ? `انضم إلى ${QUDRAH_PLATFORM_NAME_AR} ←`
                : `Join ${QUDRAH_PLATFORM_NAME} →`}
            </Link>
            <a
              href="#qudrahtech-features"
              className="inline-flex items-center rounded-lg border-[1.5px] border-white/30 bg-transparent px-6 py-3 text-sm text-white transition-colors hover:border-white/50 hover:bg-white/5"
            >
              {isAr ? "اكتشف منصة قدرتك" : "Discover Qudrahtech"}
            </a>
          </div>
        </div>

        {/* Right — cream (40% on desktop) */}
        <div
          id="qudrahtech-features"
          className={cn(
            "bg-[#F5F3EE] px-5 py-8 sm:px-8 sm:py-10 md:px-9 md:py-12 min-[769px]:w-[40%]",
            isAr ? "text-right" : "text-left",
          )}
        >
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1A6B5A]">
            {isAr ? "خدمات المنصة" : "Platform Services"}
          </p>

          <ul className="mt-5 flex flex-col gap-4">
            {(isAr ? QUDRAHTECH_HOME.bulletsAr : QUDRAHTECH_HOME.bulletsEn).map((line) => (
              <li
                key={line}
                className={cn("flex gap-3", isAr ? "flex-row-reverse" : "flex-row")}
              >
                <CircleDot className="mt-0.5 h-4 w-4 shrink-0 text-[#1A6B5A]" aria-hidden />
                <p className="text-sm leading-relaxed text-[#374151]">{line}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
