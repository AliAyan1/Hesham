export type IndustryCard = {
  slug: string;
  icon: string;
  featured?: boolean;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
};

export type IndustryDetail = IndustryCard & {
  bodyEn: string;
  bodyAr: string;
};

export const INDUSTRY_CARDS: IndustryCard[] = [
  {
    slug: "hospitality",
    icon: "hotel",
    featured: true,
    titleEn: "Hospitality and Tourism",
    titleAr: "الضيافة والسياحة",
    descEn: "Talent acquisition and preparation of operational teams and leaders.",
    descAr: "استقطاب الكفاءات وتجهيز الفرق وقيادات التشغيل.",
  },
  {
    slug: "real-estate",
    icon: "building",
    titleEn: "Real Estate and Major Projects",
    titleAr: "العقارات والمشاريع الكبرى",
    descEn: "Workforce planning and organization of project teams.",
    descAr: "تخطيط القوى العاملة وتنظيم فرق المشاريع.",
  },
  {
    slug: "healthcare",
    icon: "health",
    titleEn: "Healthcare and Wellness",
    titleAr: "الرعاية الصحية والعافية",
    descEn: "Recruiting qualified professionals and developing HR functions.",
    descAr: "استقطاب الكفاءات وتطوير إدارة الموارد البشرية.",
  },
  {
    slug: "startups",
    icon: "rocket",
    titleEn: "Startups and SMEs",
    titleAr: "الشركات الناشئة والمتوسطة",
    descEn: "Establishing HR systems to support growth.",
    descAr: "تأسيس أنظمة الموارد البشرية لدعم النمو.",
  },
  {
    slug: "government",
    icon: "landmark",
    titleEn: "Government and Semi-Government",
    titleAr: "القطاع الحكومي وشبه الحكومي",
    descEn: "Organizational development and capability building.",
    descAr: "التطوير التنظيمي وبناء القدرات.",
  },
  {
    slug: "family-business",
    icon: "users",
    titleEn: "Family Businesses",
    titleAr: "الشركات العائلية",
    descEn: "Governance development and leadership succession planning.",
    descAr: "تطوير الحوكمة والتعاقب القيادي.",
  },
];

const detail = (
  card: IndustryCard,
  body: { bodyEn: string; bodyAr: string },
): IndustryDetail => ({ ...card, ...body });

export const INDUSTRY_DETAILS: Record<string, IndustryDetail> = {
  hospitality: detail(INDUSTRY_CARDS[0], {
    bodyEn:
      "Workforce planning, recruitment, and training for hotels, resorts, and tourism projects.",
    bodyAr: "تخطيط وتوظيف وتدريب فرق العمل للفنادق والمنتجعات ومشاريع السياحة.",
  }),
  "real-estate": detail(INDUSTRY_CARDS[1], {
    bodyEn:
      "Workforce planning and organizational structure development for real estate and large-scale projects.",
    bodyAr:
      "تخطيط القوى العاملة وتطوير الهياكل التنظيمية لمشاريع التطوير العقاري والمشاريع الكبيرة.",
  }),
  healthcare: detail(INDUSTRY_CARDS[2], {
    bodyEn:
      "Talent acquisition, HR policy development, and performance management systems for healthcare organizations.",
    bodyAr:
      "استقطاب الكفاءات وتطوير سياسات الموارد البشرية وأنظمة الأداء في المؤسسات الصحية.",
  }),
  startups: detail(INDUSTRY_CARDS[3], {
    bodyEn:
      "HR function setup and recruitment and performance systems that support business growth.",
    bodyAr: "تأسيس إدارات الموارد البشرية وتطوير أنظمة التوظيف والأداء مع نمو الشركات.",
  }),
  government: detail(INDUSTRY_CARDS[4], {
    bodyEn:
      "Organizational development, transformation initiatives, and leadership and workforce capability building.",
    bodyAr: "دعم التطوير التنظيمي وبرامج التحول المؤسسي وبناء القدرات القيادية والوظيفية.",
  }),
  "family-business": detail(INDUSTRY_CARDS[5], {
    bodyEn: "Organizational governance, role clarity, and leadership succession planning.",
    bodyAr: "تطوير الحوكمة التنظيمية، وتوضيح الأدوار، والتخطيط للتعاقب القيادي.",
  }),
};
