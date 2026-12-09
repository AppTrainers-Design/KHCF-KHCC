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
    }
    return m[code] ?? l('تعذّر إكمال الطلب الآن. حاول مرة أخرى بعد قليل.', 'The request could not be completed. Try again in a moment.')
  }
}
