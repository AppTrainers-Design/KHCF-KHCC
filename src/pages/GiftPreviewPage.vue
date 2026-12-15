<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Check, CreditCard, Lock, ShieldCheck, Download, House } from 'lucide-vue-next'
import KhBreadcrumbs from '@/components/kh/KhBreadcrumbs.vue'
import KhCheckoutSteps from '@/components/kh/KhCheckoutSteps.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { FRAME_PATH } from '@/data/khPages'

// Fixed examples for the Figma payment simulator. No payment, ERP or messaging calls.
const route = useRoute()
const router = useRouter()
const { to } = useDoor()
const { l, tx } = useLocalized()
const confirmed = computed(() => route.params.stage === 'confirmation')
const title = computed(() => confirmed.value
  ? { ar: 'تأكيد التبرّع', en: 'Donation confirmation' }
  : { ar: 'المراجعة والدفع', en: 'Review and payment' })
const accepted = ref(false)
const edit = computed(() => to(FRAME_PATH['51:2868']))
useTitle(() => tx(title.value))
</script>

<template>
  <div class="kh checkout-page sample">
    <KhBreadcrumbs :current="title" :parents="[{ label: { ar: 'التبرّع والدعم', en: 'Giving and support' }, path: 'donate' }, { label: { ar: 'جميع الحملات', en: 'All campaigns' }, path: 'campaigns' }]" />
    <div class="kh-main-container content">
      <KhCheckoutSteps :step="confirmed ? 3 : 2" />
      <div class="panels" :class="{ confirmed }">
        <form v-if="!confirmed" class="stone" @submit.prevent="accepted && router.push(to('donate/payment'))">
          <h1 class="kh-title">{{ tx(title) }}</h1>
          <div class="line">
            <h2>{{ l('بيانات المتبرّع','Donor details') }}</h2>
            <RouterLink :to="edit">{{ l('تعديل البيانات','Edit details') }}</RouterLink>
          </div>
          <dl>
            <div><dt>{{ l('الاسم','Name') }}</dt><dd>{{ l('نور أحمد','Noor Ahmad') }}</dd></div>
            <div><dt>{{ l('البريد الإلكتروني','Email') }}</dt><dd>noor@example.com</dd></div>
          </dl>
          <h2>{{ l('طريقة الدفع','Payment method') }}</h2>
          <div class="line method">{{ l('بطاقة ائتمانية أو بطاقة خصم','Credit or debit card') }}<CreditCard /></div>
          <p class="notice"><ShieldCheck :size="20" />{{ l('ستنتقل إلى محاكاة الدفع. لن نطلب بيانات البطاقة أو نخصم أي مبلغ.', 'You will enter a payment simulation. No card details or charges are involved.') }}</p>
          <label><input v-model="accepted" required type="checkbox" /> {{ l('أوافق على شروط التبرّع وسياسة الخصوصية','I agree to the donation terms and privacy policy') }}</label>
          <button class="kh-btn kh-btn--donate" :disabled="!accepted">{{ l('المتابعة إلى الدفع','Continue to payment') }} <Lock :size="18" /></button>
          <RouterLink :to="edit">{{ l('العودة إلى بيانات التبرّع','Back to donation details') }}</RouterLink>
        </form>
        <section class="stone">
          <template v-if="confirmed">
            <Check class="success" :size="60" />
            <div>
              <h1 class="kh-title">{{ l('شكرًا نور، تمّ تبرّعك بنجاح','Thank you, Noor. Your donation was successful') }}</h1>
              <p>{{ l('تجد تفاصيل تبرّعك في الإيصال التجريبي أدناه.', 'Your donation details are in the demo receipt below.') }}</p>
              <p>{{ l('أرسلنا نسخة من الإيصال إلى','A copy of the receipt was sent to') }} <bdi>noor@example.com</bdi></p>
            </div>
          </template>
          <div class="summary">
            <div class="line">
              <h2>{{ confirmed ? l('إيصال التبرّع','Donation receipt') : l('ملخص التبرّع','Donation summary') }}</h2>
              <span v-if="confirmed" class="status">{{ l('مكتمل','Completed') }} ✓</span>
            </div>
            <dl>
              <div v-if="confirmed"><dt>{{ l('رقم العملية','Transaction number') }}</dt><dd>DEMO-2026-0050</dd></div>
              <div><dt>{{ l('الحملة','Campaign') }}</dt><dd>{{ l('العودة إلى المدرسة','Back to school') }}</dd></div>
              <div><dt>{{ confirmed ? l('التكرار','Frequency') : l('نوع التبرّع','Donation type') }}</dt><dd>{{ l('لمرة واحدة','One time') }}</dd></div>
              <div v-if="!confirmed"><dt>{{ l('مبلغ التبرّع','Donation amount') }}</dt><dd>{{ l('50 د.أ','50 JOD') }}</dd></div>
              <div class="total"><dt>{{ l('الإجمالي','Total') }}</dt><dd>{{ l('50 د.أ','50 JOD') }}</dd></div>
            </dl>
          </div>
          <RouterLink v-if="!confirmed" :to="edit">{{ l('تعديل التبرّع','Edit donation') }}</RouterLink>
          <template v-else>
            <div class="buttons">
              <RouterLink class="kh-btn kh-btn--primary" :to="to('donate/receipt-preview')">{{ l('معاينة الإيصال','Preview receipt') }}<Download :size="20" /></RouterLink>
              <RouterLink class="kh-btn kh-outline" :to="to('')">{{ l('العودة للرئيسية','Back to home') }}<House :size="20" /></RouterLink>
            </div>
            <p>{{ l('هذه معاينة تصميمية لإيصال تجريبي.', 'This is a design preview of a demo receipt.') }}</p>
          </template>
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sample { background: var(--color-kh-fog); }
.content { padding-block: clamp(24px, 4vw, 46px); }
.panels { display: grid; gap: 28px; align-items: start; }
.confirmed { max-width: 824px; margin: auto; text-align: center; }
.stone { display: grid; gap: 24px; padding: clamp(16px, 3vw, 32px); min-width: 0; }
.line, dl div, .buttons, label, .notice { display: flex; align-items: center; gap: 12px; }
.line, dl div { justify-content: space-between; flex-wrap: wrap; }
h2 { font-size: clamp(1.2rem, 2vw, 1.5rem); font-weight: 700; }
a:not(.kh-btn), .total { color: var(--color-kh-primary); font-weight: 700; }
dl div { padding-block: 18px; border-bottom: 1px solid var(--color-kh-line); }
dd { font-weight: 700; overflow-wrap: anywhere; }
.method, .notice, .total, .confirmed .summary { background: var(--color-kh-fog); border-radius: 14px; padding: 18px; border: 1px solid var(--color-kh-line); text-align: start; }
.method { border-color: var(--color-kh-primary); }
.notice { background: var(--color-kh-sky); }
.total { margin-top: 14px; font-size: 1.25rem; border: none; }
input { width: 22px; height: 22px; flex: none; }
button:disabled { cursor: not-allowed; opacity: .7; }
.kh-btn { min-height: 56px; white-space: normal; }
.success, .status { background: var(--color-kh-mint); color: #08735b; padding: 8px 16px; border-radius: 100px; }
.success { margin: auto; padding: 12px; }
.buttons { justify-content: center; flex-wrap: wrap; }
@media (width >= 56rem) {
  .panels:not(.confirmed) { grid-template-columns: 1.75fr 1fr; }
  .confirmed .summary { padding: 30px; }
}
</style>
