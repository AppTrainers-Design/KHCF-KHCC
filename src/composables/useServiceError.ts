import { ServiceError } from '@/services/api'
import { useLocalized } from './useLocalized'

/** Service errors in the visitor's language: say what happened and what to do next. */
export function useServiceError() {
  const { l } = useLocalized()
  return (e: unknown) => {
    const code = e instanceof ServiceError ? e.code : 'INTERNAL'
    const m: Record<string, string> = {
      AGE_NOT_ELIGIBLE: l('أحد الأعمار فوق حد الاشتراك الجديد في CCI (69 سنة). تواصل مع مركز الاتصال لمعرفة الخيارات المتاحة.', 'One of the ages is above the CCI new-enrolment limit (69). Contact the call centre about the options.'),
      MEMBERS_RANGE: l('يغطي الاشتراك من فرد واحد إلى ثمانية أفراد.', 'A subscription covers one to eight people.'),
      POLICY_NOT_FOUND: l('لا يوجد اشتراك بهذا الرقم وهذا الهاتف. تأكد منهما كما في بطاقتك.', 'No subscription matches this number and phone. Check them against your card.'),
      OTP_INVALID: l('الرمز غير صحيح. تأكد منه وحاول مرة أخرى.', 'That code is not right. Check it and try again.'),
      OTP_EXPIRED: l('اطلب رمز دخول جديداً.', 'Request a new sign-in code.'),
      PHONE_INVALID: l('اكتب رقم هاتف صحيحاً.', 'Enter a valid phone number.'),
      QUOTE_EXPIRED: l('انتهت صلاحية عرض السعر. اطلب سعراً جديداً.', 'The quote has expired. Request a new price.'),
      PAYMENT_STATE: l('تغيّرت حالة المعاملة. راجع الحالة الحالية قبل المتابعة.', 'The transaction status changed. Check its current status before continuing.'),
      WORKSPACE_AUTH: l('سجّل الدخول لمساحة العمل من جديد.', 'Sign in to the workspace again.'),
      WORKSPACE_EXPIRED: l('انتهت صلاحية حساب المتطوّع.', 'The temporary volunteer account has expired.'),
      WORKSPACE_CREDENTIALS: l('تأكد من اسم المستخدم وكلمة المرور.', 'Check the username and password.'),
      WORKSPACE_DISABLED: l('هذا الحساب التجريبي موقوف.', 'This demo account is disabled.'),
      ADMIN_FORBIDDEN: l('دورك الحالي لا يملك هذه الصلاحية.', 'Your current role lacks this permission.'),
      EDITOR_STATE: l('راجع بيانات النسخة وحالتها قبل المتابعة.', 'Check the version details and its current status.'),
      REDIRECT_INVALID: l('أدخل مساراً قديماً ووجهة عامة موجودة.', 'Enter a legacy path and an existing public destination.'),
      SANDBOX_TIMEOUT: l('انتهت مهلة الاستجابة في المحاكاة.', 'The simulated upstream timed out.'),
      REFERRAL_INVALID: l('رابط الإحالة غير صالح.', 'This referral link is invalid.'),
      CASH_SESSION: l('تحقّق من العهدة النقدية والمعاملات المعلّقة قبل المتابعة.', 'Check the cash session and any pending payments before continuing.'),
      POS_REF: l('استخدم مرجع POS صالحاً لم يُسجّل من قبل.', 'Use a valid POS reference that has not been recorded before.'),
      OFFLINE: l('استعد الاتصال قبل اعتماد المعاملة. يمكنك حفظ مسودة.', 'Reconnect before completing the transaction. You can save a draft.'),
    }
    return m[code] ?? l('تعذّر إكمال الطلب الآن. حاول مرة أخرى بعد قليل.', 'The request could not be completed. Try again in a moment.')
  }
}
