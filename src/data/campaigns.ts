import type { L10n } from '@/composables/useLocalized'
import type { CourseBlock, Plate } from './home'
import { publishedCampaigns } from '@/stores/usePublicationState'

/**
 * Campaign pages as the campaign factory publishes them: one record per campaign, one page and
 * one link each. Goals, totals and donor counts are illustrative figures for the demo.
 */
export interface Campaign {
  slug: string
  tone?: 'sun' | 'pink' | 'gold'
  title: L10n
  lede: L10n
  story: L10n[]
  /** What a gift does, as illustrative examples. */
  uses: { amount: number; text: L10n }[]
  /** The donation purpose the gift is booked to. */
  purpose: 'general' | 'zakat' | 'patients' | 'children' | 'research' | 'tribute'
  goal: number
  raised: number
  donors: number
  period: L10n
  plate: Plate
}

export const campaignList: Campaign[] = [
  {
    slug: 'zakat',
    tone: 'sun',
    title: { ar: 'زكاتك علاج', en: 'Zakat that treats' },
    lede: {
      ar: 'احسب زكاتك وادفعها بأمان، فتُصرف كاملةً على علاج المرضى المستحقين للزكاة.',
      en: 'Calculate your Zakat and pay it securely; all of it funds treatment for patients eligible for Zakat.',
    },
    story: [
      {
        ar: 'تُفصل أموال الزكاة في حساب مستقل، ولا تُصرف إلا على المستحقين وفق الضوابط الشرعية المعتمدة لدى المؤسسة.',
        en: 'Zakat funds are kept in a separate account and spent only on eligible patients, under the Foundation’s approved Sharia guidelines.',
      },
      {
        ar: 'يصلك إيصال رسمي يذكر أن المبلغ زكاة، ويمكنك طلب كشف سنوي بكل ما دفعته.',
        en: 'Your official receipt states that the gift is Zakat, and you can ask for a yearly statement of everything you paid.',
      },
    ],
    uses: [
      { amount: 50, text: { ar: 'جلسة علاج داعمة لمريض مستحق', en: 'A supportive-care session for an eligible patient' } },
      { amount: 250, text: { ar: 'فحوص تشخيصية لمريض جديد', en: 'Diagnostic tests for a new patient' } },
      { amount: 1000, text: { ar: 'جزء من دورة علاج كيميائي', en: 'Part of a chemotherapy cycle' } },
    ],
    purpose: 'zakat',
    goal: 1500000,
    raised: 1086400,
    donors: 9412,
    period: { ar: 'طوال العام', en: 'All year' },
    plate: ['KHCF', { ar: 'زكاة', en: 'Zakat' }, { ar: 'طوال العام', en: 'All year' }],
  },
  {
    slug: 'children',
    tone: 'gold',
    title: { ar: 'العودة إلى المدرسة', en: 'Back to school' },
    lede: {
      ar: 'ساعد الأطفال الذين يتابعون علاجهم على العودة إلى صفوفهم مع زملائهم، من خلال توفير الحقائب والقرطاسية ومستلزمات الدراسة.',
      en: 'Help children receiving treatment return to class with their friends by providing school bags, stationery and study supplies.',
    },
    story: [
      {
        ar: 'في سبتمبر الذهبي نضيء على سرطان الأطفال، ونذكّر بأن الكشف المبكر والعلاج المتكامل يصنعان الفرق.',
        en: 'In Gold September we shine a light on childhood cancer, and on how early detection and complete care make the difference.',
      },
      {
        ar: 'يُصرف التبرع على العلاج، والدعم النفسي للطفل وعائلته، والتعليم داخل المستشفى.',
        en: 'Gifts fund treatment, psychological support for the child and family, and schooling inside the hospital.',
      },
    ],
    uses: [
      { amount: 25, text: { ar: 'يوم في الصف المدرسي داخل المستشفى', en: 'A day in the hospital classroom' } },
      { amount: 100, text: { ar: 'جلسة دعم نفسي للطفل وعائلته', en: 'A counselling session for a child and family' } },
      { amount: 500, text: { ar: 'جزء من خطة علاج طفل', en: 'Part of a child’s treatment plan' } },
    ],
    purpose: 'children',
    goal: 50000,
    raised: 25000,
    donors: 5180,
    period: { ar: 'سبتمبر الذهبي', en: 'Gold September' },
    plate: ['KHCF', { ar: 'حملة', en: 'Campaign' }, { ar: 'سبتمبر الذهبي', en: 'Gold September' }],
  },
  {
    slug: 'pink-october',
    tone: 'pink',
    title: { ar: 'أكتوبر الوردي', en: 'Pink October' },
    lede: {
      ar: 'حملة البرنامج الأردني لسرطان الثدي: فحص مبكر لكل سيدة، ودعم لمن تحتاج العلاج.',
      en: 'The Jordan Breast Cancer Program campaign: early screening for every woman, and support for those who need treatment.',
    },
    story: [
      {
        ar: 'يموّل التبرع فحوص الماموغرام المجانية في المحافظات، وحملات التوعية في المدارس والجامعات وأماكن العمل.',
        en: 'Gifts fund free mammograms across the governorates, and awareness sessions in schools, universities and workplaces.',
      },
    ],
    uses: [
      { amount: 35, text: { ar: 'فحص ماموغرام لسيدة', en: 'A mammogram for one woman' } },
      { amount: 150, text: { ar: 'جلسة توعية في مدرسة أو شركة', en: 'An awareness session at a school or company' } },
    ],
    purpose: 'patients',
    goal: 300000,
    raised: 287300,
    donors: 6024,
    period: { ar: 'أكتوبر', en: 'October' },
    plate: ['JBCP', { ar: 'توعية', en: 'Awareness' }, { ar: 'أكتوبر الوردي', en: 'Pink October' }],
  },
  {
    slug: 'research',
    title: { ar: 'صندوق البحث العلمي', en: 'Research fund' },
    lede: {
      ar: 'ادعم أبحاث السرطان في مركز الحسين للسرطان، من المختبر إلى التجارب السريرية.',
      en: 'Support cancer research at King Hussein Cancer Center, from the laboratory to clinical trials.',
    },
    story: [
      {
        ar: 'يدعم الصندوق مجموعات البحث في المركز، ومنحاً للباحثين الشباب، والسجل الوطني لمتابعة نتائج العلاج.',
        en: 'The fund supports the Center’s research groups, grants for early-career researchers and the registry that tracks treatment outcomes.',
      },
    ],
    uses: [
      { amount: 100, text: { ar: 'تحليل عيّنة في مختبر الأبحاث', en: 'Analysing one sample in the research laboratory' } },
      { amount: 2000, text: { ar: 'جزء من منحة باحث شاب', en: 'Part of an early-career research grant' } },
    ],
    purpose: 'research',
    goal: 400000,
    raised: 133900,
    donors: 742,
    period: { ar: 'مفتوحة', en: 'Open' },
    plate: ['KHCF', { ar: 'بحث', en: 'Research' }, { ar: 'حملة مفتوحة', en: 'Open campaign' }],
  },
  {
    slug: 'tribute',
    title: { ar: 'إهداء وذكرى', en: 'In honour and in memory' },
    lede: {
      ar: 'تبرّع باسم شخص عزيز، في مناسبة سعيدة أو وفاءً لذكراه، ونرسل له أو لعائلته بطاقة باسمك.',
      en: 'Give in someone’s name, for a happy occasion or in their memory, and we send them or their family a card from you.',
    },
    story: [
      {
        ar: 'اختر نوع الإهداء واكتب رسالتك، ونرسل البطاقة بالبريد الإلكتروني أو برسالة نصية. لا يظهر مبلغ التبرع على البطاقة.',
        en: 'Choose the kind of tribute and write your message; we send the card by email or text. The amount never appears on the card.',
      },
    ],
    uses: [
      { amount: 20, text: { ar: 'بطاقة إهداء مع تبرع', en: 'A tribute card with a gift' } },
      { amount: 100, text: { ar: 'إهداء باسم العائلة', en: 'A gift in the family’s name' } },
    ],
    purpose: 'tribute',
    goal: 120000,
    raised: 64210,
    donors: 1310,
    period: { ar: 'طوال العام', en: 'All year' },
    plate: ['KHCF', { ar: 'إهداء', en: 'Tribute' }, { ar: 'طوال العام', en: 'All year' }],
  },
]

export const liveCampaigns = () => [...campaignList, ...publishedCampaigns.value]
export const campaignBySlug = (slug: string) => liveCampaigns().find((c) => c.slug === slug)

/** The campaigns as blocks for the index course. */
export const campaignBlocks = (): CourseBlock[] => liveCampaigns().map((c) => ({
  id: c.slug,
  title: c.title,
  text: c.lede,
  path: `c/${c.slug}`,
  cta: { ar: 'صفحة الحملة', en: 'Campaign page' },
  plate: c.plate,
  tone: c.tone,
}))
