import type { L10n } from '@/composables/useLocalized'
import { KH_PORTAL } from '@/data/site'

/**
 * Copy for the joint KHCF + KHCC home, from the "01 · Homepage / KHCF + KHCC" frame of the
 * Figma file (Arabic as designed; English written for the demo). Paths are relative to the
 * locale root and point at the demo's existing screens; the Figma prototype target is noted
 * where the demo has no screen of its own yet.
 */

export interface Cta {
  label: L10n
  path: string
}

export const hero = {
  badge: { ar: 'مؤسسة ومركز الحسين للسرطان', en: 'King Hussein Cancer Foundation and Center' },
  title: [
    { ar: 'رعاية تمنح الأمل', en: 'Care that gives hope' },
    { ar: 'وعطاء يصنع الفرق', en: 'Giving that makes a difference' },
  ] as L10n[],
  lede: {
    ar: 'رعاية متكاملة لمرضى السرطان ودعم لعائلاتهم في كل خطوة.',
    en: 'Complete care for cancer patients, and support for their families at every step.',
  },
  // Figma: 05 · Treatment Request; the demo's nearest screen is the first-visit guide.
  treatment: { label: { ar: 'طلب علاج', en: 'Request treatment' }, path: 'khcc/patients/first-visit' } as Cta,
  donate: { label: { ar: 'تبرّع الآن', en: 'Donate now' }, path: 'donate' } as Cta,
}

export type QuickId = 'doctor' | 'track' | 'international' | 'insurance'

export const quickLinks: { id: QuickId; title: L10n; text: L10n; path: string }[] = [
  {
    id: 'doctor',
    title: { ar: 'ابحث عن طبيب', en: 'Find a doctor' },
    text: { ar: 'دليل الأطباء وحجز المواعيد', en: 'Doctor directory and appointments' },
    path: 'khcc/doctors',
  },
  {
    id: 'track',
    title: { ar: 'متابعة طلب', en: 'Track a request' },
    text: { ar: 'تحقّق من حالة طلبك', en: 'Check your request status' },
    path: 'track',
  },
  {
    id: 'international',
    title: { ar: 'المرضى الدوليون', en: 'International patients' },
    text: { ar: 'خدمات المرضى من خارج الأردن', en: 'Services for patients from abroad' },
    path: 'khcc/international',
  },
  {
    id: 'insurance',
    title: { ar: 'التأمين ضد السرطان', en: 'Cancer care insurance' },
    text: { ar: 'خيارات التغطية والاشتراك', en: 'Cover options and subscription' },
    path: 'cci',
  },
]

export const paths = {
  title: { ar: 'كيف يمكننا مساعدتك؟', en: 'How can we help you?' },
  items: [
    {
      id: 'center',
      title: { ar: 'مركز الحسين للسرطان · للمرضى', en: 'King Hussein Cancer Center · For patients' },
      text: { ar: 'الرعاية، الأطباء، طلب العلاج ومتابعته.', en: 'Care, doctors, requesting treatment and following it up.' },
      cta: { ar: 'استكشف الخدمات العلاجية', en: 'Explore treatment services' },
      path: 'khcc',
      accent: true,
    },
    {
      id: 'foundation',
      title: { ar: 'مؤسسة الحسين للسرطان · للمتبرعين', en: 'King Hussein Cancer Foundation · For donors' },
      text: { ar: 'التبرعات والحملات ودعم علاج المرضى.', en: 'Donations, campaigns and funding patients’ treatment.' },
      cta: { ar: 'استكشف طرق العطاء', en: 'Explore ways to give' },
      path: 'donate',
      accent: false,
    },
  ],
}

export const finder = {
  title: { ar: 'ابحث عن طبيب', en: 'Find a doctor' },
  name: { ar: 'اسم الطبيب', en: 'Doctor’s name' },
  specialty: { ar: 'التخصّص', en: 'Specialty' },
  allSpecialties: { ar: 'جميع التخصّصات', en: 'All specialties' },
  submit: { ar: 'بحث', en: 'Search' },
}

export type ServiceId = 'clinic' | 'physician' | 'visit' | 'detection' | 'support'

export const services = {
  tag: { ar: 'خدماتنا', en: 'Our services' },
  title: { ar: 'خدمات المرضى', en: 'Patient services' },
  items: [
    {
      id: 'clinic',
      title: { ar: 'العيادات والأقسام', en: 'Clinics and departments' },
      text: { ar: 'رعاية متكاملة في مختلف تخصصات السرطان.', en: 'Joined-up care across every cancer specialty.' },
      path: 'khcc/services',
    },
    {
      id: 'physician',
      title: { ar: 'أطباؤنا', en: 'Our doctors' },
      text: { ar: 'فريق طبي متخصص وذو خبرة عالية.', en: 'A specialist medical team with deep experience.' },
      path: 'khcc/doctors',
    },
    {
      id: 'visit',
      title: { ar: 'المواعيد', en: 'Appointments' },
      text: { ar: 'احجز موعدك بسهولة وفي الوقت المناسب.', en: 'Book your appointment easily, at the right time.' },
      path: 'khcc/patients/portal/appointments',
    },
    {
      id: 'detection',
      title: { ar: 'الكشف المبكر', en: 'Early detection' },
      text: { ar: 'برامج وخدمات للكشف المبكر عن السرطان.', en: 'Programmes and services for finding cancer early.' },
      path: 'jbcp',
    },
    {
      id: 'support',
      title: { ar: 'الدعم النفسي', en: 'Psychological support' },
      text: { ar: 'خدمات متخصصة لدعم المرضى وعائلاتهم نفسيًا.', en: 'Specialist care for the emotional wellbeing of patients and families.' },
      path: 'khcc/patients/support',
    },
  ] as { id: ServiceId; title: L10n; text: L10n; path: string }[],
}

export type JourneyId = 'documents' | 'upload' | 'track' | 'visit'

export const journey = {
  tag: { ar: 'خدمات المرضى', en: 'Patient services' },
  title: { ar: 'رحلة المريض', en: 'The patient journey' },
  steps: [
    { id: 'documents', title: { ar: 'تجهيز الوثائق', en: 'Prepare documents' }, text: { ar: 'تحضير المستندات المطلوبة.', en: 'Get the required documents ready.' } },
    { id: 'upload', title: { ar: 'تقديم الطلب', en: 'Submit the request' }, text: { ar: 'إرسال طلب العلاج إلكترونيًا بسهولة.', en: 'Send your treatment request online, easily.' } },
    { id: 'track', title: { ar: 'متابعة الطلب', en: 'Follow the request' }, text: { ar: 'معرفة حالة الطلب وتحديثاته.', en: 'See its status and every update.' } },
    { id: 'visit', title: { ar: 'التخطيط للزيارة', en: 'Plan the visit' }, text: { ar: 'ترتيب موعد الزيارة واستكمال الإجراءات.', en: 'Arrange the visit and complete the formalities.' } },
  ] as { id: JourneyId; title: L10n; text: L10n }[],
  start: { label: { ar: 'ابدأ طلب العلاج', en: 'Start a treatment request' }, path: 'khcc/patients/first-visit' } as Cta,
}

export const about = {
  tag: { ar: 'من نحن', en: 'About us' },
  title: { ar: 'مؤسسة ومركز الحسين للسرطان', en: 'King Hussein Cancer Foundation and Center' },
  lede: {
    ar: 'رعاية متقدّمة لمرضى السرطان في الأردن والمنطقة، مع التزام مستمر بالابتكار والأبحاث لتحسين فرص الشفاء.',
    en: 'Advanced cancer care for patients from Jordan and the region, with a lasting commitment to innovation and research that improves the chances of recovery.',
  },
  points: [
    { ar: 'رعاية طبية متخصّصة', en: 'Specialist medical care' },
    { ar: 'أبحاث وتعليم', en: 'Research and education' },
    { ar: 'دعم المرضى وعائلاتهم', en: 'Support for patients and their families' },
  ] as L10n[],
  cta: { label: { ar: 'تعرّف علينا', en: 'Get to know us' }, path: 'about' } as Cta,
}

export const awards = {
  title: { ar: 'تميز بمعايير عالمية', en: 'Excellence by international standards' },
  text: {
    ar: 'اعتمادات دولية تعكس التزامنا بجودة الرعاية والتمريض والبحث العلمي.',
    en: 'International accreditations that reflect our commitment to quality in care, nursing and research.',
  },
  items: [
    { name: 'JCI', text: { ar: 'اعتماد جودة الرعاية الصحية', en: 'Healthcare quality accreditation' } },
    { name: 'MAGNET', text: { ar: 'اعتماد التميز في التمريض', en: 'Recognition for nursing excellence' } },
    { name: 'AAHRPP', text: { ar: 'اعتماد حماية المشاركين في الأبحاث', en: 'Accreditation for protecting research participants' } },
  ] as { name: string; text: L10n }[],
  more: { label: { ar: 'جميع الجوائز والاعتمادات', en: 'All awards and accreditations' }, path: 'about#awards' } as Cta,
}

export type ImpactId = 'inpatient' | 'funded' | 'support'

export const impact = {
  title: { ar: 'أثرنا في عام 2024', en: 'Our impact in 2024' },
  items: [
    { id: 'inpatient', value: '35,000', label: { ar: 'مريض تلقّى الرعاية', en: 'patients received care' } },
    { id: 'funded', value: '1,298', label: { ar: 'مريضًا غطّت التبرّعات علاجهم', en: 'patients had their treatment covered by donations' } },
    { id: 'support', value: '9,000+', label: { ar: 'مستفيد من الدعم النفسي', en: 'people helped by psychological support' } },
  ] as { id: ImpactId; value: string; label: L10n }[],
}

/** Figma 12 · Hope stories / Carousel: three illustrative stories, one slide at a time. */
export type HopeId = 'school' | 'family' | 'volunteer'
export const hopeStories = {
  title: { ar: 'قصص الأمل', en: 'Stories of hope' },
  kind: { ar: 'قصة توضيحية', en: 'Illustrative story' },
  read: { ar: 'اقرأ القصة', en: 'Read the story' },
  all: { label: { ar: 'كل القصص', en: 'All stories' }, path: 'stories' } as Cta,
  previous: { ar: 'القصة السابقة', en: 'Previous story' },
  next: { ar: 'القصة التالية', en: 'Next story' },
  // Figma 64 · حكاية تعافٍ, 101 · حكاية قبل النوم and 102 · حتى آخر الممرّ (pages still to come)
  items: [
    {
      id: 'school',
      title: { ar: 'أول يوم بعد الغياب', en: 'The first day back' },
      text: { ar: 'في جيب الحقيبة ورقة صغيرة طوتها صديقتها أربع مرات.', en: 'In the bag’s front pocket, a small note her friend had folded four times.' },
      path: 'stories/first-day-back',
    },
    {
      id: 'family',
      title: { ar: 'حكاية قبل النوم', en: 'A bedtime story' },
      text: { ar: 'كيف بقي موعد الحكاية ثابتًا بين البيت وغرفة المستشفى؟', en: 'How story time stayed the same at home and in the hospital room.' },
      path: 'stories/bedtime-story',
    },
    {
      id: 'volunteer',
      title: { ar: 'حتى آخر الممرّ', en: 'To the end of the corridor' },
      text: { ar: 'في أول يوم تطوّع، غيّر سؤال صغير طريقة استقبال الزوّار.', en: 'On a first day of volunteering, one small question changed how visitors are welcomed.' },
      path: 'stories/end-of-the-corridor',
    },
  ] as { id: HopeId; title: L10n; text: L10n; path: string }[],
}

/** Figma 09 · Donation / Quick donation: frequency, destination and a preset amount. */
export const giving = {
  title: { ar: 'ساهم في علاج المرضى', en: 'Help fund patients’ treatment' },
  frequency: { ar: 'تكرار التبرّع', en: 'How often' },
  once: { ar: 'لمرة واحدة', en: 'One-time' },
  monthly: { ar: 'شهريًا', en: 'Monthly' },
  destinationLabel: { ar: 'وجهة التبرّع', en: 'Where it goes' },
  destination: { title: { ar: 'العودة إلى المدرسة', en: 'Back to school' }, campaign: 'children' },
  change: { label: { ar: 'تغيير الوجهة', en: 'Change' }, path: 'campaigns' } as Cta,
  amountLabel: { ar: 'المبلغ بالدينار الأردني', en: 'Amount in Jordanian dinars' },
  amounts: [10, 25, 50, 75, 100],
  currency: { ar: 'د.أ', en: 'JOD' },
  submit: { ar: 'متابعة التبرّع', en: 'Continue to donate' },
}

export type CampaignId = 'fund' | 'gaza' | 'school'

/**
 * Figma 10 · Campaigns / Sample progress. The three campaigns exist only in the design file, so
 * each card opens the demo's nearest screen; the progress values are the file's "example only".
 */
export const campaignCards = {
  title: { ar: 'حملات التبرّع', en: 'Donation campaigns' },
  all: { label: { ar: 'جميع الحملات', en: 'All campaigns' }, path: 'campaigns' } as Cta,
  details: { ar: 'تفاصيل الحملة', en: 'Campaign details' },
  progress: { ar: 'من الهدف (مثال)', en: 'of the goal (example)' },
  items: [
    { id: 'fund', title: { ar: 'صناديق الخير', en: 'Charity funds' }, progress: 70, path: 'c/zakat' },
    { id: 'gaza', title: { ar: 'صندوق غزة', en: 'Gaza fund' }, progress: 44, path: 'donate?purpose=patients' },
    { id: 'school', title: { ar: 'العودة إلى المدرسة', en: 'Back to school' }, progress: 50, path: 'c/children' },
  ] as { id: CampaignId; title: L10n; progress: number; path: string }[],
}

export const insurance = {
  title: { ar: 'التأمين ضد السرطان', en: 'Cancer care insurance' },
  lede: { ar: 'تعرّف على التغطية وخيارات الاشتراك.', en: 'See what it covers and how to subscribe.' },
  subscribe: { label: { ar: 'اشترك الآن', en: 'Subscribe now' }, path: 'cci' } as Cta,
  renew: { label: { ar: 'تجديد الاشتراك', en: 'Renew your cover' }, path: 'cci/renew' } as Cta,
}

export type PreventionId = 'ribbon' | 'periodic' | 'walk'

export const prevention = {
  tag: { ar: 'التوعية والوقاية', en: 'Awareness and prevention' },
  title: { ar: 'الكشف المبكر', en: 'Early detection' },
  more: { label: { ar: 'المزيد', en: 'More' }, path: 'jbcp' } as Cta,
  items: [
    { id: 'ribbon', title: { ar: 'البرنامج الأردني لسرطان الثدي', en: 'Jordan Breast Cancer Program' }, path: 'jbcp' },
    { id: 'periodic', title: { ar: 'الفحوصات الدورية', en: 'Regular screening' }, path: 'jbcp' },
    // Figma: 47 · عن السرطان (no demo page yet: the "being built" plaque)
    { id: 'walk', title: { ar: 'الوقاية من السرطان', en: 'Preventing cancer' }, path: 'about-cancer' },
  ] as { id: PreventionId; title: L10n; path: string }[],
}

/** Figma 14 · Research & education. */
export const research = {
  title: { label: { ar: 'الأبحاث والتعليم', en: 'Research and education' }, path: 'khcc/research' } as Cta,
  lede: { ar: 'من المختبر إلى رعاية المرضى', en: 'From the lab to patient care' },
  actions: [
    { label: { ar: 'التجارب السريرية', en: 'Clinical trials' }, path: 'khcc/trials' },
    { label: { ar: 'أكاديمية التدريب', en: 'Training academy' }, path: 'khcc/academy' },
  ] as Cta[],
}

/** Figma 15 · SIWAR. */
export const siwar = {
  title: { ar: 'التطوّع مع سوار', en: 'Volunteer with SIWAR' },
  lede: { ar: 'كن جزءًا من فريقنا وساهم في دعم المرضى وعائلاتهم.', en: 'Join our team and help support patients and their families.' },
  action: { label: { ar: 'فرص التطوّع', en: 'Volunteering opportunities' }, path: 'get-involved/siwar' } as Cta,
}

export type NewsCardId = 'radiation' | 'lab' | 'awareness'

/**
 * Figma 16 · News & events. The three stories exist only in the design file, so each card opens
 * the demo's nearest page: the news list, the research page and the Pink October article.
 */
export const newsCards = {
  title: { ar: 'أخبار وفعاليات', en: 'News and events' },
  all: { label: { ar: 'جميع الأخبار', en: 'All news' }, path: 'news' } as Cta,
  items: [
    { id: 'radiation', title: { ar: 'مبنى الأشعة العلاجية', en: 'The radiotherapy building' }, path: 'news' },
    { id: 'lab', title: { ar: 'العلاج بالخلايا التائية', en: 'T-cell therapy' }, path: 'khcc/research' },
    { id: 'awareness', title: { ar: 'حملات التوعية', en: 'Awareness campaigns' }, path: 'news/pink-october' },
  ] as { id: NewsCardId; title: L10n; path: string }[],
}

/** Figma 17 · MyKHCC. No store listing exists for the demo, so both badges open the in-browser app. */
export const appPromo = {
  identity: { ar: 'تطبيق MyKHCC', en: 'The MyKHCC app' },
  title: { ar: 'رعايتك في متناول يدك', en: 'Your care at your fingertips' },
  caption: {
    ar: 'تابع مواعيدك ونتائج فحوصاتك وتقاريرك الطبية من مكان واحد.',
    en: 'Track your appointments, test results and medical reports in one place.',
  },
  path: KH_PORTAL.path,
  appStore: { ar: 'App Store: افتح بوابة المرضى التجريبية', en: 'App Store: open the patient portal demo' },
  googlePlay: { ar: 'Google Play: افتح بوابة المرضى التجريبية', en: 'Google Play: open the patient portal demo' },
  phone: { ar: 'شاشات تطبيق MyKHCC للمواعيد ونتائج المختبر وبوابة المريض', en: 'MyKHCC appointments, lab results and patient portal' },
}
