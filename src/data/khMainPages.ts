import { portalPath } from './khPortal'
import {
  BookOpen, CalendarDays, ClipboardList, FileText, Globe, GraduationCap, Hospital, MapPin, Microscope, Search, ShieldCheck, Stethoscope,
} from 'lucide-vue-next'
import type { Component } from 'vue'
import type { L10n } from '@/composables/useLocalized'
import { KH_PHOTOS as photos } from './khPhotos'
import patientServices from '@/assets/pages/main/patient-services.png'
import international from '@/assets/pages/main/international.png'
import breastClinic from '@/assets/pages/main/breast-clinic.png'
import children from '@/assets/pages/main/children.png'
import training from '@/assets/pages/main/training.png'
import earlyDetection from '@/assets/pages/main/early-detection.png'
import omar from '@/assets/pages/main/doctor-omar.png'

const t = (ar: string, en: string): L10n => ({ ar, en })
const action = (ar: string, en: string, path: string) => ({ label: t(ar, en), path })
const step = (title: L10n, caption: L10n, icon?: string) => ({ title, caption, icon })
const card = (title: L10n, caption: L10n, path: string, label: L10n, photo?: string, icon?: string) => ({
  title, caption, action: label, path, photo, icon,
})
const shortcut = (title: L10n, caption: L10n, path: string, icon: Component) => ({ label: title, caption, path, icon })
const more = t('اعرف المزيد', 'Learn more')
const requestPath = portalPath('requests/new')
const doctorsPath = 'khcc/doctors?clinic=breast'
const researchPath = 'khcc/research/researchers'
const registerPath = 'get-involved/volunteer/register'
const patientCrumb = action('خدمات المرضى', 'Patient services', 'khcc/patients')
const researchCrumb = action('الأبحاث والتعليم', 'Research and education', 'khcc/research')
const servicesCrumb = action('العيادات والأقسام', 'Clinics and departments', 'khcc/services')

export type MainAction = ReturnType<typeof action>
type MainCard = ReturnType<typeof card> & { category?: string; meta?: L10n; filters?: string[] }
type Section =
  | { kind: 'cards'; title: L10n; cards: MainCard[]; link?: MainAction; fog?: boolean; id?: string; categories?: MainAction[]; filters?: { label: L10n; options: MainAction[] }[]; search?: { label: L10n; hint: L10n; filter: L10n; all: L10n } }
  | { kind: 'steps'; title: L10n; steps: ReturnType<typeof step>[]; action?: MainAction; note?: L10n }
  | { kind: 'faq'; items: { label: L10n; path: string; action: L10n }[] }
  | { kind: 'banner'; title: L10n; caption: L10n; action: MainAction; id?: string }
  | { kind: 'split'; title: L10n; badge?: L10n; caption?: L10n; image: string; imageLink?: string; actions: MainAction[]; dark?: boolean; id?: string }
  | { kind: 'team'; title: L10n; link: MainAction; fog?: boolean; id?: string }
  | { kind: 'app' | 'enquiry' }
  | { kind: 'tabs'; items: MainAction[] }
  | { kind: 'awards' }

interface MainPage {
  title: L10n
  heading?: L10n
  accent?: L10n
  badge?: L10n
  lede: L10n
  photo?: string
  crumbs?: MainAction[]
  shortcuts?: ReturnType<typeof shortcut>[]
  actions?: MainAction[]
  sections: Section[]
}

export const mainPages: Record<string, MainPage> = {
  khcc: {
    title: t('مركز الحسين للسرطان', 'King Hussein Cancer Center'),
    heading: t('رعاية متكاملة', 'Comprehensive care'), accent: t('في مكان واحد', 'in one place'),
    lede: t('اعثر على العيادة والفريق الطبي، وتعرّف على خطوات طلب العلاج في المركز.', 'Find your clinic and care team, and learn how to request treatment at the Center.'),
    photo: photos.campus,
    actions: [action('تقديم طلب علاج', 'Request treatment', requestPath), action('ابحث عن طبيب', 'Find a doctor', doctorsPath)],
    shortcuts: [
      shortcut(servicesCrumb.label, t('استكشف الخدمات', 'Explore our services'), servicesCrumb.path, Hospital),
      shortcut(t('المواعيد', 'Appointments'), t('خطّط لزيارتك', 'Plan your visit'), portalPath('appointments'), CalendarDays),
      shortcut(t('المرضى الدوليون', 'International patients'), t('خدمات من خارج الأردن', 'Services from outside Jordan'), 'khcc/international', Globe),
      shortcut(t('الوصول إلى المركز', 'Getting to the Center'), t('الموقع والاتجاهات', 'Location and directions'), 'khcc/location', MapPin),
    ],
    sections: [
      { kind: 'cards', title: t('خدمات المركز', 'Center services'), link: action('جميع الخدمات', 'All services', 'khcc/patients'), cards: [
        card(t('العيادات المتخصصة', 'Specialist clinics'), t('ابحث حسب نوع الورم أو الخدمة الطبية.', 'Search by cancer type or medical service.'), 'khcc/services', more, photos.clinic),
        card(t('التشخيص والتصوير', 'Diagnostics and imaging'), t('تعرّف على خدمات الأشعة والمختبرات.', 'Learn about radiology and laboratory services.'), 'khcc/services/imaging', more, photos.desk),
        card(t('الدعم النفسي والاجتماعي', 'Psychosocial support'), t('دعم للمرضى وعائلاتهم خلال رحلة العلاج.', 'Support for patients and their families throughout treatment.'), 'khcc/patients/support', more, photos.therapy),
      ] },
      { kind: 'awards' },
      { kind: 'split', title: t('الأبحاث والتعليم', 'Research and education'), caption: t('من المختبر إلى رعاية المرضى', 'From the laboratory to patient care'), image: photos.research, dark: true,
        actions: [action('التجارب السريرية', 'Clinical trials', 'khcc/research'), action('أكاديمية التدريب', 'Training Academy', 'khcc/academy')] },
      { kind: 'team', title: t('تعرّف على فريقنا الطبي', 'Meet our medical team'), link: action('جميع الأطباء', 'All doctors', doctorsPath) },
    ],
  },
  'khcc/patients': {
    title: patientCrumb.label, badge: t('دليل المريض', 'Patient guide'),
    heading: t('كيف يمكننا', 'How can we'), accent: t('مساعدتك؟', 'help you?'),
    lede: t('سواء كنت تتقدّم للعلاج لأول مرة أو تتابع زياراتك، اختر الخدمة التي تحتاجها.', 'Whether you’re applying for treatment for the first time or following up on visits, choose the service you need.'),
    photo: patientServices,
    actions: [action('طلب علاج جديد', 'New treatment request', requestPath), action('دخول بوابة المرضى', 'Enter the patient portal', portalPath(''))],
    shortcuts: [
      shortcut(t('متابعة الطلب', 'Track your request'), t('حالة طلبك وتحديثاته', 'Your request status and updates'), 'track', ClipboardList),
      shortcut(t('مواعيدي', 'My appointments'), t('عبر بوابة المرضى', 'Through the patient portal'), portalPath('appointments'), CalendarDays),
      shortcut(t('ابحث عن طبيب', 'Find a doctor'), t('حسب الاسم أو التخصص', 'By name or specialty'), doctorsPath, Stethoscope),
      shortcut(t('من خارج الأردن', 'From outside Jordan'), t('مكتب المرضى الدوليين', 'International Patient Office'), 'khcc/international', Globe),
    ],
    sections: [
      { kind: 'steps', title: t('رحلة المريض الجديد', 'Your first steps as a patient'), steps: [
        step(t('جهّز الوثائق', 'Prepare your documents'), t('راجع قائمة المستندات المطلوبة.', 'Check the list of required documents.'), 'FileText'),
        step(t('قدّم الطلب', 'Submit your request'), t('اختر مسار التقديم المناسب.', 'Choose the right way to apply.'), 'ClipboardList'),
        step(t('تابع الطلب', 'Track your request'), t('راجع حالة الطلب وأي تحديثات.', 'Check the request status and any updates.'), 'Search'),
        step(t('خطّط للزيارة', 'Plan your visit'), t('تأكد من موعدك ومكان العيادة.', 'Confirm your appointment and clinic location.'), 'CalendarDays'),
      ], action: action('ابدأ طلب العلاج', 'Start your treatment request', requestPath) },
      { kind: 'cards', title: t('قبل زيارتك', 'Before your visit'), fog: true, cards: [
        card(t('الموقع والوصول', 'Location and access'), t('مداخل المركز والعيادات ومواقف السيارات.', 'Center entrances, clinics and parking.'), 'khcc/location', more, undefined, 'MapPin'),
        card(t('التأمين والشؤون المالية', 'Insurance and finances'), t('استفسر عن التغطية وطرق الدفع.', 'Ask about coverage and ways to pay.'), 'cci/coverage', more, undefined, 'ShieldCheck'),
        card(t('تعليمات الزيارة', 'Visitor instructions'), t('معلومات للزوار ومرافقي المرضى.', 'Information for visitors and patient companions.'), 'khcc/patients/first-visit', more, undefined, 'FileText'),
      ] },
      { kind: 'app' },
    ],
  },
  'khcc/international': {
    title: t('المرضى الدوليون', 'International patients'), crumbs: [patientCrumb],
    heading: t('معك،', 'With you'), accent: t('قبل وصولك إلى الأردن', 'before you arrive in Jordan'),
    badge: t('مكتب المرضى الدوليين', 'International Patient Office'),
    lede: t('تواصل مع فريقنا لتقديم طلب العلاج والاستفسار عن الوثائق وترتيبات الزيارة.', 'Contact our team to request treatment and ask about documents and visit arrangements.'),
    photo: international,
    actions: [action('تقديم طلب دولي', 'Start an international request', '#international-request'), action('تواصل مع المكتب', 'Contact the office', 'contact')],
    sections: [
      { kind: 'steps', title: t('رتّب رحلتك إلى المركز', 'Plan your trip to the Center'), steps: [
        step(t('جهّز ملفك', 'Prepare your file'), t('راجع الوثائق والتقارير المطلوبة.', 'Review the required documents and reports.'), 'FileText'),
        step(t('أرسل الطلب', 'Send your request'), t('استخدم قناة التقديم الرسمية.', 'Use the official application channel.'), 'ClipboardList'),
        step(t('انتظر الرد', 'Wait for a response'), t('تابع التحديثات مع فريق المكتب.', 'Follow up with the office for updates.'), 'Clock'),
        step(t('خطّط للسفر', 'Plan your trip'), t('بعد تأكيد الموعد من المركز.', 'After the Center confirms your appointment.'), 'CalendarDays'),
      ], note: t('تقديم الطلب لا يعني تأكيد القبول أو الموعد. انتظر رد المكتب قبل حجز تذاكر السفر.', 'Submitting a request does not confirm admission or an appointment. Wait for the office to reply before booking travel.') },
      { kind: 'cards', title: t('معلومات تهمّك قبل السفر', 'What to know before you travel'), fog: true, cards: [
        card(t('الوصول إلى المركز', 'Getting to the Center'), t('موقع المركز ومكتب المرضى الدوليين.', 'Location of the Center and the International Patient Office.'), 'khcc/location', more, photos.campus),
        card(t('الإقامة والمرافقون', 'Accommodation and companions'), t('معلومات للمرضى والزوار القادمين إلى الأردن.', 'Information for patients and visitors coming to Jordan.'), 'khcc/patients/first-visit', more, photos.clinic),
        card(t('الاستفسارات المالية', 'Financial enquiries'), t('تواصل مع المكتب بشأن التكاليف وطرق الدفع.', 'Contact the office about costs and payment methods.'), 'contact', more, photos.therapy),
      ] },
      { kind: 'faq', items: [
        { ...action('كيف أتابع طلب العلاج من خارج الأردن؟', 'How do I follow up on a treatment request from abroad?', 'track'), action: t('متابعة الطلب', 'Track your request') },
        { ...action('هل أحتاج إلى ترجمة التقارير الطبية؟', 'Do I need to translate medical reports?', 'contact'), action: t('تواصل مع المكتب', 'Contact the office') },
        { ...action('كيف أتواصل مع المكتب قبل السفر؟', 'How do I contact the office before travelling?', 'contact'), action: t('تواصل مع المكتب', 'Contact the office') },
      ] },
      { kind: 'enquiry' },
    ],
  },
  'khcc/services': {
    title: servicesCrumb.label, crumbs: [patientCrumb],
    lede: t('ابحث باسم العيادة أو الخدمة، أو تصفّح الأقسام حسب مجال الرعاية.', 'Search for a clinic or service by name, or browse departments by area of care.'),
    sections: [
      { kind: 'cards', title: t('', ''), search: { label: t('اسم العيادة أو الخدمة', 'Clinic or service name'), hint: t('مثال، أورام الثدي', 'For example, breast cancer'), filter: t('الفئة العمرية', 'Age group'), all: t('جميع الفئات', 'All age groups') },
        categories: [action('جميع الأقسام', 'All departments', ''), action('العيادات المتخصصة', 'Specialist clinics', 'clinics'), action('التشخيص', 'Diagnostics', 'diagnostics'), action('العلاج', 'Treatment', 'treatment'), action('خدمات الدعم', 'Support services', 'support')],
        cards: [
          { ...card(t('عيادة أورام الثدي', 'Breast Cancer Clinic'), t('تقييم أورام الثدي ومتابعتها مع فريق متخصص.', 'Evaluation and follow-up with a specialist breast cancer team.'), 'khcc/services/breast', t('عرض العيادة', 'View clinic'), breastClinic), category: 'clinics', filters: ['adult'] },
          { ...card(t('أورام الأطفال', 'Childhood cancers'), t('رعاية طبية ودعم للأطفال وعائلاتهم.', 'Medical care and support for children and their families.'), 'khcc/services/pediatric', t('عرض العيادة', 'View clinic'), children), category: 'clinics', filters: ['child'] },
          { ...card(t('الأشعة التشخيصية', 'Diagnostic imaging'), t('التصوير الطبي والفحوصات التشخيصية.', 'Medical imaging and diagnostic procedures.'), 'khcc/services/imaging', t('عرض القسم', 'View department'), photos.machine), category: 'diagnostics', filters: ['adult','child'] },
          { ...card(t('العلاج الإشعاعي', 'Radiotherapy'), t('تعرّف على خدمات العلاج الإشعاعي وفريق القسم.', 'Learn about radiotherapy services and the department team.'), 'khcc/services/radiation', t('عرض القسم', 'View department'), photos.radio), category: 'treatment', filters: ['adult','child'] },
          { ...card(t('المختبرات', 'Laboratories'), t('خدمات فحص العينات والتحاليل المخبرية.', 'Specimen testing and laboratory analysis services.'), 'khcc/services/laboratories', t('عرض القسم', 'View department'), photos.lab), category: 'diagnostics', filters: ['adult','child'] },
          { ...card(t('الدعم النفسي والاجتماعي', 'Psychosocial support'), t('برامج دعم للمرضى والأطفال وعائلاتهم.', 'Support programmes for patients, children and their families.'), 'khcc/patients/support', t('عرض القسم', 'View department'), photos.therapy), category: 'support', filters: ['adult','child'] },
        ] },
      { kind: 'banner', title: t('تبحث عن طبيب معيّن؟', 'Looking for a specific doctor?'), caption: t('ابحث بالاسم أو التخصص في دليل الأطباء.', 'Search the directory by name or specialty.'), action: action('ابحث عن طبيب', 'Find a doctor', doctorsPath) },
    ],
  },
  'khcc/services/breast': {
    title: t('عيادة أورام الثدي', 'Breast Cancer Clinic'), crumbs: [patientCrumb, servicesCrumb], badge: t('العيادات المتخصصة', 'Specialist clinics'), photo: breastClinic,
    lede: t('يتعاون أطباء الأورام والجراحة والأشعة لتقييم كل حالة ووضع خطة رعاية تناسبها.', 'Oncology, surgery and radiology specialists work together to assess each case and plan appropriate care.'),
    actions: [action('طلب العلاج', 'Request treatment', requestPath), action('تعرّف على الفريق', 'Meet the team', '#clinic-team')],
    sections: [
      { kind: 'tabs', items: [action('عن العيادة', 'About the clinic', '#page-intro'), action('الخدمات', 'Services', '#clinic-services'), action('الفريق الطبي', 'Medical team', '#clinic-team'), action('الزيارة الأولى', 'First visit', '#clinic-visit')] },
      { kind: 'cards', id: 'clinic-services', title: t('خدمات العيادة', 'Clinic services'), cards: [
        card(t('التقييم والتشخيص', 'Assessment and diagnosis'), t('مراجعة التقارير والفحوصات المتاحة.', 'Review of available reports and tests.'), 'khcc/services/imaging', t('معلومات التقييم', 'Assessment information'), undefined, 'ClipboardList'),
        card(t('تخطيط العلاج', 'Treatment planning'), t('مناقشة خيارات الرعاية مع الفريق المختص.', 'Discuss care options with the specialist team.'), 'khcc/services', t('تعرّف على الخدمات', 'Explore services'), undefined, 'Hospital'),
        card(t('المتابعة والدعم', 'Follow-up and support'), t('تنسيق الزيارات وخدمات الدعم للمريضة.', 'Coordinate visits and patient support services.'), 'khcc/patients/first-visit', t('إرشادات الزيارة', 'Visit guidance'), undefined, 'HeartHandshake'),
      ] },
      { kind: 'team', id: 'clinic-team', title: t('الفريق الطبي', 'Medical team'), link: action('دليل الأطباء', 'Find a doctor', doctorsPath), fog: true },
      { kind: 'banner', id: 'clinic-visit', title: t('استعدّي لزيارتك الأولى', 'Prepare for your first visit'), caption: t('راجعي الوثائق المطلوبة ومعلومات الوصول إلى العيادة.', 'Review the required documents and directions to the clinic.'), action: action('دليل الزيارة', 'Visit guide', 'khcc/patients/first-visit') },
    ],
  },
  'khcc/research': {
    title: researchCrumb.label, heading: t('الأبحاث', 'Research'), accent: t('والتعليم', 'and education'), badge: t('البحث العلمي', 'Scientific research'), photo: photos.research,
    lede: t('استكشف فرق البحث والدراسات السريرية وفرص التدريب في مركز الحسين للسرطان.', 'Explore research teams, clinical studies and training opportunities at King Hussein Cancer Center.'),
    actions: [action('الدراسات السريرية', 'Clinical studies', 'khcc/research/studies'), action('أكاديمية التدريب', 'Training Academy', 'khcc/academy')],
    shortcuts: [
      shortcut(t('المجموعات البحثية', 'Research groups'), t('المحاور والفرق', 'Themes and teams'), researchPath, Microscope),
      shortcut(t('المنشورات', 'Publications'), t('الأبحاث العلمية', 'Scientific research'), '#research-resources', BookOpen),
      shortcut(t('أخلاقيات البحث', 'Research ethics'), t('حماية المشاركين', 'Participant protection'), '#research-resources', ShieldCheck),
      shortcut(t('التدريب', 'Training'), t('برامج الأكاديمية', 'Academy programmes'), 'khcc/academy', GraduationCap),
    ],
    sections: [
      { kind: 'cards', title: t('ماذا تريد أن تستكشف؟', 'What would you like to explore?'), search: { label: t('بحث في الأبحاث والتعليم', 'Search research and education'), hint: t('اسم الباحث أو عنوان الدراسة أو كلمة مفتاحية', 'Researcher name, study title or keyword'), filter: t('نوع المحتوى', 'Content type'), all: t('جميع النتائج', 'All results') }, cards: [
        { ...card(t('الأبحاث المخبرية', 'Laboratory research'), t('تعرّف على مجالات البحث داخل المختبرات وفرق العمل.', 'Meet the laboratory teams and explore their research areas.'), researchPath, t('استكشف المجموعات', 'Explore research groups'), photos.lab), filters: ['lab'] },
        { ...card(t('الدراسات السريرية', 'Clinical studies'), t('تصفّح الدراسات المنشورة واقرأ معلومات كل دراسة.', 'Browse published studies and read about each one.'), 'khcc/research/studies', t('عرض الدراسات', 'View studies'), photos.desk), filters: ['clinical'] },
        { ...card(t('التعليم والتدريب', 'Education and training'), t('اكتشف المسارات التدريبية المتاحة للعاملين في الرعاية الصحية.', 'Discover training routes available to healthcare professionals.'), 'khcc/academy/programs', t('زيارة الأكاديمية', 'Visit the Academy'), training), filters: ['training'] },
      ] },
      { kind: 'split', id: 'research-resources', badge: t('للباحثين', 'For researchers'), title: t('موارد البحث العلمي', 'Research resources'), image: photos.radio, actions: [
        action('ملفات الباحثين والمنشورات', 'Researcher profiles and publications', researchPath),
        action('التعاون والشراكات البحثية', 'Research collaboration and partnerships', 'contact'),
        action('مجلس المراجعة المؤسسية', 'Institutional Review Board', 'khcc/research/studies/patient-experience'),
      ] },
      { kind: 'banner', title: t('هل تفكّر في المشاركة في دراسة؟', 'Considering taking part in a study?'), caption: t('اطّلع على حقوق المشاركين وتواصل مع فريق الأبحاث لطرح أسئلتك.', 'Read about participants’ rights and contact the research team with questions.'), action: action('حقوق المشاركين', 'Participants’ rights', 'khcc/research/studies/patient-experience') },
    ],
  },
  'khcc/academy': {
    title: t('أكاديمية التدريب', 'Training Academy'), badge: t('التعليم الطبي', 'Medical education'), crumbs: [researchCrumb], photo: training,
    lede: t('استكشف البرامج المتخصصة في رعاية مرضى السرطان، وانتقل إلى منصة الأكاديمية للتسجيل.', 'Explore specialist cancer care programmes and go to the Academy platform to register.'),
    actions: [action('تصفّح البرامج', 'Browse programmes', '#academy-programmes'), action('منصة الأكاديمية', 'Academy platform', 'khcc/academy/programs')],
    sections: [
      { kind: 'cards', id: 'academy-programmes', title: t('اختر مسارك التدريبي', 'Choose your training route'),
        categories: [action('جميع البرامج', 'All programmes', ''), action('التدريب السريري', 'Clinical training', 'clinical'), action('التمريض', 'Nursing', 'nursing'), action('البحث العلمي', 'Research', 'research'), action('التعلّم الإلكتروني', 'Online learning', 'online')],
        cards: [
          { ...card(t('التدريب السريري', 'Clinical training'), t('برامج تطبيقية للكوادر الطبية في بيئة سريرية.', 'Practical programmes for medical staff in a clinical setting.'), 'khcc/academy/programs/clinical', t('تفاصيل المسار', 'Route details'), omar), category: 'clinical' },
          { ...card(t('تمريض الأورام', 'Oncology nursing'), t('مهارات الرعاية والتواصل مع المرضى وعائلاتهم.', 'Care skills and communication with patients and families.'), 'khcc/academy/programs', t('تفاصيل المسار', 'Route details'), photos.therapy), category: 'nursing' },
          { ...card(t('مهارات البحث العلمي', 'Research skills'), t('برامج للباحثين في مجال الأورام والرعاية الصحية.', 'Programmes for oncology and healthcare researchers.'), 'khcc/academy/programs', t('تفاصيل المسار', 'Route details'), photos.lab), category: 'research' },
        ] },
      { kind: 'steps', title: t('كيف تسجّل في برنامج؟', 'How do you register for a programme?'), steps: [
        step(t('ابحث عن البرنامج', 'Find a programme'), t('حدّد مجال التدريب المناسب لك.', 'Choose the training area that suits you.'), 'BookOpen'),
        step(t('راجع الشروط', 'Review the requirements'), t('تحقّق من المتطلبات والمواعيد.', 'Check the requirements and dates.'), 'ClipboardList'),
        step(t('أكمل التسجيل', 'Complete your registration'), t('قدّم طلبك عبر منصة الأكاديمية.', 'Apply through the Academy platform.'), 'GraduationCap'),
      ], action: action('زيارة منصة الأكاديمية', 'Visit the Academy platform', 'khcc/academy/programs') },
      { kind: 'banner', title: t('خدمات المتدربين', 'Trainee services'), caption: t('انتقل إلى المكتبة أو تواصل مع مكتب التعليم الطبي.', 'Visit the library or contact the medical education office.'), action: action('تواصل مع الأكاديمية', 'Contact the Academy', 'contact') },
    ],
  },
  jbcp: {
    title: t('البرنامج الأردني لسرطان الثدي', 'Jordan Breast Cancer Program'), heading: t('البرنامج الأردني', 'Jordan'), accent: t('لسرطان الثدي', 'Breast Cancer Program'),
    badge: t('التوعية والكشف المبكر', 'Awareness and early detection'), photo: earlyDetection,
    lede: t('تعرّفي على خدمات الكشف المبكر ومراكز الفحص، وشاركي في مبادرات التوعية.', 'Learn about early detection and screening centres, and take part in awareness initiatives.'),
    actions: [action('ابحثي عن مركز فحص', 'Find a screening centre', 'jbcp/screening-centres'), action('تعرّفي على البرنامج', 'About the programme', '#awareness-guide')],
    shortcuts: [
      shortcut(t('الفحوصات', 'Screening'), t('دليل الكشف المبكر', 'Early detection guide'), 'about-cancer/early-detection', Stethoscope),
      shortcut(t('مراكز الفحص', 'Screening centres'), t('المواقع ووسائل التواصل', 'Locations and contacts'), 'jbcp/screening-centres', MapPin),
      shortcut(t('مكتبة التوعية', 'Awareness library'), t('أدلة ومواد تعليمية', 'Guides and learning materials'), 'about-cancer/early-detection', BookOpen),
    ],
    sections: [
      { kind: 'cards', id: 'awareness-guide', title: t('دليل التوعية', 'Awareness guide'), link: action('جميع الموارد', 'All resources', 'about-cancer'), cards: [
        card(t('عن سرطان الثدي', 'About breast cancer'), t('تصفّحي المعلومات الأساسية والأسئلة الشائعة.', 'Browse essential information and frequently asked questions.'), 'about-cancer/breast', t('اقرئي المزيد', 'Read more'), photos.pink),
        card(t('قبل زيارة مركز الفحص', 'Before visiting a screening centre'), t('تعرّفي على خطوات الزيارة والأسئلة التي يمكنك طرحها.', 'Learn what to expect at your visit and what questions to ask.'), 'about-cancer/early-detection', t('دليل الزيارة', 'Visit guide'), photos.nurse),
        card(t('الدعم والمساندة', 'Support and assistance'), t('موارد للمريضات وأفراد الأسرة ومقدّمي الرعاية.', 'Resources for patients, family members and caregivers.'), 'khcc/patients/support', t('استكشفي الموارد', 'Explore resources'), photos.walk),
      ] },
      { kind: 'split', title: t('فكّري بالوردي', 'Think Pink'), badge: t('حملة التوعية', 'Awareness campaign'),
        caption: t('شاركي في نشر الوعي بالكشف المبكر، أو قدّمي طلبًا لتنظيم نشاط توعوي في مؤسستك.', 'Help raise awareness of early detection or request an awareness activity at your organisation.'), image: photos.aware,
        actions: [action('التسجيل في الحملة', 'Register for the campaign', 'jbcp/register')] },
      { kind: 'split', title: t('قصص التعافي', 'Stories of recovery'), caption: t('حكايات يرويها أصحابها.', 'Stories told in their own words.'), image: photos.story, imageLink: 'stories', actions: [] },
    ],
  },
  'get-involved/siwar': {
    title: t('برنامج سوار', 'SIWAR programme'), heading: t('شارك بوقتك،', 'Give your time'), accent: t('واصنع فرقًا', 'and make a difference'),
    crumbs: [action('التبرّع والدعم', 'Donate and support', 'donate')], photo: photos.vol,
    lede: t('انضم إلى متطوّعي سوار وساهم في الأنشطة والفعاليات التي تدعم المرضى وعائلاتهم.', 'Join SIWAR volunteers and take part in activities and events that support patients and their families.'),
    actions: [action('استكشف الفرص', 'Explore opportunities', '#volunteer-opportunities'), action('تسجيل متطوّع', 'Register as a volunteer', registerPath)],
    sections: [
      { kind: 'cards', id: 'volunteer-opportunities', title: t('فرص التطوّع', 'Volunteering opportunities'), link: action('جميع الفرص', 'All opportunities', 'get-involved/volunteer'), filters: [
        { label: t('مجال التطوّع', 'Area of volunteering'), options: [action('جميع المجالات', 'All areas', ''), action('مساندة الزوار', 'Visitor support', 'visitors'), action('دعم الأطفال', 'Supporting children', 'children'), action('الفعاليات المجتمعية', 'Community events', 'events')] },
        { label: t('الموقع', 'Location'), options: [action('جميع المواقع', 'All locations', ''), action('مركز الحسين للسرطان', 'King Hussein Cancer Center', 'center'), action('مقر المؤسسة', 'Foundation headquarters', 'foundation'), action('عمّان', 'Amman', 'amman')] },
        { label: t('التفرّغ', 'Availability'), options: [action('جميع الأوقات', 'Any time', ''), action('أيام الأسبوع', 'Weekdays', 'weekdays'), action('عطلة نهاية الأسبوع', 'Weekends', 'weekends')] },
      ], cards: [
        { ...card(t('مساندة الزوار', 'Visitor support'), t('استقبال الزوار وإرشادهم', 'Welcome and guide visitors'), registerPath, t('تفاصيل الفرصة', 'Opportunity details'), international), meta: t('مركز الحسين للسرطان', 'King Hussein Cancer Center'), filters: ['visitors','center','weekdays'] },
        { ...card(t('دعم الأطفال', 'Supporting children'), t('تجهيز الحقائب المدرسية', 'Pack school bags'), registerPath, t('تفاصيل الفرصة', 'Opportunity details'), photos.school), meta: t('مقر المؤسسة', 'Foundation headquarters'), filters: ['children','foundation','weekdays'] },
        { ...card(t('الفعاليات المجتمعية', 'Community events'), t('تنظيم فعاليات التوعية', 'Organise awareness events'), 'get-involved/volunteer/community-events', t('تفاصيل الفرصة', 'Opportunity details'), photos.aware), meta: t('عمّان', 'Amman'), filters: ['events','amman','weekends'] },
      ] },
      { kind: 'steps', title: t('من التسجيل إلى المشاركة', 'From registration to participation'), steps: [
        step(t('اختر فرصة', 'Choose an opportunity'), t('راجع المهام والمتطلبات.', 'Review the tasks and requirements.'), 'Search'),
        step(t('قدّم طلبك', 'Apply'), t('أدخل بياناتك وأوقات تفرّغك.', 'Enter your details and availability.'), 'ClipboardList'),
        step(t('تابع الرد', 'Look out for a reply'), t('انتظر تأكيد فريق سوار.', 'Wait for confirmation from the SIWAR team.'), 'Clock'),
        step(t('ابدأ التطوّع', 'Start volunteering'), t('شارك في اللقاء التعريفي.', 'Join the introductory session.'), 'HandHeart'),
      ] },
      { kind: 'banner', title: t('سبق أن سجّلت في سوار؟', 'Already registered with SIWAR?'), caption: t('تابع طلباتك وفرصك من حساب المتطوّع.', 'Follow your applications and opportunities in your volunteer account.'), action: action('دخول المتطوّعين', 'Volunteer sign-in', 'account') },
    ],
  },
}
export type MainCardSection = Extract<Section, { kind: 'cards' }>
