import type { L10n } from '@/composables/useLocalized'
import type { EnquiryKind } from '@/stores/useEnquiries'
import type { Door } from './site'
import type { PhotoKey } from './photos'
import { involved, patients, services, specialties, type CourseBlock, type Plate } from './home'
import { campaignBlocks } from './campaigns'

/**
 * The public pages of both doors, as the CMS would hand them to the front end: one record per
 * page, keyed by its path under the locale. Copy is illustrative; medical pages carry the date
 * of their last clinical review and the owner who signs it off.
 */
export interface DocSection {
  heading: L10n
  body?: L10n[]
  points?: L10n[]
  steps?: { title: L10n; text: L10n }[]
}

export interface DocForm {
  kind: EnquiryKind
  title: L10n
  text: L10n
  /** Choices for the request's subject. */
  topics: L10n[]
  /** A caution printed above the message field. */
  caution?: L10n
  messageRequired?: boolean
}

export interface DocAction {
  label: L10n
  path: string
  tone: 'sun' | 'ink' | 'line'
}

export interface Doc {
  kind: 'doc'
  title: L10n
  lede: L10n
  tone?: 'pink' | 'gold'
  sections: DocSection[]
  plate: Plate
  review?: { date: string; owner: L10n }
  form?: DocForm
  actions?: DocAction[]
  related?: string[]
  photo?: PhotoKey
  /** Lists this specialty's doctors under the page. */
  team?: string
}

export interface IndexDoc {
  kind: 'index'
  title: L10n
  lede: L10n
  blocks: CourseBlock[]
  figures?: { value: string; label: L10n }[]
}

export type PageDoc = Doc | IndexDoc

const reviewed = (date: string, owner: L10n) => ({ date, owner })
const OWNER = {
  medical: { ar: 'لجنة المحتوى الطبي', en: 'Medical content committee' },
  jbcp: { ar: 'فريق محتوى JBCP', en: 'JBCP content team' },
  patients: { ar: 'دائرة تجربة المريض', en: 'Patient experience department' },
  ipo: { ar: 'مكتب المرضى الدوليين', en: 'International Patient Office' },
  research: { ar: 'مكتب البحث العلمي', en: 'Research office' },
}

/* ── KHCC: one page per clinical service ─────────────────────────────────── */

const serviceDetail: Record<string, { treats: L10n[]; approach: L10n; review: string }> = {
  adult: {
    treats: [
      { ar: 'أورام الثدي', en: 'Breast cancer' },
      { ar: 'أورام الجهاز الهضمي والكبد', en: 'Gastrointestinal and liver cancers' },
      { ar: 'أورام الرئة والصدر', en: 'Lung and thoracic cancers' },
      { ar: 'أورام الرأس والعنق', en: 'Head and neck cancers' },
      { ar: 'أورام الجهاز البولي والتناسلي', en: 'Genitourinary cancers' },
    ],
    approach: {
      ar: 'تجتمع لجنة متعددة التخصصات لكل نوع من الأورام أسبوعياً، وتضع خطة علاج واحدة تشمل العلاج الدوائي والجراحة والإشعاع عند الحاجة.',
      en: 'A multidisciplinary board for each tumour type meets every week and sets one plan covering medicines, surgery and radiotherapy where needed.',
    },
    review: '2026-11',
  },
  pediatric: {
    treats: [
      { ar: 'ابيضاض الدم والأورام اللمفاوية', en: 'Leukaemia and lymphoma' },
      { ar: 'أورام الدماغ والجهاز العصبي', en: 'Brain and nervous-system tumours' },
      { ar: 'أورام العظام والأنسجة الرخوة', en: 'Bone and soft-tissue tumours' },
      { ar: 'أورام الكلى والعين لدى الأطفال', en: 'Childhood kidney and eye tumours' },
    ],
    approach: {
      ar: 'يرافق الطفل فريق يضم الطبيب والتمريض والدعم النفسي والتعليم داخل المستشفى، وتبقى العائلة شريكة في كل قرار.',
      en: 'Each child has a team of doctors, nurses, psychologists and hospital teachers, and the family takes part in every decision.',
    },
    review: '2026-10',
  },
  bmt: {
    treats: [
      { ar: 'ابيضاض الدم الحاد والمزمن', en: 'Acute and chronic leukaemia' },
      { ar: 'الأورام اللمفاوية', en: 'Lymphoma' },
      { ar: 'الورم النقوي المتعدد', en: 'Multiple myeloma' },
      { ar: 'زراعة الخلايا الجذعية الذاتية ومن متبرع', en: 'Autologous and donor stem-cell transplant' },
    ],
    approach: {
      ar: 'يُقيَّم كل مريض لزراعة الخلايا الجذعية في عيادة مخصصة، ويتابع بعد الزراعة في وحدة مستقلة بإجراءات عزل صارمة.',
      en: 'Each patient is assessed for transplant in a dedicated clinic and followed afterwards in a separate unit with strict isolation.',
    },
    review: '2026-11',
  },
  surgery: {
    treats: [
      { ar: 'جراحة أورام الثدي والترميم', en: 'Breast surgery and reconstruction' },
      { ar: 'جراحة أورام الجهاز الهضمي', en: 'Gastrointestinal surgery' },
      { ar: 'جراحة أورام الرأس والعنق', en: 'Head and neck surgery' },
      { ar: 'الجراحة طفيفة التوغل', en: 'Minimally invasive surgery' },
    ],
    approach: {
      ar: 'تُقرَّر الجراحة ضمن خطة العلاج الكاملة، ويجهّزك فريق ما قبل العملية لكل خطوة، من الفحوص إلى التعافي.',
      en: 'Surgery is decided within the whole treatment plan, and the pre-operative team prepares you for each step, from tests to recovery.',
    },
    review: '2026-09',
  },
  radiation: {
    treats: [
      { ar: 'العلاج الإشعاعي الموجّه بالصور', en: 'Image-guided radiotherapy' },
      { ar: 'الجراحة الإشعاعية', en: 'Radiosurgery' },
      { ar: 'العلاج الإشعاعي للأطفال', en: 'Paediatric radiotherapy' },
      { ar: 'العلاج الإشعاعي الداخلي', en: 'Brachytherapy' },
    ],
    approach: {
      ar: 'يُخطَّط العلاج لكل مريض على حدة بالتصوير المقطعي، ويراجع الفيزيائي الطبي الخطة قبل الجلسة الأولى.',
      en: 'Each treatment is planned from the patient’s own scans, and a medical physicist checks the plan before the first session.',
    },
    review: '2026-10',
  },
  imaging: {
    treats: [
      { ar: 'التصوير المقطعي والرنين المغناطيسي', en: 'CT and MRI' },
      { ar: 'التصوير المقطعي بالإصدار البوزيتروني', en: 'PET-CT' },
      { ar: 'الماموغرام والتصوير بالموجات فوق الصوتية', en: 'Mammography and ultrasound' },
      { ar: 'الأشعة التداخلية وأخذ الخزعات', en: 'Interventional radiology and biopsies' },
    ],
    approach: {
      ar: 'تصلك تعليمات التحضير برسالة قبل موعدك، وتصل النتيجة إلى طبيبك وإلى بوابة My KHCC.',
      en: 'Preparation instructions reach you by message before your appointment, and results go to your doctor and to My KHCC.',
    },
    review: '2026-11',
  },
}

const imagingBlock: CourseBlock = {
  id: 'imaging',
  title: specialties[5].name,
  text: {
    ar: 'تصوير تشخيصي ومتابعة، وطب نووي، وأشعة تداخلية.',
    en: 'Diagnostic and follow-up imaging, nuclear medicine and interventional radiology.',
  },
  path: 'khcc/services/imaging',
  cta: { ar: 'عن الخدمة', en: 'About the service' },
  plate: ['KHCC', { ar: 'خدمة', en: 'Service' }, { ar: 'آخر مراجعة 11/2026', en: 'Reviewed 11/2026' }],
}

const serviceBlocks: CourseBlock[] = [...services, imagingBlock]

const serviceDocs = Object.fromEntries(
  serviceBlocks.map((block) => {
    const d = serviceDetail[block.id]
    const doc: Doc = {
      kind: 'doc',
      title: block.title,
      lede: block.text,
      sections: [
        { heading: { ar: 'ما نعالجه', en: 'What we treat' }, points: d.treats },
        { heading: { ar: 'كيف نعمل', en: 'How we work' }, body: [d.approach] },
        {
          heading: { ar: 'الوصول إلى الخدمة', en: 'Getting seen' },
          body: [
            {
              ar: 'يصل أغلب المرضى بتحويل من طبيبهم. إن كان لديك تشخيص أو اشتباه، اطلب من طبيبك إرسال التحويل، أو تواصل مع مكتب التسجيل.',
              en: 'Most patients come on a referral from their doctor. If you have a diagnosis or a suspected one, ask your doctor to refer you, or contact registration.',
            },
          ],
        },
      ],
      plate: ['KHCC', { ar: 'خدمة', en: 'Service' }, { ar: 'محتوى طبي', en: 'Medical content' }],
      review: reviewed(d.review, OWNER.medical),
      actions: [
        { label: { ar: 'ابحث عن طبيب', en: 'Find a doctor' }, path: `khcc/doctors?specialty=${block.id}`, tone: 'ink' },
        { label: { ar: 'زيارتك الأولى', en: 'Your first visit' }, path: 'khcc/patients/first-visit', tone: 'line' },
      ],
      related: ['khcc/trials', 'khcc/patients/support', 'khcc/international'],
      team: block.id,
    }
    return [`khcc/services/${block.id}`, doc]
  }),
)

/* ── The registry ─────────────────────────────────────────────────────────── */

export const docs: Record<string, PageDoc> = {
  'cci/complaint': {
    kind: 'doc',
    title: { ar: 'شكوى تأمين CCI', en: 'CCI complaint' },
    lede: {
      ar: 'أرسل شكواك بشأن الاشتراك أو التجديد أو الدفع. احتفظ بالرقم المرجعي لمتابعتها.',
      en: 'Send a complaint about enrolment, renewal or payment. Keep the reference to track it.',
    },
    sections: [],
    plate: ['KHCF', { ar: 'تأمين CCI', en: 'CCI cover' }, { ar: 'استقبال الشكاوى', en: 'Complaints' }],
    form: {
      kind: 'cci-complaint',
      title: { ar: 'قدّم شكوى', en: 'Submit a complaint' },
      text: { ar: 'اختر موضوع الشكوى واترك وسيلة للتواصل.', en: 'Choose a subject and leave a contact number.' },
      topics: [
        { ar: 'الاشتراك', en: 'Enrolment' },
        { ar: 'التجديد', en: 'Renewal' },
        { ar: 'الدفع أو الإيصال', en: 'Payment or receipt' },
        { ar: 'استفسار آخر', en: 'Other' },
      ],
      caution: { ar: 'استخدم بيانات تجريبية فقط. تجنّب إدخال بيانات طبية أو مالية.', en: 'Use sample details. Leave out medical and financial information.' },
      messageRequired: true,
    },
    related: ['cci', 'cci/renew', 'track'],
  },
  /* KHCF */
  about: {
    kind: 'doc',
    title: { ar: 'عن المؤسسة', en: 'About the Foundation' },
    lede: {
      ar: 'مؤسسة الحسين للسرطان مؤسسة أهلية غير ربحية، تجمع الموارد لعلاج مرضى السرطان في مركز الحسين للسرطان، وتقود التوعية والكشف المبكر.',
      en: 'King Hussein Cancer Foundation is a non-profit that raises resources for patients treated at King Hussein Cancer Center, and leads awareness and early detection.',
    },
    sections: [
      {
        heading: { ar: 'ما نقوم به', en: 'What we do' },
        points: [
          { ar: 'جمع التبرعات والزكاة لعلاج المرضى', en: 'Raising gifts and Zakat for patients’ treatment' },
          { ar: 'تأمين رعاية مرضى السرطان CCI', en: 'Cancer Care Insurance (CCI)' },
          { ar: 'التوعية والكشف المبكر عبر البرنامج الأردني لسرطان الثدي', en: 'Awareness and early detection through the Jordan Breast Cancer Program' },
          { ar: 'دعم البحث العلمي والتعليم في المركز', en: 'Supporting research and education at the Center' },
        ],
      },
      {
        heading: { ar: 'كل دينار له أثر مسجّل', en: 'Every dinar is on record' },
        body: [
          {
            ar: 'يُسجَّل كل تبرع واشتراك في نظام ERP للمؤسسة، وهو وحده يصدر رقم الإيصال الرسمي. لا يُعدّ أي طلب معلّق إيصالاً حتى يتأكد الدفع.',
            en: 'Every gift and subscription is recorded in the Foundation’s ERP, the only system that issues an official receipt number. No pending request counts as a receipt until payment is confirmed.',
          },
        ],
      },
      {
        heading: { ar: 'المؤسسة والمركز', en: 'The Foundation and the Center' },
        body: [
          {
            ar: 'تعمل المؤسسة والمركز على منصة رقمية واحدة ببابين: khcf.jo للعطاء والتأمين والتوعية، وkhcc.jo للعلاج والبحث والتعليم.',
            en: 'The Foundation and the Center share one digital platform with two doors: khcf.jo for giving, cover and awareness, and khcc.jo for care, research and education.',
          },
        ],
      },
    ],
    plate: ['KHCF', { ar: 'المؤسسة', en: 'Foundation' }, { ar: 'غير ربحية', en: 'Non-profit' }],
    actions: [
      { label: { ar: 'تبرّع الآن', en: 'Donate now' }, path: 'donate', tone: 'sun' },
      { label: { ar: 'تأمين CCI', en: 'CCI cover' }, path: 'cci', tone: 'line' },
    ],
    related: ['campaigns', 'get-involved', 'jbcp', 'news'],
    photo: 'ammanHills',
  },

  campaigns: {
    kind: 'index',
    title: { ar: 'الحملات', en: 'Campaigns' },
    lede: {
      ar: 'لكل حملة صفحتها ورابطها ورمز QR خاص بها، ويبقى تبرعك مرتبطاً بالحملة من أول نقرة حتى الإيصال الرسمي.',
      en: 'Each campaign has its own page, link and QR code, and your gift stays tied to it from the first tap to the official receipt.',
    },
    blocks: campaignBlocks(),
  },

  'get-involved': {
    kind: 'index',
    title: { ar: 'شارك معنا', en: 'Get involved' },
    lede: {
      ar: 'تطوّع بوقتك، أو انضم إلى مجتمع الناجين، أو اجمع التبرعات باسمك، أو اجعل شركتك شريكة.',
      en: 'Give your time, join the survivors’ community, fundraise in your name, or bring your company on board.',
    },
    blocks: involved,
  },

  'get-involved/volunteer': {
    kind: 'doc',
    title: { ar: 'تطوّع معنا', en: 'Volunteer with us' },
    lede: {
      ar: 'يشارك المتطوعون في الحملات والفعاليات وأيام الفحص المجاني، وفي مكاتب المؤسسة في المحافظات.',
      en: 'Volunteers help at campaigns, events and free screening days, and in the Foundation’s offices across the governorates.',
    },
    sections: [
      {
        heading: { ar: 'كيف تبدأ', en: 'How to start' },
        steps: [
          { title: { ar: 'سجّل اهتمامك', en: 'Register your interest' }, text: { ar: 'اختر مجالك ومحافظتك من النموذج.', en: 'Choose your area and governorate in the form.' } },
          { title: { ar: 'لقاء تعريفي', en: 'An introduction' }, text: { ar: 'يتصل بك فريق التطوع ويدعوك إلى لقاء قصير.', en: 'The volunteering team calls and invites you to a short session.' } },
          { title: { ar: 'حساب مؤقت', en: 'A temporary account' }, text: { ar: 'تحصل على حساب متطوع بتاريخ انتهاء محدد للفعالية.', en: 'You receive a volunteer account that expires after the event.' } },
        ],
      },
      {
        heading: { ar: 'ما نطلبه', en: 'What we ask' },
        points: [
          { ar: 'عمر 18 سنة فأكثر، أو 16 بموافقة ولي الأمر', en: 'Aged 18 or over, or 16 with a guardian’s consent' },
          { ar: 'الالتزام بسياسة حماية البيانات وسرّية المرضى', en: 'Following the data protection policy and patient confidentiality' },
        ],
      },
    ],
    plate: ['KHCF', { ar: 'تطوّع', en: 'Volunteering' }, { ar: 'التسجيل مفتوح', en: 'Open' }],
    form: {
      kind: 'volunteer',
      title: { ar: 'سجّل متطوعاً', en: 'Sign up to volunteer' },
      text: { ar: 'يتواصل معك فريق التطوع خلال يومي عمل.', en: 'The volunteering team gets back to you within two working days.' },
      topics: [
        { ar: 'الفعاليات والأيام الرياضية', en: 'Events and sports days' },
        { ar: 'حملات التوعية في المحافظات', en: 'Awareness campaigns in the governorates' },
        { ar: 'أيام الفحص المجاني', en: 'Free screening days' },
        { ar: 'مكاتب المؤسسة', en: 'Foundation offices' },
      ],
    },
    related: ['get-involved/siwar', 'get-involved/fundraise', 'news/volunteer-day'],
  },

  'get-involved/siwar': {
    kind: 'doc',
    title: { ar: 'سِوار للناجين', en: 'SIWAR survivors' },
    lede: {
      ar: 'مجتمع للناجين من السرطان وعائلاتهم: لقاءات ودعم من أشخاص مرّوا بالتجربة نفسها.',
      en: 'A community for cancer survivors and their families: meet-ups and support from people who have been there.',
    },
    sections: [
      {
        heading: { ar: 'ما يقدّمه سِوار', en: 'What SIWAR offers' },
        points: [
          { ar: 'لقاءات شهرية في عمّان والمحافظات', en: 'Monthly meet-ups in Amman and the governorates' },
          { ar: 'مرافقة المرضى الجدد من ناجين متطوعين', en: 'New patients paired with survivor volunteers' },
          { ar: 'قصص الناجين، بموافقتهم ونشرها باسمهم أو دونه', en: 'Survivors’ stories, published with their consent, named or anonymous' },
        ],
      },
    ],
    plate: ['KHCF', { ar: 'مجتمع', en: 'Community' }, { ar: 'للناجين', en: 'Survivors' }],
    form: {
      kind: 'siwar',
      title: { ar: 'انضم إلى سِوار', en: 'Join SIWAR' },
      text: { ar: 'العضوية مجانية ومفتوحة للناجين وعائلاتهم.', en: 'Membership is free and open to survivors and their families.' },
      topics: [
        { ar: 'ناجٍ أو ناجية', en: 'Survivor' },
        { ar: 'فرد من العائلة', en: 'Family member' },
        { ar: 'أرغب بمشاركة قصتي', en: 'I would like to share my story' },
      ],
      caution: {
        ar: 'لا تكتب تفاصيل طبية في هذا النموذج.',
        en: 'Please don’t include medical details in this form.',
      },
    },
    related: ['khcc/patients/support', 'news/siwar-gathering'],
  },

  'get-involved/fundraise': {
    kind: 'doc',
    title: { ar: 'اجمع التبرعات', en: 'Fundraise for us' },
    lede: {
      ar: 'أنشئ صفحة جمع تبرعات باسمك لمناسبة أو تحدٍّ رياضي، وكل تبرع عليها يصل إلى الحملة التي تختارها مع إيصال رسمي لكل متبرع.',
      en: 'Start a fundraising page for an occasion or a sports challenge; every gift on it reaches the campaign you choose, with an official receipt for each donor.',
    },
    sections: [
      {
        heading: { ar: 'كيف تعمل صفحتك', en: 'How your page works' },
        steps: [
          { title: { ar: 'اختر الحملة', en: 'Pick a campaign' }, text: { ar: 'زكاة، أو الأطفال، أو البحث، أو حيث الحاجة أكبر.', en: 'Zakat, children, research or where most needed.' } },
          { title: { ar: 'شارك رابطك', en: 'Share your link' }, text: { ar: 'رابط ورمز QR باسمك، يبقى التبرع منسوباً إليه.', en: 'A link and QR code in your name; gifts stay attributed to it.' } },
          { title: { ar: 'تابع الأثر', en: 'Follow the total' }, text: { ar: 'ترى مجموع ما جُمع دون أي بيانات شخصية للمتبرعين.', en: 'You see the total raised, never donors’ personal details.' } },
        ],
      },
    ],
    plate: ['KHCF', { ar: 'جمع تبرعات', en: 'Fundraising' }, { ar: 'صفحة شخصية', en: 'Personal page' }],
    form: {
      kind: 'fundraise',
      title: { ar: 'اطلب صفحتك', en: 'Request your page' },
      text: { ar: 'يراجع الفريق الطلب ويرسل لك رابط الصفحة.', en: 'The team reviews your request and sends you the page link.' },
      topics: [
        { ar: 'عيد ميلاد أو مناسبة', en: 'Birthday or occasion' },
        { ar: 'تحدٍّ رياضي', en: 'Sports challenge' },
        { ar: 'مدرسة أو جامعة', en: 'School or university' },
        { ar: 'ذكرى شخص عزيز', en: 'In memory of someone' },
      ],
    },
    related: ['campaigns', 'c/tribute'],
  },

  'get-involved/corporate': {
    kind: 'doc',
    title: { ar: 'شراكات الشركات', en: 'Corporate partnerships' },
    lede: {
      ar: 'رعايات وشراكات مسؤولية مجتمعية، واشتراكات CCI جماعية لموظفيكم، وتبرعات من الرواتب.',
      en: 'Sponsorships and social-responsibility partnerships, group CCI cover for your staff, and payroll giving.',
    },
    sections: [
      {
        heading: { ar: 'طرق الشراكة', en: 'Ways to partner' },
        points: [
          { ar: 'رعاية حملة أو فعالية', en: 'Sponsoring a campaign or event' },
          { ar: 'اشتراك CCI جماعي للموظفين وعائلاتهم', en: 'Group CCI cover for employees and families' },
          { ar: 'التبرع من الرواتب بموافقة الموظف', en: 'Payroll giving with each employee’s consent' },
          { ar: 'جلسات توعية في مكان العمل', en: 'Workplace awareness sessions' },
        ],
      },
    ],
    plate: ['KHCF', { ar: 'شراكات', en: 'Partnerships' }, { ar: 'فريق مختص', en: 'Dedicated team' }],
    form: {
      kind: 'corporate',
      title: { ar: 'تواصل مع فريق الشراكات', en: 'Talk to the partnerships team' },
      text: { ar: 'اذكر اسم الشركة وما يهمّكم، ونعود إليكم بعرض.', en: 'Tell us your company and what interests you, and we come back with a proposal.' },
      topics: [
        { ar: 'رعاية', en: 'Sponsorship' },
        { ar: 'تأمين CCI جماعي', en: 'Group CCI cover' },
        { ar: 'التبرع من الرواتب', en: 'Payroll giving' },
        { ar: 'جلسات توعية', en: 'Awareness sessions' },
      ],
    },
    related: ['cci', 'jbcp'],
  },

  jbcp: {
    kind: 'doc',
    tone: 'pink',
    title: { ar: 'البرنامج الأردني لسرطان الثدي', en: 'Jordan Breast Cancer Program' },
    lede: {
      ar: 'الكشف المبكر ينقذ الحياة. نعرّف بالفحص الذاتي، وننظم فحوص الماموغرام، وندعم السيدات طوال رحلة العلاج.',
      en: 'Early detection saves lives. We teach self-examination, organise mammograms and support women throughout treatment.',
    },
    sections: [
      {
        heading: { ar: 'الفحص الذاتي في ثلاث خطوات', en: 'Self-examination in three steps' },
        steps: [
          { title: { ar: 'انظري', en: 'Look' }, text: { ar: 'أمام المرآة، لاحظي أي تغيّر في الشكل أو الجلد.', en: 'In front of a mirror, look for any change in shape or skin.' } },
          { title: { ar: 'تحسّسي', en: 'Feel' }, text: { ar: 'بحركة دائرية، ابحثي عن أي كتلة أو سماكة.', en: 'In small circles, feel for any lump or thickening.' } },
          { title: { ar: 'استشيري', en: 'Ask' }, text: { ar: 'إن لاحظتِ تغيّراً، راجعي طبيبك دون تأجيل.', en: 'If you notice a change, see your doctor without delay.' } },
        ],
      },
      {
        heading: { ar: 'الماموغرام', en: 'Mammograms' },
        body: [
          {
            ar: 'تحدّثي مع طبيبك عن موعد الفحص المناسب لعمرك وتاريخ عائلتك. ينظّم البرنامج أيام فحص مجاني في المحافظات خلال العام.',
            en: 'Talk to your doctor about when screening is right for your age and family history. The programme runs free screening days across the governorates.',
          },
        ],
      },
      {
        heading: { ar: 'المكتبة', en: 'Library' },
        points: [
          { ar: 'دليل الفحص الذاتي المصوّر', en: 'Illustrated self-examination guide' },
          { ar: 'أسئلة تطرحينها على طبيبك', en: 'Questions to ask your doctor' },
          { ar: 'قصص ناجيات، بموافقتهن', en: 'Survivors’ stories, shared with consent' },
        ],
      },
      {
        heading: { ar: 'فكّر بالوردي في مؤسستك', en: 'Think Pink where you are' },
        body: [
          {
            ar: 'نظّم جلسة توعية أو يوماً وردياً في مدرستك أو شركتك، ونرسل لك المواد ومتحدثاً من البرنامج.',
            en: 'Hold an awareness session or a pink day at your school or company, and we send materials and a speaker.',
          },
        ],
      },
    ],
    plate: ['JBCP', { ar: 'توعية', en: 'Awareness' }, { ar: 'محتوى طبي', en: 'Medical content' }],
    review: reviewed('2026-10', OWNER.jbcp),
    form: {
      kind: 'thinkpink',
      title: { ar: 'نظّم فعالية فكّر بالوردي', en: 'Hold a Think Pink event' },
      text: { ar: 'أخبرنا عن المكان والموعد المقترح.', en: 'Tell us where and when you have in mind.' },
      topics: [
        { ar: 'مدرسة أو جامعة', en: 'School or university' },
        { ar: 'شركة أو مؤسسة', en: 'Company or organisation' },
        { ar: 'نادٍ أو جمعية', en: 'Club or association' },
      ],
    },
    actions: [{ label: { ar: 'تبرّعي لأكتوبر الوردي', en: 'Give to Pink October' }, path: 'c/pink-october', tone: 'sun' }],
    related: ['khcc/services/adult', 'khcc/services/imaging', 'news/pink-october'],
  },

  privacy: {
    kind: 'doc',
    title: { ar: 'الخصوصية', en: 'Privacy' },
    lede: {
      ar: 'كيف تتعامل المنصة مع بياناتك. في هذا النموذج التجريبي لا تُرسل أي بيانات إلى أي خادم، وتبقى في متصفحك فقط.',
      en: 'How the platform handles your data. In this demo nothing is sent to any server; it stays in your browser.',
    },
    sections: [
      {
        heading: { ar: 'بيانات الدفع', en: 'Payment details' },
        body: [
          {
            ar: 'لا تُدخل بيانات البطاقة على المنصة أبداً. يتم الدفع في صفحة بوابة الدفع المعتمدة، ولا نحتفظ إلا برقم المعاملة.',
            en: 'Card details are never entered on the platform. Payment happens on the approved gateway’s page, and we keep only the transaction reference.',
          },
        ],
      },
      {
        heading: { ar: 'السجلات الطبية', en: 'Medical records' },
        body: [
          {
            ar: 'لا تنسخ المنصة السجلات الطبية. النتائج والمواعيد تبقى في بوابة My KHCC، وننقلك إليها بتحويل آمن.',
            en: 'The platform never copies medical records. Results and appointments stay in My KHCC, and we hand you over securely.',
          },
        ],
      },
      {
        heading: { ar: 'حقوقك', en: 'Your rights' },
        points: [
          { ar: 'الاطلاع على بياناتك وتصحيحها', en: 'See and correct your data' },
          { ar: 'سحب موافقتك على الرسائل في أي وقت', en: 'Withdraw consent to messages at any time' },
          { ar: 'طلب حذف حسابك', en: 'Ask for your account to be deleted' },
        ],
      },
    ],
    plate: ['KHCF · KHCC', { ar: 'سياسة', en: 'Policy' }, { ar: 'نسخة تجريبية', en: 'Demo version' }],
    related: ['credits', 'about'],
  },

  /* KHCC */
  'khcc/services': {
    kind: 'index',
    title: { ar: 'الخدمات السريرية', en: 'Clinical services' },
    lede: {
      ar: 'فرق متعددة التخصصات حول كل مريض. لكل خدمة صفحة تحمل تاريخ آخر مراجعة طبية واسم المسؤول عنها، وروابط لأطبائها.',
      en: 'Multidisciplinary teams around every patient. Each service page shows its last clinical review, its owner and links to its doctors.',
    },
    blocks: serviceBlocks,
  },
  ...serviceDocs,

  'khcc/patients': {
    kind: 'index',
    title: { ar: 'المرضى والزوّار', en: 'Patients and visitors' },
    lede: {
      ar: 'كل ما تحتاجه قبل زيارتك وأثناءها. نتائجك ومواعيدك تبقى في بوابة My KHCC، وننقلك إليها بأمان.',
      en: 'What you need before and during your visit. Your results and appointments stay in My KHCC, and we take you there securely.',
    },
    blocks: [
      ...patients,
      {
        id: 'portal',
        title: { ar: 'بوابة My KHCC', en: 'My KHCC portal' },
        text: {
          ar: 'النتائج والمواعيد والرسائل مع فريقك الطبي، في البوابة الحالية للمركز.',
          en: 'Results, appointments and messages with your care team, in the Center’s existing portal.',
        },
        path: 'khcc/patients/portal',
        cta: { ar: 'كيف تدخل', en: 'How to sign in' },
        plate: ['KHCC', { ar: 'بوابة', en: 'Portal' }, { ar: 'تحويل آمن', en: 'Secure handoff' }],
      },
      {
        id: 'visitors',
        title: { ar: 'للزوّار', en: 'For visitors' },
        text: {
          ar: 'أوقات الزيارة، والمواقف، وإرشادات حماية المرضى من العدوى.',
          en: 'Visiting hours, parking, and how to protect patients from infection.',
        },
        path: 'khcc/patients/visitors',
        cta: { ar: 'إرشادات الزيارة', en: 'Visiting guidance' },
        compact: true,
        plate: ['KHCC', { ar: 'زوّار', en: 'Visitors' }, { ar: 'آخر مراجعة 10/2026', en: 'Reviewed 10/2026' }],
      },
    ],
  },

  'khcc/patients/first-visit': {
    kind: 'doc',
    title: { ar: 'زيارتك الأولى', en: 'Your first visit' },
    lede: {
      ar: 'ما تحضره معك، وأين تذهب، وما يحدث في يومك الأول في المركز.',
      en: 'What to bring, where to go and what happens on your first day at the Center.',
    },
    sections: [
      {
        heading: { ar: 'قبل الموعد', en: 'Before your appointment' },
        steps: [
          { title: { ar: 'التحويل', en: 'Referral' }, text: { ar: 'يرسل طبيبك التحويل، ويتصل بك مكتب التسجيل لتحديد الموعد.', en: 'Your doctor sends the referral, and registration calls you with a date.' } },
          { title: { ar: 'التأمين', en: 'Cover' }, text: { ar: 'جهّز بطاقة التأمين أو بطاقة CCI إن وُجدت.', en: 'Have your insurance or CCI card ready if you have one.' } },
          { title: { ar: 'التقارير', en: 'Reports' }, text: { ar: 'أحضر التقارير والصور والخزعات السابقة.', en: 'Bring previous reports, scans and biopsy results.' } },
        ],
      },
      {
        heading: { ar: 'ما تحضره معك', en: 'What to bring' },
        points: [
          { ar: 'هوية شخصية أو جواز سفر', en: 'ID card or passport' },
          { ar: 'قائمة الأدوية التي تتناولها', en: 'A list of the medicines you take' },
          { ar: 'مرافق واحد إن أمكن', en: 'One companion if possible' },
        ],
      },
    ],
    plate: ['KHCC', { ar: 'دليل', en: 'Guide' }, { ar: 'للمرضى', en: 'Patients' }],
    review: reviewed('2026-10', OWNER.patients),
    actions: [{ label: { ar: 'ابحث عن طبيب', en: 'Find a doctor' }, path: 'khcc/doctors', tone: 'ink' }],
    related: ['khcc/patients/portal', 'khcc/patients/visitors', 'khcc/international'],
    photo: 'khccTower',
  },

  'khcc/patients/support': {
    kind: 'doc',
    title: { ar: 'الدعم النفسي والاجتماعي', en: 'Psychosocial support' },
    lede: {
      ar: 'إرشاد ودعم للمرضى وعائلاتهم في كل مرحلة، من التشخيص إلى ما بعد العلاج.',
      en: 'Counselling and support for patients and families at every stage, from diagnosis to life after treatment.',
    },
    sections: [
      {
        heading: { ar: 'ما نقدّمه', en: 'What we offer' },
        points: [
          { ar: 'جلسات إرشاد فردية وعائلية', en: 'Individual and family counselling' },
          { ar: 'مجموعات دعم للمرضى ومقدّمي الرعاية', en: 'Support groups for patients and carers' },
          { ar: 'مساعدة اجتماعية في السكن والمواصلات', en: 'Social help with housing and transport' },
          { ar: 'رعاية تلطيفية لتخفيف الأعراض', en: 'Palliative care to ease symptoms' },
        ],
      },
    ],
    plate: ['KHCC', { ar: 'رعاية', en: 'Care' }, { ar: 'للمرضى والعائلات', en: 'Patients · families' }],
    review: reviewed('2026-09', OWNER.patients),
    related: ['get-involved/siwar', 'khcc/patients/first-visit'],
  },

  'khcc/patients/visitors': {
    kind: 'doc',
    title: { ar: 'للزوّار', en: 'For visitors' },
    lede: {
      ar: 'زيارتك تساند المريض. هذه الإرشادات تحميه وتحمي غيره من العدوى.',
      en: 'Your visit lifts the patient. This guidance protects them and others from infection.',
    },
    sections: [
      {
        heading: { ar: 'قبل أن تدخل', en: 'Before you go in' },
        points: [
          { ar: 'لا تزر إن كانت لديك أعراض زكام أو حرارة', en: 'Don’t visit if you have cold symptoms or a fever' },
          { ar: 'عقّم يديك عند الدخول والخروج', en: 'Clean your hands on the way in and out' },
          { ar: 'تحقق من قيود الزيارة في وحدات الزراعة والعناية', en: 'Check visiting limits in the transplant and intensive care units' },
        ],
      },
    ],
    plate: ['KHCC', { ar: 'زوّار', en: 'Visitors' }, { ar: 'إرشادات', en: 'Guidance' }],
    review: reviewed('2026-10', OWNER.patients),
    related: ['khcc/patients/first-visit'],
  },

  'khcc/patients/portal': {
    kind: 'doc',
    title: { ar: 'بوابة My KHCC', en: 'My KHCC portal' },
    lede: {
      ar: 'نتائجك ومواعيدك ورسائلك مع فريقك الطبي تبقى في البوابة الحالية للمركز. لا تنسخ المنصة السجلات الطبية، بل تنقلك إليها بتحويل آمن.',
      en: 'Your results, appointments and messages stay in the Center’s existing portal. The platform never copies medical records; it hands you over securely.',
    },
    sections: [
      {
        heading: { ar: 'ما تجده في البوابة', en: 'What the portal holds' },
        points: [
          { ar: 'نتائج المختبر والأشعة', en: 'Lab and imaging results' },
          { ar: 'المواعيد وتأكيدها أو إعادة جدولتها', en: 'Appointments, to confirm or reschedule' },
          { ar: 'الرسائل الآمنة مع فريقك', en: 'Secure messages with your team' },
        ],
      },
      {
        heading: { ar: 'إن لم يكن لديك حساب', en: 'If you don’t have an account' },
        body: [
          {
            ar: 'يفعّل مكتب التسجيل حسابك في زيارتك الأولى، ويصلك رمز التفعيل برسالة نصية.',
            en: 'Registration activates your account at your first visit, and the activation code reaches you by text.',
          },
        ],
      },
    ],
    plate: ['KHCC', { ar: 'بوابة', en: 'Portal' }, { ar: 'تحويل آمن', en: 'Secure handoff' }],
    review: reviewed('2026-11', OWNER.patients),
    related: ['privacy', 'khcc/patients/first-visit'],
  },

  'khcc/international': {
    kind: 'doc',
    title: { ar: 'المرضى الدوليون', en: 'International patients' },
    lede: {
      ar: 'يرتّب مكتب المرضى الدوليين الاستشارة، والتقدير المالي، والتأشيرة والإقامة، ويرافقك من أول رسالة حتى عودتك.',
      en: 'The International Patient Office arranges your consultation, cost estimate, visa and stay, and stays with you from the first message until you go home.',
    },
    sections: [
      {
        heading: { ar: 'كيف نعمل', en: 'How it works' },
        steps: [
          { title: { ar: 'أرسل استفسارك', en: 'Send an enquiry' }, text: { ar: 'نرد خلال يومي عمل، ونرسل رابطاً آمناً لرفع التقارير.', en: 'We reply within two working days with a secure link for your reports.' } },
          { title: { ar: 'المراجعة الطبية', en: 'Medical review' }, text: { ar: 'يراجع الطبيب المختص حالتك ويقترح الخطة.', en: 'A specialist reviews your case and proposes a plan.' } },
          { title: { ar: 'التقدير والترتيبات', en: 'Estimate and arrangements' }, text: { ar: 'تصلك التكلفة التقديرية ورسالة التأشيرة وخيارات الإقامة.', en: 'You receive the estimate, a visa letter and places to stay.' } },
        ],
      },
      {
        heading: { ar: 'ما نحتاجه منك', en: 'What we need from you' },
        points: [
          { ar: 'التقارير الطبية وتقارير الخزعة', en: 'Medical and biopsy reports' },
          { ar: 'صور الأشعة على قرص أو رابط', en: 'Scans on a disc or a link' },
          { ar: 'جواز السفر لترتيب التأشيرة', en: 'Passport for the visa' },
        ],
      },
    ],
    plate: ['KHCC', { ar: 'IPO', en: 'IPO' }, { ar: 'استفسار إلكتروني', en: 'Online enquiry' }],
    review: reviewed('2026-11', OWNER.ipo),
    form: {
      kind: 'ipo',
      title: { ar: 'أرسل استفساراً', en: 'Send an enquiry' },
      text: { ar: 'يرد المكتب خلال يومي عمل.', en: 'The office replies within two working days.' },
      topics: [
        { ar: 'رأي طبي ثانٍ', en: 'Second opinion' },
        { ar: 'العلاج في المركز', en: 'Treatment at the Center' },
        { ar: 'تقدير التكلفة', en: 'Cost estimate' },
        { ar: 'متابعة بعد العلاج', en: 'Follow-up after treatment' },
      ],
      caution: {
        ar: 'لا ترفق تقارير طبية هنا. نرسل لك رابطاً آمناً لرفعها بعد الرد.',
        en: 'Don’t attach medical reports here. We send you a secure upload link when we reply.',
      },
    },
    related: ['khcc/services', 'khcc/doctors', 'khcc/patients/first-visit'],
    photo: 'khccFacade',
  },

  'khcc/research': {
    kind: 'index',
    title: { ar: 'البحث العلمي', en: 'Research' },
    lede: {
      ar: 'من المختبر إلى سرير المريض: مجموعات بحث، وتجارب سريرية مفتوحة، ومسار موافقة أخلاقية واضح.',
      en: 'From the laboratory to the bedside: research groups, open clinical trials and a clear ethics approval path.',
    },
    figures: [
      { value: '6', label: { ar: 'تجارب في السجل', en: 'Trials on the register' } },
      { value: '3', label: { ar: 'مجموعات بحث', en: 'Research groups' } },
      { value: '4', label: { ar: 'تجارب تقبل التسجيل', en: 'Trials open to enrolment' } },
    ],
    blocks: [
      {
        id: 'precision',
        title: { ar: 'الطب الدقيق', en: 'Precision oncology' },
        text: {
          ar: 'تحليل الخصائص الجينية للأورام لاختيار العلاج الأنسب لكل مريض.',
          en: 'Profiling tumours genetically to choose the right treatment for each patient.',
        },
        path: 'khcc/research/groups/precision',
        cta: { ar: 'عن المجموعة', en: 'About the group' },
        plate: ['KHCC', { ar: 'مجموعة بحث', en: 'Research group' }, { ar: 'نشطة', en: 'Active' }],
      },
      {
        id: 'outcomes',
        title: { ar: 'نتائج العلاج والسجل', en: 'Outcomes and registry' },
        text: {
          ar: 'متابعة نتائج العلاج على المدى الطويل لتحسين الخطط والرعاية.',
          en: 'Following treatment results over the long term to improve plans and care.',
        },
        path: 'khcc/research/groups/outcomes',
        cta: { ar: 'عن المجموعة', en: 'About the group' },
        plate: ['KHCC', { ar: 'مجموعة بحث', en: 'Research group' }, { ar: 'نشطة', en: 'Active' }],
      },
      {
        id: 'survivorship',
        title: { ar: 'جودة الحياة والنجاة', en: 'Quality of life and survivorship' },
        text: {
          ar: 'دراسات عن الأعراض والتعافي والحياة بعد العلاج.',
          en: 'Studies of symptoms, recovery and life after treatment.',
        },
        path: 'khcc/research/groups/survivorship',
        cta: { ar: 'عن المجموعة', en: 'About the group' },
        compact: true,
        plate: ['KHCC', { ar: 'مجموعة بحث', en: 'Research group' }, { ar: 'نشطة', en: 'Active' }],
      },
      {
        id: 'trials',
        title: { ar: 'التجارب السريرية', en: 'Clinical trials' },
        text: {
          ar: 'ابحث عن تجربة مفتوحة للتسجيل، واقرأ شروط المشاركة ومسار الموافقة.',
          en: 'Find a trial open for enrolment, with eligibility and the approval path.',
        },
        path: 'khcc/trials',
        cta: { ar: 'سجل التجارب', en: 'Trials register' },
        tone: 'sun',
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
    ],
  },

  'khcc/research/groups/precision': {
    kind: 'doc',
    title: { ar: 'الطب الدقيق', en: 'Precision oncology' },
    lede: {
      ar: 'تحلّل المجموعة الخصائص الجينية للأورام لاختيار العلاج الموجّه الأنسب، وتبني قاعدة بيانات للمرضى في المنطقة.',
      en: 'The group profiles tumours genetically to choose the most suitable targeted therapy, and builds a regional patient database.',
    },
    sections: [
      {
        heading: { ar: 'محاور البحث', en: 'Research themes' },
        points: [
          { ar: 'التحليل الجيني لأورام الثدي والقولون', en: 'Genetic profiling of breast and colon cancers' },
          { ar: 'الاستعداد الوراثي للسرطان في العائلات', en: 'Inherited cancer risk in families' },
          { ar: 'مقاومة العلاج الموجّه', en: 'Resistance to targeted therapy' },
        ],
      },
      {
        heading: { ar: 'الموافقة الأخلاقية', en: 'Ethics approval' },
        body: [
          {
            ar: 'تمر كل دراسة على مجلس المراجعة المؤسسية IRB قبل البدء، وتُنشر حالة الموافقة على صفحة التجربة.',
            en: 'Every study goes through the Institutional Review Board before it starts, and its approval status is shown on the trial page.',
          },
        ],
      },
    ],
    plate: ['KHCC', { ar: 'مجموعة بحث', en: 'Research group' }, { ar: 'نشطة', en: 'Active' }],
    review: reviewed('2026-08', OWNER.research),
    related: ['khcc/trials', 'c/research'],
  },

  'khcc/research/groups/outcomes': {
    kind: 'doc',
    title: { ar: 'نتائج العلاج والسجل', en: 'Outcomes and registry' },
    lede: {
      ar: 'تتابع المجموعة نتائج العلاج على المدى الطويل، وتقيس البقاء وجودة الحياة لتحسين الخطط والرعاية.',
      en: 'The group follows treatment results over the long term, measuring survival and quality of life to improve plans and care.',
    },
    sections: [
      {
        heading: { ar: 'محاور البحث', en: 'Research themes' },
        points: [
          { ar: 'سجل الأورام في المركز', en: 'The Center’s cancer registry' },
          { ar: 'مقارنة النتائج بالمعايير الدولية', en: 'Benchmarking results internationally' },
          { ar: 'زمن الوصول إلى العلاج', en: 'Time to treatment' },
        ],
      },
    ],
    plate: ['KHCC', { ar: 'مجموعة بحث', en: 'Research group' }, { ar: 'نشطة', en: 'Active' }],
    review: reviewed('2026-07', OWNER.research),
    related: ['khcc/trials', 'khcc/research/groups/survivorship'],
  },

  'khcc/research/groups/survivorship': {
    kind: 'doc',
    title: { ar: 'جودة الحياة والنجاة', en: 'Quality of life and survivorship' },
    lede: {
      ar: 'دراسات عن الأعراض والتعافي والعودة إلى العمل والدراسة بعد العلاج، للبالغين والأطفال.',
      en: 'Studies of symptoms, recovery and returning to work and school after treatment, for adults and children.',
    },
    sections: [
      {
        heading: { ar: 'محاور البحث', en: 'Research themes' },
        points: [
          { ar: 'الإرهاق والتمارين أثناء العلاج', en: 'Fatigue and exercise during treatment' },
          { ar: 'متابعة الأطفال الناجين', en: 'Following childhood survivors' },
          { ar: 'الدعم النفسي للعائلات', en: 'Psychological support for families' },
        ],
      },
    ],
    plate: ['KHCC', { ar: 'مجموعة بحث', en: 'Research group' }, { ar: 'نشطة', en: 'Active' }],
    review: reviewed('2026-09', OWNER.research),
    related: ['khcc/trials', 'get-involved/siwar'],
  },

  'khcc/academy': {
    kind: 'doc',
    title: { ar: 'أكاديمية التدريب', en: 'Training Academy' },
    lede: {
      ar: 'برامج تدريب وزمالات ومؤتمرات للأطباء والتمريض والمهن الصحية، من المركز وبالشراكة مع جامعات ومراكز دولية.',
      en: 'Training, fellowships and conferences for doctors, nurses and allied health, run by the Center and with partner universities and centres.',
    },
    sections: [
      {
        heading: { ar: 'البرامج', en: 'Programmes' },
        points: [
          { ar: 'زمالات في الأورام الطبية وأورام الأطفال', en: 'Fellowships in medical and paediatric oncology' },
          { ar: 'برنامج تمريض الأورام', en: 'Oncology nursing programme' },
          { ar: 'تدريب الفيزياء الطبية والعلاج الإشعاعي', en: 'Medical physics and radiotherapy training' },
          { ar: 'زيارات المراقبة للمهنيين', en: 'Observerships for professionals' },
        ],
      },
      {
        heading: { ar: 'المؤتمرات', en: 'Conferences' },
        body: [
          {
            ar: 'تُعلن المؤتمرات والورش هنا مع رابط التسجيل، ويُدار التسجيل والحضور في نظام الأكاديمية.',
            en: 'Conferences and workshops are announced here with a registration link; registration and attendance run in the Academy’s system.',
          },
        ],
      },
    ],
    plate: ['KHCC', { ar: 'تعليم', en: 'Education' }, { ar: 'التسجيل مفتوح', en: 'Enrolling' }],
    form: {
      kind: 'academy',
      title: { ar: 'استفسر عن برنامج', en: 'Ask about a programme' },
      text: { ar: 'يرد مكتب الأكاديمية خلال ثلاثة أيام عمل.', en: 'The Academy office replies within three working days.' },
      topics: [
        { ar: 'زمالة', en: 'Fellowship' },
        { ar: 'برنامج تمريض', en: 'Nursing programme' },
        { ar: 'زيارة مراقبة', en: 'Observership' },
        { ar: 'مؤتمر أو ورشة', en: 'Conference or workshop' },
      ],
    },
    related: ['khcc/research', 'khcc/services'],
  },
}

/** Titles of pages that are not CMS records, for breadcrumbs and related links. */
export const fixedTitles: Record<string, L10n> = {
  donate: { ar: 'تبرّع', en: 'Donate' },
  cci: { ar: 'تأمين CCI', en: 'CCI cover' },
  'cci/renew': { ar: 'جدّد اشتراك CCI', en: 'Renew CCI cover' },
  account: { ar: 'حسابي', en: 'My account' },
  track: { ar: 'تتبّع معاملة', en: 'Track a transaction' },
  guide: { ar: 'دليل المقيّم', en: 'Evaluator guide' },
  assistant: { ar: 'معاينة مساعد المنصة', en: 'Platform assistant preview' },
  news: { ar: 'الأخبار', en: 'News' },
  credits: { ar: 'مصادر الصور', en: 'Photo credits' },
  search: { ar: 'البحث', en: 'Search' },
  'khcc/doctors': { ar: 'الأطباء', en: 'Doctors' },
  'khcc/trials': { ar: 'التجارب السريرية', en: 'Clinical trials' },
}
