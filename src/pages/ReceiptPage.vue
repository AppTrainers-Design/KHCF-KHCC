<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Printer, Send } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { useServiceError } from '@/composables/useServiceError'
import { useFlows } from '@/services/flows'
import { useTransactions } from '@/stores/useTransactions'
import { useToast } from '@/stores/useToast'
import { campaignBySlug } from '@/data/campaigns'
import logo from '@/assets/brand/khcf-khcc-logo.png'
import KhBreadcrumbs from '@/components/kh/KhBreadcrumbs.vue'
import KhCheckoutSteps from '@/components/kh/KhCheckoutSteps.vue'
import QrCode from '@/components/ui/QrCode.vue'

/**
 * The official receipt, as the ERP issued it: printable, with a QR code that verifies it. A resend
 * sends the same receipt number again and leaves an audit entry; it never issues a second receipt.
 */
const route = useRoute()
const { t, tx, l, price, date, locale } = useLocalized()
const { to, app } = useDoor()
const { byReceipt } = useTransactions()
const { resendReceipt } = useFlows()
const { show } = useToast()
const explain = useServiceError()

const no = computed(() => String(route.params.no))
const r = computed(() => byReceipt(no.value))
useTitle(() => `${l('إيصال', 'Receipt')} ${no.value}`)

const verify = computed(() => `${location.origin}${location.pathname}#/${locale.value}/track?ref=${no.value}`)
const paidAt = computed(() => r.value?.history.find((h) => h.status === 'confirmed')?.at ?? r.value?.createdAt ?? '')
const payer = computed(() => (r.value?.anonymous || !r.value?.payer.name ? l('فاعل خير', 'Anonymous donor') : r.value.payer.name))
const what = computed(() => {
  if (!r.value) return ''
  if (r.value.type !== 'donation') return `${t(`tx.type.${r.value.type}`)} · ${r.value.policyNo}`
  return t(`donate.purposes.${r.value.purpose ?? 'general'}`) + (r.value.patientCase ? ` · ${r.value.patientCase}` : '')
})
const printIt = () => window.print()
const busy = ref('')
const error = ref('')
async function resend(channel: 'sms' | 'email' | 'whatsapp') {
  if (!r.value || busy.value) return
  busy.value = channel
  error.value = ''
  try {
    await resendReceipt(r.value.ref, channel)
    show(l('أُعيد إرسال الإيصال نفسه، وسُجّلت العملية في سجل التدقيق.', 'The same receipt was sent again, and the resend is in the audit log.'))
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = ''
  }
}
</script>

<template>
  <div :class="{ 'kh kh-main-page checkout-page web-receipt': !app }">
  <KhBreadcrumbs v-if="!app" class="no-print" :current="r?.type === 'donation' ? { ar: 'إيصال التبرّع', en: 'Donation receipt' } : { ar: 'إيصال رسمي', en: 'Official receipt' }" />
  <section :class="app ? 'container-page wrap' : 'kh-main-container wrap'">
    <div v-if="!r" class="stone stone--pale p-8">
      <h1 class="text-[1.35rem] font-bold">{{ l('لا يوجد إيصال بهذا الرقم', 'No receipt with this number') }}</h1>
      <p class="mt-2 text-ink-700">{{ l('الإيصال يصدر من نظام ERP بعد تأكيد الدفع فقط. إن كانت معاملتك معلّقة، تتبّعها برقمها المرجعي.', 'Receipts are issued by the ERP only after payment is confirmed. If your transaction is pending, track it by its reference.') }}</p>
      <RouterLink :to="to('track')" class="btn btn-ink mt-4">{{ l('تتبّع معاملة', 'Track a transaction') }}</RouterLink>
    </div>

    <template v-else>
      <div v-if="!app && r.type === 'donation'" class="no-print receipt-confirmation">
        <KhCheckoutSteps :step="3" />
        <h1 class="kh-title">{{ r.anonymous ? l('تمّ تبرّعك بنجاح', 'Your donation was successful') : l(`شكرًا ${payer.split(' ')[0]}، تمّ تبرّعك بنجاح`, `Thank you, ${payer.split(' ')[0]}. Your donation was successful`) }}</h1>
        <p>{{ l('تجد تفاصيل تبرّعك في الإيصال التجريبي أدناه.', 'Your donation details are in the demo receipt below.') }}</p>
      </div>
      <div class="tools no-print">
        <button type="button" class="btn btn-ink" @click="printIt"><Printer :size="18" aria-hidden="true" />{{ l('اطبع أو احفظ PDF', 'Print or save as PDF') }}</button>
        <button type="button" class="btn btn-line" :disabled="!!busy || !r.payer.phone" @click="resend('sms')"><Send :size="16" aria-hidden="true" />{{ l('أعد الإرسال برسالة', 'Resend by text') }}</button>
        <button type="button" class="btn btn-line" :disabled="!!busy || !r.payer.phone" @click="resend('whatsapp')">WhatsApp</button>
        <button type="button" class="btn btn-line" :disabled="!!busy || !r.payer.email" @click="resend('email')">{{ l('البريد', 'Email') }}</button>
      </div>
      <p v-if="error" class="no-print mb-3 text-err-700" role="alert">{{ error }}</p>

      <article class="receipt" aria-labelledby="rc-title">
        <header class="rc-head">
          <img :src="logo" :alt="`${t('brand.khcf')} · ${t('brand.khcc')}`" width="376" height="72" class="rc-logo" />
          <div class="text-end">
            <component :is="!app && r.type === 'donation' ? 'h2' : 'h1'" id="rc-title" class="text-[1.35rem] font-bold">{{ !app && r.type === 'donation' ? l('إيصال التبرّع', 'Donation receipt') : l('إيصال رسمي', 'Official receipt') }}</component>
            <p class="rc-no" dir="ltr">{{ r.receiptNo }}</p>
          </div>
        </header>
        <p class="demo-mark">{{ l('نموذج تجريبي: ليس إيصالاً حقيقياً', 'Demo: not a real receipt') }}</p>

        <dl class="rc-grid">
          <div><dt>{{ l('استلمنا من', 'Received from') }}</dt><dd>{{ payer }}</dd></div>
          <div><dt>{{ l('التاريخ', 'Date') }}</dt><dd>{{ paidAt ? date(paidAt.slice(0, 10), { day: 'numeric', month: 'long', year: 'numeric' }) : '' }}</dd></div>
          <div><dt>{{ l('المبلغ', 'Amount') }}</dt><dd class="rc-amount" dir="ltr">{{ price(r.amount) }} JOD</dd></div>
          <div><dt>{{ l('الغرض', 'For') }}</dt><dd>{{ what }}</dd></div>
          <div v-if="r.campaign"><dt>{{ l('الحملة', 'Campaign') }}</dt><dd>{{ campaignBySlug(r.campaign) ? tx(campaignBySlug(r.campaign)!.title) : r.campaign }}</dd></div>
          <div v-if="!app && r.frequency"><dt>{{ l('التكرار', 'Frequency') }}</dt><dd>{{ r.frequency === 'monthly' ? l('شهريًا', 'Monthly') : l('لمرة واحدة', 'One time') }}</dd></div>
          <div v-if="r.tribute"><dt>{{ r.tribute.kind === 'memory' ? l('ذكرى', 'In memory of') : l('إهداء إلى', 'In honour of') }}</dt><dd>{{ r.tribute.name }}</dd></div>
          <div><dt>{{ l('طريقة الدفع', 'Paid by') }}</dt><dd>{{ r.payMethod ? t(`tx.method.${r.payMethod}`) : '' }}</dd></div>
          <div v-if="r.taxId"><dt>{{ l('الرقم الوطني / الضريبي', 'National ID / tax no.') }}</dt><dd dir="ltr">{{ r.taxId.replace(/\d(?=\d{3})/g, '•') }}</dd></div>
          <div><dt>{{ l('المرجع', 'Reference') }}</dt><dd dir="ltr">{{ r.ref }}</dd></div>
          <div><dt>{{ l('قيد ERP', 'ERP posting') }}</dt><dd dir="ltr">{{ r.erpDoc }}</dd></div>
          <div v-if="r.gatewayRef"><dt>{{ l('مرجع البوابة', 'Gateway ref') }}</dt><dd dir="ltr">{{ r.gatewayRef }}</dd></div>
          <div v-if="r.bankRef"><dt>{{ l('مرجع البنك', 'Bank ref') }}</dt><dd dir="ltr">{{ r.bankRef }}</dd></div>
          <div v-if="r.inPersonRef"><dt>{{ l('مرجع التحصيل', 'Collection reference') }}</dt><dd dir="ltr">{{ r.inPersonRef }}</dd></div>
        </dl>

        <footer class="rc-foot">
          <div class="qr"><QrCode :value="verify" :label="l('رمز التحقق من الإيصال', 'Receipt verification code')" /></div>
          <p class="text-[13px] leading-7 text-ink-700">
            {{ l('صدر الإيصال من نظام ERP المحاكى. يفتح الرمز سجل التحقق في المتصفح الذي حُفظت فيه المعاملة.', 'The simulated ERP issued this receipt. The code opens verification in the browser where the transaction was saved.') }}
          </p>
        </footer>
      </article>
      <div v-if="!app && r.type === 'donation'" class="no-print receipt-actions">
        <button type="button" class="kh-btn kh-btn--primary" @click="printIt">{{ l('معاينة الإيصال', 'Preview receipt') }}</button>
        <RouterLink :to="to('')" class="kh-btn kh-outline">{{ l('العودة للرئيسية', 'Back to home') }}</RouterLink>
      </div>
      <p class="no-print mt-4 text-[15px]">
        <RouterLink :to="to(`track?ref=${r.ref}`)" class="link">{{ l('اعرض سجل المعاملة', 'See the transaction history') }}</RouterLink>
      </p>
    </template>
  </section>
  </div>
</template>

<style scoped>
.wrap {
  padding-block: clamp(28px, 4vw, 48px);
}
.tools {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.receipt {
  max-width: 52rem;
  padding: clamp(24px, 4vw, 48px);
  background: #fff;
  box-shadow: 0 0 0 1px var(--color-stone-300), var(--shadow-block);
}
.rc-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 18px;
  border-bottom: 2px solid var(--color-ink-900);
}
.rc-logo {
  height: 48px;
  width: auto;
}
.rc-no {
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}
.demo-mark {
  margin-top: 10px;
  font-size: 13px;
  font-weight: 700;
  color: var(--color-warn-800);
}
.rc-grid {
  display: grid;
  gap: 0 32px;
  margin-top: 16px;
}
@container flow (width >= 40rem) {
  .rc-grid {
    grid-template-columns: 1fr 1fr;
  }
}
.rc-grid div {
  padding: 10px 0;
  border-bottom: 1px solid var(--color-stone-300);
}
.rc-grid dt {
  font-size: 13px;
  font-weight: 700;
  color: var(--color-ink-700);
}
.rc-grid dd {
  margin-top: 2px;
  font-weight: 600;
  text-align: start;
  unicode-bidi: plaintext;
}
.rc-amount {
  font-size: 1.35rem;
}
.rc-foot {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 24px;
}
.qr {
  flex: none;
  width: 110px;
}
@media print {
  :global(body:has(.receipt) #app > :not(main)) {
    display: none !important;
  }
  :global(body:has(.receipt)) {
    background: white;
  }
  .no-print {
    display: none !important;
  }
  .wrap {
    width: 100%;
    max-width: none;
    padding: 0;
  }
  .receipt {
    box-shadow: none;
    max-width: none;
    padding: 0;
  }
  .rc-foot { break-inside: avoid; }
}

.web-receipt { background: var(--color-kh-fog); }
.web-receipt .wrap { max-width: 990px; }
.web-receipt .receipt { max-width: none; border: 1px solid var(--color-kh-line); border-radius: var(--radius-kh-16); box-shadow: var(--shadow-kh-lift); }
.web-receipt .rc-head, .web-receipt .rc-grid div { border-color: var(--color-kh-line); }
.receipt-confirmation { text-align: center; margin-bottom: 24px; }
.receipt-confirmation p { color: var(--color-kh-body); }
.receipt-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-block: 22px 12px; }
@media print { .web-receipt, .web-receipt .receipt { background: #fff; box-shadow: none; } }
</style>
