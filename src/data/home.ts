import type { L10n } from '@/composables/useLocalized'

/**
 * Home-page content for both doors. Illustrative copy written for the demo; campaign periods,
 * news items and review dates are placeholders until the content inventory is migrated.
 */

/** The engraved plate every block carries: institution · kind · status. */
export type Plate = [string, L10n, L10n]

export interface CourseBlock {
  id: string
  title: L10n
  text: L10n
  path: string
  cta: L10n
  plate: Plate
  /** `sun` marks a giving or care action; `pink`/`gold` are campaign accents. */
  tone?: 'sun' | 'pink' | 'gold'
  /** A longer block lists what sits inside it. */
  points?: L10n[]
  /** A short block keeps only its name, action and plate. */
  compact?: boolean
}

export interface Plaque {
  title: L10n
  text: L10n
}

/* ── KHCF · khcf.jo ─────────────────────────────────────────────────────── */

export const khcfHero = {
  word: { ar: 'عطاء', en: 'Give' },
  lede: {
    ar: 'مؤسسة أهلية غير ربحية تجمع التبرعات، وتدير تأمين رعاية مرضى السرطان CCI، وتقود حملات التوعية، دعماً لرسالة مركز الحسين للسرطان.',
    en: 'A non-profit foundation that raises funds, runs Cancer Care Insurance (CCI) and leads awareness campaigns in support of King Hussein Cancer Center.',
  },
  cci: {
    title: { ar: 'تأمين CCI', en: 'CCI cover' },
    text: {
      ar: 'تأمين علاج السرطان لك ولعائلتك. اشترك أو جدّد خلال دقائق، والسعر يصلك من النظام المالي للمؤسسة مباشرة.',
      en: 'Cancer treatment cover for you and your family. Join or renew in minutes, priced directly by the Foundation’s finance system.',
    },
    quote: { ar: 'احسب اشتراكك', en: 'Get your price' },
    renew: { ar: 'جدّد اشتراكك', en: 'Renew' },
    plate: ['KHCF', { ar: 'تأمين', en: 'Insurance' }, { ar: 'السعر من ERP', en: 'Priced by ERP' }] as Plate,
  },
  donatePlate: ['KHCF', { ar: 'تبرّع', en: 'Donation' }, { ar: 'إيصال رسمي من ERP', en: 'ERP receipt' }] as Plate,
}

/** The KHCF door as it appears beside the Center's home. */
export const khcfPier = {
  text: {
    ar: 'تبرّع لعلاج المرضى، أو اشترك في تأمين CCI لك ولعائلتك.',
    en: 'Give towards patients’ treatment, or get CCI cover for your family.',
  },
  donate: { ar: 'تبرّع', en: 'Donate' },
  cci: { ar: 'تأمين CCI', en: 'CCI cover' },
  plate: ['KHCF', { ar: 'مؤسسة', en: 'Foundation' }, { ar: 'تبرّع وتأمين', en: 'Giving · cover' }] as Plate,
}

export const campaignsPlaque: Plaque = {
  title: { ar: 'حملات مفتوحة', en: 'Open campaigns' },
  text: {
    ar: 'لكل حملة صفحتها ورابطها، ويبقى تبرعك مرتبطاً بها حتى الإيصال.',
    en: 'Each campaign has its own page and link, and your gift stays tied to it through to the receipt.',
  },
}

export const campaigns: CourseBlock[] = [
  {
    id: 'zakat',
    title: { ar: 'زكاتك علاج', en: 'Zakat that treats' },
    text: {
      ar: 'احسب زكاتك وادفعها بأمان، فتُصرف على علاج المرضى المستحقين.',
      en: 'Calculate your Zakat and pay it securely; it funds treatment for eligible patients.',
    },
    path: 'c/zakat',
    cta: { ar: 'احسب وادفع زكاتك', en: 'Calculate and pay' },
    plate: ['KHCF', { ar: 'زكاة', en: 'Zakat' }, { ar: 'طوال العام', en: 'All year' }],
    tone: 'sun',
  },
  {
    id: 'jbcp',
    title: { ar: 'افحصي مبكراً', en: 'Get screened early' },
    text: {
      ar: 'البرنامج الأردني لسرطان الثدي: مواعيد الماموغرام، والفحص الذاتي، وقصص الناجيات.',
      en: 'Jordan Breast Cancer Program: mammogram appointments, self-examination and survivors’ stories.',
    },
    path: 'jbcp',
    cta: { ar: 'اعرفي المزيد', en: 'Learn more' },
    plate: ['JBCP', { ar: 'توعية', en: 'Awareness' }, { ar: 'أكتوبر الوردي', en: 'Pink October' }],
    tone: 'pink',
  },
  {
    id: 'children',
    title: { ar: 'لأطفالنا', en: 'For our children' },
    text: {
      ar: 'تبرعك يغطي علاج الأطفال المصابين بالسرطان ومتابعتهم بعد العلاج.',
      en: 'Your gift covers treatment and follow-up for children with cancer.',
    },
    path: 'c/children',
    cta: { ar: 'تبرّع للأطفال', en: 'Give for children' },
    plate: ['KHCF', { ar: 'حملة', en: 'Campaign' }, { ar: 'سبتمبر الذهبي', en: 'Gold September' }],
    tone: 'gold',
  },
]

export const cciPlaque: Plaque = {
  title: { ar: 'تأمين CCI في ثلاث خطوات', en: 'CCI cover in three steps' },
  text: {
    ar: 'من الموقع أو التطبيق أو عبر مندوب معتمد: الخطوات نفسها، والحساب نفسه في النظام المالي للمؤسسة.',
    en: 'On the web, in the app or with an authorised agent: the same steps, and the same calculation in the Foundation’s finance system.',
  },
}

export const cciAction = {
  title: { ar: 'اشتراكك في دقائق', en: 'Covered in minutes' },
  text: {
    ar: 'السعر النهائي يصدر من نظام ERP للمؤسسة، ولا يُعدّ الطلب المعلّق إيصالاً حتى يتأكد الدفع.',
    en: 'The final price is issued by the Foundation’s ERP, and a pending request is never a receipt until payment is confirmed.',
  },
  corporate: { ar: 'اشتراكات الشركات والمجموعات', en: 'Company and group cover' },
  plate: ['KHCF', { ar: 'CCI', en: 'CCI' }, { ar: 'تفعيل بعد تأكيد الدفع', en: 'Active on confirmation' }] as Plate,
}

export const cciSteps: { title: L10n; text: L10n }[] = [
  {
    title: { ar: 'احسب السعر', en: 'Get your price' },
    text: {
      ar: 'أدخل الأعمار وعدد أفراد الأسرة، فيصلك السعر من نظام ERP مباشرة، دون أي حساب في المتصفح.',
      en: 'Enter ages and family size; the price comes from the ERP itself, never calculated in the browser.',
    },
  },
  {
    title: { ar: 'ادفع كما يناسبك', en: 'Pay your way' },
    text: {
      ar: 'بطاقة، أو eFAWATEERCOM، أو CliQ، أو نقداً مع مندوب معتمد.',
      en: 'Card, eFAWATEERCOM, CliQ, or cash with an authorised agent.',
    },
  },
  {
    title: { ar: 'تفعيل وإيصال رسمي', en: 'Active, with a receipt' },
    text: {
      ar: 'بعد تأكيد الدفع يُفعَّل اشتراكك، وتصلك البطاقة الرقمية والإيصال الرسمي.',
      en: 'Once payment is confirmed your cover is active, with a digital card and an official receipt.',
    },
  },
]

export const involvedPlaque: Plaque = {
  title: { ar: 'شارك معنا', en: 'Get involved' },
  text: {
    ar: 'وقتك وخبرتك وقصتك جزء من العطاء أيضاً.',
    en: 'Your time, skills and story are giving too.',
  },
}

export const involved: CourseBlock[] = [
  {
    id: 'volunteer',
    title: { ar: 'تطوّع', en: 'Volunteer' },
    text: {
      ar: 'انضم إلى فرق المتطوعين في الفعاليات والحملات وأقسام المؤسسة.',
      en: 'Join volunteer teams at events, on campaigns and across the Foundation.',
    },
    path: 'get-involved/volunteer',
    cta: { ar: 'سجّل متطوعاً', en: 'Sign up' },
    points: [
      { ar: 'الفعاليات والأيام الرياضية', en: 'Events and sports days' },
      { ar: 'حملات التوعية في المحافظات', en: 'Awareness campaigns across the governorates' },
      { ar: 'أقسام المؤسسة ومكاتبها', en: 'Foundation departments and offices' },
    ],
    plate: ['KHCF', { ar: 'تطوّع', en: 'Volunteering' }, { ar: 'التسجيل مفتوح', en: 'Open' }],
  },
  {
    id: 'siwar',
    title: { ar: 'سِوار للناجين', en: 'SIWAR survivors' },
    text: {
      ar: 'مجتمع للناجين من السرطان وعائلاتهم: لقاءات ودعم وقصص ملهمة.',
      en: 'A community for cancer survivors and their families: meet-ups, support and stories.',
    },
    path: 'get-involved/siwar',
    cta: { ar: 'انضم إلى سِوار', en: 'Join SIWAR' },
    plate: ['KHCF', { ar: 'مجتمع', en: 'Community' }, { ar: 'للناجين', en: 'Survivors' }],
  },
  {
    id: 'fundraise',
    title: { ar: 'اجمع التبرعات', en: 'Fundraise' },
    text: {
      ar: 'أنشئ صفحة جمع تبرعات باسمك لمناسبة أو تحدٍّ رياضي.',
      en: 'Start a fundraising page in your name for an occasion or a sports challenge.',
    },
    path: 'get-involved/fundraise',
    cta: { ar: 'ابدأ صفحتك', en: 'Start a page' },
    compact: true,
    plate: ['KHCF', { ar: 'جمع تبرعات', en: 'Fundraising' }, { ar: 'صفحة شخصية', en: 'Personal page' }],
  },
  {
    id: 'corporate',
    title: { ar: 'الشركات', en: 'Companies' },
    text: {
      ar: 'شراكات ورعايات، واشتراكات CCI جماعية للموظفين.',
      en: 'Partnerships, sponsorships and group CCI cover for employees.',
    },
    path: 'get-involved/corporate',
    cta: { ar: 'تواصل مع الفريق', en: 'Talk to the team' },
    plate: ['KHCF', { ar: 'شراكات', en: 'Partnerships' }, { ar: 'فريق مختص', en: 'Dedicated team' }],
  },
]

export const newsPlaque: Plaque = {
  title: { ar: 'أخبار المؤسسة', en: 'Foundation news' },
  text: { ar: 'من الحملات والفعاليات وبرامج التوعية.', en: 'From campaigns, events and awareness programmes.' },
}

export const news: { id: string; date: string; title: L10n; kind: L10n; path: string }[] = [
  {
    id: 'volunteer-day',
    date: '2026-12-05',
    title: { ar: 'متطوعو المؤسسة يحتفون باليوم العالمي للتطوع', en: 'Foundation volunteers mark International Volunteer Day' },
    kind: { ar: 'فعالية', en: 'Event' },
    path: 'news/volunteer-day',
  },
  {
    id: 'cci-faq',
    date: '2026-11-24',
    title: { ar: 'كيف يعمل تأمين CCI؟ أسئلة وأجوبة', en: 'How does CCI cover work? Questions and answers' },
    kind: { ar: 'دليل', en: 'Guide' },
    path: 'news/cci-faq',
  },
  {
    id: 'pink-october',
    date: '2026-10-31',
    title: { ar: 'ختام حملة أكتوبر الوردي في المحافظات', en: 'Pink October closes across the governorates' },
    kind: { ar: 'توعية', en: 'Awareness' },
    path: 'news/pink-october',
  },
]

/* ── KHCC · khcc.jo ─────────────────────────────────────────────────────── */

export const khccHero = {
  word: { ar: 'رعاية', en: 'Care' },
  lede: {
    ar: 'المركز الوحيد المستقل والشامل لعلاج السرطان والمعتمد دولياً في الشرق الأوسط: علاج للبالغين والأطفال، وبحث علمي، وتعليم طبي.',
    en: 'The only comprehensive, internationally accredited, stand-alone cancer center in the Middle East: care for adults and children, research and medical education.',
  },
  doctorPlate: ['KHCC', { ar: 'أطباء', en: 'Doctors' }, { ar: 'ملفات تجريبية', en: 'Demo profiles' }] as Plate,
  portal: {
    title: { ar: 'بوابة المريض', en: 'Patient portal' },
    text: {
      ar: 'نتائجك ومواعيدك ورسائلك تبقى في بوابة My KHCC الحالية؛ ننقلك إليها بأمان.',
      en: 'Your results, appointments and messages stay in the existing My KHCC portal; we take you there safely.',
    },
    cta: { ar: 'افتح My KHCC', en: 'Open My KHCC' },
    plate: ['KHCC', { ar: 'بوابة', en: 'Portal' }, { ar: 'تحويل آمن', en: 'Secure handoff' }] as Plate,
  },
}

/** The KHCC door as it appears beside the Foundation's home. */
export const khccPier = {
  text: {
    ar: 'ابحث عن طبيب بالاسم أو التخصص، أو تعرّف إلى خدمات المركز.',
    en: 'Find a doctor by name or specialty, or explore the Center’s services.',
  },
  plate: ['KHCC', { ar: 'مستشفى', en: 'Hospital' }, { ar: 'عمّان', en: 'Amman' }] as Plate,
}

export const specialties: { id: string; name: L10n }[] = [
  { id: 'adult', name: { ar: 'أورام البالغين', en: 'Adult oncology' } },
  { id: 'pediatric', name: { ar: 'أورام الأطفال', en: 'Paediatric oncology' } },
  { id: 'bmt', name: { ar: 'أمراض الدم وزراعة النخاع', en: 'Haematology & BMT' } },
  { id: 'surgery', name: { ar: 'جراحة الأورام', en: 'Surgical oncology' } },
  { id: 'radiation', name: { ar: 'العلاج الإشعاعي', en: 'Radiation oncology' } },
  { id: 'imaging', name: { ar: 'الأشعة والطب النووي', en: 'Imaging & nuclear medicine' } },
]

export const servicesPlaque: Plaque = {
  title: { ar: 'الخدمات السريرية', en: 'Clinical services' },
  text: {
    ar: 'فرق متعددة التخصصات حول كل مريض، وصفحة لكل خدمة تحمل تاريخ آخر مراجعة طبية واسم المسؤول عنها.',
    en: 'Multidisciplinary teams around every patient, and a page for each service showing its last clinical review and owner.',
  },
}

export const services: CourseBlock[] = [
  {
    id: 'adult',
    title: specialties[0].name,
    text: {
      ar: 'تشخيص الأورام الصلبة وعلاجها بخطة تضعها فرق متعددة التخصصات.',
      en: 'Diagnosis and treatment of solid tumours, planned by multidisciplinary teams.',
    },
    path: 'khcc/services/adult',
    cta: { ar: 'عن الخدمة', en: 'About the service' },
    points: [
      { ar: 'برنامج أورام الثدي', en: 'Breast cancer programme' },
      { ar: 'أورام الجهاز الهضمي', en: 'Gastrointestinal cancers' },
      { ar: 'أورام الرئة والصدر', en: 'Lung and thoracic cancers' },
      { ar: 'أورام الرأس والعنق', en: 'Head and neck cancers' },
    ],
    plate: ['KHCC', { ar: 'خدمة', en: 'Service' }, { ar: 'آخر مراجعة 11/2026', en: 'Reviewed 11/2026' }],
  },
  {
    id: 'pediatric',
    title: specialties[1].name,
    text: {
      ar: 'رعاية متكاملة للأطفال واليافعين وعائلاتهم طوال رحلة العلاج.',
      en: 'Complete care for children, teenagers and their families throughout treatment.',
    },
    path: 'khcc/services/pediatric',
    cta: { ar: 'عن الخدمة', en: 'About the service' },
    plate: ['KHCC', { ar: 'خدمة', en: 'Service' }, { ar: 'آخر مراجعة 10/2026', en: 'Reviewed 10/2026' }],
  },
  {
    id: 'bmt',
    title: specialties[2].name,
    text: {
      ar: 'علاج سرطانات الدم، وبرنامج زراعة الخلايا الجذعية.',
      en: 'Treatment of blood cancers, and the stem-cell transplant programme.',
    },
    path: 'khcc/services/bmt',
    cta: { ar: 'عن الخدمة', en: 'About the service' },
    compact: true,
    plate: ['KHCC', { ar: 'خدمة', en: 'Service' }, { ar: 'آخر مراجعة 11/2026', en: 'Reviewed 11/2026' }],
  },
  {
    id: 'surgery',
    title: specialties[3].name,
    text: {
      ar: 'جراحات دقيقة وطفيفة التوغل ضمن خطة العلاج لكل مريض.',
      en: 'Precise and minimally invasive surgery within each patient’s plan.',
    },
    path: 'khcc/services/surgery',
    cta: { ar: 'عن الخدمة', en: 'About the service' },
    plate: ['KHCC', { ar: 'خدمة', en: 'Service' }, { ar: 'آخر مراجعة 09/2026', en: 'Reviewed 09/2026' }],
  },
  {
    id: 'radiation',
    title: specialties[4].name,
    text: {
      ar: 'علاج إشعاعي موجّه يُخطَّط لكل مريض على حدة.',
      en: 'Targeted radiotherapy, planned for each patient individually.',
    },
    path: 'khcc/services/radiation',
    cta: { ar: 'عن الخدمة', en: 'About the service' },
    compact: true,
    plate: ['KHCC', { ar: 'خدمة', en: 'Service' }, { ar: 'آخر مراجعة 10/2026', en: 'Reviewed 10/2026' }],
  },
]

export const patientsPlaque: Plaque = {
  title: { ar: 'للمرضى والزوّار', en: 'Patients and visitors' },
  text: {
    ar: 'كل ما تحتاجه قبل زيارتك وأثناءها، من التحويل إلى الدعم.',
    en: 'Everything you need before and during your visit, from referral to support.',
  },
}

export const patients: CourseBlock[] = [
  {
    id: 'first-visit',
    title: { ar: 'زيارتك الأولى', en: 'Your first visit' },
    text: {
      ar: 'ما تحضره معك، وأين تذهب، وكيف يتم التحويل إلى المركز.',
      en: 'What to bring, where to go and how referral to the Center works.',
    },
    path: 'khcc/patients/first-visit',
    cta: { ar: 'اقرأ الدليل', en: 'Read the guide' },
    plate: ['KHCC', { ar: 'دليل', en: 'Guide' }, { ar: 'آخر مراجعة 10/2026', en: 'Reviewed 10/2026' }],
  },
  {
    id: 'international',
    title: { ar: 'المرضى الدوليون', en: 'International patients' },
    text: {
      ar: 'مكتب المرضى الدوليين يرتّب الاستشارة، والتقدير المالي، والإقامة.',
      en: 'The International Patient Office arranges consultations, cost estimates and your stay.',
    },
    path: 'khcc/international',
    cta: { ar: 'أرسل استفساراً', en: 'Send an enquiry' },
    plate: ['KHCC', { ar: 'IPO', en: 'IPO' }, { ar: 'استفسار إلكتروني', en: 'Online enquiry' }],
    tone: 'sun',
  },
  {
    id: 'support',
    title: { ar: 'الدعم النفسي والاجتماعي', en: 'Psychosocial support' },
    text: {
      ar: 'إرشاد ودعم للمرضى وعائلاتهم في كل مرحلة من العلاج.',
      en: 'Counselling and support for patients and families at every stage of treatment.',
    },
    path: 'khcc/patients/support',
    cta: { ar: 'تعرّف إلى الخدمة', en: 'Find out more' },
    plate: ['KHCC', { ar: 'رعاية', en: 'Care' }, { ar: 'آخر مراجعة 09/2026', en: 'Reviewed 09/2026' }],
  },
]

export const researchPlaque: Plaque = {
  title: { ar: 'البحث العلمي والتعليم', en: 'Research and education' },
  text: {
    ar: 'مجموعات بحث، وتجارب سريرية مفتوحة، وأكاديمية تدريب للمهنيين الصحيين.',
    en: 'Research groups, open clinical trials and a training academy for health professionals.',
  },
}

export const research: CourseBlock[] = [
  {
    id: 'groups',
    title: { ar: 'مجموعات البحث', en: 'Research groups' },
    text: {
      ar: 'محاور البحث وفرقه ومنشوراته في مكان واحد، مع ملخص Research at a Glance.',
      en: 'Research themes, teams and publications in one place, with Research at a Glance.',
    },
    path: 'khcc/research',
    cta: { ar: 'استكشف البحث', en: 'Explore research' },
    plate: ['KHCC', { ar: 'بحث', en: 'Research' }, { ar: 'منشورات محدّثة', en: 'Publications' }],
  },
  {
    id: 'trials',
    title: { ar: 'التجارب السريرية', en: 'Clinical trials' },
    text: {
      ar: 'ابحث عن تجربة مفتوحة للتسجيل، واقرأ شروط المشاركة ومسار الموافقة.',
      en: 'Find a trial open for enrolment, with eligibility and the approval path.',
    },
    path: 'khcc/trials',
    cta: { ar: 'ابحث في التجارب', en: 'Search trials' },
    plate: ['KHCC', { ar: 'تجارب', en: 'Trials' }, { ar: 'بموافقة IRB', en: 'IRB approved' }],
  },
  {
    id: 'academy',
    title: { ar: 'أكاديمية التدريب', en: 'Training Academy' },
    text: {
      ar: 'برامج تدريب وزمالات ومؤتمرات للأطباء والتمريض والمهن الصحية.',
      en: 'Training, fellowships and conferences for doctors, nurses and allied health.',
    },
    path: 'khcc/academy',
    cta: { ar: 'تصفّح البرامج', en: 'Browse programmes' },
    plate: ['KHCC', { ar: 'تعليم', en: 'Education' }, { ar: 'التسجيل مفتوح', en: 'Enrolling' }],
  },
]
