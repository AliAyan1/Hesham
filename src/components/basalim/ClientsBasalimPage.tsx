import { BasalimPageHero } from "@/components/basalim/BasalimPageHero";
import { BasalimCta } from "@/components/basalim/BasalimCta";
import { BasalimStatsRow } from "@/components/basalim/BasalimStatsRow";

const LOGOS = ["AMARA", "TIME", "CLINIQUE LA PRAIRIE", "wirgan"];

const STORIES = [
  {
    titleEn: "Preparing the Workforce for a Luxury Resort",
    titleAr: "تجهيز القوى العاملة لمنتجع فاخر",
    challengeEn: "Building and preparing a new hospitality team before operations began.",
    challengeAr: "تأسيس فريق عمل لمشروع ضيافة جديد وتجهيزه قبل التشغيل.",
    contributionEn: "Workforce planning, recruitment, and training and onboarding support.",
    contributionAr: "تخطيط احتياجات الموارد البشرية، واستقطاب الموظفين، ودعم التدريب والتهيئة.",
    resultEn:
      "More than 280 employees recruited and trained within six months, according to the published project figures.",
    resultAr: "توظيف وتدريب أكثر من 280 موظف خلال ستة أشهر، بحسب بيانات المشروع المنشورة.",
  },
  {
    titleEn: "Improving Recruitment for a Food and Beverage Company",
    titleAr: "تطوير التوظيف لشركة أغذية ومشروبات",
    challengeEn: "Managing recruitment demands during business expansion.",
    challengeAr: "إدارة احتياجات التوظيف الناتجة عن التوسع.",
    contributionEn: "Developing sourcing, screening, and assessment processes.",
    contributionAr: "تطوير عمليات الاستقطاب وفرز المرشحين والتقييم.",
    resultEn:
      "More than 2,000 candidate applications processed, with a reported first-year employee retention rate of 90%.",
    resultAr:
      "معالجة طلبات أكثر من 2,000 مرشح، وتحقيق معدل احتفاظ بالموظفين قدره 90% خلال السنة الأولى، بحسب البيانات المنشورة.",
  },
  {
    titleEn: "Establishing HR for a Saudi Technology Company",
    titleAr: "تأسيس الموارد البشرية لشركة تقنية سعودية",
    challengeEn: "Creating an HR function capable of supporting growth.",
    challengeAr: "الحاجة إلى بناء وظيفة موارد بشرية تدعم توسع الشركة.",
    contributionEn: "Developing policies, procedures, and employee management systems.",
    contributionAr: "تطوير السياسات والإجراءات وأنظمة إدارة الموظفين.",
    resultEn:
      "An HR function established within three months, according to the published project account.",
    resultAr: "تأسيس منظومة الموارد البشرية خلال ثلاثة أشهر، بحسب بيانات المشروع المنشورة.",
  },
];

type Props = { locale: string };

export function ClientsBasalimPage({ locale }: Props) {
  const isAr = locale === "ar";

  const stats = [
    { valueEn: "2,000+", labelEn: "People hired", labelAr: "موظف تم تعيينه" },
    { valueEn: "90%", labelEn: "Client satisfaction", labelAr: "رضا العملاء" },
    { valueEn: "4", labelEn: "Pre-openings", labelAr: "افتتاحات مسبقة" },
    { valueEn: "10+", labelEn: "Long-term relationships", labelAr: "علاقات طويلة الأمد" },
  ];

  return (
    <>
      <BasalimPageHero
        locale={locale}
        titleEn="Our Clients"
        titleAr="عملاؤنا"
        subtitleEn="We have worked with organizations across different sectors on recruitment, HR development, operational readiness, and team-building projects."
        subtitleAr="عملنا مع مؤسسات في قطاعات متنوعة على مشاريع تتعلق بالتوظيف وتطوير الموارد البشرية والجاهزية التشغيلية وبناء فرق العمل."
      />

      <section className="border-b border-gray-100 bg-white py-12">
        <p className="text-center text-sm font-semibold text-[#6B7280]">
          {isAr ? "شركات عملنا معها" : "Organizations We Have Worked With"}
        </p>
        <div className="mx-auto mt-8 flex max-w-5xl flex-wrap items-center justify-center gap-10 px-4 opacity-70 grayscale">
          {LOGOS.map((name) => (
            <span key={name} className="text-sm font-bold tracking-wide text-gray-500">
              {name}
            </span>
          ))}
        </div>
      </section>

      <section className="bg-[#0D1F2D] px-4 py-16 text-white md:px-6">
        <blockquote className="mx-auto max-w-3xl text-center text-xl font-medium leading-relaxed md:text-2xl">
          {isAr
            ? "قدّمت باسالم دوراً محورياً في بناء فريقنا وثقافتنا منذ اليوم الأول."
            : "Basalim HR Consulting played a key role in building our team and culture from day one."}
        </blockquote>
        <p className="mt-6 text-center text-sm text-white/70">
          {isAr
            ? "— المدير العام، منتجع فاخر، المملكة"
            : "— General Manager, Luxury Resort, KSA"}
        </p>
      </section>

      <BasalimStatsRow locale={locale} stats={stats} />

      <section className="bg-white px-4 py-16 md:px-6">
        <h2 className="mx-auto max-w-7xl text-2xl font-bold text-[#0D1F2D]">
          {isAr ? "قصص النجاح" : "Success Stories"}
        </h2>
        <p className="mx-auto mt-2 max-w-7xl text-[#6B7280]">
          {isAr
            ? "نماذج من المشاريع التي ساهمنا فيها، والتحديات التي عملنا مع عملائنا على معالجتها."
            : "Examples of projects we have contributed to and the challenges we helped clients address."}
        </p>
        <div className="mx-auto mt-10 grid max-w-7xl gap-8 md:grid-cols-3">
          {STORIES.map((s) => (
            <article key={s.titleEn} className="rounded-xl border border-gray-100 p-6 shadow-sm">
              <h3 className="font-bold text-[#1A6B5A]">{isAr ? s.titleAr : s.titleEn}</h3>
              <p className="mt-4 text-sm font-semibold text-[#0D1F2D]">
                {isAr ? "التحدي" : "Challenge"}
              </p>
              <p className="mt-1 text-sm text-[#6B7280]">
                {isAr ? s.challengeAr : s.challengeEn}
              </p>
              <p className="mt-4 text-sm font-semibold text-[#0D1F2D]">
                {isAr ? "مساهمتنا" : "Our Contribution"}
              </p>
              <p className="mt-1 text-sm text-[#6B7280]">
                {isAr ? s.contributionAr : s.contributionEn}
              </p>
              <p className="mt-4 text-sm font-semibold text-[#0D1F2D]">
                {isAr ? "النتيجة" : "Result"}
              </p>
              <p className="mt-1 text-sm text-[#6B7280]">{isAr ? s.resultAr : s.resultEn}</p>
            </article>
          ))}
        </div>
      </section>

      <BasalimCta
        locale={locale}
        titleEn="Discuss Your Project with Us"
        titleAr="ناقش مشروعك معنا"
        subtitleEn="Share your company's needs and we will discuss the appropriate scope of services."
        subtitleAr="شاركنا احتياجات شركتك، وسنبحث معك نطاق الخدمات المناسبة."
        buttonEn="Book a Consultation"
        buttonAr="احجز استشارة"
      />
    </>
  );
}
