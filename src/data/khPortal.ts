/**
 * Figma "بوابة المريض • Patient Portal" (24 desktop frames, with their 834 and 390 variants).
 * Arabic is verbatim from the design, separators and spacing included (rendered with white-space: pre-wrap);
 * the English is written for the demo. Every value here is illustrative demo data.
 */
import type { L10n } from '@/composables/useLocalized'

const t = (ar: string, en: string): L10n => ({ ar, en })

/** Where each portal view lives under khcc/patients/portal, and the Figma frame it is built from. */
export const PORTAL_VIEWS = {
  '': '65:1510',
  'sign-in': '65:1575',
  register: '65:1553',
  verify: '65:1554',
  account: '65:1555',
  appointments: '65:1511',
  'appointments/book': '230:11836',
  'appointments/confirmed': '230:11435',
  lab: '138:9645',
  imaging: '138:10098',
  reports: '138:10551',
  medicines: '138:11004',
  team: '138:11457',
  documents: '127:8660',
  requests: '65:1514',
  'requests/new': '51:1058',
  'requests/new/local': '65:1574',
  'requests/new/local/review': '65:1507',
  'requests/new/local/sent': '65:1508',
  'requests/DEMO-2048': '65:1509',
  'requests/new/international': '65:1513',
  'requests/new/international/review': '108:9263',
  'requests/new/international/sent': '65:1584',
  'requests/INT-DEMO-24': '108:9302',
} as const
export type PortalView = keyof typeof PORTAL_VIEWS
export const PORTAL = 'khcc/patients/portal'
export const portalPath = (view: PortalView | string) => (view ? `${PORTAL}/${view}` : PORTAL)

export const isPortalView = (view: string): view is PortalView => Object.hasOwn(PORTAL_VIEWS, view)

/* ───────────── shell ───────────── */

export type NavKey = 'home' | 'appointments' | 'lab' | 'imaging' | 'reports' | 'medicines' | 'team' | 'requests' | 'documents' | 'settings'

export const shell = {
  brand: [t('مؤسسة الحسين للسرطان', 'King Hussein Cancer Foundation'), t('مركز الحسين للسرطان', 'King Hussein Cancer Center')] as const,
  portal: t('بوابة المريض', 'Patient portal'),
  nav: [
    { key: 'home', label: t('الرئيسية', 'Home'), icon: 'LayoutGrid', view: '' },
    { key: 'appointments', label: t('مواعيدي', 'My appointments'), icon: 'CalendarCheck', view: 'appointments' },
    { key: 'lab', label: t('نتائج المختبر', 'Lab results'), icon: 'FlaskConical', view: 'lab' },
    { key: 'imaging', label: t('الأشعة', 'Imaging'), icon: 'Image', view: 'imaging' },
    { key: 'reports', label: t('التقارير الطبية', 'Medical reports'), icon: 'FileText', view: 'reports' },
    { key: 'medicines', label: t('أدويتي', 'My medicines'), icon: 'Pill', view: 'medicines' },
    { key: 'team', label: t('فريق الرعاية', 'Care team'), icon: 'Users', view: 'team' },
    { key: 'requests', label: t('طلباتي', 'My requests'), icon: 'ClipboardList', view: 'requests' },
    { key: 'documents', label: t('وثائقي', 'My documents'), icon: 'Folder', view: 'documents' },
  ] as { key: NavKey; label: L10n; icon: string; view: PortalView }[],
  /** On phones and tablets the four main destinations lead, the medical records follow. */
  primary: ['home', 'requests', 'appointments', 'documents'] as NavKey[],
  help: t('تحتاج مساعدة؟', 'Need help?'),
  helpLink: t('تواصل مع المركز', 'Contact the Center'),
  settings: t('الإعدادات', 'Settings'),
  signOut: t('تسجيل الخروج', 'Sign out'),
  actions: [
    { label: t('حجز موعد جديد', 'Book a new appointment'), view: 'appointments/book', primary: true },
    { label: t('طلب تقرير طبي', 'Request a medical report'), view: 'reports' },
    { label: t('تواصل مع فريق الرعاية', 'Contact the care team'), view: 'team' },
  ] as { label: L10n; view: PortalView; primary?: boolean }[],
  notifications: t('الإشعارات', 'Notifications'),
  noNotifications: t('لا توجد إشعارات جديدة في الحساب التجريبي.', 'No new notifications in the demo account.'),
  search: t('البحث', 'Search'),
  user: t('نور أحمد', 'Noor Ahmad'),
  userKind: t('حساب تجريبي', 'Demo account'),
  demo: t('بيانات تجريبية', 'Demo data'),
  foot: [t('دليل الأطباء', 'Find a doctor'), t('الوصول', 'Getting here'), t('الموقع الرئيسي', 'Main site')],
}

/* ───────────── people ───────────── */

export const doctors = [
  { id: 'layla', name: t('د. ليلى الخطيب', 'Dr. Layla Al-Khatib'), specialty: t('طب الأورام', 'Oncology'), title: t('استشارية طب الأورام', 'Consultant oncologist'), to: '51:1696' },
  { id: 'yazan', name: t('د. يزن المصري', 'Dr. Yazan Al-Masri'), specialty: t('جراحة الثدي', 'Breast surgery'), title: t('استشاري جراحة الثدي', 'Consultant breast surgeon'), to: '65:1565' },
  { id: 'salma', name: t('د. سلمى ناصر', 'Dr. Salma Nasser'), specialty: t('العلاج الإشعاعي', 'Radiotherapy'), title: t('استشارية العلاج الإشعاعي', 'Consultant radiation oncologist'), to: '65:1566' },
] as const
export type DoctorId = (typeof doctors)[number]['id']

/* ───────────── calendar & appointments ───────────── */

export const calendar = {
  month: t('كانون الأول 2026', 'December 2026'),
  /** Saturday first, as the design sets the week. */
  weekdays: [t('س', 'Sa'), t('ح', 'Su'), t('ن', 'Mo'), t('ث', 'Tu'), t('ر', 'We'), t('خ', 'Th'), t('ج', 'Fr')],
  /** 1 December 2026 is a Tuesday: three empty cells before it in a Saturday-first week. */
  lead: 3,
  days: 31,
}

export const appointments = [
  {
    day: 16, doctor: 'layla' as DoctorId,
    date: t('الأربعاء، 16 كانون الأول', 'Wednesday, 16 December'),
    fullDate: t('الأربعاء، 16 كانون الأول 2026', 'Wednesday, 16 December 2026'),
    time: t('10:30 ص', '10:30 am'),
    kind: t('زيارة متابعة', 'Follow-up visit'),
    clinic: t('عيادة أورام الثدي', 'Breast oncology clinic'),
    short: t('16 كانون الأول', '16 December'),
    iso: '20261216T103000',
  },
  {
    day: 22, doctor: 'yazan' as DoctorId,
    date: t('الثلاثاء، 22 كانون الأول', 'Tuesday, 22 December'),
    fullDate: t('الثلاثاء، 22 كانون الأول 2026', 'Tuesday, 22 December 2026'),
    time: t('12:00 م', '12:00 pm'),
    kind: t('استشارة', 'Consultation'),
    clinic: t('عيادة جراحة الثدي', 'Breast surgery clinic'),
    short: t('22 كانون الأول', '22 December'),
    iso: '20261222T120000',
  },
]

/* ───────────── dashboard (26 · لوحة المريض) ───────────── */

export const dashboard = {
  title: t('الرئيسية', 'Home'),
  newRequest: t('طلب علاج جديد', 'New treatment request'),
  welcome: t('مرحبًا، نور أحمد', 'Welcome, Noor Ahmad'),
  welcomeLine: t('بوابة المريض', 'Patient portal'),
  file: t('ملف تجريبي  •  KH-2048', 'Demo file  •  KH-2048'),
  /** the 390 and 834 frames swap the two desktop lines for one */
  phoneLine: t('بوابة المريض التجريبية', 'Demo patient portal'),
  tabletLine: t('تابع طلبات العلاج ومواعيدك ووثائقك من مكان واحد.', 'Follow your treatment requests, appointments and documents in one place.'),
  profile: t('عرض حسابي', 'View my account'),
  upcoming: t('مواعيدي القادمة', 'My upcoming appointments'),
  all: t('عرض الكل', 'View all'),
  vitals: t('أحدث المؤشرات   •   بيانات تجريبية', 'Latest readings   •   demo data'),
  vitalsList: [
    { icon: 'Heart', label: t('ضغط الدم', 'Blood pressure'), value: t('120/78', '120/78'), tone: 'blue' },
    { icon: 'Activity', label: t('نبض القلب', 'Heart rate'), value: t('78 / دقيقة', '78 / min'), tone: 'red' },
    { icon: 'Gauge', label: t('الوزن', 'Weight'), value: t('72 كغ', '72 kg'), tone: 'blue' },
  ],
  team: t('فريق الرعاية الخاص بك', 'Your care team'),
  summary: [
    { label: t('طلباتي', 'My requests'), value: '2', icon: 'ClipboardList', tone: 'sky', view: 'requests' },
    { label: t('مواعيدي', 'My appointments'), value: '2', icon: 'CalendarCheck', tone: 'mint', view: 'appointments' },
    { label: t('وثائقي', 'My documents'), value: '4', icon: 'Folder', tone: 'lilac', view: 'documents' },
  ] as { label: L10n; value: string; icon: string; tone: string; view: PortalView }[],
  latest: t('آخر طلب علاج', 'Latest treatment request'),
  latestBadge: t('قيد المراجعة', 'Under review'),
  latestKind: t('طلب علاج داخل الأردن', 'Treatment request within Jordan'),
  latestSteps: [t('الاستلام', 'Received'), t('المراجعة', 'Review'), t('النتيجة', 'Outcome')],
  latestNote: t('انتظر تأكيد الموعد قبل الزيارة.', 'Wait for your appointment to be confirmed before you visit.'),
  latestLink: t('عرض تفاصيل الطلب', 'View request details'),
  before: t('قبل زيارتك', 'Before your visit'),
  beforeLinks: [
    { label: t('الزيارة الأولى', 'First visit'), icon: 'CalendarSearch', tone: 'sky', to: '65:1512' },
    { label: t('الموقع والوصول', 'Location and access'), icon: 'MapPin', tone: 'mint', to: '65:1580' },
    { label: t('دليل الأطباء', 'Find a doctor'), icon: 'UserRound', tone: 'lilac', to: '51:1520' },
  ],
}

/* ───────────── 71 · حسابي ───────────── */

export const account = {
  title: t('حسابي', 'My account'),
  kind: t('حساب المريض', 'Patient account'),
  /** 834 and 390 frames (72:5436, 72:5013): a short menu instead of the full record */
  lede: t('بيانات الحساب التجريبي', 'Demo account details'),
  email: 'noor@example.com',
  menu: [
    { icon: 'Stethoscope', label: t('بوابة المرضى', 'Patient portal'), to: 'khcc/patients/portal' },
    { icon: 'Heart', label: t('تبرّعاتي', 'My donations'), to: 'account' },
    { icon: 'HandHeart', label: t('التطوّع', 'Volunteering'), frame: '65:1549' },
    { icon: 'ShieldCheck', label: t('خصوصية الحساب', 'Account privacy'), frame: '65:1581' },
  ] as { icon: 'Stethoscope' | 'Heart' | 'HandHeart' | 'ShieldCheck'; label: L10n; to?: string; frame?: string }[],
  edit: t('تعديل البيانات', 'Edit details'),
  personal: t('المعلومات الشخصية', 'Personal information'),
  personalRows: [
    { label: t('الاسم الكامل', 'Full name'), value: t('نور أحمد', 'Noor Ahmad') },
    { label: t('رقم الملف', 'File number'), value: t('KH-2048', 'KH-2048') },
    { label: t('تاريخ الميلاد', 'Date of birth'), value: t('20 آذار 1990', '20 March 1990') },
  ],
  contact: t('معلومات التواصل', 'Contact information'),
  contactRows: [
    { label: t('رقم الهاتف', 'Phone number'), value: t('+962 79 ••• 1234', '+962 79 ••• 1234') },
    { label: t('البريد الإلكتروني', 'Email'), value: t('noor@example.com', 'noor@example.com') },
    { label: t('العنوان', 'Address'), value: t('عمّان', 'Amman') },
  ],
  security: t('الأمان', 'Security'),
  securityText: t('حافظ على أمان حسابك باستخدام كلمة مرور قوية.', 'Keep your account safe with a strong password.'),
  password: t('تغيير كلمة المرور', 'Change password'),
  demoNote: t('هذه محاكاة، لم تُحفظ أي تغييرات.', 'This is a simulation; nothing was changed.'),
}

/* ───────────── 27 · مواعيدي, 112 · تأكيد الموعد, 113 · حجز موعد جديد ───────────── */

export const appointmentsPage = {
  title: t('مواعيدي', 'My appointments'),
  lede: t('اختر أحد المواعيد في التقويم لمراجعة التفاصيل التجريبية.', 'Choose an appointment in the calendar to review its demo details.'),
  /** 390 frame */
  phoneLede: t('تفاصيل المواعيد التجريبية في المركز.', 'Demo appointment details at the centre.'),
  tabs: [t('القادمة', 'Upcoming'), t('السابقة', 'Past')],
  details: t('تفاصيل الموعد', 'Appointment details'),
  demo: t('تجريبي', 'Demo'),
  rows: { day: t('اليوم', 'Day'), time: t('الوقت', 'Time'), kind: t('نوع الموعد', 'Appointment type'), place: t('المكان', 'Place') },
  cancel: t('إلغاء الموعد', 'Cancel appointment'),
  cancelled: t('هذه محاكاة، لم يُلغَ أي موعد.', 'This is a simulation; no appointment was cancelled.'),
  reschedule: t('إعادة الجدولة', 'Reschedule'),
  location: t('الموقع والوصول', 'Location and access'),
  enquire: t('الاستفسار عن الموعد', 'Ask about this appointment'),
  calendar: t('تقويم المواعيد', 'Appointment calendar'),
  hint: t('اختر يومًا باللون الأزرق لعرض تفاصيل الموعد.', 'Choose a day in blue to see that appointment.'),
  noPast: t('لا توجد مواعيد سابقة في الحساب التجريبي.', 'There are no past appointments in the demo account.'),
}

export const booking = {
  title: t('حجز موعد جديد', 'Book a new appointment'),
  lede: t('اختر الموعد المتاح ثم راجع التفاصيل قبل تأكيد الحجز.', 'Choose the available slot, then review the details before you confirm.'),
  kind: t('زيارة متابعة', 'Follow-up visit'),
  with: t('د. ليلى الخطيب   •   عيادة أورام الثدي', 'Dr. Layla Al-Khatib   •   Breast oncology clinic'),
  place: t('مركز الحسين للسرطان، عمّان', 'King Hussein Cancer Center, Amman'),
  note: t('موعد تجريبي واحد متاح للعرض. لن يتم حجز موعد فعلي.', 'One demo slot is available to show the flow. No real appointment will be booked.'),
  confirm: t('تأكيد الحجز', 'Confirm booking'),
  back: t('العودة إلى مواعيدي', 'Back to my appointments'),
  done: t('تم تأكيد الموعد', 'Appointment confirmed'),
  doneText: t('تم حجز موعدك بنجاح. يمكنك مراجعة التفاصيل أدناه.', 'Your appointment is booked. You can review the details below.'),
  rows: [
    { label: t('الطبيبة', 'Doctor'), value: t('د. ليلى الخطيب', 'Dr. Layla Al-Khatib') },
    { label: t('العيادة', 'Clinic'), value: t('عيادة أورام الثدي', 'Breast oncology clinic') },
    { label: t('التاريخ', 'Date'), value: t('الأربعاء، 16 كانون الأول 2026', 'Wednesday, 16 December 2026') },
    { label: t('الوقت', 'Time'), value: t('10:30 ص', '10:30 am') },
    { label: t('المكان', 'Place'), value: t('مركز الحسين للسرطان، عمّان', 'King Hussein Cancer Center, Amman') },
  ],
  addToCalendar: t('إضافة إلى التقويم', 'Add to calendar'),
}

/* ───────────── 107 · نتائج المختبر ───────────── */

export const lab = {
  title: t('نتائج المختبر', 'Lab results'),
  lede: t('قارن نتائج فحوصات الدم وتابع التغيّر بمرور الوقت   •   بيانات تجريبية', 'Compare blood test results and follow the change over time   •   demo data'),
  tabs: [t('الهيموغلوبين', 'Haemoglobin'), t('صورة الدم الكاملة', 'Complete blood count')],
  cards: [
    { label: t('كريات الدم البيضاء', 'White blood cells'), value: '6.8 ×10³/µL', spark: [6.2, 6.6, 6.4, 6.9, 6.7, 6.8] },
    { label: t('الهيموغلوبين', 'Haemoglobin'), value: '13.5 g/dL', spark: [12.2, 12.75, 12.5, 13.0, 13.2, 13.5] },
    { label: t('الصفائح الدموية', 'Platelets'), value: '268 ×10³/µL', spark: [250, 262, 255, 270, 264, 268] },
  ],
  chartTitle: t('تغيّر الهيموغلوبين خلال ٦ أيام', 'Haemoglobin over 6 days'),
  chartValue: '13.5 g/dL',
  /** 7 to 12 December: the design's curve. */
  series: [12.2, 12.75, 12.5, 13.0, 13.2, 13.5],
  days: [7, 8, 9, 10, 11, 12],
  ticks: [13.6, 13.2, 12.8, 12.4, 12.0],
  range: t('٧ – ١٢ كانون الأول ٢٠٢٦', '7 – 12 December 2026'),
  latest: t('أحدث النتائج', 'Latest results'),
  panel: t('صورة الدم الكاملة   •   CBC', 'Complete blood count   •   CBC'),
  sample: t('12 كانون الأول 2026    |    آخر عينة', '12 December 2026    |    latest sample'),
  rows: [
    t('كريات الدم البيضاء   •   6.8', 'White blood cells   •   6.8'),
    t('الهيموغلوبين   •   13.5', 'Haemoglobin   •   13.5'),
    t('الصفائح الدموية   •   268', 'Platelets   •   268'),
  ],
  note: t('قيم افتراضية لعرض التصميم فقط', 'Placeholder values, for the design only'),
  all: t('كل التقارير', 'All reports'),
}

/* ───────────── 108 · الأشعة ───────────── */

export const imaging = {
  title: t('الأشعة', 'Imaging'),
  lede: t('استعرض صور الأشعة وتفاصيل الفحص   •   بيانات تجريبية', 'Browse your scans and their details   •   demo data'),
  study: t('تصوير بالرنين المغناطيسي', 'Magnetic resonance imaging'),
  region: t('الدماغ   •   MRI', 'Brain   •   MRI'),
  date: t('10 كانون الأول 2026', '10 December 2026'),
  ready: t('التقرير متاح', 'Report available'),
  disclaimer: t('صورة توضيحية غير تشخيصية', 'Illustrative image, not diagnostic'),
  reports: t('عرض التقارير الطبية', 'View medical reports'),
  viewer: t('MRI   /   الدماغ     •     معاينة توضيحية', 'MRI   /   Brain     •     illustrative preview'),
  zoom: t('تكبير الصورة', 'Enlarge image'),
  shrink: t('تصغير الصورة', 'Reduce image'),
  latest: t('أحدث الفحوصات', 'Latest scans'),
  item: t('الرنين المغناطيسي للدماغ', 'Brain MRI'),
  itemMeta: t('MRI   •   معاينة متاحة', 'MRI   •   preview available'),
  image: t('صورة الفحص', 'Scan image'),
}

/* ───────────── 109 · التقارير الطبية ───────────── */

export const reports = {
  title: t('التقارير الطبية', 'Medical reports'),
  lede: t('تصفّح تقارير المختبر والأشعة حسب النوع   •   بيانات تجريبية', 'Browse lab and imaging reports by type   •   demo data'),
  filters: [
    { key: 'all', label: t('الكل', 'All') },
    { key: 'lab', label: t('المختبر', 'Laboratory') },
    { key: 'imaging', label: t('الأشعة', 'Imaging') },
  ],
  search: t('بحث في التقارير', 'Search reports'),
  head: [t('اسم التقرير', 'Report'), t('القسم', 'Department'), t('تاريخ التقرير', 'Report date'), t('الإجراء', 'Action')],
  rows: [
    { name: t('صورة الدم الكاملة', 'Complete blood count'), dept: 'lab', deptLabel: t('المختبر', 'Laboratory'), date: '12 / 12 / 2026', view: 'lab' },
    { name: t('الرنين المغناطيسي للدماغ', 'Brain MRI'), dept: 'imaging', deptLabel: t('الأشعة', 'Imaging'), date: '10 / 12 / 2026', view: 'imaging' },
  ] as { name: L10n; dept: string; deptLabel: L10n; date: string; view: PortalView }[],
  open: t('عرض النتيجة ←', 'View result →'),
  summary: t('ملخّص التقارير', 'Report summary'),
  total: t('٢', '2'),
  counts: [t('المختبر   ١', 'Laboratory   1'), t('الأشعة   ١', 'Imaging   1')],
  documents: t('فتح وثائقي', 'Open my documents'),
  empty: t('لا توجد تقارير مطابقة.', 'No matching reports.'),
}

/* ───────────── 110 · أدويتي ───────────── */

export const medicines = {
  title: t('أدويتي', 'My medicines'),
  lede: t('راجع وصفاتك واضبط وقت التذكير   •   بيانات تجريبية', 'Review your prescriptions and set reminder times   •   demo data'),
  tabs: [
    { key: 'all', label: t('جميع الأدوية', 'All medicines') },
    { key: 'current', label: t('الحالية', 'Current') },
    { key: 'past', label: t('السابقة', 'Past') },
  ],
  head: [t('الدواء', 'Medicine'), t('حالة الوصفة', 'Prescription'), t('تاريخ الإصدار', 'Issued'), t('الجهة', 'Issued by')],
  rows: [
    { name: t('دواء تجريبي 01', 'Demo medicine 01'), state: 'current', stateLabel: t('سارية', 'Active'), date: t('10 كانون الأول 2026', '10 December 2026'), by: t('عيادة الأورام', 'Oncology clinic') },
    { name: t('دواء تجريبي 02', 'Demo medicine 02'), state: 'past', stateLabel: t('منتهية', 'Ended'), date: t('12 تشرين الثاني 2026', '12 November 2026'), by: t('عيادة الأورام', 'Oncology clinic') },
  ],
  note: t('هذه معاينة للتصميم ولا تتضمّن تعليمات علاجية.', 'This is a design preview and contains no treatment instructions.'),
  team: t('فريق الرعاية', 'Care team'),
  reminders: t('تذكيرات الأدوية', 'Medicine reminders'),
  reminderFor: t('دواء تجريبي 01', 'Demo medicine 01'),
  alarm: t('وقت التنبيه', 'Reminder time'),
  times: ['08:00', '14:00', '20:00'],
  enable: t('تفعيل التذكير', 'Turn on reminder'),
  simulated: t('محاكاة فقط، لن يُرسل إشعار', 'Simulation only; no notification will be sent'),
}

/* ───────────── 111 · فريق الرعاية ───────────── */

export const team = {
  title: t('فريق الرعاية', 'Care team'),
  lede: t('تعرّف على فريقك الطبي وتخصّص كل طبيب   •   بيانات تجريبية', 'Meet your medical team and each doctor’s specialty   •   demo data'),
  intro: t('فريقك الطبي', 'Your medical team'),
  count: t('٣ أطباء ضمن فريق الرعاية', '3 doctors in your care team'),
  hint: t('اختر اسم الطبيب لعرض ملفه', 'Choose a doctor to see their profile'),
  appointments: t('عرض مواعيدي', 'View my appointments'),
  profile: t('عرض الملف التعريفي ←', 'View profile →'),
  contact: t('التواصل مع المركز', 'Contact the Center'),
}

/* ───────────── 106 · وثائقي ───────────── */

export const documents = {
  title: t('وثائقي', 'My documents'),
  search: t('ابحث عن وثيقة', 'Search documents'),
  types: t('جميع الأنواع', 'All types'),
  upload: t('رفع وثيقة', 'Upload a document'),
  uploaded: t('هذه محاكاة، لم تُرفع أي وثيقة.', 'This is a simulation; nothing was uploaded.'),
  head: [t('نوع الملف', 'File type'), t('اسم الوثيقة', 'Document'), t('تاريخ الرفع', 'Uploaded'), t('الحجم', 'Size'), t('تنزيل', 'Download')],
  rows: [
    { type: 'PDF', name: t('تقرير طبي', 'Medical report'), date: '2026-12-10', size: '1.2 MB' },
    { type: 'JPG', name: t('صورة الهوية', 'ID photo'), date: '2026-12-08', size: '420 KB' },
    { type: 'PDF', name: t('نتائج المختبر', 'Lab results'), date: '2026-12-04', size: '2.4 MB' },
    { type: 'JPG', name: t('تحويل طبي', 'Medical referral'), date: '2026-11-29', size: '896 KB' },
  ],
  download: t('تنزيل', 'Download'),
  downloaded: t('ملف تجريبي، لا يوجد محتوى للتنزيل.', 'Demo file; there is nothing to download.'),
  empty: t('لا توجد وثائق مطابقة.', 'No matching documents.'),
  guide: t('دليل تجهيز الوثائق', 'Preparing your documents'),
  /** 834 and 390 frames (127:14126, 127:11443): the same files grouped by the request they belong to */
  lede: t('مرفقات طلبات العلاج التجريبية. اختر رقم الطلب لمراجعة حالته.', 'Attachments of the demo treatment requests. Choose a request number to review its status.'),
  filterLabel: t('الكل', 'All'),
  filters: [
    { id: '', label: t('الكل', 'All') },
    { id: 'id', label: t('الهوية', 'Identity') },
    { id: 'med', label: t('طبي', 'Medical') },
  ],
  searchChip: t('بحث', 'Search'),
  groupHead: [t('اسم الملف', 'File name'), t('نوع الوثيقة', 'Document type'), t('الصيغة', 'Format'), t('عرض', 'View')],
  view: t('عرض', 'View'),
  groups: [
    {
      title: t('طلب علاج محلي', 'Treatment in Jordan'), no: 'DEMO-2048', view: 'requests/DEMO-2048' as PortalView,
      files: [
        { name: t('وثيقة الهوية', 'Identity document'), kind: t('إثبات هوية', 'Proof of identity'), tag: 'id' },
        { name: t('التقرير الطبي', 'Medical report'), kind: t('تقرير طبي', 'Medical report'), tag: 'med' },
      ],
    },
    {
      title: t('طلب علاج دولي', 'Treatment from abroad'), no: 'INT-DEMO-24', view: 'requests/INT-DEMO-24' as PortalView,
      files: [
        { name: t('وثيقة السفر', 'Travel document'), kind: t('إثبات هوية', 'Proof of identity'), tag: 'id' },
        { name: t('التقرير الطبي', 'Medical report'), kind: t('تقرير طبي', 'Medical report'), tag: 'med' },
      ],
    },
  ],
}

/* ───────────── 30 · طلباتي ───────────── */

export const requestsPage = {
  title: t('طلباتي', 'My requests'),
  newRequest: t('طلب علاج جديد', 'New treatment request'),
  stats: [
    { label: t('إجمالي الطلبات', 'All requests'), value: '2', icon: 'ClipboardList' },
    { label: t('قيد المراجعة', 'Under review'), value: '2', icon: 'CalendarCheck' },
    { label: t('مكتملة', 'Completed'), value: '٠', icon: 'Check' },
    { label: t('بحاجة لمعلومات', 'Need information'), value: '٠', icon: 'Folder' },
  ],
  head: [t('نوع الطلب', 'Request'), t('رقم الطلب', 'Number'), t('الحالة', 'Status'), t('التفاصيل', 'Details')],
  rows: [
    { kind: t('علاج داخل الأردن', 'Treatment within Jordan'), no: 'DEMO-2048', icon: 'Building2', view: 'requests/DEMO-2048' },
    { kind: t('علاج خارج الأردن', 'Treatment from outside Jordan'), no: 'INT-DEMO-24', icon: 'Plane', view: 'requests/INT-DEMO-24' },
  ] as { kind: L10n; no: string; icon: string; view: PortalView }[],
  state: t('قيد المراجعة', 'Under review'),
  details: t('عرض التفاصيل', 'View details'),
  help: t('مساعدة في المتابعة', 'Help with tracking'),
}

/* ───────────── 05 · طلب علاج جديد, 90/29 · النموذج, 23/103 · المراجعة, 24/100 · التأكيد, 25/104 · الحالة ───────────── */

export const newRequest = {
  title: t('طلب علاج جديد', 'New treatment request'),
  lede: t('حدّد مكان إقامتك لبدء طلب جديد.', 'Tell us where you live to start a new request.'),
  choices: [
    { key: 'local', title: t('العلاج في الأردن', 'Treatment in Jordan'), caption: t('للمقيمين داخل الأردن', 'For people living in Jordan'), icon: 'Building2' },
    { key: 'international', title: t('العلاج الدولي', 'International treatment'), caption: t('للمقيمين خارج الأردن', 'For people living outside Jordan'), icon: 'Plane' },
  ] as { key: Track; title: L10n; caption: L10n; icon: string }[],
  next: t('متابعة الطلب  ←', 'Continue  →'),
  prepare: t('ماذا أجهّز قبل البدء؟', 'What should I prepare first?'),
}

export type Track = 'local' | 'international'

export const steps = [t('البيانات', 'Details'), t('المراجعة', 'Review'), t('النتيجة', 'Outcome')]

export const requestFlow = {
  local: {
    no: 'DEMO-2048',
    formTitle: t('طلب علاج من داخل الأردن', 'Treatment request from within Jordan'),
    attachments: t('وثيقة الهوية  •  التقرير الطبي', 'ID document  •  medical report'),
    reviewLede: t('من داخل الأردن  ·  راجع البيانات قبل تأكيد الإرسال التجريبي.', 'From within Jordan  ·  check the details before you confirm the demo submission.'),
    route: t('داخل الأردن', 'Within Jordan'),
    files: [t('التقرير الطبي', 'Medical report'), t('وثيقة الهوية', 'ID document')],
    sentNote: t('الطلب قيد المراجعة. لم يتحدّد موعد بعد.', 'The request is under review. No appointment has been set yet.'),
    statusTitle: t('حالة الطلب المحلي', 'Local request status'),
    statusNote: t('لا يلزمك إجراء حاليًا. انتظر تأكيد الموعد قبل الزيارة.', 'Nothing is needed from you now. Wait for your appointment to be confirmed before you visit.'),
    primary: { label: t('العودة لبوابة المرضى', 'Back to the patient portal'), view: '' as PortalView, to: undefined as string | undefined },
  },
  international: {
    no: 'INT-DEMO-24',
    formTitle: t('طلب علاج من خارج الأردن', 'Treatment request from outside Jordan'),
    attachments: t('جواز السفر  •  التقرير الطبي', 'Passport  •  medical report'),
    reviewLede: t('من خارج الأردن  ·  راجع البيانات قبل تأكيد الإرسال التجريبي.', 'From outside Jordan  ·  check the details before you confirm the demo submission.'),
    route: t('خارج الأردن', 'Outside Jordan'),
    files: [t('التقرير الطبي', 'Medical report'), t('جواز السفر', 'Passport')],
    sentNote: t('انتظر ردّ مكتب المرضى الدوليين قبل ترتيب السفر.', 'Wait for the International Patients Office to reply before you arrange travel.'),
    statusTitle: t('حالة الطلب الدولي', 'International request status'),
    statusNote: t('لا يلزمك إجراء حاليًا. انتظر ردّ المكتب قبل ترتيب السفر.', 'Nothing is needed from you now. Wait for the office to reply before you arrange travel.'),
    primary: { label: t('التواصل مع المكتب', 'Contact the office'), view: '' as PortalView, to: '65:1539' as string | undefined },
  },
  demoForm: t('نموذج تجريبي ببيانات جاهزة. لا ترفع أي وثائق شخصية.', 'A demo form with ready-made details. Do not upload any personal documents.'),
  patient: t('اسم المريض', 'Patient name'),
  patientName: t('نور أحمد', 'Noor Ahmad'),
  required: t('المرفقات المطلوبة', 'Required attachments'),
  attach: t('إرفاق الملفين التجريبيين', 'Attach the two demo files'),
  contact: t('التواصل المفضّل', 'Preferred contact'),
  contactValue: { email: t('البريد الإلكتروني المسجّل', 'Your registered email'), phone: t('رقم الهاتف المسجّل', 'Your registered phone number') },
  contactOptions: { email: t('البريد الإلكتروني', 'Email'), phone: t('الهاتف', 'Phone') },
  changeResidence: t('تغيير مكان الإقامة', 'Change where you live'),
  reviewTitle: t('مراجعة الطلب', 'Review the request'),
  details: t('تفاصيل الطلب', 'Request details'),
  route: t('مسار العلاج', 'Treatment route'),
  editContact: t('تعديل وسيلة التواصل', 'Change contact method'),
  files: t('المرفقات  (٢)', 'Attachments  (2)'),
  simulation: t('هذه محاكاة فقط. لن يتلقّى المركز طلبًا أو بيانات.', 'This is only a simulation. The Center will not receive a request or any data.'),
  edit: t('تعديل البيانات', 'Edit details'),
  send: t('إرسال طلب تجريبي', 'Send demo request'),
  sentTitle: t('تم الإرسال', 'Sent'),
  sentLede: t('يمكنك متابعة حالة طلبك من صفحة طلباتي.', 'You can follow your request from My requests.'),
  received: t('تم استلام الطلب التجريبي', 'Demo request received'),
  number: t('رقم الطلب للمتابعة', 'Request number for tracking'),
  home: t('العودة للرئيسية', 'Back to the home page'),
  viewStatus: t('عرض حالة الطلب', 'View request status'),
  statusLede: t('متابعة طلب تجريبي', 'Tracking a demo request'),
  statusNo: t('رقم الطلب', 'Request number'),
  current: t('الحالة الحالية', 'Current status'),
  underReview: t('قيد المراجعة', 'Under review'),
  channel: t('وسيلة التواصل', 'Contact method'),
  track: t('متابعة الطلب', 'Request progress'),
  trackSteps: [t('تم الاستلام', 'Received'), t('قيد المراجعة', 'Under review'), t('القرار', 'Decision'), t('الخطوة التالية', 'Next step')],
  side: [
    { label: t('عرض المرفقات', 'View attachments'), view: 'documents' as PortalView, to: undefined as string | undefined },
    { label: t('طلباتي', 'My requests'), view: 'requests' as PortalView, to: undefined as string | undefined },
    { label: t('التواصل مع المركز', 'Contact the Center'), view: '' as PortalView, to: '65:1539' as string | undefined },
  ],
  another: t('متابعة طلب آخر', 'Track another request'),
}

/* ───────────── 91 · تسجيل الدخول, 69 · إنشاء حساب, 70 · التحقّق من الحساب ───────────── */

export const auth = {
  back: t('العودة للموقع', 'Back to the website'),
  signIn: {
    title: t('تسجيل الدخول', 'Sign in'),
    lede: t('سجّل دخولك للمتابعة إلى «بوابة المرضى».', 'Sign in to continue to the patient portal.'),
    phone: t('رقم الهاتف', 'Phone number'),
    phoneValue: '+962 79 ••• 1234',
    password: t('كلمة المرور', 'Password'),
    note: t('بيانات تجريبية جاهزة. لا تُدخل كلمة مرور حقيقية.', 'Demo details are filled in. Do not enter a real password.'),
    submit: t('دخول تجريبي', 'Demo sign-in'),
    noAccount: t('ليس لديك حساب؟', 'No account yet?'),
    create: t('إنشاء حساب', 'Create an account'),
  },
  register: {
    title: t('إنشاء حساب', 'Create an account'),
    lede: t('استخدم حسابًا واحدًا للوصول إلى خدمات الموقع.', 'Use one account for all the website’s services.'),
    fields: [
      { key: 'first', label: t('الاسم الأول', 'First name'), placeholder: t('سارة', 'Sara'), type: 'text', auto: 'given-name' },
      { key: 'last', label: t('اسم العائلة', 'Family name'), placeholder: t('علي', 'Ali'), type: 'text', auto: 'family-name' },
      { key: 'email', label: t('البريد الإلكتروني', 'Email'), placeholder: t('sara@example.com', 'sara@example.com'), type: 'email', auto: 'off' },
      { key: 'phone', label: t('رقم الهاتف', 'Phone number'), placeholder: t('07X XXX XXXX', '07X XXX XXXX'), type: 'tel', auto: 'off' },
      { key: 'password', label: t('كلمة المرور', 'Password'), placeholder: t('••••••••••', '••••••••••'), type: 'password', auto: 'new-password' },
      { key: 'confirm', label: t('تأكيد كلمة المرور', 'Confirm password'), placeholder: t('••••••••••', '••••••••••'), type: 'password', auto: 'new-password' },
    ],
    note: t('تجربة فقط، لن يُنشأ حساب فعلي.', 'Demo only; no real account will be created.'),
    submit: t('متابعة التحقّق', 'Continue to verification'),
    haveAccount: t('لديك حساب؟', 'Already have an account?'),
    signIn: t('تسجيل الدخول', 'Sign in'),
  },
  verify: {
    title: t('التحقق من الحساب', 'Verify your account'),
    lede: t('أدخل رمز التحقق المرسل إلى رقم هاتفك.', 'Enter the code sent to your phone.'),
    phone: '+962 79 ••• 1234',
    code: ['2', '7', '8', '4'],
    digit: t('الرقم', 'Digit'),
    note: t('هذا رمز تجريبي. لم نرسل رسالة فعلية.', 'This is a demo code. No message was sent.'),
    submit: t('تأكيد ومتابعة', 'Confirm and continue'),
    change: t('تغيير الرقم', 'Change number'),
  },
}
