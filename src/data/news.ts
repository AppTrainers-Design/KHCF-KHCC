import type { L10n } from '@/composables/useLocalized'

/** Foundation news. Illustrative items written for the demo; dates fall in the 2026 season. */
export interface NewsItem {
  id: string
  date: string
  title: L10n
  kind: L10n
  path: string
  lede: L10n
  body: L10n[]
}

const item = (n: Omit<NewsItem, 'path'>): NewsItem => ({ ...n, path: `news/${n.id}` })

export const news: NewsItem[] = [
  item({
    id: 'volunteer-day',
    date: '2026-12-05',
    title: { ar: 'متطوعو المؤسسة يحتفون باليوم العالمي للتطوع', en: 'Foundation volunteers mark International Volunteer Day' },
    kind: { ar: 'فعالية', en: 'Event' },
    lede: {
      ar: 'التقى متطوعو المؤسسة من مختلف المحافظات في عمّان، احتفاءً بعام من العمل في الحملات والفعاليات.',
      en: 'Volunteers from across the governorates met in Amman to mark a year of work on campaigns and events.',
    },
    body: [
      {
        ar: 'شارك المتطوعون هذا العام في حملات التوعية، وأيام جمع التبرعات، ومرافقة العائلات في أيام الفحص المجاني.',
        en: 'This year volunteers took part in awareness campaigns, fundraising days and accompanying families at free screening days.',
      },
      {
        ar: 'باب التسجيل للعام القادم مفتوح الآن، ويمكن اختيار مجال التطوع والمحافظة من صفحة التطوع.',
        en: 'Registration for next year is now open; choose your area and governorate on the volunteering page.',
      },
    ],
  }),
  item({
    id: 'cci-faq',
    date: '2026-11-24',
    title: { ar: 'كيف يعمل تأمين CCI؟ أسئلة وأجوبة', en: 'How does CCI cover work? Questions and answers' },
    kind: { ar: 'دليل', en: 'Guide' },
    lede: {
      ar: 'من يحق له الاشتراك، وكيف يُحسب السعر، ومتى يبدأ التغطية: أجوبة مختصرة لأكثر الأسئلة تكراراً.',
      en: 'Who can join, how the price is set and when cover starts: short answers to the questions we hear most.',
    },
    body: [
      {
        ar: 'يُحسب سعر الاشتراك في نظام ERP للمؤسسة حسب العمر وعدد أفراد الأسرة، ولا يُحسب في الموقع أو التطبيق.',
        en: 'The price is calculated in the Foundation’s ERP from age and family size, never on the website or in the app.',
      },
      {
        ar: 'يُفعَّل الاشتراك بعد تأكيد الدفع فقط، ويصلك الإيصال الرسمي والبطاقة الرقمية على هاتفك.',
        en: 'Cover starts only once payment is confirmed; the official receipt and digital card then reach your phone.',
      },
    ],
  }),
  item({
    id: 'pink-october',
    date: '2026-10-31',
    title: { ar: 'ختام حملة أكتوبر الوردي في المحافظات', en: 'Pink October closes across the governorates' },
    kind: { ar: 'توعية', en: 'Awareness' },
    lede: {
      ar: 'اختُتمت حملة أكتوبر الوردي بأيام فحص مجاني وجلسات توعية في المدارس وأماكن العمل.',
      en: 'Pink October closed with free screening days and awareness sessions in schools and workplaces.',
    },
    body: [
      {
        ar: 'قاد البرنامج الأردني لسرطان الثدي الحملة بالشراكة مع المراكز الصحية والجامعات والشركات.',
        en: 'The Jordan Breast Cancer Program led the campaign with health centres, universities and companies.',
      },
    ],
  }),
  item({
    id: 'zakat-calculator',
    date: '2026-10-12',
    title: { ar: 'حاسبة الزكاة متاحة على الموقع والتطبيق', en: 'The Zakat calculator is now on the website and app' },
    kind: { ar: 'خدمة', en: 'Service' },
    lede: {
      ar: 'احسب زكاة المال والذهب والأسهم في خطوات قصيرة، وادفعها مباشرة لعلاج المرضى المستحقين.',
      en: 'Calculate Zakat on savings, gold and shares in a few steps, and pay it straight to eligible patients’ treatment.',
    },
    body: [
      {
        ar: 'تعتمد الحاسبة على قيمة النصاب المعلنة، ويصدر الإيصال الرسمي بأن المبلغ زكاة.',
        en: 'The calculator uses the published nisab value, and the official receipt records the gift as Zakat.',
      },
    ],
  }),
  item({
    id: 'gold-september',
    date: '2026-09-28',
    title: { ar: 'سبتمبر الذهبي: مدارس تضيء لأطفالنا', en: 'Gold September: schools light up for our children' },
    kind: { ar: 'حملة', en: 'Campaign' },
    lede: {
      ar: 'شاركت مدارس من مختلف المحافظات في حملة سبتمبر الذهبي لدعم علاج الأطفال المصابين بالسرطان.',
      en: 'Schools across the governorates joined Gold September to support treatment for children with cancer.',
    },
    body: [
      {
        ar: 'نظّم الطلاب أنشطة لجمع التبرعات، وتبقى صفحة الحملة مفتوحة طوال العام.',
        en: 'Students organised fundraising activities, and the campaign page stays open all year.',
      },
    ],
  }),
  item({
    id: 'siwar-gathering',
    date: '2026-09-10',
    title: { ar: 'لقاء سِوار السنوي للناجين وعائلاتهم', en: 'SIWAR’s yearly gathering for survivors and families' },
    kind: { ar: 'مجتمع', en: 'Community' },
    lede: {
      ar: 'اجتمع أعضاء سِوار في يوم مفتوح من الأنشطة وتبادل القصص والدعم.',
      en: 'SIWAR members met for an open day of activities, stories and support.',
    },
    body: [
      {
        ar: 'العضوية في سِوار مفتوحة لكل الناجين وعائلاتهم، ويمكن الانضمام من صفحة شارك معنا.',
        en: 'SIWAR is open to every survivor and their family; join from the Get involved page.',
      },
    ],
  }),
]

export const newsById = (id: string) => news.find((n) => n.id === id)
