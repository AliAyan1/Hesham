import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  Brain,
  Briefcase,
  ChartLine,
  Compass,
  FileText,
  Handshake,
  Rocket,
  Sparkles,
  Target,
  Trophy,
  UserRound,
  Users,
  Wrench,
} from "lucide-react";

export type QudratakJourneyStep = {
  icon: LucideIcon;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
};

export const QUDRATAK_JOURNEY: QudratakJourneyStep[] = [
  {
    icon: Compass,
    titleEn: "Discover",
    titleAr: "اكتشف",
    descEn: "Understand your strengths",
    descAr: "اعرف اهتماماتك ونقاط قوتك",
  },
  {
    icon: ChartLine,
    titleEn: "Assess",
    titleAr: "قيّم",
    descEn: "Complete a scientific assessment",
    descAr: "أكمل تقييماً علمياً متخصصاً",
  },
  {
    icon: Rocket,
    titleEn: "Develop",
    titleAr: "طور",
    descEn: "Get a personal development plan",
    descAr: "احصل على خطة تطوير شخصية",
  },
  {
    icon: BookOpen,
    titleEn: "Learn",
    titleAr: "تعلّم",
    descEn: "Access recommended learning",
    descAr: "وصل إلى برامج تعليمية موصى بها",
  },
  {
    icon: Handshake,
    titleEn: "Mentor",
    titleAr: "أرشد",
    descEn: "Connect with mentors & experts",
    descAr: "تواصل مع مرشدين ومتخصصين",
  },
  {
    icon: Wrench,
    titleEn: "Prepare",
    titleAr: "استعد",
    descEn: "Improve your CV & interview skills",
    descAr: "حسّن سيرتك ومهارات المقابلة",
  },
  {
    icon: Target,
    titleEn: "Match",
    titleAr: "طابق",
    descEn: "Find roles that match your profile",
    descAr: "اكتشف الأدوار المناسبة لملفك",
  },
  {
    icon: Trophy,
    titleEn: "Get Hired",
    titleAr: "احصل على الفرصة",
    descEn: "Connect with the right employers",
    descAr: "تواصل مع أصحاب العمل المناسبين",
  },
];

export type QudratakFeature = {
  icon: LucideIcon;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
};

export const QUDRATAK_FEATURES: QudratakFeature[] = [
  {
    icon: Brain,
    titleEn: "Career Personality Assessment",
    titleAr: "تقييم شخصية مهنية",
    descEn: "A scientific assessment that reveals your true potential.",
    descAr: "تقييم علمي يكشف إمكاناتك الحقيقية",
  },
  {
    icon: FileText,
    titleEn: "CV & ATS Tools",
    titleAr: "أدوات السيرة الذاتية",
    descEn: "Professional CVs that pass applicant tracking filters.",
    descAr: "سيرة ذاتية احترافية تجتاز فلاتر التوظيف",
  },
  {
    icon: UserRound,
    titleEn: "Professional Mentoring",
    titleAr: "الإرشاد المهني",
    descEn: "Connect with experts in your field.",
    descAr: "تواصل مع خبراء في مجالك",
  },
  {
    icon: Briefcase,
    titleEn: "Job Opportunities",
    titleAr: "فرص العمل",
    descEn: "Curated roles that fit your profile.",
    descAr: "وظائف منتقاة تناسب ملفك",
  },
  {
    icon: Users,
    titleEn: "Youth Community",
    titleAr: "مجتمع الشباب",
    descEn: "A network of ambitious young professionals like you.",
    descAr: "شبكة من الشباب الطموح مثلك",
  },
  {
    icon: Sparkles,
    titleEn: "Success Stories",
    titleAr: "قصص نجاح",
    descEn: "Learn from those who came before you.",
    descAr: "تعلّم من تجارب من سبقوك",
  },
];

export const QUDRATAK_MENTORS = [
  {
    nameEn: "Sara Al-Harbi",
    nameAr: "سارة الحربي",
    titleEn: "HR Professional",
    titleAr: "متخصصة موارد بشرية",
    expertiseEn: "Talent & Saudization",
    expertiseAr: "المواهب والسعودة",
    rating: 4.9,
  },
  {
    nameEn: "Omar Khalid",
    nameAr: "عمر خالد",
    titleEn: "Career Coach",
    titleAr: "مدرب مهني",
    expertiseEn: "Early-career growth",
    expertiseAr: "نمو المسار المبكر",
    rating: 4.8,
  },
  {
    nameEn: "Lina Mansour",
    nameAr: "لينا منصور",
    titleEn: "Learning Specialist",
    titleAr: "متخصصة تعلم وتطوير",
    expertiseEn: "Skills & assessments",
    expertiseAr: "المهارات والتقييمات",
    rating: 5,
  },
];

export const QUDRATAK_SAMPLE_JOBS = [
  {
    titleEn: "Training Manager",
    titleAr: "مدير تدريب",
    locationEn: "Amman, Jordan",
    locationAr: "عمان، الأردن",
    typeEn: "Full-time",
    typeAr: "دوام كامل",
  },
  {
    titleEn: "HR Coordinator",
    titleAr: "منسق موارد بشرية",
    locationEn: "Riyadh, Saudi Arabia",
    locationAr: "الرياض، المملكة",
    typeEn: "Full-time",
    typeAr: "دوام كامل",
  },
  {
    titleEn: "Finance Manager",
    titleAr: "مدير مالي",
    locationEn: "Jeddah, Saudi Arabia",
    locationAr: "جدة، المملكة",
    typeEn: "Full-time",
    typeAr: "دوام كامل",
  },
  {
    titleEn: "IT Supervisor",
    titleAr: "مشرف تقنية المعلومات",
    locationEn: "Remote",
    locationAr: "عن بُعد",
    typeEn: "Full-time",
    typeAr: "دوام كامل",
  },
];

export type PricingPlanId = "free" | "professional" | "premium" | "mentor";

export type QudratakPricingPlan = {
  id: PricingPlanId;
  nameEn: string;
  nameAr: string;
  priceEn: string;
  priceAr: string;
  featured?: boolean;
  premiumStyle?: boolean;
  mentorStyle?: boolean;
  featuresEn: string[];
  featuresAr: string[];
  excludedEn?: string[];
  excludedAr?: string[];
  ctaEn: string;
  ctaAr: string;
};

export const QUDRATAK_PRICING: QudratakPricingPlan[] = [
  {
    id: "free",
    nameEn: "Free",
    nameAr: "مجاني",
    priceEn: "SAR 0",
    priceAr: "0 ر.س",
    featuresEn: [
      "Create a profile and browse jobs",
      "Build a basic CV",
      "Smart assessment",
    ],
    featuresAr: [
      "إنشاء ملف مهني وتصفح الوظائف",
      "بناء سيرة ذاتية أساسية",
      "التقييم الذكي",
    ],
    ctaEn: "Start for Free",
    ctaAr: "ابدأ مجاناً",
  },
  {
    id: "professional",
    nameEn: "Professional",
    nameAr: "احترافي",
    priceEn: "SAR 99",
    priceAr: "99 ريال",
    featured: true,
    featuresEn: [
      "Everything in Free",
      "ATS-compatible CV creation and improvement",
      "AI-powered video interviews",
      "Smart job matching",
    ],
    featuresAr: [
      "جميع مزايا الباقة المجانية",
      "إنشاء وتحسين السيرة الذاتية لتوافق (ATS)",
      "مقابلات فيديو بالذكاء الاصطناعي",
      "مطابقة الوظائف الذكية",
    ],
    ctaEn: "Get Professional",
    ctaAr: "ابدأ الاحترافي",
  },
  {
    id: "premium",
    nameEn: "Premium",
    nameAr: "بريميوم",
    priceEn: "SAR 299",
    priceAr: "299 ريال",
    premiumStyle: true,
    featuresEn: [
      "Everything in Professional",
      "HR consultations",
      "Five mentoring sessions per month",
      "Priority support",
    ],
    featuresAr: [
      "جميع مزايا الباقة الاحترافية",
      "استشارات في الموارد البشرية",
      "خمس جلسات إرشاد شهرياً",
      "دعم ذو أولوية",
    ],
    ctaEn: "Upgrade to Premium",
    ctaAr: "ترقية بريميوم",
  },
  {
    id: "mentor",
    nameEn: "Career Mentor",
    nameAr: "مرشد مهني",
    priceEn: "Start Earning",
    priceAr: "ابدأ الكسب",
    mentorStyle: true,
    featuresEn: [
      "Set your own session rate",
      "Keep 75% of each session fee",
      "Offer sessions through the platform",
    ],
    featuresAr: [
      "حدد سعر جلساتك",
      "احتفظ بنسبة 75% من قيمة كل جلسة",
      "قدم جلساتك عبر المنصة",
    ],
    ctaEn: "Join as Mentor",
    ctaAr: "انضم كمرشد",
  },
];

/** Qudrahtech marketing copy — Notion V2 (EN + AR). */
export const QUDRATAK_MARKETING = {
  heroIntroEn:
    "Qudrahtech is a career platform serving job seekers and employers. It offers training programs and career guidance to help individuals identify and develop relevant skills and prepare for employment. For employers, its AI assistant (Lara) screens applicants and helps recruitment teams find candidates suited to the role.",
  heroIntroAr:
    "قدرتك منصة مهنية تخدم الباحثين عن عمل وأصحاب العمل، تقدم للأفراد برامج تدريب وإرشاد مهني تساعدهم على تحديد المهارات المطلوبة وتطويرها والاستعداد للتوظيف، وتوفر للشركات مساعدة بالذكاء الاصطناعي من خلال (لارا)، التي تتولى فرز المتقدمين ومساعدة فرق التوظيف على الوصول إلى المرشحين المناسبين.",
  joinCtaEn: "Join Qudrahtech",
  joinCtaAr: "انضم إلى قدرتك",
  whoForTitleEn: "Who Is Qudrahtech For?",
  whoForTitleAr: "لمن صممت قدرتك؟",
  audiences: [
    {
      titleEn: "Job Seekers",
      titleAr: "الباحثون عن عمل",
      descEn:
        "Assess their skills, identify development needs, complete professional profiles, and access training programs and career guidance to prepare for employment.",
      descAr:
        "تقييم مهاراتهم وتحديد ما يحتاج إلى تطوير، ثم استكمال ملفاتهم المهنية والاستفادة من البرامج التدريبية والإرشاد المهني للاستعداد لسوق العمل.",
    },
    {
      titleEn: "Employers",
      titleAr: "أصحاب العمل",
      descEn:
        "Use the AI assistant (Lara) to screen applicants and identify candidates who fit job requirements.",
      descAr:
        "مساعدة بالذكاء الاصطناعي عبر (لارا) لفرز المتقدمين وتحديد المرشحين الأنسب لمتطلبات الوظيفة.",
    },
    {
      titleEn: "Career Mentors",
      titleAr: "المرشدون المهنيون",
      descEn: "Offer career guidance and professional development sessions through the platform.",
      descAr: "تقديم جلسات إرشاد وتطوير مهني عبر المنصة.",
    },
  ],
  platformServicesTitleEn: "Platform Services",
  platformServicesTitleAr: "خدمات المنصة",
  platformServicesEn: [
    "Skills assessment and identification of development needs",
    "Training programs for job seekers",
    "Career guidance and mentoring sessions",
    "AI-powered applicant screening through (Lara)",
    "Identification of suitable candidates for employers",
  ],
  platformServicesAr: [
    "تقييم المهارات وتحديد جوانب التطوير",
    "برامج تدريبية للباحثين عن عمل",
    "جلسات الإرشاد والتوجيه المهني",
    "المساعدة بالذكاء الاصطناعي (لارا) لفرز المتقدمين",
    "الوصول إلى المرشحين المناسبين لاحتياجات أصحاب العمل",
  ],
  jobSeekersTitleEn: "For Job Seekers",
  jobSeekersTitleAr: "للباحثين عن عمل",
  jobSeekersIntroEn:
    "Develop your skills and prepare for employment with tools that help you build a clear professional profile and identify your strengths and development needs.",
  jobSeekersIntroAr:
    "طور مهاراتك واستعد لفرص العمل من خلال أدوات تساعدك على بناء ملف مهني واضح وتحديد نقاط قوتك ومجالات تطويرك.",
  jobSeekersBulletsEn: [
    "Create an Applicant Tracking System (ATS) compatible CV in minutes",
    "Receive a shareable assessment score",
    "Discover jobs that match your strengths",
    "Apply with a clear professional profile",
    "Track applications in one place",
    "Access training programs and career guidance",
  ],
  jobSeekersBulletsAr: [
    "أنشئ سيرة ذاتية متوافقة مع أنظمة تتبع المتقدمين (ATS) خلال دقائق",
    "احصل على درجة تقييم يمكنك مشاركتها",
    "اكتشف وظائف تتناسب مع نقاط قوتك",
    "قدم على الفرص بملف شخصي واضح",
    "تابع طلبات التقديم في مكان واحد",
    "استفد من برامج التدريب والإرشاد المهني",
  ],
  jobSeekersCtaEn: "Get Started",
  jobSeekersCtaAr: "ابدأ الآن",
  employersTitleEn: "For Employers",
  employersTitleAr: "لأصحاب العمل",
  employersIntroEn:
    "Find suitable talent with help from (Lara), the AI assistant that screens applicants and helps assess their fit for job requirements.",
  employersIntroAr:
    "استقطب الكفاءات المناسبة بمساعدة الذكاء الاصطناعي من (لارا)، التي تساعدك على فرز المتقدمين ومراجعة مدى ملاءمتهم للوظائف.",
  employersBulletsEn: [
    "Post jobs with clear requirements",
    "Review applicants and match indicators",
    "Shortlist suitable candidates",
    "Organize job interviews",
    "Reduce time spent on initial screening",
    "Use assessment tools to support hiring decisions",
  ],
  employersBulletsAr: [
    "انشر وظائف بمتطلبات واضحة",
    "راجع المتقدمين ومؤشرات المطابقة",
    "اختصر قائمة المرشحين المناسبين",
    "نظم المقابلات الوظيفية",
    "قلل الوقت المستغرق في الفرز الأولي",
    "استخدم أدوات التقييم لدعم قرارات التوظيف",
  ],
  employersCtaEn: "Post a Job",
  employersCtaAr: "انشر وظيفة",
  pricingIntroEn: "Start for free, then choose the plan that fits your career needs.",
  pricingIntroAr: "ابدأ مجاناً، واختر الباقة التي تناسب احتياجاتك المهنية.",
  getStartedTitleEn: "Get Started with Qudrahtech",
  getStartedTitleAr: "ابدأ مع قدرتك",
  getStartedBodyEn:
    "Develop your skills and prepare for employment through training and career guidance. If you're an employer, use (Lara) to screen applicants and identify suitable candidates.",
  getStartedBodyAr:
    "طور مهاراتك واستعد لسوق العمل من خلال التدريب والإرشاد المهني، وإذا كنت صاحب عمل، استفد من (لارا) لفرز المتقدمين والوصول إلى المرشحين المناسبين.",
  getStartedCtaEn: "Go to the Platform",
  getStartedCtaAr: "الانتقال إلى المنصة",
  mentorsPageTitleEn: "For Career Mentors",
  mentorsPageTitleAr: "للمرشدين المهنيين",
  mentorsHeroEn: "Turn Your Expertise into Income",
  mentorsHeroAr: "حوّل خبرتك إلى دخل",
  mentorsIntroEn:
    "Join hundreds of HR professionals and career mentors on Qudrahtech and help professionals grow through training and career guidance.",
  mentorsIntroAr:
    "انضم إلى مئات خبراء الموارد البشرية ومرشدي المسار المهني على (قدرتك)، وساعد المحترفين على التطور من خلال تدريبهم وإرشادهم.",
  mentorBlocks: [
    {
      titleEn: "Earn from Every Session",
      titleAr: "اكسب من كل جلسة",
      descEn: "Set your session rate from SAR 150 to SAR 750 and keep 75% of each session fee.",
      descAr: "حدد سعرك بين 150 و750 ريالاً للجلسة، واحتفظ بنسبة 75% من قيمة كل جلسة.",
    },
    {
      titleEn: "Share Your Expertise",
      titleAr: "شارك خبرتك",
      descEn: "Help professionals develop and build your reputation on the platform.",
      descAr: "ساعد المحترفين على التطور وبناء سمعتك على المنصة.",
    },
    {
      titleEn: "Work Around Your Schedule",
      titleAr: "اعمل حسب جدولك",
      descEn: "Set your availability and accept sessions that suit you.",
      descAr: "حدد أوقات توفرك، واقبل الجلسات المناسبة لك.",
    },
  ],
} as const;
