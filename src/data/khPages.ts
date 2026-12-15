/**
 * The template inner pages of the Figma file (page "04 · Web / AR · Desktop", frames 28–99): each one is a
 * breadcrumb, a page title and one of four bodies — list, form, grid or state. Arabic is verbatim from the
 * design (extracted with private/figma/tools/extract-inner.js); the English is written for the demo.
 * `to` is the Figma prototype destination (a frame id, resolved through FRAME_PATH) or a site path.
 */

import { PORTAL_VIEWS, portalPath } from './khPortal'

/** [Arabic, English] */
export type T = readonly [string, string]
export type Tone = 'sky' | 'mint' | 'lilac' | 'peach'
export type Photo =
  | 'campus' | 'giving' | 'school' | 'health' | 'desk' | 'pink' | 'aware' | 'lab' | 'nurse' | 'research'
  | 'story' | 'walk' | 'vol' | 'clinic' | 'machine' | 'radio' | 'therapy' | 'child' | 'reception'
  | 'training' | 'consult' | 'yazan' | 'salma' | 'omar'

export interface Act { t: T; to?: string; donate?: boolean }
export interface Row { k: 'link' | 'detail'; i: string; tone: Tone; t: T; x: T; to?: string }
export interface Card { photo: Photo; t: T; x: T; to?: string }

interface Base {
  id: string
  n: number
  path: string
  crumbs: Act[]
  title: T
  lede: T
  icon: string
  /** [secondary text link, primary button] */
  acts: [Act, Act]
  /** Frames 21, 22 and 105 have no breadcrumb row. */
  noCrumbs?: boolean
}
export interface KhListPage extends Base {
  kind: 'list' | 'form'
  support: { photo: Photo; t: T; x: T; link: Act }
  heading: T
  rows: Row[]
  directory?: { phones: { label: T; value: string }[]; emails: string[] }
}
export interface KhGridPage extends Base {
  kind: 'grid'
  more: T
  cards: Card[]
  next: T
}
export interface KhStatePage extends Base {
  kind: 'state'
  tone: Tone
  rows: Row[]
  note?: T
  /** A blue line under the title (105: the campaign's name). */
  accent?: T
}
/** 21–22 · Treatment / …: a checklist card with its two actions, then the ways on. */
export interface KhCheckPage extends Base {
  kind: 'check'
  items: { i: string; label: T; text: T }[]
  divided?: boolean
  choices?: { i: string; t: T; to: string }[]
  after?: Act
}
export type KhPage = KhListPage | KhGridPage | KhStatePage | KhCheckPage

/** Where each Figma frame lives on the site. */
export const FRAME_PATH: Record<string, string> = {
  '50:2': '',
  '51:226': 'khcf',
  '51:478': 'khcc',
  '51:789': 'khcc/patients',
  '51:1286': 'khcc/international',
  '51:1520': 'khcc/doctors',
  '51:1696': 'khcc/doctors/layla-al-khatib',
  '51:1888': 'khcc/services',
  '51:2077': 'khcc/services/breast',
  '51:2343': 'donate',
  '51:2662': 'c/children',
  '51:2868': 'donate?step=details&campaign=children&amount=50',
  '51:3032': 'donate/review',
  '51:3174': 'donate/confirmation',
  '51:3295': 'cci',
  '51:3512': 'khcc/research',
  '51:3769': 'khcc/academy',
  '52:1195': 'jbcp',
  '52:1400': 'get-involved/siwar',
  '65:1505': 'khcc/patients/treatment-in-jordan',
  '65:1506': 'khcc/patients/documents',
  '65:1535': 'about',
  '65:1547': 'stories',
  '65:1548': 'stories/first-day-back',
  '86:4004': 'stories/bedtime-story',
  '86:4088': 'stories/end-of-the-corridor',
  '110:9347': 'jbcp/register/confirmed',
}

const L = (ar: string, en: string): T => [ar, en]
const a = (ar: string, en: string, to?: string, donate?: boolean): Act => ({ t: L(ar, en), to, donate })
const link = (i: string, tone: Tone, to: string | undefined, t: T, x: T): Row => ({ k: 'link', i, tone, to, t, x })
const detail = (i: string, tone: Tone, t: T, x: T): Row => ({ k: 'detail', i, tone, t, x })

const HOME = '50:2'
const CONTACT = '65:1539'
const PORTAL = '65:1511'
const contactUs = a('تواصل معنا', 'Contact us', CONTACT)

const DONATE_CRUMB = a('التبرّع والدعم', 'Donate & support', '51:2343')
const CARE_CRUMB = a('تأمين رعاية', 'Care insurance', '51:3295')
const PAY_CRUMB = a('المراجعة والدفع', 'Review and pay', '51:3032')
const SEARCH_CRUMB = a('البحث في الموقع', 'Search the site', '65:1556')
const SIWAR_CRUMB = a('برنامج سوار', 'SIWAR program', '52:1400')
const JBCP_CRUMB = a('البرنامج الأردني لسرطان الثدي', 'Jordan Breast Cancer Program', '52:1195')

/** 81–83: the sample team of the breast cancer clinic. */
function doctor(id: string, n: number, slug: string, photo: Photo, name: T, role: T, interest: T): KhListPage {
  return {
    id, n, path: `khcc/team/${slug}`, kind: 'list',
    crumbs: [a('دليل الأطباء', 'Find a doctor', '51:1520')],
    title: name, lede: role, icon: 'Hospital',
    support: { photo, t: L('عضو الفريق', 'Team member'), x: L('الاسم والصورة للتصميم التجريبي فقط.', 'The name and photo are for the demo design only.'), link: a('استعرض الفريق', 'View the team', '51:2077') },
    heading: L('الملف المهني', 'Professional profile'),
    rows: [
      link('Hospital', 'sky', '51:2077', L('العيادة', 'Clinic'), L('عيادة أورام الثدي.', 'Breast cancer clinic.')),
      detail('BookOpen', 'mint', L('مجال الاهتمام', 'Area of interest'), interest),
      link('CalendarDays', 'lilac', PORTAL, L('المواعيد', 'Appointments'), L('خيارات الزيارة للمريض الحالي والجديد.', 'Visit options for current and new patients.')),
    ],
    acts: [a('العودة للنتائج', 'Back to results', '51:1520'), a('طلب العلاج', 'Request treatment', '51:1058')],
  }
}

/** 84–88: one clinic or department of the Center. */
function department(id: string, n: number, path: string, photo: Photo, title: T, lede: T, about: T): KhListPage {
  return {
    id, n, path, kind: 'list',
    crumbs: [a('العيادات والأقسام', 'Clinics and departments', '51:1888')],
    title, lede, icon: 'Hospital',
    support: { photo, t: L('الموقع والوصول', 'Location and access'), x: L('تأكد من وجهتك مع فريق المركز قبل الحضور.', 'Check where you are going with the Center’s team before you come.'), link: a('الوصول إلى المركز', 'Getting to the Center', '65:1580') },
    heading: L('خدمات القسم', 'Department services'),
    rows: [
      link('Hospital', 'sky', CONTACT, L('عن القسم', 'About the department'), about),
      link('CalendarDays', 'mint', PORTAL, L('المواعيد', 'Appointments'), L('تحقق من تفاصيل الزيارة المؤكدة.', 'Check the details of your confirmed visit.')),
      link('FileText', 'lilac', '65:1512', L('الزيارة الأولى', 'First visit'), L('تعرّف على ما يلزم قبل الوصول.', 'Find out what you need before you arrive.')),
    ],
    acts: [a('كل الأقسام', 'All departments', '51:1888'), a('تقديم طلب علاج', 'Request treatment', '51:1058')],
  }
}

const DETAILS: T = L('عرض التفاصيل', 'View details')
const CHOOSE: T = L('اختيار وجهة التبرّع', 'Choose this cause')

export const KH_PAGES: KhPage[] = [
  {
    id: '65:1505', n: 21, path: 'khcc/patients/treatment-in-jordan', kind: 'check', noCrumbs: true,
    crumbs: [a('خدمات المرضى', 'Patient services', '51:789')],
    title: L('العلاج داخل الأردن', 'Treatment in Jordan'), lede: L('يمكنك مراجعة البيانات قبل إرسال الطلب.', 'You can review your details before you send the request.'), icon: 'Hospital',
    items: [
      { i: 'ClipboardCheck', label: L('قبل الإرسال', 'Before you send'), text: L('تأكّد من بيانات التواصل والمرفقات.', 'Check your contact details and attachments.') },
      { i: 'ClipboardList', label: L('بعد الإرسال', 'After you send'), text: L('احتفظ برقم الطلب لمتابعة حالته.', 'Keep the request number to follow its status.') },
    ],
    // The design gives these three no prototype link: they open the portal's local request, its request list and the first choice.
    after: a('تغيير مكان الإقامة', 'Change where you live', '51:1058'),
    acts: [a('متابعة طلب سابق', 'Follow an earlier request', '65:1514'), a('بدء الطلب المحلي', 'Start the local request', '65:1574')],
  },
  {
    id: '65:1506', n: 22, path: 'khcc/patients/documents', kind: 'check', noCrumbs: true, divided: true,
    crumbs: [a('خدمات المرضى', 'Patient services', '51:789')],
    title: L('قبل تقديم الطلب', 'Before you apply'), lede: L('قائمة إرشادية للتجهيز. قد تختلف المتطلبات حسب الحالة.', 'A checklist to help you prepare. Requirements can differ from case to case.'), icon: 'FileText',
    items: [
      { i: 'IdCard', label: L('إثبات الهوية', 'Proof of identity'), text: L('هوية المريض أو جواز السفر', 'The patient’s ID card or passport') },
      { i: 'Files', label: L('الملف الطبي', 'Medical file'), text: L('التقارير ونتائج الفحوصات المتوفرة', 'Any reports and test results you have') },
      { i: 'Mail', label: L('التواصل', 'Contact'), text: L('رقم هاتف وبريد إلكتروني', 'A phone number and an email address') },
    ],
    choices: [
      { i: 'MapPin', t: L('التقديم المحلي', 'Apply from Jordan'), to: '65:1505' },
      { i: 'Globe', t: L('المرضى الدوليون', 'International patients'), to: '51:1286' },
    ],
    acts: [contactUs, a('بدء طلب علاج', 'Start a treatment request', '51:1058')],
  },
  {
    id: '110:9347', n: 105, path: 'jbcp/register/confirmed', kind: 'state', tone: 'mint', noCrumbs: true,
    crumbs: [JBCP_CRUMB],
    title: L('تمّ التسجيل التجريبي', 'Demo registration complete'), accent: L('حملة فكّري بالوردي', 'Think Pink campaign'),
    lede: L('هذه معاينة فقط. لم تُرسل بياناتك إلى فريق البرنامج.', 'This is a preview only. Your details were not sent to the program team.'), icon: 'Check',
    rows: [],
    acts: [a('تواصل مع الفريق', 'Contact the team', CONTACT), a('العودة إلى البرنامج', 'Back to the program', '52:1195')],
  },
  {
    id: '65:1512', n: 28, path: 'khcc/patients/first-visit', kind: 'list',
    crumbs: [a('خدمات المرضى', 'Patient services', '51:789')],
    title: L('الزيارة الأولى', 'Your first visit'), lede: L('راجع تفاصيل موعدك وخطّط للوصول قبل مغادرة المنزل.', 'Check your appointment and plan how you will get here before you leave home.'), icon: 'CalendarDays',
    support: { photo: 'campus', t: L('استفسارات الزيارة', 'Visit enquiries'), x: L('إذا لم تتأكّد من المبنى أو الموعد، تواصل مع الفريق قبل الزيارة.', 'If you are not sure of the building or the time, contact the team before your visit.'), link: contactUs },
    heading: L('قبل الوصول', 'Before you arrive'),
    rows: [
      link('CalendarDays', 'sky', PORTAL, L('تأكّد من الموعد', 'Confirm your appointment'), L('راجع التاريخ والعيادة في رسالة التأكيد.', 'Check the date and the clinic in your confirmation message.')),
      link('IdCard', 'mint', '65:1506', L('جهّز أوراقك', 'Prepare your documents'), L('راجِع الوثائق التي طلبها منك الفريق.', 'Go over the documents the team asked you for.')),
      link('Hospital', 'lilac', '65:1580', L('حدّد وجهتك', 'Find your way'), L('اطّلع على خيارات الوصول إلى المركز.', 'See the ways to reach the Center.')),
    ],
    acts: [a('مواعيدي', 'My appointments', PORTAL), a('الموقع والوصول', 'Location and access', '65:1580')],
  },
  {
    id: '65:1515', n: 31, path: 'campaigns', kind: 'grid',
    crumbs: [DONATE_CRUMB],
    title: L('جميع الحملات', 'All campaigns'), lede: L('اختر حملة لقراءة تفاصيلها قبل تحديد المبلغ.', 'Choose a campaign to read about it before you set an amount.'), icon: 'BookOpen',
    more: CHOOSE,
    cards: [
      { photo: 'school', t: L('العودة إلى المدرسة', 'Back to school'), x: L('ساهم في توفير اللوازم المدرسية للأطفال.', 'Help provide school supplies for children.'), to: '51:2662' },
      { photo: 'child', t: L('صندوق غزة', 'Gaza fund'), x: L('دعم مرضى السرطان القادمين من غزة.', 'Support for cancer patients who come from Gaza.'), to: '65:1524' },
      { photo: 'giving', t: L('صناديق الخير', 'Charity funds'), x: L('شارك في دعم تكاليف العلاج.', 'Help cover the cost of treatment.'), to: '65:1523' },
    ],
    next: L('يمكنك أيضًا اختيار تبرّع يتكرّر شهريًا.', 'You can also choose a gift that repeats every month.'),
    acts: [a('التبرّع الشهري', 'Monthly giving', '65:1516'), a('طرق العطاء', 'Ways to give', '65:1582', true)],
  },
  {
    id: '65:1516', n: 32, path: 'donate/monthly', kind: 'list',
    crumbs: [DONATE_CRUMB],
    title: L('التبرّع الشهري', 'Monthly giving'), lede: L('اختر مبلغًا يتكرّر كل شهر وراجع ملخّص التبرّع قبل تأكيده.', 'Choose an amount that repeats every month and review the summary before you confirm it.'), icon: 'CalendarHeart',
    support: { photo: 'giving', t: L('قبل المتابعة', 'Before you continue'), x: L('هذا نموذج توضيحي فقط. لن ينشأ أي اشتراك أو خصم فعلي.', 'This is an illustration only. No subscription or charge will be created.'), link: a('عرض الحملات', 'View campaigns', '65:1515') },
    heading: L('تبرّع شهري', 'Give every month'),
    rows: [
      detail('CalendarHeart', 'sky', L('شهريًا', 'Monthly'), L('يظهر التكرار بجانب المبلغ في خطوة المراجعة.', 'The frequency shows next to the amount at the review step.')),
      detail('HandHeart', 'mint', L('وجهة التبرّع', 'Cause'), L('يمكنك تعديل وجهتك من ملخّص التبرّع.', 'You can change the cause from the donation summary.')),
    ],
    acts: [a('لمرّة واحدة', 'One-time', '65:1582'), a('تحديد مبلغ شهري', 'Set a monthly amount', 'donate?freq=monthly', true)],
  },
  {
    id: '65:1517', n: 33, path: 'donate/patient-treatment', kind: 'list',
    crumbs: [DONATE_CRUMB],
    title: L('دعم علاج مريض', 'Support a patient’s treatment'), lede: L('ساهم في تكاليف العلاج من خلال صناديق الخير دون عرض بيانات المرضى.', 'Help with treatment costs through the charity funds, without any patient’s details on show.'), icon: 'HandHeart',
    support: { photo: 'child', t: L('تحتاج إلى مساعدة؟', 'Need help?'), x: L('لا تُرسل تقارير أو بيانات شخصية عبر نموذج التبرّعات.', 'Do not send reports or personal details through the donation form.'), link: contactUs },
    heading: L('خيارات الدعم', 'Ways to support'),
    rows: [
      link('HandHeart', 'sky', '65:1523', L('صناديق الخير', 'Charity funds'), L('دعم علاج المرضى المحتاجين.', 'Treatment support for patients in need.')),
      link('ShieldCheck', 'mint', CONTACT, L('خصوصية المريض', 'Patient privacy'), L('للاستفسار عن دعم حالة بعينها، تواصل مع فريق التبرّعات.', 'To ask about supporting a particular case, contact the donations team.')),
    ],
    acts: [a('كل الحملات', 'All campaigns', '65:1515'), a('دعم العلاج', 'Support treatment', 'donate?purpose=patients', true)],
  },
  {
    id: '65:1518', n: 34, path: 'donate/impact', kind: 'grid',
    crumbs: [DONATE_CRUMB],
    title: L('أين يذهب تبرّعك؟', 'Where your gift goes'), lede: L('تعرف على أوجه الدعم واختر المجال الأقرب إليك.', 'See the areas your gift supports and choose the one closest to you.'), icon: 'BookOpen',
    more: CHOOSE,
    cards: [
      { photo: 'giving', t: L('العلاج', 'Treatment'), x: L('المساهمة في تكاليف علاج المرضى.', 'Helping with patients’ treatment costs.'), to: '65:1523' },
      { photo: 'school', t: L('التعليم', 'Education'), x: L('المستلزمات المدرسية ودعم الأطفال.', 'School supplies and support for children.'), to: '51:2662' },
      { photo: 'giving', t: L('دعم العائلات', 'Supporting families'), x: L('استكشف برامج المؤسسة المجتمعية.', 'Explore the Foundation’s community programmes.'), to: '51:226' },
    ],
    next: L('تعرّف على برامج المؤسسة وتقاريرها السنوية.', 'Learn about the Foundation’s programmes and annual reports.'),
    acts: [a('التقارير السنوية', 'Annual reports', '65:1538'), a('جميع الحملات', 'All campaigns', '65:1515', true)],
  },
  {
    id: '65:1519', n: 35, path: 'donate/payment', kind: 'state', tone: 'mint',
    crumbs: [PAY_CRUMB],
    title: L('محاكاة الدفع', 'Payment simulation'), lede: L('هذه تجربة توضيحية لنتيجة الدفع. لن تُطلب بيانات بطاقة ولن يُخصم أي مبلغ.', 'This demonstrates a payment result. No card details are asked for and nothing is charged.'), icon: 'CreditCard',
    rows: [
      detail('CreditCard', 'sky', L('المبلغ المحدّد', 'Selected amount'), L('50 د.أ', '50 JOD')),
      link('Clock', 'mint', '65:1520', L('محاكاة تعذّر الدفع', 'Simulate a failed payment'), L('تجربة إعادة المحاولة.', 'Try the retry path.')),
    ],
    note: L('يمكنك إلغاء العملية والعودة إلى المراجعة دون فقدان اختياراتك.', 'You can cancel and go back to the review without losing your choices.'),
    acts: [a('إلغاء الدفع', 'Cancel payment', '65:1521'), a('محاكاة نجاح الدفع', 'Simulate a successful payment', '51:3174')],
  },
  {
    id: '65:1520', n: 36, path: 'donate/payment-failed', kind: 'state', tone: 'peach',
    crumbs: [PAY_CRUMB],
    title: L('تعذّر الدفع', 'Payment failed'), lede: L('لم تكتمل المحاولة التجريبية. احتفظنا باختياراتك كي لا تبدأ من جديد.', 'The demo attempt did not complete. We kept your choices so you don’t have to start again.'), icon: 'RefreshCw',
    rows: [detail('RefreshCw', 'sky', L('حالة العملية', 'Status'), L('غير مكتملة • DEMO-2048', 'Incomplete • DEMO-2048'))],
    note: L('لا يوجد خصم مالي في هذه المحاكاة.', 'Nothing is charged in this simulation.'),
    acts: [a('تعديل البيانات', 'Edit details', '51:2868'), a('إعادة المحاولة', 'Try again', '65:1519')],
  },
  {
    id: '65:1521', n: 37, path: 'donate/payment-cancelled', kind: 'state', tone: 'peach',
    crumbs: [PAY_CRUMB],
    title: L('أُلغيت عملية الدفع', 'Payment cancelled'), lede: L('عد إلى المراجعة عندما تكون مستعدًا لإتمام التبرّع.', 'Go back to the review when you are ready to complete your gift.'), icon: 'Info',
    rows: [detail('Info', 'sky', L('التبرّع غير مكتمل', 'Donation not completed'), L('لم يتم إصدار إيصال لهذه المحاولة.', 'No receipt was issued for this attempt.'))],
    note: L('لم يتم خصم أي مبلغ في هذه التجربة.', 'Nothing was charged in this demo.'),
    acts: [a('تعديل التبرّع', 'Edit your gift', '51:2868'), a('العودة للمراجعة', 'Back to the review', '51:3032')],
  },
  {
    id: '65:1522', n: 38, path: 'donate/receipt-preview', kind: 'state', tone: 'mint',
    crumbs: [a('إيصال التبرّع', 'Donation receipt', '51:3174')],
    title: L('معاينة الإيصال', 'Receipt preview'), lede: L('نسخة تجريبية للعرض فقط. لا تعتبر وثيقة دفع.', 'A demo copy for display only. It is not proof of payment.'), icon: 'FileCheck',
    rows: [
      detail('FileCheck', 'sky', L('رقم العملية', 'Transaction number'), L('DEMO-2026-0050', 'DEMO-2026-0050')),
      detail('HandHeart', 'mint', L('الحملة', 'Campaign'), L('العودة إلى المدرسة', 'Back to school')),
      detail('CalendarDays', 'lilac', L('التكرار', 'Frequency'), L('لمرة واحدة', 'One-time')),
      detail('CreditCard', 'peach', L('الإجمالي', 'Total'), L('50 د.أ', '50 JOD')),
    ],
    acts: [a('الرئيسية', 'Home', HOME), a('العودة للتأكيد', 'Back to confirmation', '51:3174')],
  },
  {
    id: '65:1523', n: 39, path: 'campaigns/charity-funds', kind: 'list',
    crumbs: [a('جميع الحملات', 'All campaigns', '65:1515')],
    title: L('صناديق الخير', 'Charity funds'), lede: L('ساهم في دعم المرضى غير القادرين على تحمّل تكاليف العلاج.', 'Help patients who cannot afford the cost of their treatment.'), icon: 'HeartHandshake',
    support: { photo: 'giving', t: L('صناديق الخير', 'Charity funds'), x: L('راجع وجهة التبرّع والمبلغ قبل تأكيد العملية.', 'Check the cause and the amount before you confirm.'), link: a('تواصل مع فريق الدعم', 'Contact the support team', CONTACT) },
    heading: L('كيف تساهم؟', 'How to give'),
    rows: [
      detail('HeartHandshake', 'sky', L('مساهمة في العلاج', 'A contribution to treatment'), L('اختر المبلغ المناسب لك قبل المتابعة.', 'Choose the amount that suits you before you continue.')),
      detail('CalendarHeart', 'mint', L('خيارات التكرار', 'How often'), L('يمكنك اختيار تبرّع لمرة واحدة أو شهريًا.', 'You can give once or every month.')),
    ],
    acts: [a('الحملات', 'Campaigns', '65:1515'), a('التبرّع لصناديق الخير', 'Give to the charity funds', 'donate?purpose=patients', true)],
  },
  {
    id: '65:1524', n: 40, path: 'campaigns/gaza-fund', kind: 'list',
    crumbs: [a('جميع الحملات', 'All campaigns', '65:1515')],
    title: L('صندوق غزة', 'Gaza fund'), lede: L('قدّم دعمًا لمرضى السرطان القادمين من غزة.', 'Support cancer patients who come from Gaza.'), icon: 'HandHeart',
    support: { photo: 'child', t: L('مساعدة في التبرّع', 'Help with giving'), x: L('يمكنك الرجوع للحملات لاختيار وجهة أخرى.', 'You can go back to the campaigns to choose another cause.'), link: a('عرض الحملات', 'View campaigns', '65:1515') },
    heading: L('خطوات التبرّع', 'How to give'),
    rows: [
      detail('HandHeart', 'sky', L('دعم المرضى', 'Supporting patients'), L('ساهم من خلال صندوق غزة.', 'Give through the Gaza fund.')),
      detail('ShieldCheck', 'mint', L('راجع اختيارك', 'Review your choice'), L('ستظهر وجهة التبرّع والمبلغ قبل التأكيد.', 'The cause and the amount appear before you confirm.')),
    ],
    acts: [a('طرق العطاء', 'Ways to give', '65:1582'), a('دعم صندوق غزة', 'Support the Gaza fund', 'donate?purpose=patients', true)],
  },
  {
    id: '65:1525', n: 41, path: 'cci/coverage', kind: 'list',
    crumbs: [CARE_CRUMB],
    title: L('تغطيات رعاية', 'Care cover'), lede: L('اختر الجهة التي ستتقدّم بالطلب لمعرفة خطوات الاشتراك.', 'Choose who is applying to see the steps to subscribe.'), icon: 'Users2',
    support: { photo: 'health', t: L('المنافع والتكلفة', 'Benefits and cost'), x: L('تأكّد من الشروط والمنافع لدى فريق رعاية قبل الاشتراك.', 'Confirm the terms and benefits with the Care team before you subscribe.'), link: a('تواصل مع الفريق', 'Contact the team', CONTACT) },
    heading: L('لمن التغطية؟', 'Who is the cover for?'),
    rows: [
      link('Users2', 'sky', '65:1526', L('الأفراد والعائلات', 'Individuals and families'), L('الاستفسار عن تغطية شخصية أو عائلية.', 'Ask about personal or family cover.')),
      link('Building2', 'mint', '65:1527', L('الشركات والمؤسسات', 'Companies and organisations'), L('طلب معلومات عن التغطية الجماعية.', 'Ask about group cover.')),
      link('RefreshCw', 'lilac', '65:1528', L('المشتركون الحاليون', 'Current members'), L('انتقل إلى خدمات تجديد الاشتراك.', 'Go to the renewal services.')),
    ],
    acts: [a('تغطية الشركات', 'Company cover', '65:1527'), a('تغطية الأفراد', 'Individual cover', '65:1526')],
  },
  {
    id: '65:1526', n: 42, path: 'cci/individuals', kind: 'list',
    crumbs: [a('تغطيات رعاية', 'Care cover', '65:1525')],
    title: L('اشتراك الأفراد', 'Individual cover'), lede: L('للاشتراك لنفسك أو لأحد أفراد عائلتك، اطلب تفاصيل التغطية أولًا.', 'To subscribe for yourself or a family member, ask for the cover details first.'), icon: 'IdCard',
    support: { photo: 'health', t: L('اشتراك قائم؟', 'Already a member?'), x: L('استخدم مسار تجديد الاشتراك لمتابعة عضويتك.', 'Use the renewal path to continue your membership.'), link: a('خدمات التجديد', 'Renewal services', '65:1528') },
    heading: L('قبل تقديم الطلب', 'Before you apply'),
    rows: [
      detail('IdCard', 'sky', L('بيانات المشترك', 'Member details'), L('جهّز بيانات الشخص الراغب بالاشتراك.', 'Have the details of the person to be covered ready.')),
      detail('FileCheck', 'mint', L('تفاصيل التغطية', 'Cover details'), L('راجع المنافع والاستثناءات وتاريخ بدء التغطية مع الفريق.', 'Go over the benefits, exclusions and start date with the team.')),
    ],
    acts: [a('مقارنة الخيارات', 'Compare options', '65:1525'), a('طلب اشتراك', 'Apply', '65:1529')],
  },
  {
    id: '65:1527', n: 43, path: 'cci/companies', kind: 'list',
    crumbs: [a('تغطيات رعاية', 'Care cover', '65:1525')],
    title: L('اشتراك الشركات', 'Company cover'), lede: L('تواصل مع رعاية للحصول على عرض يناسب فريقك.', 'Contact Care for a quote that suits your team.'), icon: 'Building2',
    support: { photo: 'desk', t: L('تغطية جماعية', 'Group cover'), x: L('اطلب من الفريق شرح آلية إضافة الموظفين وعائلاتهم.', 'Ask the team how employees and their families are added.'), link: a('التواصل مع الفريق', 'Contact the team', CONTACT) },
    heading: L('جهّز بيانات الجهة', 'Prepare your organisation’s details'),
    rows: [
      detail('Building2', 'sky', L('بيانات المؤسسة', 'Organisation details'), L('اسم الجهة وعدد الأفراد المتوقع.', 'The organisation’s name and the expected number of people.')),
      detail('Mail', 'mint', L('جهة الاتصال', 'Contact person'), L('بريد العمل ورقم التواصل مع ممثّل المؤسسة.', 'The representative’s work email and phone number.')),
    ],
    acts: [a('خيارات التغطية', 'Cover options', '65:1525'), a('طلب تواصل', 'Request a call', CONTACT)],
  },
  {
    id: '65:1528', n: 44, path: 'cci/membership', kind: 'form',
    crumbs: [CARE_CRUMB],
    title: L('تجديد الاشتراك', 'Renew your cover'), lede: L('راجع تفاصيل عضويتك قبل الانتقال إلى التجديد.', 'Review your membership before you move on to renewal.'), icon: 'IdCard',
    support: { photo: 'health', t: L('مساعدة في التجديد', 'Help with renewal'), x: L('إذا تعذّر الوصول للعضوية، تواصل مع فريق رعاية.', 'If you cannot reach your membership, contact the Care team.'), link: a('طلب المساعدة', 'Ask for help', CONTACT) },
    heading: L('ملخّص العضوية', 'Membership summary'),
    rows: [
      detail('IdCard', 'sky', L('رقم عضوية تجريبي', 'Demo membership number'), L('CARE-DEMO-24', 'CARE-DEMO-24')),
      detail('CalendarDays', 'mint', L('نوع الطلب', 'Request type'), L('تجديد اشتراك فردي', 'Individual renewal')),
    ],
    acts: [a('العودة إلى رعاية', 'Back to Care', '51:3295'), a('مراجعة التجديد', 'Review renewal', 'cci/renew')],
  },
  {
    id: '65:1529', n: 45, path: 'cci/apply', kind: 'form',
    crumbs: [a('اشتراك الأفراد', 'Individual cover', '65:1526')],
    title: L('طلب الاشتراك', 'Application'), lede: L('معاينة لطلب فردي. لا حاجة لإدخال بيانات حقيقية.', 'A preview of an individual application. No real details are needed.'), icon: 'IdCard',
    support: { photo: 'desk', t: L('مراجعة المنافع', 'Review the benefits'), x: L('تُعتمد قيمة الاشتراك وشروطه في بوابة رعاية.', 'The price and terms are confirmed in the Care portal.'), link: a('تفاصيل التغطية', 'Cover details', '65:1525') },
    heading: L('بيانات المشترك', 'Member details'),
    rows: [
      detail('IdCard', 'sky', L('اسم المشترك', 'Member name'), L('نور أحمد', 'Noor Ahmad')),
      detail('Users2', 'mint', L('نوع التغطية', 'Cover type'), L('فردية', 'Individual')),
      detail('Mail', 'lilac', L('البريد الإلكتروني', 'Email'), L('noor@example.com', 'noor@example.com')),
    ],
    acts: [a('تغيير التغطية', 'Change cover', '65:1525'), a('مراجعة الطلب', 'Review application', '65:1583')],
  },
  {
    id: '65:1530', n: 46, path: 'cci/apply/received', kind: 'state', tone: 'mint',
    crumbs: [CARE_CRUMB],
    title: L('تم استلام طلب التأمين', 'Application received'), lede: L('احتفظ بالرقم المرجعي عند متابعة طلبك.', 'Keep the reference number to follow up your application.'), icon: 'Check',
    rows: [detail('Check', 'sky', L('اشتراك فردي جديد', 'New individual cover'), L('CARE-1024', 'CARE-1024'))],
    note: L('هذا مثال لطلب غير ملزم. لم تُفعّل تغطية ولم يُخصم أي مبلغ.', 'This is a non-binding sample request. No cover was activated and nothing was charged.'),
    acts: [contactUs, a('العودة إلى رعاية', 'Back to Care', '51:3295')],
  },
  {
    id: '65:1531', n: 47, path: 'about-cancer', kind: 'grid',
    crumbs: [],
    title: L('عن السرطان', 'About cancer'), lede: L('استكشف المعلومات حسب الموضوع أو انتقل إلى خدمات المركز.', 'Explore information by topic or go to the Center’s services.'), icon: 'BookOpen',
    more: DETAILS,
    cards: [
      { photo: 'lab', t: L('أنواع السرطان', 'Types of cancer'), x: L('تصفّح الموضوعات بحسب نوع السرطان.', 'Browse topics by type of cancer.'), to: '65:1532' },
      { photo: 'aware', t: L('الكشف المبكر', 'Early detection'), x: L('تعرّف على خدمات الفحص المتاحة.', 'Find out about the screening services available.'), to: '65:1534' },
      { photo: 'pink', t: L('سرطان الثدي', 'Breast cancer'), x: L('استكشف البرنامج الأردني لسرطان الثدي.', 'Explore the Jordan Breast Cancer Program.'), to: '52:1195' },
    ],
    next: L('تبحث عن خدمة في المركز؟', 'Looking for a service at the Center?'),
    acts: [a('دليل الأطباء', 'Find a doctor', '65:1573'), a('خدمات المرضى', 'Patient services', '51:789')],
  },
  {
    id: '65:1532', n: 48, path: 'about-cancer/types', kind: 'grid',
    crumbs: [a('عن السرطان', 'About cancer', '65:1531')],
    title: L('أنواع السرطان', 'Types of cancer'), lede: L('اختر موضوعًا للاطّلاع على مصادر التوعية والخدمات ذات الصلة.', 'Choose a topic to see awareness resources and related services.'), icon: 'BookOpen',
    more: DETAILS,
    cards: [
      { photo: 'pink', t: L('سرطان الثدي', 'Breast cancer'), x: L('التوعية والخدمات المتخصصة.', 'Awareness and specialist services.'), to: '65:1533' },
      { photo: 'child', t: L('أورام الأطفال', 'Childhood cancers'), x: L('تعرّف على العيادة وخدماتها.', 'Learn about the clinic and its services.'), to: '65:1568' },
      { photo: 'lab', t: L('موضوعات أخرى', 'Other topics'), x: L('تواصل مع فريق المركز لطلب معلومات عن نوع محدد.', 'Contact the Center’s team for information about a particular type.'), to: CONTACT },
    ],
    next: L('دليل مختصر للموضوعات المتاحة في هذه المعاينة', 'A short guide to the topics in this preview'),
    acts: [a('دليل العيادات', 'Clinics guide', '51:1888'), a('جميع الموضوعات', 'All topics', '65:1531')],
  },
  {
    id: '65:1533', n: 49, path: 'about-cancer/breast', kind: 'list',
    crumbs: [a('أنواع السرطان', 'Types of cancer', '65:1532')],
    title: L('عن سرطان الثدي', 'About breast cancer'), lede: L('اختر المعلومات أو الخدمة التي تحتاجينها.', 'Choose the information or service you need.'), icon: 'Ribbon',
    support: { photo: 'aware', t: L('لديكِ سؤال؟', 'Have a question?'), x: L('تواصلي مع فريق البرنامج للحصول على المعلومات المناسبة.', 'Contact the program team for the right information.'), link: a('تواصلي معنا', 'Contact us', CONTACT) },
    heading: L('موضوعات تهمّك', 'Topics for you'),
    rows: [
      link('Ribbon', 'sky', '52:1195', L('التوعية', 'Awareness'), L('البرنامج الأردني لسرطان الثدي.', 'The Jordan Breast Cancer Program.')),
      link('ScanLine', 'mint', '65:1563', L('الفحص', 'Screening'), L('البحث عن مركز فحص.', 'Find a screening centre.')),
      link('Hospital', 'lilac', '51:2077', L('الخدمات الطبية', 'Medical services'), L('تعرّفي على عيادة أورام الثدي وفريقها.', 'Meet the breast cancer clinic and its team.')),
    ],
    acts: [a('البحث عن مركز', 'Find a centre', '65:1563'), a('استكشاف العيادة', 'Explore the clinic', '51:2077')],
  },
  {
    id: '65:1534', n: 50, path: 'about-cancer/early-detection', kind: 'list',
    crumbs: [a('عن السرطان', 'About cancer', '65:1531')],
    title: L('الكشف المبكر', 'Early detection'), lede: L('تعرّف على برامج الفحص وطرق التواصل قبل الزيارة.', 'Learn about screening programmes and how to get in touch before a visit.'), icon: 'ScanLine',
    support: { photo: 'nurse', t: L('قبل زيارتك', 'Before your visit'), x: L('تحقّق من مواعيد تقديم الخدمة مع الجهة المعنية.', 'Check the service times with the provider concerned.'), link: contactUs },
    heading: L('خدمات الفحص', 'Screening services'),
    rows: [
      link('ScanLine', 'sky', '65:1563', L('فحص الثدي', 'Breast screening'), L('العثور على مركز فحص.', 'Find a screening centre.')),
      link('CalendarHeart', 'mint', '52:1195', L('مبادرات التوعية', 'Awareness initiatives'), L('استكشاف فعاليات البرنامج.', 'Explore the program’s events.')),
      link('Phone', 'lilac', CONTACT, L('استفسارات الفحوصات الأخرى', 'Other screening questions'), L('التواصل مع المركز.', 'Contact the Center.')),
    ],
    acts: [a('التوعية', 'Awareness', '65:1531'), a('دليل مراكز الفحص', 'Screening centres', '65:1563')],
  },
  {
    id: '65:1536', n: 52, path: 'about/governance', kind: 'list',
    crumbs: [a('من نحن', 'About us', '65:1535')],
    title: L('الإدارة والحوكمة', 'Leadership and governance'), lede: L('استكشف الجهات المسؤولة عن برامج الدعم والرعاية والعمل المؤسسي.', 'Explore the bodies responsible for support programmes, care and institutional work.'), icon: 'Building2',
    support: { photo: 'campus', t: L('استفسارات إدارية', 'Administrative enquiries'), x: L('للتواصل مع إدارة المؤسسة أو المركز، حدّد الجهة المعنية.', 'To reach the administration of the Foundation or the Center, say which one you need.'), link: a('دليل التواصل', 'Contact directory', CONTACT) },
    heading: L('الجهات ومجالات العمل', 'Bodies and areas of work'),
    rows: [
      link('Building2', 'sky', '51:226', L('المؤسسة', 'The Foundation'), L('برامج جمع التبرعات ودعم المرضى.', 'Fundraising and patient support programmes.')),
      link('Hospital', 'mint', '51:478', L('المركز', 'The Center'), L('الرعاية الطبية والأبحاث والتعليم.', 'Medical care, research and education.')),
      link('FileText', 'lilac', '65:1538', L('التقارير', 'Reports'), L('استعراض خيارات الوصول للتقارير.', 'See how to get the reports.')),
    ],
    acts: [contactUs, a('الجوائز والاعتمادات', 'Awards and accreditations', '65:1535')],
  },
  {
    id: '65:1538', n: 54, path: 'about/reports', kind: 'list',
    crumbs: [a('من نحن', 'About us', '65:1535')],
    title: L('التقارير السنوية', 'Annual reports'), lede: L('اختر مجال التقرير الذي تبحث عنه لطلب النسخة المنشورة من الفريق.', 'Choose the report you are looking for to request the published copy from the team.'), icon: 'FileText',
    support: { photo: 'research', t: L('نسخ التقارير', 'Report copies'), x: L('حدّد السنة والجهة المطلوبة عند التواصل مع الفريق.', 'Give the year and the organisation when you contact the team.'), link: contactUs },
    heading: L('دليل التقارير', 'Reports guide'),
    rows: [
      link('FileText', 'sky', '65:1518', L('تقرير المؤسسة', 'Foundation report'), L('برامج الدعم وأوجه التبرّع.', 'Support programmes and where gifts go.')),
      link('Hospital', 'mint', '51:478', L('تقرير المركز', 'Center report'), L('الرعاية الطبية وخدمات المرضى.', 'Medical care and patient services.')),
      link('Microscope', 'lilac', '51:3512', L('النشاط البحثي', 'Research activity'), L('الأبحاث والتدريب.', 'Research and training.')),
    ],
    acts: [a('عن المؤسسة', 'About the Foundation', '51:226'), a('طلب نسخة من التقرير', 'Request a copy', CONTACT)],
  },
  {
    id: '65:1539', n: 55, path: 'contact', kind: 'list',
    crumbs: [],
    title: L('تواصل معنا', 'Contact us'), lede: L('اختر موضوع استفسارك للوصول إلى الخدمة المناسبة.', 'Choose the subject of your enquiry to reach the right service.'), icon: 'Headphones',
    support: { photo: 'reception', t: L('استفسارات عامة', 'General enquiries'), x: L('تصفّح دليل الخدمات للوصول إلى القسم المطلوب. لا تشارك بيانات طبية في هذا العرض.', 'Browse the services guide to reach the right department. Do not share medical information in this demo.'), link: a('دليل الموقع', 'Site guide', '65:1562') },
    heading: L('كيف نساعدك؟', 'How can we help?'),
    rows: [
      link('Headphones', 'sky', 'track', L('المرضى والمواعيد', 'Patients and appointments'), L('متابعة الطلب والزيارة.', 'Follow up a request or a visit.')),
      link('Globe', 'mint', '51:1286', L('المرضى الدوليون', 'International patients'), L('التقديم من خارج الأردن.', 'Applying from outside Jordan.')),
      link('HandHeart', 'lilac', '65:1582', L('التبرّع والدعم', 'Donations and support'), L('خيارات التبرّع والحملات.', 'Ways to give and campaigns.')),
    ],
    directory: {
      phones: [
        { label: L('المركز', 'The Center'), value: '+962 6 5300460' },
        { label: L('المؤسسة', 'The Foundation'), value: '+962 6 5500055' },
      ],
      emails: ['cancercare@khcf.jo', 'info@jbcp.jo', 'info@khcf.jo'],
    },
    acts: [a('الأسئلة الشائعة', 'FAQs', '65:1579'), a('الموقع والوصول', 'Location and access', '65:1580')],
  },
  {
    id: '65:1540', n: 56, path: 'khcc/research/studies', kind: 'list',
    crumbs: [a('الأبحاث والتعليم', 'Research and education', '51:3512')],
    title: L('الدراسات السريرية', 'Clinical studies'), lede: L('استكشف معلومات المشاركة وفريق البحث قبل طلب المزيد من التفاصيل.', 'Explore what taking part involves and who the research team are before you ask for more.'), icon: 'Microscope',
    support: { photo: 'research', t: L('ملاحظة', 'Note'), x: L('الدراسة المعروضة للتصميم فقط ولا تستقبل طلبات مشاركة.', 'The study shown is for the design only and does not take participants.'), link: a('العودة إلى الأبحاث', 'Back to research', '51:3512') },
    heading: L('دليل الدراسات', 'Studies guide'),
    rows: [
      link('Microscope', 'sky', '65:1576', L('دراسة متابعة تجربة المريض', 'Patient experience follow-up study'), L('مثال توضيحي لصفحة دراسة.', 'An example of a study page.')),
      link('ShieldCheck', 'mint', '65:1576', L('حقوق المشاركين', 'Participants’ rights'), L('الأسئلة التي يمكن طرحها قبل المشاركة.', 'Questions you can ask before taking part.')),
      link('Users2', 'lilac', '65:1541', L('الباحثون', 'Researchers'), L('البحث حسب المجال.', 'Search by field.')),
    ],
    acts: [a('دليل الباحثين', 'Researchers guide', '65:1541'), a('عرض مثال لدراسة', 'See a sample study', '65:1576')],
  },
  {
    id: '65:1541', n: 57, path: 'khcc/research/researchers', kind: 'grid',
    crumbs: [a('الأبحاث والتعليم', 'Research and education', '51:3512')],
    title: L('دليل الباحثين', 'Researchers guide'), lede: L('تصفّح الفرق البحثية حسب مجال الاهتمام.', 'Browse the research teams by area of interest.'), icon: 'BookOpen',
    more: DETAILS,
    cards: [
      { photo: 'lab', t: L('الأبحاث المخبرية', 'Laboratory research'), x: L('المجموعات البحثية في المختبر.', 'Research groups in the laboratory.'), to: '51:3512' },
      { photo: 'training', t: L('الدراسات السريرية', 'Clinical studies'), x: L('فرق متابعة الدراسات.', 'Study follow-up teams.'), to: '65:1540' },
      { photo: 'omar', t: L('التعليم الطبي', 'Medical education'), x: L('المدرّبون والبرامج الأكاديمية.', 'Trainers and academic programmes.'), to: '65:1542' },
    ],
    next: L('للتواصل مع باحث، حدّد المجال المطلوب', 'To contact a researcher, choose the field'),
    acts: [a('الأبحاث والتعليم', 'Research and education', '51:3512'), a('استفسار بحثي', 'Research enquiry', CONTACT)],
  },
  {
    id: '65:1542', n: 58, path: 'khcc/academy/programs', kind: 'grid',
    crumbs: [a('أكاديمية التدريب', 'Training Academy', '51:3769')],
    title: L('برامج التدريب', 'Training programmes'), lede: L('تصفّح نماذج المسارات واختر برنامجًا لاستعراض التفاصيل.', 'Browse sample tracks and choose a programme to see the details.'), icon: 'BookOpen',
    more: DETAILS,
    cards: [
      { photo: 'omar', t: L('التدريب السريري', 'Clinical training'), x: L('مسارات الممارسة السريرية.', 'Clinical practice tracks.'), to: '65:1577' },
      { photo: 'nurse', t: L('تمريض الأورام', 'Oncology nursing'), x: L('تواصل مع الأكاديمية لمعرفة الدورات.', 'Contact the academy about courses.'), to: CONTACT },
      { photo: 'lab', t: L('مهارات البحث العلمي', 'Research skills'), x: L('استكشف مجالات البحث.', 'Explore the research areas.'), to: '51:3512' },
    ],
    next: L('هل تحتاج معلومات عن التسجيل؟', 'Need information about registering?'),
    acts: [contactUs, a('عرض البرنامج', 'View the programme', '65:1577')],
  },
  {
    id: '65:1543', n: 59, path: 'media', kind: 'grid',
    crumbs: [],
    title: L('الدليل الإعلامي', 'Media centre'), lede: L('آخر أخبار المؤسسة والمركز والقصص والأنشطة المجتمعية.', 'The latest news, stories and community activities from the Foundation and the Center.'), icon: 'BookOpen',
    more: DETAILS,
    cards: [
      { photo: 'campus', t: L('الأخبار', 'News'), x: L('مستجدات المركز والمؤسسة.', 'Updates from the Center and the Foundation.'), to: '65:1544' },
      { photo: 'walk', t: L('الفعاليات', 'Events'), x: L('لقاءات التوعية والمشاركة.', 'Awareness and community events.'), to: '65:1546' },
      { photo: 'story', t: L('قصص التعافي', 'Recovery stories'), x: L('تجارب شخصية من رحلة العلاج.', 'Personal experiences of treatment.'), to: '65:1547' },
    ],
    next: L('المزيد من المؤسسة والمركز', 'More from the Foundation and the Center'),
    acts: [a('التقارير', 'Reports', '65:1538'), a('استكشف الفعاليات', 'Explore events', '65:1546')],
  },
  {
    id: '65:1544', n: 60, path: 'media/news', kind: 'grid',
    crumbs: [a('الدليل الإعلامي', 'Media centre', '65:1543')],
    title: L('أخبارنا', 'Our news'), lede: L('اختر موضوعًا لقراءة الخبر أو الاطّلاع على البرنامج المرتبط به.', 'Choose a story to read it or to see the programme behind it.'), icon: 'BookOpen',
    more: DETAILS,
    cards: [
      { photo: 'lab', t: L('من داخل المختبر', 'Inside the lab'), x: L('كيف يعمل فريق البحث؟', 'How does the research team work?'), to: '65:1545' },
      { photo: 'pink', t: L('أنشطة التوعية', 'Awareness activities'), x: L('برنامج التوعية بسرطان الثدي.', 'The breast cancer awareness program.'), to: '52:1195' },
      { photo: 'vol', t: L('سوار', 'SIWAR'), x: L('تعرّف على فرص التطوّع.', 'Find volunteering opportunities.'), to: '65:1549' },
    ],
    next: L('اكتشف المزيد من المحتوى', 'Discover more'),
    acts: [a('قصص التعافي', 'Recovery stories', '65:1547'), a('الدليل الإعلامي', 'Media centre', '65:1543')],
  },
  {
    id: '65:1545', n: 61, path: 'media/news/inside-the-lab', kind: 'list',
    crumbs: [a('أخبارنا', 'Our news', '65:1544')],
    title: L('تفاصيل الخبر', 'News story'), lede: L('من داخل المختبر • مادة تعريفية لعرض تصميم الخبر.', 'Inside the lab • an introductory piece showing the news layout.'), icon: 'Microscope',
    support: { photo: 'lab', t: L('اقرأ أيضًا', 'Read also'), x: L('استكشف مسارات التعليم والتدريب للمهتمين بهذا المجال.', 'Explore the education and training tracks if this field interests you.'), link: a('برامج التدريب', 'Training programmes', '65:1542') },
    heading: L('يوم مع فريق البحث', 'A day with the research team'),
    rows: [
      detail('Microscope', 'sky', L('كيف يبدأ البحث؟', 'How does research begin?'), L('يطرح الفريق سؤالًا بحثيًا ثم يحدّد منهج الدراسة.', 'The team asks a research question, then sets the study method.')),
      detail('BookOpen', 'mint', L('من البحث إلى المعرفة', 'From research to knowledge'), L('يُراجع الباحثون النتائج ويناقشونها قبل مشاركتها مع المجتمع العلمي.', 'Researchers review and discuss the results before sharing them with the scientific community.')),
    ],
    acts: [a('كل الأخبار', 'All news', '65:1544'), a('الأبحاث والتعليم', 'Research and education', '51:3512')],
  },
  {
    id: '65:1546', n: 62, path: 'media/events', kind: 'grid',
    crumbs: [a('الدليل الإعلامي', 'Media centre', '65:1543')],
    title: L('الفعاليات', 'Events'), lede: L('تعرّف على الأنشطة المجتمعية وفرص المشاركة.', 'Find community activities and ways to take part.'), icon: 'BookOpen',
    more: DETAILS,
    cards: [
      { photo: 'walk', t: L('مسيرة التوعية', 'Awareness walk'), x: L('معاينة لفعالية مجتمعية.', 'A preview of a community event.'), to: '65:1578' },
      { photo: 'vol', t: L('لقاء سوار', 'SIWAR meet-up'), x: L('اكتشف فرص التطوّع.', 'Discover volunteering opportunities.'), to: '65:1549' },
      { photo: 'pink', t: L('فكّري بالوردي', 'Think Pink'), x: L('أنشطة التوعية بسرطان الثدي.', 'Breast cancer awareness activities.'), to: '52:1195' },
    ],
    next: L('اختر الفعالية التي تودّ المشاركة فيها', 'Choose the event you would like to join'),
    acts: [a('الدليل الإعلامي', 'Media centre', '65:1543'), a('تفاصيل المسيرة', 'Walk details', '65:1578')],
  },
  {
    id: '65:1549', n: 65, path: 'get-involved/volunteer', kind: 'grid',
    crumbs: [SIWAR_CRUMB],
    title: L('فرص التطوّع', 'Volunteering opportunities'), lede: L('اختر فرصة تناسب اهتماماتك واكتشف خطوات المشاركة.', 'Choose an opportunity that suits your interests and see how to take part.'), icon: 'BookOpen',
    more: DETAILS,
    cards: [
      { photo: 'vol', t: L('الفعاليات المجتمعية', 'Community events'), x: L('تنظيم يوم توعوي.', 'Organise an awareness day.'), to: '65:1550' },
      { photo: 'school', t: L('دعم الأطفال', 'Supporting children'), x: L('المشاركة في تجهيز الحقائب.', 'Help pack school bags.'), to: '65:1551' },
      { photo: 'clinic', t: L('مساندة الزوّار', 'Helping visitors'), x: L('دعم فريق الاستقبال.', 'Support the reception team.'), to: '65:1551' },
    ],
    next: L('هل شاركت في سوار من قبل؟', 'Have you volunteered with SIWAR before?'),
    acts: [a('حسابي', 'My account', 'account'), a('تسجيل متطوّع', 'Register as a volunteer', '65:1551')],
  },
  {
    id: '65:1550', n: 66, path: 'get-involved/volunteer/community-events', kind: 'list',
    crumbs: [a('فرص التطوّع', 'Volunteering opportunities', '65:1549')],
    title: L('تفاصيل الفرصة', 'Opportunity details'), lede: L('المشاركة في تنظيم يوم توعوي مع برنامج سوار.', 'Helping organise an awareness day with the SIWAR program.'), icon: 'Users2',
    support: { photo: 'vol', t: L('قبل التسجيل', 'Before you register'), x: L('اختر المجال الذي يناسب وقتك واهتماماتك.', 'Choose the area that suits your time and interests.'), link: a('استفسارات', 'Enquiries', CONTACT) },
    heading: L('الفعاليات المجتمعية', 'Community events'),
    rows: [
      detail('Users2', 'sky', L('المهمة', 'The role'), L('استقبال الزوار وإرشادهم إلى نقاط النشاط.', 'Welcoming visitors and showing them to the activity points.')),
      detail('CalendarDays', 'mint', L('التوقيت', 'Timing'), L('يُنسّق مع الفريق بعد مراجعة طلب التطوّع.', 'Arranged with the team once your application is reviewed.')),
      detail('Globe', 'lilac', L('المكان', 'Place'), L('عمّان • مثال لفرصة تطوّع.', 'Amman • a sample opportunity.')),
    ],
    acts: [a('جميع الفرص', 'All opportunities', '65:1549'), a('تقديم طلب تطوّع', 'Apply to volunteer', '65:1551')],
  },
  {
    id: '65:1551', n: 67, path: 'get-involved/volunteer/register', kind: 'form',
    crumbs: [SIWAR_CRUMB],
    title: L('تسجيل متطوّع', 'Volunteer registration'), lede: L('راجع بيانات المشاركة في النموذج التجريبي.', 'Review your details in the demo form.'), icon: 'Users2',
    support: { photo: 'vol', t: L('بيانات افتراضية', 'Sample details'), x: L('هذه معاينة لتجربة التسجيل مع سوار ولا تنشئ تسجيلًا فعليًا.', 'This previews registering with SIWAR and does not create a real registration.'), link: a('عودة إلى سوار', 'Back to SIWAR', '52:1400') },
    heading: L('طلب تطوّع', 'Volunteer application'),
    rows: [
      detail('Users2', 'sky', L('الاسم', 'Name'), L('نور أحمد', 'Noor Ahmad')),
      detail('Mail', 'mint', L('البريد الإلكتروني', 'Email'), L('noor@example.com', 'noor@example.com')),
      detail('CalendarDays', 'lilac', L('التفرّغ', 'Availability'), L('نهاية الأسبوع', 'Weekends')),
    ],
    acts: [a('تغيير الفرصة', 'Change opportunity', '65:1549'), a('تجربة إرسال الطلب', 'Try sending the application', '65:1552')],
  },
  {
    id: '65:1552', n: 68, path: 'get-involved/volunteer/received', kind: 'state', tone: 'mint',
    crumbs: [SIWAR_CRUMB],
    title: L('تم استلام التسجيل', 'Registration received'), lede: L('شكرًا لاهتمامك بالمشاركة في سوار.', 'Thank you for your interest in volunteering with SIWAR.'), icon: 'Check',
    rows: [detail('Check', 'sky', L('مرجع تجريبي', 'Demo reference'), L('SIWAR-42', 'SIWAR-42'))],
    note: L('لم تُرسل بيانات إلى فريق التطوّع.', 'No details were sent to the volunteering team.'),
    acts: [a('الرئيسية', 'Home', HOME), a('استعراض الفرص', 'Browse opportunities', '65:1549')],
  },
  {
    id: '65:1556', n: 72, path: 'search/guide', kind: 'form',
    crumbs: [],
    title: L('البحث في الموقع', 'Search the site'), lede: L('اختر مثالًا للبحث أو انتقل مباشرة إلى الخدمة المطلوبة.', 'Choose a sample search or go straight to the service you need.'), icon: 'FileText',
    support: { photo: 'clinic', t: L('اختصارات', 'Shortcuts'), x: L('للوصول إلى أقسام الموقع استعرض دليل الخدمات.', 'Browse the services guide to reach any part of the site.'), link: a('خريطة الموقع', 'Site map', '65:1562') },
    heading: L('البحث في المحتوى', 'Search the content'),
    rows: [
      link('FileText', 'sky', '65:1561', L('عبارة البحث التجريبية', 'Sample search'), L('عيادة أورام الثدي', 'Breast cancer clinic')),
      link('Users2', 'mint', '65:1573', L('البحث باسم الطبيب', 'Search by doctor'), L('دليل الأطباء', 'Find a doctor')),
      link('Hospital', 'lilac', '51:1888', L('البحث حسب الخدمة', 'Search by service'), L('العيادات والأقسام', 'Clinics and departments')),
    ],
    acts: [a('مثال بلا نتائج', 'Example with no results', '65:1558'), a('بحث', 'Search', '65:1561')],
  },
  {
    id: '65:1557', n: 73, path: 'search/results', kind: 'list',
    crumbs: [SEARCH_CRUMB],
    title: L('نتائج البحث', 'Search results'), lede: L('ثلاث نتائج عن «عيادة أورام الثدي».', 'Three results for “breast cancer clinic”.'), icon: 'Hospital',
    support: { photo: 'clinic', t: L('ما زلت تبحث؟', 'Still looking?'), x: L('يمكنك الاستفسار عن الوصول إلى القسم المناسب.', 'You can ask how to reach the right department.'), link: contactUs },
    heading: L('النتائج الأقرب', 'Closest matches'),
    rows: [
      link('Hospital', 'sky', '51:2077', L('عيادة أورام الثدي', 'Breast cancer clinic'), L('الخدمات والفريق الطبي.', 'Services and medical team.')),
      link('Users2', 'mint', '51:1520', L('الفريق الطبي', 'Medical team'), L('أطباء عيادة أورام الثدي.', 'The breast cancer clinic’s doctors.')),
      link('Ribbon', 'lilac', '65:1533', L('التوعية بسرطان الثدي', 'Breast cancer awareness'), L('معلومات عن الفحص والدعم.', 'Information on screening and support.')),
    ],
    acts: [a('جميع العيادات', 'All clinics', '51:1888'), a('بحث جديد', 'New search', '65:1556')],
  },
  {
    id: '65:1558', n: 74, path: 'search/empty', kind: 'state', tone: 'peach',
    crumbs: [SEARCH_CRUMB],
    title: L('لا توجد نتائج', 'No results'), lede: L('لم نجد نتائج مطابقة لعبارة البحث. جرّب اسم العيادة أو التخصص فقط.', 'Nothing matched your search. Try just the clinic or the specialty.'), icon: 'Info',
    rows: [link('Info', 'sky', '65:1557', L('اقتراح للبحث', 'Suggested search'), L('عيادة أورام الثدي', 'Breast cancer clinic'))],
    note: L('يمكنك أيضًا استخدام دليل الأطباء.', 'You can also use the doctors guide.'),
    acts: [a('جميع العيادات', 'All clinics', '51:1888'), a('تعديل البحث', 'Edit search', '65:1556')],
  },
  {
    id: '65:1559', n: 75, path: 'not-found', kind: 'state', tone: 'peach',
    crumbs: [],
    title: L('الصفحة غير موجودة', 'Page not found'), lede: L('ربما تغيّر عنوان الصفحة أو لم يعد الرابط متاحًا.', 'The page may have moved, or the link may no longer work.'), icon: 'Link',
    rows: [link('Link', 'sky', '65:1562', L('انتقل إلى دليل الموقع', 'Go to the site guide'), L('تصفّح الأقسام والخدمات.', 'Browse the sections and services.'))],
    note: L('رمز الخطأ ٤٠٤', 'Error code 404'),
    acts: [a('البحث', 'Search', '65:1556'), a('العودة للرئيسية', 'Back to home', HOME)],
  },
  {
    id: '65:1560', n: 76, path: 'search/error', kind: 'state', tone: 'peach',
    crumbs: [SEARCH_CRUMB],
    title: L('تعذّر تحميل الصفحة', 'Couldn’t load the page'), lede: L('لم نتمكن من عرض نتائج البحث الآن.', 'We couldn’t show the search results just now.'), icon: 'RefreshCw',
    rows: [detail('RefreshCw', 'sky', L('تحقّق من الاتصال', 'Check your connection'), L('ثم حاول تحميل النتائج مرة أخرى.', 'Then try loading the results again.'))],
    note: L('لن تحتاج إلى إعادة اختيار الموضوع.', 'You won’t need to choose the topic again.'),
    acts: [a('العودة للبحث', 'Back to search', '65:1556'), a('إعادة المحاولة', 'Try again', '65:1561')],
  },
  {
    id: '65:1561', n: 77, path: 'search/loading', kind: 'state', tone: 'mint',
    crumbs: [SEARCH_CRUMB],
    title: L('جارٍ البحث', 'Searching'), lede: L('نبحث عن «عيادة أورام الثدي» في دليل الموقع.', 'Searching the site guide for “breast cancer clinic”.'), icon: 'Clock',
    rows: [detail('Clock', 'sky', L('نجهّز النتائج', 'Preparing the results'), L('يرجى الانتظار قليلًا.', 'Please wait a moment.'))],
    note: L('نموذج لحالة التحميل', 'A sample loading state'),
    acts: [a('إلغاء', 'Cancel', '65:1556'), a('عرض النتائج', 'Show results', '65:1557')],
  },
  {
    id: '65:1562', n: 78, path: 'sitemap', kind: 'grid',
    crumbs: [],
    title: L('دليل الموقع', 'Site guide'), lede: L('انتقل إلى أهم خدمات المؤسسة والمركز.', 'Go to the main services of the Foundation and the Center.'), icon: 'BookOpen',
    more: DETAILS,
    cards: [
      { photo: 'consult', t: L('للمرضى', 'For patients'), x: L('العلاج والبوابة والمواعيد.', 'Treatment, the portal and appointments.'), to: '51:789' },
      { photo: 'giving', t: L('للمتبرّعين', 'For donors'), x: L('الحملات وطرق العطاء.', 'Campaigns and ways to give.'), to: '65:1582' },
      { photo: 'research', t: L('للباحثين', 'For researchers'), x: L('الأبحاث والتعليم والتدريب.', 'Research, education and training.'), to: '51:3512' },
    ],
    next: L('روابط تهمّك', 'Useful links'),
    acts: [a('الأسئلة الشائعة', 'FAQs', '65:1579'), a('المركز الإعلامي', 'Media centre', '65:1543')],
  },
  {
    id: '65:1563', n: 79, path: 'jbcp/screening-centres', kind: 'list',
    crumbs: [JBCP_CRUMB],
    title: L('العثور على مركز فحص', 'Find a screening centre'), lede: L('حدّدي موقعك للاستفسار عن خيارات الفحص القريبة.', 'Choose your area to ask about screening near you.'), icon: 'Hospital',
    support: { photo: 'nurse', t: L('قبل الزيارة', 'Before your visit'), x: L('تأكّدي من موقع المركز والوقت المتاح قبل التوجّه إليه.', 'Check the centre’s location and opening times before you go.'), link: a('البرنامج الأردني', 'The Jordan program', '52:1195') },
    heading: L('اختاري المنطقة', 'Choose your area'),
    rows: [
      link('Hospital', 'sky', CONTACT, L('عمّان', 'Amman'), L('طلب معلومات عن مراكز الفحص.', 'Ask about screening centres.')),
      link('Globe', 'mint', CONTACT, L('المحافظات الأخرى', 'Other governorates'), L('الاستفسار عن المركز الأقرب.', 'Ask about the nearest centre.')),
    ],
    acts: [a('الكشف المبكر', 'Early detection', '65:1534'), a('التواصل مع البرنامج', 'Contact the program', CONTACT)],
  },
  {
    id: '65:1564', n: 80, path: 'jbcp/register', kind: 'form',
    crumbs: [JBCP_CRUMB],
    title: L('التسجيل في الحملة', 'Campaign registration'), lede: L('فكّري بالوردي • نموذج تجريبي للمشاركة في الحملة.', 'Think Pink • a demo form for joining the campaign.'), icon: 'Users2',
    support: { photo: 'pink', t: L('قبل التأكيد', 'Before you confirm'), x: L('التسجيل تجريبي ولن تُرسل بياناتك.', 'Registration is a demo and your details are not sent.'), link: a('التواصل مع البرنامج', 'Contact the program', CONTACT) },
    heading: L('بيانات المشاركة', 'Your details'),
    rows: [
      detail('Users2', 'sky', L('الاسم', 'Name'), L('نور أحمد', 'Noor Ahmad')),
      detail('Mail', 'mint', L('بريد التواصل', 'Contact email'), L('noor@example.com', 'noor@example.com')),
    ],
    acts: [a('العودة للبرنامج', 'Back to the program', '52:1195'), a('تأكيد التسجيل التجريبي', 'Confirm demo registration', '110:9347')],
  },
  doctor('65:1565', 81, 'yazan-almasri', 'yazan', L('د. يزن المصري', 'Dr Yazan Al-Masri'), L('استشاري الجراحة • فريق عيادة أورام الثدي', 'Consultant surgeon • Breast cancer clinic team'), L('جراحة الثدي', 'Breast surgery')),
  doctor('65:1566', 82, 'salma-nasser', 'salma', L('د. سلمى ناصر', 'Dr Salma Nasser'), L('استشارية العلاج الإشعاعي • فريق عيادة أورام الثدي', 'Consultant in radiotherapy • Breast cancer clinic team'), L('الأورام الإشعاعية', 'Radiation oncology')),
  doctor('65:1567', 83, 'omar-issa', 'omar', L('د. عمر عيسى', 'Dr Omar Issa'), L('أخصائي الأشعة التشخيصية • فريق عيادة أورام الثدي', 'Diagnostic radiology specialist • Breast cancer clinic team'), L('تصوير الثدي', 'Breast imaging')),
  department('65:1568', 84, 'khcc/services/pediatric', 'child', L('أورام الأطفال', 'Childhood cancers'), L('الرعاية والدعم للعائلات • مركز الحسين للسرطان', 'Care and support for families • King Hussein Cancer Center'), L('الأطفال وعائلاتهم • استفسر عن الخدمة المناسبة قبل الزيارة.', 'Children and their families • ask about the right service before your visit.')),
  department('65:1569', 85, 'khcc/services/imaging', 'machine', L('الأشعة التشخيصية', 'Diagnostic imaging'), L('التصوير والفحوصات • مركز الحسين للسرطان', 'Imaging and tests • King Hussein Cancer Center'), L('الأشعة التشخيصية • استفسر عن الخدمة المناسبة قبل الزيارة.', 'Diagnostic imaging • ask about the right service before your visit.')),
  department('65:1570', 86, 'khcc/services/radiation', 'radio', L('العلاج الإشعاعي', 'Radiotherapy'), L('جلسات ومتابعة العلاج • مركز الحسين للسرطان', 'Sessions and follow-up • King Hussein Cancer Center'), L('العلاج الإشعاعي • استفسر عن الخدمة المناسبة قبل الزيارة.', 'Radiotherapy • ask about the right service before your visit.')),
  department('65:1571', 87, 'khcc/services/laboratories', 'lab', L('المختبرات', 'Laboratories'), L('التحاليل وتقارير الفحوصات • مركز الحسين للسرطان', 'Tests and lab reports • King Hussein Cancer Center'), L('المختبرات • استفسر عن الخدمة المناسبة قبل الزيارة.', 'Laboratories • ask about the right service before your visit.')),
  department('65:1572', 88, 'khcc/patients/support', 'therapy', L('الدعم النفسي والاجتماعي', 'Psychosocial support'), L('مساندة المرضى وعائلاتهم • مركز الحسين للسرطان', 'Supporting patients and their families • King Hussein Cancer Center'), L('الدعم النفسي والاجتماعي • استفسر عن الخدمة المناسبة قبل الزيارة.', 'Psychosocial support • ask about the right service before your visit.')),
  {
    id: '65:1573', n: 89, path: 'khcc/find-a-doctor', kind: 'form',
    crumbs: [a('خدمات المرضى', 'Patient services', '51:789')],
    title: L('البحث في دليل الأطباء', 'Search the doctors guide'), lede: L('اختر التخصص أو العيادة أولًا لعرض الفريق المناسب.', 'Choose a specialty or a clinic first to see the right team.'), icon: 'Users2',
    support: { photo: 'clinic', t: L('تحتاج مساعدة؟', 'Need help?'), x: L('يمكنك استعراض الأقسام حسب الخدمة والعودة للدليل.', 'You can browse the departments by service and come back to the guide.'), link: a('دليل الأقسام', 'Departments guide', '51:1888') },
    heading: L('البحث في دليل الأطباء', 'Search the doctors guide'),
    rows: [
      link('Users2', 'sky', '51:1888', L('التخصص', 'Specialty'), L('جميع التخصصات', 'All specialties')),
      link('Hospital', 'mint', '51:1888', L('العيادة', 'Clinic'), L('جميع العيادات والأقسام', 'All clinics and departments')),
      link('FileText', 'lilac', '51:1520', L('بحث مقترح', 'Suggested search'), L('فريق عيادة أورام الثدي', 'Breast cancer clinic team')),
    ],
    acts: [a('جميع العيادات', 'All clinics', '51:1888'), a('عرض فريق عيادة الثدي', 'View the breast clinic team', '51:1520')],
  },
  {
    id: '65:1576', n: 92, path: 'khcc/research/studies/patient-experience', kind: 'list',
    crumbs: [a('الدراسات السريرية', 'Clinical studies', '65:1540')],
    title: L('تفاصيل الدراسة', 'Study details'), lede: L('تجربة المريض خلال الزيارة • دراسة افتراضية وليست دعوة للمشاركة.', 'Patient experience during the visit • a hypothetical study, not an invitation to take part.'), icon: 'ClipboardList',
    support: { photo: 'research', t: L('المشاركة في الدراسات', 'Taking part in studies'), x: L('تُحدّد أهلية المشاركة من خلال الفريق المختص.', 'Eligibility is decided by the responsible team.'), link: a('دليل الأبحاث', 'Research guide', '51:3512') },
    heading: L('ملخّص الدراسة', 'Study summary'),
    rows: [
      detail('ClipboardList', 'sky', L('الهدف', 'Aim'), L('استكشاف تجربة الوصول إلى الخدمات ومواعيد الزيارة.', 'To explore how people reach services and visit appointments.')),
      detail('ShieldCheck', 'mint', L('قبل المشاركة', 'Before taking part'), L('اسأل الفريق عن الهدف والإجراءات والخصوصية وحرية الانسحاب.', 'Ask the team about the aim, the procedures, privacy and your freedom to withdraw.')),
      link('Mail', 'lilac', CONTACT, L('التواصل', 'Contact'), L('لأي سؤال راجع فريق البحث.', 'For any question, ask the research team.')),
    ],
    acts: [a('العودة للدراسات', 'Back to studies', '65:1540'), a('التواصل مع الفريق', 'Contact the team', CONTACT)],
  },
  {
    id: '65:1577', n: 93, path: 'khcc/academy/programs/clinical', kind: 'list',
    crumbs: [a('برامج التدريب', 'Training programmes', '65:1542')],
    title: L('تفاصيل البرنامج', 'Programme details'), lede: L('التدريب السريري • معاينة لصفحة برنامج تدريبي.', 'Clinical training • a preview of a programme page.'), icon: 'GraduationCap',
    support: { photo: 'omar', t: L('أكاديمية التدريب', 'Training Academy'), x: L('استكشف المسارات التدريبية الأخرى.', 'Explore the other training tracks.'), link: a('العودة للأكاديمية', 'Back to the academy', '51:3769') },
    heading: L('عن البرنامج', 'About the programme'),
    rows: [
      detail('GraduationCap', 'sky', L('الفئة المستهدفة', 'Who it is for'), L('للعاملين والمهتمين بالتدريب في المجال الصحي.', 'Health workers and anyone interested in health training.')),
      detail('CalendarDays', 'mint', L('مواعيد التدريب', 'Training dates'), L('راجع توفر الدورات وشروط التسجيل مع الأكاديمية.', 'Check course availability and entry requirements with the academy.')),
    ],
    acts: [a('برامج أخرى', 'Other programmes', '65:1542'), a('استفسار عن التسجيل', 'Ask about registering', CONTACT)],
  },
  {
    id: '65:1578', n: 94, path: 'media/events/awareness-walk', kind: 'list',
    crumbs: [a('الفعاليات', 'Events', '65:1546')],
    title: L('تفاصيل الفعالية', 'Event details'), lede: L('يوم للتوعية المجتمعية • نموذج لصفحة فعالية.', 'A community awareness day • a sample event page.'), icon: 'CalendarDays',
    support: { photo: 'walk', t: L('هل لديك سؤال؟', 'Have a question?'), x: L('للمزيد من المعلومات تواصل مع فريق البرنامج.', 'For more information, contact the program team.'), link: contactUs },
    heading: L('تفاصيل يوم التوعية', 'About the awareness day'),
    rows: [
      detail('CalendarDays', 'sky', L('موعد الفعالية', 'Date'), L('يُعلن عند اعتماد برنامج النشاط.', 'Announced once the programme is approved.')),
      detail('Globe', 'mint', L('المكان', 'Place'), L('عمّان • يتم تأكيد نقطة اللقاء عند التسجيل.', 'Amman • the meeting point is confirmed when you register.')),
      link('Users2', 'lilac', '65:1550', L('المشاركة', 'Taking part'), L('يمكنك المساهمة ضمن فريق سوار.', 'You can help as part of the SIWAR team.')),
    ],
    acts: [a('كل الفعاليات', 'All events', '65:1546'), a('فرص المشاركة', 'Ways to take part', '65:1549')],
  },
  {
    id: '65:1579', n: 95, path: 'faq', kind: 'list',
    crumbs: [],
    title: L('الأسئلة الشائعة', 'Frequently asked questions'), lede: L('اختر السؤال للانتقال إلى الخدمة المرتبطة به.', 'Choose a question to go to the service it relates to.'), icon: 'FileText',
    support: { photo: 'desk', t: L('لم تجد إجابة؟', 'Didn’t find an answer?'), x: L('استعرض خدمات المؤسسة والمركز حسب القسم.', 'Browse the services of the Foundation and the Center by section.'), link: a('دليل الموقع', 'Site guide', '65:1562') },
    heading: L('الأكثر شيوعًا', 'Most asked'),
    rows: [
      link('FileText', 'sky', '51:1058', L('كيف أبدأ طلب علاج؟', 'How do I start a treatment request?'), L('اختر مسار التقديم حسب مكان وجودك.', 'Choose how to apply depending on where you are.')),
      link('Clock', 'mint', 'track', L('أين أتابع الطلب؟', 'Where do I follow up my request?'), L('ادخل إلى البوابة وتابع حالة طلبك.', 'Sign in to the portal and follow your request.')),
      link('HandHeart', 'lilac', '65:1515', L('كيف أختار حملة للتبرّع؟', 'How do I choose a campaign?'), L('استعرض الحملات وحدّد وجهة التبرّع.', 'Browse the campaigns and choose a cause.')),
    ],
    acts: [a('البحث في الموقع', 'Search the site', '65:1556'), contactUs],
  },
  {
    id: '65:1580', n: 96, path: 'khcc/location', kind: 'list',
    crumbs: [a('المركز', 'The Center', '51:478')],
    title: L('الموقع والوصول', 'Location and access'), lede: L('مركز الحسين للسرطان • عمّان، الأردن.', 'King Hussein Cancer Center • Amman, Jordan.'), icon: 'Hospital',
    support: { photo: 'campus', t: L('من خارج الأردن', 'From outside Jordan'), x: L('تواصل مع مكتب المرضى الدوليين قبل السفر.', 'Contact the international patients office before you travel.'), link: a('مكتب المرضى الدوليين', 'International patients office', '51:1286') },
    heading: L('تخطيط الزيارة', 'Planning your visit'),
    rows: [
      detail('Hospital', 'sky', L('عنوان المركز', 'Address'), L('شارع الملكة رانيا، بجانب الجامعة الأردنية.', 'Queen Rania Street, next to the University of Jordan.')),
      detail('Phone', 'mint', L('هاتف المركز', 'Phone'), L('‎+962 6 5300460', '+962 6 5300460')),
      link('CalendarDays', 'lilac', '65:1512', L('قبل الوصول', 'Before you arrive'), L('راجع تفاصيل موعدك والمبنى المطلوب.', 'Check your appointment and which building to go to.')),
    ],
    acts: [a('التواصل', 'Contact', CONTACT), a('الاستعداد للزيارة', 'Prepare for your visit', '65:1512')],
  },
  {
    id: '65:1581', n: 97, path: 'privacy', kind: 'list',
    crumbs: [],
    title: L('خصوصية البيانات', 'Data privacy'), lede: L('دليل لاستخدام نموذج العرض دون مشاركة بيانات شخصية.', 'How to use the demo without sharing personal data.'), icon: 'ShieldCheck',
    support: { photo: 'desk', t: L('خدمات المرضى', 'Patient services'), x: L('استخدم القنوات المعتمدة عند مشاركة أي وثائق.', 'Use the official channels whenever you share documents.'), link: a('بوابة المرضى', 'Patient portal', '65:1575') },
    heading: L('الخصوصية في هذا العرض', 'Privacy in this demo'),
    rows: [
      detail('ShieldCheck', 'sky', L('بيانات افتراضية', 'Sample data'), L('الأسماء والملفات الظاهرة أمثلة لتوضيح التصميم.', 'The names and files shown are examples to illustrate the design.')),
      detail('LockKeyhole', 'mint', L('حماية معلوماتك', 'Protecting your information'), L('لا تُدخل بيانات هوية أو معلومات دفع حقيقية في النموذج.', 'Do not enter real ID or payment details in the demo.')),
      link('Mail', 'lilac', CONTACT, L('الاستفسارات', 'Questions'), L('راجع الجهة المختصة للاطّلاع على السياسة المنشورة.', 'Ask the responsible office for the published policy.')),
    ],
    acts: [contactUs, a('العودة للرئيسية', 'Back to home', HOME)],
  },
  {
    id: '65:1582', n: 98, path: 'donate/ways', kind: 'grid',
    crumbs: [DONATE_CRUMB],
    title: L('اختيار وجهة التبرّع', 'Choose where to give'), lede: L('اختر كيف ترغب أن تساهم قبل تحديد المبلغ.', 'Choose how you would like to give before you set the amount.'), icon: 'BookOpen',
    more: CHOOSE,
    cards: [
      { photo: 'giving', t: L('دعم علاج مريض', 'Support a patient’s treatment'), x: L('تبرّع من خلال صناديق الخير.', 'Give through the charity funds.'), to: '65:1517' },
      { photo: 'school', t: L('حملة محدّدة', 'A specific campaign'), x: L('استعرض الحملات واختر إحداها.', 'Browse the campaigns and pick one.'), to: '65:1515' },
      { photo: 'giving', t: L('عطاء شهري', 'Monthly giving'), x: L('راجع طريقة المساهمة الدورية.', 'See how regular giving works.'), to: '65:1516' },
    ],
    next: L('تعرّف على المجالات التي يدعمها تبرّعك', 'See the areas your gift supports'),
    acts: [a('أثر التبرّع', 'Impact of giving', '65:1518'), a('جميع الحملات', 'All campaigns', '65:1515', true)],
  },
  {
    id: '65:1583', n: 99, path: 'cci/apply/payment', kind: 'state', tone: 'mint',
    crumbs: [CARE_CRUMB],
    title: L('الاشتراك والدفع', 'Subscription and payment'), lede: L('خطوة تأكيد تجريبية قبل إتمام الطلب في بوابة رعاية.', 'A demo confirmation step before the request is completed in the Care portal.'), icon: 'FileCheck',
    rows: [
      detail('FileCheck', 'sky', L('طلب فردي', 'Individual application'), L('اشتراك فردي جديد', 'New individual cover')),
      detail('CreditCard', 'mint', L('الدفع', 'Payment'), L('يتم تحديد قيمة الاشتراك في البوابة المعتمدة.', 'The price is set in the official portal.')),
    ],
    note: L('لا يتم تحصيل أي مبلغ في العرض.', 'Nothing is charged in this demo.'),
    acts: [a('تعديل الطلب', 'Edit the application', '65:1529'), a('محاكاة تأكيد الطلب', 'Simulate confirming the request', '65:1530')],
  },
]

for (const p of KH_PAGES) FRAME_PATH[p.id] = p.path
// the patient portal's own screens (khcc/patients/portal/…)
for (const [view, frame] of Object.entries(PORTAL_VIEWS)) FRAME_PATH[frame] = portalPath(view)
/* account screens 112–117 */
Object.assign(FRAME_PATH, {
  '197:10157': 'account', '197:10158': 'account/info', '197:10159': 'account/donations',
  '197:10160': 'account/care', '197:10161': 'account/volunteer', '197:10162': 'account/settings',
})

const BY_PATH = new Map(KH_PAGES.map((p) => [p.path, p]))

/** The Figma template page at a site path, if there is one. */
export const khPage = (path: string) => BY_PATH.get(path)

/** A prototype destination (frame id) or a site path, as a path relative to the locale root. */
export function khTarget(to?: string): string | undefined {
  if (to === undefined) return undefined
  return /^\d+:\d+$/.test(to) ? FRAME_PATH[to] : to
}
