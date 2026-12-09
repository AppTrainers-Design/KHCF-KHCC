import type { System } from '@/services/api'
import type { L10n } from '@/composables/useLocalized'

interface InterfaceDomain {
  id: string
  name: L10n
  owner: L10n
  authority: string
  discovery: 'planned' | 'prototype'
  gap: L10n
  system: System
}

const finance = { ar: 'المالية', en: 'Finance' }
const cci = { ar: 'تشغيل تأمين CCI', en: 'CCI operations' }
const it = { ar: 'التقنية', en: 'Technology' }
const khcc = { ar: 'تشغيل المركز', en: 'KHCC operations' }
const giving = { ar: 'علاقات المتبرعين', en: 'Donor relations' }

export const integrations: InterfaceDomain[] = [
  { id: 'erp-donations', name: { ar: 'الترحيل والإيصالات', en: 'Posting and receipts' }, owner: finance, authority: 'KHCF ERP', discovery: 'prototype', gap: { ar: 'تأكيد حقول القيود والإيصال ومعالجة التكرار.', en: 'Confirm posting and receipt fields and duplicate handling.' }, system: 'ERP' },
  { id: 'erp-cci', name: { ar: 'تسعير وتأمين CCI', en: 'CCI pricing and cover' }, owner: cci, authority: 'KHCF ERP', discovery: 'prototype', gap: { ar: 'اعتماد قواعد الأهلية والتسعير والتفعيل.', en: 'Confirm eligibility, pricing and activation contracts.' }, system: 'ERP' },
  { id: 'government', name: { ar: 'التحقق الحكومي', en: 'Government verification' }, owner: cci, authority: 'Approved government service', discovery: 'planned', gap: { ar: 'تحديد الجهة والبيانات المصرّح بها.', en: 'Identify the authority and approved data fields.' }, system: 'Identity' },
  { id: 'hyperpay', name: { ar: 'دفع البطاقة', en: 'Card payments' }, owner: finance, authority: 'HyperPay', discovery: 'prototype', gap: { ar: 'تأكيد توقيع إشعار الدفع ومسار التسوية.', en: 'Confirm callback authentication and reconciliation.' }, system: 'HyperPay' },
  { id: 'efawateercom', name: { ar: 'الفواتير الإلكترونية', en: 'Electronic bills' }, owner: finance, authority: 'eFAWATEERCOM', discovery: 'prototype', gap: { ar: 'اعتماد بيانات المفوتر وآلية تأكيد البنك.', en: 'Confirm biller details and bank confirmation.' }, system: 'eFAWATEERCOM' },
  { id: 'cliq', name: { ar: 'التحويل الفوري', en: 'Instant transfer' }, owner: finance, authority: 'CliQ', discovery: 'prototype', gap: { ar: 'تأكيد مطابقة مرجع التحويل بالمعاملة.', en: 'Confirm transfer-reference matching.' }, system: 'CliQ' },
  { id: 'pos', name: { ar: 'نقاط البيع والمحافظ', en: 'POS and wallets' }, owner: finance, authority: 'Approved acquirer', discovery: 'prototype', gap: { ar: 'تحديد مزوّدي SoftPOS والمحافظ المدعومين.', en: 'Confirm supported SoftPOS and wallet providers.' }, system: 'POS' },
  { id: 'notify', name: { ar: 'الرسائل عبر القنوات', en: 'Multichannel notification' }, owner: it, authority: 'Messaging gateway / Infobip', discovery: 'prototype', gap: { ar: 'اعتماد القوالب وموافقات الإرسال وإشعارات التسليم.', en: 'Confirm templates, consent and delivery callbacks.' }, system: 'Notify' },
  { id: 'iam', name: { ar: 'الهوية والدخول الموحّد', en: 'Identity and single sign-on' }, owner: it, authority: 'Enterprise identity', discovery: 'prototype', gap: { ar: 'تحديد مزوّد الدخول ومدة الجلسات.', en: 'Confirm the identity provider and session lifetime.' }, system: 'Identity' },
  { id: 'siwar', name: { ar: 'سوار والتطوع', en: 'SIWAR and volunteering' }, owner: giving, authority: 'Volunteer services', discovery: 'planned', gap: { ar: 'تحديد نطاق تبادل الطلبات والموافقات.', en: 'Confirm request and consent handoffs.' }, system: 'Handoff' },
  { id: 'khcc-handoff', name: { ar: 'بوابات خدمات المركز', en: 'KHCC service handoffs' }, owner: khcc, authority: 'My KHCC / IPO / Training Academy', discovery: 'planned', gap: { ar: 'اعتماد روابط الانتقال ومسؤولية سجل المريض.', en: 'Confirm destinations and ownership of patient records.' }, system: 'Handoff' },
  { id: 'khcc-directory', name: { ar: 'دليل الأطباء والبحث والتجارب', en: 'Doctors, research and trials' }, owner: khcc, authority: 'KHCC source systems', discovery: 'planned', gap: { ar: 'تحديد المصدر المعتمد ودورية المراجعة.', en: 'Identify approved sources and review frequency.' }, system: 'Directory' },
  { id: 'observability', name: { ar: 'البحث والمراقبة والتحليلات', en: 'Search, monitoring and analytics' }, owner: it, authority: 'Shared platform', discovery: 'prototype', gap: { ar: 'تأكيد المؤشرات وأحداث القياس وفترات الحفظ.', en: 'Confirm metrics, analytics events and retention.' }, system: 'Platform' },
  { id: 'referrals', name: { ar: 'الإحالات وإسناد الوسيط', en: 'Referral attribution' }, owner: finance, authority: 'Shared referral service / ERP', discovery: 'prototype', gap: { ar: 'اعتماد عمر الرمز وقواعد إسناد التقارير.', en: 'Confirm token lifetime and reporting rules.' }, system: 'Referral' },
  { id: 'tax', name: { ar: 'تقارير التبرعات الضريبية', en: 'Tax exchange for donations' }, owner: finance, authority: 'Tax Department / KHCF ERP', discovery: 'planned', gap: { ar: 'تحديد طريقة التبادل والحقول المصرّح بها.', en: 'Confirm the exchange mechanism and approved fields.' }, system: 'ERP' },
  { id: 'cash', name: { ar: 'أدلة الإيداع والتسوية', en: 'Deposit evidence and reconciliation' }, owner: finance, authority: 'KHCF ERP / approved bank', discovery: 'prototype', gap: { ar: 'تأكيد مصادر المطابقة البنكية وفترات حفظ القسائم.', en: 'Confirm bank matching and slip retention.' }, system: 'CashDesk' },
  { id: 'app-release', name: { ar: 'إشعارات التطبيق وإصداراته', en: 'App push and release services' }, owner: it, authority: 'Apple / Android push and stores', discovery: 'planned', gap: { ar: 'تحديد ملكية الحسابات وآلية اعتماد الإصدار.', en: 'Confirm account ownership and release approvals.' }, system: 'Notify' },
]
