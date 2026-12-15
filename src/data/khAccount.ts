/**
 * Account screens 112–117 (Figma 197:10157–10162, with 390 and 834 variants).
 * Arabic is the design's text; the records shown are the demo store's, with the design's
 * sample values standing in when the signed-in number has none of its own.
 */
import type { L10n } from '@/composables/useLocalized'

const t = (ar: string, en: string): L10n => ({ ar, en })

export const ACCOUNT_TABS = ['info', 'donations', 'care', 'volunteer', 'settings'] as const
export type AccountTab = (typeof ACCOUNT_TABS)[number]

export const account = {
  signIn: {
    title: t('الدخول إلى حسابي', 'Sign in to my account'),
    back: t('العودة للموقع', 'Back to the site'),
    hello: t('أهلاً فيك', 'Welcome'),
    lede: t('تابع تبرعاتك وإيصالاتك واشتراك رعاية وطلبات التطوّع من مكان واحد.', 'Follow your donations, receipts, Care cover and volunteering requests in one place.'),
    open: t('فتح الحساب التجريبي', 'Open the demo account'),
    guest: t('التبرّع كضيف', 'Give as a guest'),
    note: t('معاينة ببيانات افتراضية فقط', 'A preview with sample data only'),
    phone: t('رقم الهاتف', 'Phone number'),
    sample: t('رقم تجريبي فيه تبرعات وتأمين', 'Sample number with donations and cover'),
    code: t('رمز الدخول', 'Sign-in code'),
    useCode: t('استخدم رمز المحاكاة', 'Use the demo code'),
    request: t('اطلب رمز الدخول', 'Request a code'),
    enter: t('ادخل إلى حسابي', 'Sign in'),
    change: t('غيّر الرقم', 'Change the number'),
  },
  title: t('حسابي', 'My account'),
  signOut: t('تسجيل الخروج', 'Sign out'),
  footnote: t('حساب تجريبي  •  لا تُنفّذ أي معاملات فعلية', 'Demo account  •  No real transactions take place'),
  tabs: {
    info: t('معلوماتي', 'My details'),
    donations: t('تبرعاتي', 'My donations'),
    care: t('رعاية', 'Care'),
    volunteer: t('تطوّعي', 'Volunteering'),
    settings: t('الإعدادات', 'Settings'),
  } satisfies Record<AccountTab, L10n>,
  info: {
    title: t('معلوماتي الشخصية', 'My personal details'),
    name: t('الاسم', 'Name'),
    email: t('البريد الإلكتروني', 'Email'),
    phone: t('رقم الهاتف', 'Phone number'),
    sampleName: t('سارة علي', 'Sara Ali'),
    sampleEmail: 'sara@example.com',
    update: t('طلب تحديث البيانات', 'Ask to update my details'),
    updated: t('هذه محاكاة، لم يُرسل أي طلب.', 'This is a simulation; no request was sent.'),
    donations: t('عرض تبرعاتي', 'View my donations'),
  },
  donations: {
    title: t('تبرعاتي وإيصالاتي', 'My donations and receipts'),
    once: t('تبرّع لمرة واحدة', 'One-time gift'),
    monthly: t('تبرّع شهري', 'Monthly gift'),
    stopped: t('التبرع الشهري متوقف', 'Monthly giving stopped'),
    ref: t('رقم العملية', 'Transaction number'),
    fresh: t('تبرّع جديد', 'New donation'),
    receipt: t('عرض الإيصال', 'View receipt'),
    track: t('تتبّع المعاملة', 'Track transaction'),
    stop: t('أوقف التبرع الشهري', 'Stop monthly giving'),
    stoppedToast: t('أُوقف التبرع الشهري. يبقى إيصال الدفعة السابقة في حسابك.', 'Monthly giving stopped. Your existing receipt stays in your account.'),
    empty: t('لا توجد تبرعات مرتبطة بهذا الرقم بعد.', 'There are no donations linked to this number yet.'),
    general: t('تبرّع عام', 'General gift'),
  },
  care: {
    title: t('اشتراك رعاية', 'Care cover'),
    kind: t('نوع الاشتراك', 'Cover type'),
    single: t('فردي', 'Individual'),
    family: t('عائلي', 'Family'),
    state: t('حالة الاشتراك', 'Cover status'),
    states: { active: t('نشط', 'Active'), pending: t('بانتظار تأكيد الدفع', 'Awaiting payment'), expired: t('منتهٍ', 'Expired') },
    number: t('رقم الاشتراك', 'Policy number'),
    note: t('يمكنك مراجعة التغطيات قبل تجديد اشتراكك.', 'You can review your cover before you renew.'),
    details: t('تفاصيل التغطيات', 'Cover details'),
    renew: t('تجديد الاشتراك', 'Renew cover'),
    empty: t('لا يوجد اشتراك رعاية مرتبط بهذا الرقم.', 'There is no Care cover linked to this number.'),
    join: t('اشترك في رعاية', 'Get Care cover'),
  },
  volunteer: {
    title: t('طلبات التطوّع', 'Volunteering requests'),
    rows: [
      { label: t('البرنامج', 'Programme'), value: t('سوار', 'SIWAR') },
      { label: t('رقم الطلب', 'Request number'), value: t('SIWAR-42', 'SIWAR-42') },
      { label: t('حالة الطلب', 'Request status'), value: t('تم استلام التسجيل', 'Registration received') },
    ],
    browse: t('استعراض فرص التطوّع', 'Browse volunteering'),
  },
  settings: {
    title: t('تفضيلات التواصل', 'Contact preferences'),
    lede: t('متابعة أخبار الحملات وفرص التطوّع عبر البريد الإلكتروني.', 'Campaign news and volunteering opportunities by email.'),
    on: t('تفعيل الرسائل', 'Turn on messages'),
    off: t('إيقاف الرسائل', 'Turn off messages'),
    onToast: t('فُعّلت الرسائل في المحاكاة.', 'Messages turned on in the demo.'),
    offToast: t('أُوقفت الرسائل في المحاكاة.', 'Messages turned off in the demo.'),
    privacy: t('سياسة الخصوصية', 'Privacy policy'),
  },
}
