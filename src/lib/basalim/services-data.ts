import { SERVICES_HUB_SUMMARIES } from "@/lib/basalim/v2-copy";

export type BilingualLine = { en: string; ar: string };

function hubSummary(slug: string): BilingualLine {
  const s = SERVICES_HUB_SUMMARIES[slug];
  return s ?? { en: "", ar: "" };
}

export type ServiceStat = { valueEn: string; labelEn: string; labelAr: string };

export type ServicePageConfig = {
  slug: string;
  hero: BilingualLine & { subtitleEn?: string; subtitleAr?: string };
  items?: BilingualLine[];
  outcomes?: BilingualLine[];
  processSteps?: BilingualLine[];
  processTagline?: BilingualLine;
  quote?: BilingualLine;
  journeyHeadline?: BilingualLine;
  journeySteps?: BilingualLine[];
  journeyTagline?: BilingualLine;
  numberedSteps?: BilingualLine[];
  positioning?: BilingualLine;
  positioningSub?: BilingualLine;
  stats?: ServiceStat[];
  statCards?: ServiceStat[];
  cta: BilingualLine & { buttonEn: string; buttonAr: string };
};

export const SERVICES_OVERVIEW_CARDS: Array<
  ServicePageConfig & { bullets: BilingualLine[]; icon: string }
> = [
  {
    slug: "organizational-development",
    icon: "building",
    hero: {
      en: "Organizational Development",
      ar: "التطوير التنظيمي",
      subtitleEn: hubSummary("organizational-development").en,
      subtitleAr: hubSummary("organizational-development").ar,
    },
    bullets: [hubSummary("organizational-development")],
    cta: { en: "", ar: "", buttonEn: "Explore Service", buttonAr: "استكشف الخدمة" },
  },
  {
    slug: "talent-acquisition",
    icon: "search",
    hero: {
      en: "Talent Acquisition and Recruitment",
      ar: "التوظيف والاستقطاب",
      subtitleEn: hubSummary("talent-acquisition").en,
      subtitleAr: hubSummary("talent-acquisition").ar,
    },
    bullets: [hubSummary("talent-acquisition")],
    cta: { en: "", ar: "", buttonEn: "Explore Service", buttonAr: "استكشف الخدمة" },
  },
  {
    slug: "learning-development",
    icon: "book",
    hero: {
      en: "Learning and Development",
      ar: "التعلم والتطوير",
      subtitleEn: hubSummary("learning-development").en,
      subtitleAr: hubSummary("learning-development").ar,
    },
    bullets: [hubSummary("learning-development")],
    cta: { en: "", ar: "", buttonEn: "Explore Service", buttonAr: "استكشف الخدمة" },
  },
  {
    slug: "leadership-development",
    icon: "crown",
    hero: {
      en: "Leadership Development",
      ar: "تطوير القيادات",
      subtitleEn: hubSummary("leadership-development").en,
      subtitleAr: hubSummary("leadership-development").ar,
    },
    bullets: [hubSummary("leadership-development")],
    cta: { en: "", ar: "", buttonEn: "Explore Service", buttonAr: "استكشف الخدمة" },
  },
  {
    slug: "hospitality-tourism",
    icon: "hotel",
    hero: {
      en: "Hospitality and Tourism Solutions",
      ar: "حلول الضيافة والسياحة",
      subtitleEn: hubSummary("hospitality-tourism").en,
      subtitleAr: hubSummary("hospitality-tourism").ar,
    },
    bullets: [hubSummary("hospitality-tourism")],
    cta: { en: "", ar: "", buttonEn: "Explore Service", buttonAr: "استكشف الخدمة" },
  },
  {
    slug: "people-function",
    icon: "layers",
    hero: {
      en: "HR Function Setup",
      ar: "تأسيس إدارة الموارد البشرية",
      subtitleEn: hubSummary("people-function").en,
      subtitleAr: hubSummary("people-function").ar,
    },
    bullets: [hubSummary("people-function")],
    cta: { en: "", ar: "", buttonEn: "Explore Service", buttonAr: "استكشف الخدمة" },
  },
  {
    slug: "hr-advisory",
    icon: "briefcase",
    hero: {
      en: "HR Advisory",
      ar: "استشارات الموارد البشرية",
      subtitleEn: hubSummary("hr-advisory").en,
      subtitleAr: hubSummary("hr-advisory").ar,
    },
    bullets: [hubSummary("hr-advisory")],
    cta: { en: "", ar: "", buttonEn: "Explore Service", buttonAr: "استكشف الخدمة" },
  },
];

export const SERVICE_PAGES: Record<string, ServicePageConfig> = {
  "organizational-development": {
    slug: "organizational-development",
    hero: {
      en: "Organizational Development",
      ar: "التطوير التنظيمي",
      subtitleEn:
        "We help companies develop organizational structures, define job responsibilities, and build performance management systems that improve role clarity and connect departmental work with business objectives.",
      subtitleAr:
        "نساعد الشركات على تطوير هياكلها التنظيمية وتحديد مسؤوليات الوظائف وبناء أنظمة إدارة الأداء، بما يعزز وضوح الأدوار ويربط عمل الإدارات بأهداف المؤسسة.",
    },
    items: [
      { en: "Organizational structure design", ar: "تصميم الهياكل التنظيمية" },
      { en: "Workforce planning", ar: "تخطيط احتياجات القوى العاملة" },
      { en: "Job description development", ar: "إعداد الأوصاف الوظيفية" },
      { en: "Competency framework development", ar: "تطوير أطر الكفاءات" },
      { en: "Performance management system design", ar: "تصميم أنظمة إدارة الأداء" },
      { en: "Career paths and succession planning", ar: "إعداد المسارات الوظيفية وخطط التعاقب" },
      { en: "Organizational culture development", ar: "تطوير الثقافة المؤسسية" },
      { en: "Job grading and salary structure design", ar: "تصميم الدرجات الوظيفية وهياكل الرواتب" },
    ],
    outcomes: [
      {
        en: "Clear organizational structures, defined roles and responsibilities, and systems for assessing performance and developing employees to support organized operations and informed management decisions.",
        ar: "هياكل تنظيمية واضحة، وأدوار ومسؤوليات محددة، وأنظمة لقياس الأداء وتطوير الموظفين، تساعد الإدارة على تنظيم العمل واتخاذ القرارات.",
      },
    ],
    cta: {
      en: "Book an Organizational Development Consultation",
      ar: "احجز استشارة في التطوير التنظيمي",
      buttonEn: "Book a Consultation",
      buttonAr: "احجز استشارة",
    },
  },
  "talent-acquisition": {
    slug: "talent-acquisition",
    hero: {
      en: "Talent Acquisition and Recruitment",
      ar: "التوظيف والاستقطاب",
      subtitleEn:
        "We support companies in finding suitable talent, from defining recruitment needs and sourcing candidates to assessment, selection, and appointment.",
      subtitleAr:
        "ندعم الشركات في الوصول إلى الكفاءات المناسبة، من تحديد الاحتياج الوظيفي والبحث عن المرشحين إلى تقييمهم واختيارهم وإتمام إجراءات التعيين.",
    },
    items: [
      { en: "Executive search", ar: "البحث عن القيادات التنفيذية" },
      { en: "Professional and specialist recruitment", ar: "استقطاب الكفاءات المهنية والمتخصصة" },
      { en: "High-volume recruitment", ar: "التوظيف الجماعي" },
      { en: "Saudi talent acquisition", ar: "استقطاب المواهب السعودية" },
      { en: "Candidate assessment", ar: "تقييم المرشحين" },
      { en: "Interview management", ar: "إدارة المقابلات الوظيفية" },
      { en: "Recruitment process outsourcing", ar: "إسناد عمليات التوظيف" },
      { en: "Onboarding support", ar: "دعم التهيئة الوظيفية" },
    ],
    processSteps: [
      { en: "Defining the Need", ar: "تحديد الاحتياج" },
      { en: "Sourcing and Attraction", ar: "البحث والاستقطاب" },
      { en: "Screening and Assessment", ar: "الفرز والتقييم" },
      { en: "Selection and Appointment", ar: "الاختيار والتعيين" },
    ],
    outcomes: [
      {
        en: "Shortlists of qualified candidates, assessments that support comparison and selection, and a structured recruitment process.",
        ar: "قوائم مرشحين مؤهلين، ونتائج تقييم تساعد على المقارنة والاختيار، وإدارة منظمة لمراحل التوظيف.",
      },
    ],
    cta: {
      en: "Discuss Your Recruitment Needs",
      ar: "ناقش احتياجات التوظيف",
      buttonEn: "Book a Consultation",
      buttonAr: "احجز استشارة",
    },
  },
  "learning-development": {
    slug: "learning-development",
    hero: {
      en: "Learning and Development",
      ar: "التعلم والتطوير",
      subtitleEn:
        "We design training and development programs based on job requirements and organizational objectives, helping employees build the skills needed to perform their responsibilities and advance their careers.",
      subtitleAr:
        "نصمم برامج تدريبية وتطويرية تستند إلى متطلبات الوظائف وأهداف المؤسسات، وتساعد الموظفين على اكتساب المهارات اللازمة لأداء مسؤولياتهم والتقدم في مساراتهم المهنية.",
    },
    items: [
      { en: "Training needs analysis", ar: "تحليل الاحتياجات التدريبية" },
      { en: "Training plan development", ar: "إعداد الخطط التدريبية" },
      { en: "Specialized learning programs", ar: "تصميم برامج التدريب المتخصصة" },
      { en: "Management and supervisory skills development", ar: "تطوير مهارات الإدارة والإشراف" },
      { en: "Graduate development programs", ar: "برامج تطوير الخريجين" },
      { en: "Career coaching and mentoring", ar: "الإرشاد والتوجيه المهني" },
      { en: "Hospitality and service training", ar: "برامج التدريب في الضيافة والخدمة" },
      { en: "Corporate academy setup", ar: "تأسيس الأكاديميات المؤسسية" },
    ],
    outcomes: [
      {
        en: "Training plans and development programs aligned with business needs, together with tools for assessing skill acquisition and on-the-job application.",
        ar: "خطط تدريبية وبرامج تطوير مرتبطة باحتياجات العمل، وأدوات لتقييم اكتساب المهارات ومتابعة تطبيقها.",
      },
    ],
    cta: {
      en: "Discuss Training and Development",
      ar: "استشرنا في التدريب والتطوير",
      buttonEn: "Book a Consultation",
      buttonAr: "احجز استشارة",
    },
  },
  "leadership-development": {
    slug: "leadership-development",
    hero: {
      en: "Leadership Development",
      ar: "تطوير القيادات",
      subtitleEn:
        "We develop current and future leaders and strengthen managers' capabilities in team leadership, performance management, and decision-making to address organizational needs at different stages of growth.",
      subtitleAr:
        "نعمل على إعداد القيادات الحالية والمستقبلية، وتطوير مهارات المديرين في قيادة الفرق وإدارة الأداء واتخاذ القرارات، بما يلبي احتياجات المؤسسة في مراحل نموها المختلفة.",
    },
    items: [
      { en: "Emerging leader programs", ar: "إعداد القيادات الناشئة" },
      { en: "New manager development", ar: "تطوير المديرين الجدد" },
      { en: "Executive leadership programs", ar: "برامج القيادة التنفيذية" },
      { en: "Leadership competency assessment", ar: "تقييم الكفاءات القيادية" },
      { en: "Future leader preparation", ar: "إعداد قادة المستقبل" },
      { en: "Executive coaching and mentoring", ar: "الإرشاد والتدريب التنفيذي" },
      { en: "Leadership succession planning", ar: "تطوير خطط التعاقب القيادي" },
    ],
    outcomes: [
      {
        en: "Leadership development programs and plans, competency assessments, and pathways for preparing employees for future leadership roles.",
        ar: "برامج وخطط تطوير قيادي، وتقييمات للكفاءات، ومسارات لإعداد الموظفين المرشحين للمناصب القيادية.",
      },
    ],
    cta: {
      en: "Discuss Your Leadership Needs",
      ar: "ناقش احتياجات القيادة",
      buttonEn: "Book a Consultation",
      buttonAr: "احجز استشارة",
    },
  },
  "hospitality-tourism": {
    slug: "hospitality-tourism",
    hero: {
      en: "Hospitality and Tourism HR Solutions",
      ar: "حلول الموارد البشرية للضيافة والسياحة",
      subtitleEn:
        "We provide specialized services for hotels, resorts, and tourism developments, including workforce planning, high-volume recruitment, training, and team preparation before opening and during operations.",
      subtitleAr:
        "نقدم خدمات متخصصة لمشاريع الفنادق والمنتجعات والسياحة، تشمل تخطيط القوى العاملة، والتوظيف الجماعي، والتدريب، وتجهيز فرق العمل قبل الافتتاح والتشغيل.",
    },
    items: [
      { en: "Pre-opening workforce planning", ar: "تخطيط القوى العاملة قبل الافتتاح" },
      { en: "Operational leadership recruitment", ar: "استقطاب القيادات التشغيلية" },
      { en: "Saudization strategy development", ar: "تطوير استراتيجيات السعودة" },
      { en: "Service standards training", ar: "تدريب الموظفين على معايير الخدمة" },
      { en: "Supervisory leadership preparation", ar: "إعداد القيادات الإشرافية" },
      { en: "Operational readiness support", ar: "دعم الجاهزية التشغيلية" },
      { en: "Organizational structure preparation", ar: "إعداد الهياكل التنظيمية" },
    ],
    outcomes: [
      {
        en: "Recruitment plans aligned with project stages, organizational structures for operational teams, and training programs to prepare employees before opening.",
        ar: "خطط توظيف متوافقة مع مراحل المشروع، وهياكل تنظيمية للفرق التشغيلية، وبرامج تدريب وتجهيز للموظفين قبل الافتتاح.",
      },
    ],
    cta: {
      en: "Discuss Your Hospitality Project",
      ar: "ناقش احتياجات مشروع الضيافة",
      buttonEn: "Book a Consultation",
      buttonAr: "احجز استشارة",
    },
  },
  "people-function": {
    slug: "people-function",
    hero: {
      en: "HR Function Setup",
      ar: "تأسيس إدارة الموارد البشرية",
      subtitleEn:
        "We help companies establish HR departments with clearly defined responsibilities, from policies and procedures to recruitment, performance, and development systems, tailored to organizational size and needs.",
      subtitleAr:
        "نساعد الشركات على تأسيس إدارات موارد بشرية واضحة المسؤوليات، من إعداد السياسات والإجراءات إلى تصميم أنظمة التوظيف والأداء والتطوير، بما يتناسب مع حجم المؤسسة واحتياجاتها.",
    },
    items: [
      { en: "HR department structure design", ar: "تحديد هيكل إدارة الموارد البشرية" },
      { en: "Policies and employee handbooks", ar: "إعداد السياسات وأدلة الموظفين" },
      { en: "Recruitment and onboarding processes", ar: "تطوير إجراءات التوظيف والتهيئة" },
      { en: "Performance management systems", ar: "إنشاء أنظمة إدارة الأداء" },
      { en: "Career path design", ar: "تصميم المسارات الوظيفية" },
      { en: "Compensation and benefits frameworks", ar: "تطوير أنظمة التعويضات والمزايا" },
      { en: "HR reporting and metrics", ar: "إعداد تقارير ومؤشرات الموارد البشرية" },
      { en: "Internal process governance", ar: "حوكمة العمليات الداخلية" },
    ],
    outcomes: [
      {
        en: "An HR function with defined responsibilities, documented policies and procedures, and systems for managing employees and HR operations.",
        ar: "إدارة موارد بشرية محددة الأدوار، وسياسات وإجراءات موثقة، وأنظمة تدعم متابعة الموظفين وإدارة شؤونهم.",
      },
    ],
    cta: {
      en: "Start Building Your HR Function",
      ar: "ابدأ بتأسيس إدارة الموارد البشرية",
      buttonEn: "Book a Consultation",
      buttonAr: "احجز استشارة",
    },
  },
  "hr-advisory": {
    slug: "hr-advisory",
    hero: {
      en: "HR Advisory",
      ar: "استشارات الموارد البشرية",
      subtitleEn:
        "We provide specialized advisory services to help companies improve HR strategies, review policies, strengthen governance, and comply with Saudi labor regulations.",
      subtitleAr:
        "نقدم الاستشارات المتخصصة لمساعدة الشركات على تطوير استراتيجيات الموارد البشرية، ومراجعة السياسات، وتحسين الحوكمة والامتثال لمتطلبات نظام العمل السعودي.",
    },
    items: [
      { en: "HR strategy development", ar: "إعداد استراتيجيات الموارد البشرية" },
      { en: "Employee policy and procedure reviews", ar: "مراجعة سياسات وإجراءات الموظفين" },
      { en: "HR governance development", ar: "تطوير حوكمة الموارد البشرية" },
      { en: "Saudi labor law compliance advisory", ar: "استشارات الامتثال لنظام العمل" },
      { en: "Saudization advisory", ar: "استشارات السعودة" },
      { en: "Compensation and benefits design", ar: "تصميم التعويضات والمزايا" },
      { en: "HR system reviews", ar: "مراجعة أنظمة الموارد البشرية" },
      { en: "Fractional HR leadership services", ar: "خدمات مدير موارد بشرية جزئي" },
    ],
    outcomes: [
      {
        en: "Recommendations, policies, and action plans that help management address HR challenges, improve organizational practices, and meet relevant requirements.",
        ar: "توصيات وسياسات وخطط عمل تساعد الإدارة على معالجة تحديات الموارد البشرية وتحسين تنظيمها والالتزام بمتطلباتها.",
      },
    ],
    cta: {
      en: "Book an HR Consultation",
      ar: "احجز استشارة موارد بشرية",
      buttonEn: "Book a Consultation",
      buttonAr: "احجز استشارة",
    },
  },
};
