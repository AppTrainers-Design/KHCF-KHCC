import type { L10n } from '@/composables/useLocalized'

/**
 * Illustrative clinical-trials register. Study numbers, titles and investigators are invented for
 * the demo; the live register is fed from the Center's research office after IRB approval.
 */
export interface Trial {
  id: string
  title: L10n
  phase: 'I' | 'II' | 'III' | 'obs'
  /** Specialty id from the doctors' directory. */
  specialty: string
  status: 'recruiting' | 'upcoming' | 'closed'
  summary: L10n
  eligibility: L10n[]
  /** Principal investigator (demo doctor id). */
  lead: string
  irb: string
}

export const trials: Trial[] = [
  {
    id: 'KHCC-25-014',
    title: {
      ar: 'العلاج الموجّه بعد الجراحة لأورام الثدي الإيجابية لمستقبلات HER2',
      en: 'Targeted therapy after surgery for HER2-positive breast cancer',
    },
    phase: 'III',
    specialty: 'adult',
    status: 'recruiting',
    summary: {
      ar: 'تقارن الدراسة مدتين للعلاج الموجّه بعد الجراحة، لمعرفة إن كانت المدة الأقصر بنفس الفعالية وبأعراض جانبية أقل.',
      en: 'The study compares two lengths of targeted therapy after surgery, to learn whether the shorter course works as well with fewer side effects.',
    },
    eligibility: [
      { ar: 'سيدات من عمر 18 سنة فأكثر', en: 'Women aged 18 or over' },
      { ar: 'تشخيص حديث بورم ثدي إيجابي لـHER2', en: 'Recent diagnosis of HER2-positive breast cancer' },
      { ar: 'إتمام الجراحة خلال آخر 12 أسبوعاً', en: 'Surgery completed within the last 12 weeks' },
    ],
    lead: 'salma-n',
    irb: '2025-03',
  },
  {
    id: 'KHCC-25-022',
    title: {
      ar: 'برنامج تمارين منزلية لتخفيف الإرهاق أثناء العلاج الكيميائي',
      en: 'A home exercise programme to ease fatigue during chemotherapy',
    },
    phase: 'II',
    specialty: 'adult',
    status: 'recruiting',
    summary: {
      ar: 'تقيس الدراسة أثر برنامج تمارين خفيفة يُتابَع عبر التطبيق على الإرهاق وجودة الحياة.',
      en: 'The study measures how a light exercise programme, followed through the app, affects fatigue and quality of life.',
    },
    eligibility: [
      { ar: 'بالغون يتلقون العلاج الكيميائي في المركز', en: 'Adults receiving chemotherapy at the Center' },
      { ar: 'القدرة على المشي دون مساعدة', en: 'Able to walk unaided' },
    ],
    lead: 'rana-k',
    irb: '2025-06',
  },
  {
    id: 'KHCC-24-031',
    title: {
      ar: 'متابعة طويلة الأمد للأطفال الناجين من ابيضاض الدم',
      en: 'Long-term follow-up of children who survived leukaemia',
    },
    phase: 'obs',
    specialty: 'pediatric',
    status: 'recruiting',
    summary: {
      ar: 'دراسة رصدية تتابع صحة الأطفال الناجين ونموّهم ودراستهم لسنوات بعد انتهاء العلاج.',
      en: 'An observational study following survivors’ health, growth and schooling for years after treatment.',
    },
    eligibility: [
      { ar: 'أطفال أنهوا علاج ابيضاض الدم في المركز', en: 'Children who completed leukaemia treatment at the Center' },
      { ar: 'موافقة ولي الأمر', en: 'Consent from a parent or guardian' },
    ],
    lead: 'lina-a',
    irb: '2024-09',
  },
  {
    id: 'KHCC-26-003',
    title: {
      ar: 'جرعات أقل من العلاج الإشعاعي لأورام الرأس والعنق منخفضة الخطورة',
      en: 'Lower radiotherapy doses for low-risk head and neck cancers',
    },
    phase: 'II',
    specialty: 'radiation',
    status: 'upcoming',
    summary: {
      ar: 'تختبر الدراسة إن كانت جرعة إشعاعية أقل تحافظ على نتائج العلاج وتقلّل جفاف الفم وصعوبة البلع.',
      en: 'The study tests whether a lower radiation dose keeps results while reducing dry mouth and swallowing problems.',
    },
    eligibility: [
      { ar: 'بالغون بتشخيص جديد منخفض الخطورة', en: 'Adults with a new low-risk diagnosis' },
      { ar: 'لم يتلقوا علاجاً إشعاعياً سابقاً للرأس أو العنق', en: 'No previous radiotherapy to the head or neck' },
    ],
    lead: 'sami-r',
    irb: '2026-10',
  },
  {
    id: 'KHCC-23-047',
    title: {
      ar: 'نظام تحضير جديد قبل زراعة الخلايا الجذعية',
      en: 'A new conditioning regimen before stem-cell transplant',
    },
    phase: 'I',
    specialty: 'bmt',
    status: 'closed',
    summary: {
      ar: 'دراسة مرحلة أولى أُغلق التسجيل فيها، وتُنشر نتائجها بعد اكتمال المتابعة.',
      en: 'A phase I study now closed to enrolment; results are published once follow-up is complete.',
    },
    eligibility: [{ ar: 'التسجيل مغلق', en: 'Enrolment closed' }],
    lead: 'hani-s',
    irb: '2023-05',
  },
  {
    id: 'KHCC-26-011',
    title: {
      ar: 'التصوير المقطعي البوزيتروني لتوجيه علاج الأورام اللمفاوية',
      en: 'PET-CT to guide lymphoma treatment',
    },
    phase: 'II',
    specialty: 'imaging',
    status: 'recruiting',
    summary: {
      ar: 'تستخدم الدراسة نتيجة التصوير في منتصف العلاج لتحديد من يحتاج علاجاً إضافياً ومن يمكنه الاكتفاء.',
      en: 'The study uses a mid-treatment scan to decide who needs further treatment and who can safely stop.',
    },
    eligibility: [
      { ar: 'بالغون بتشخيص ورم لمفاوي هودجكين', en: 'Adults diagnosed with Hodgkin lymphoma' },
      { ar: 'لم يبدأوا العلاج بعد', en: 'Treatment not yet started' },
    ],
    lead: 'faris-j',
    irb: '2026-02',
  },
]
