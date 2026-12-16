
<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CircleCheck, CircleX, Clock, Landmark, Lock } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { useServiceError } from '@/composables/useServiceError'
import { useFlows } from '@/services/flows'
import { DEMO_BILLER, DEMO_CLIQ_ALIAS } from '@/services/payments'
import { useTransactions, type PayMethod } from '@/stores/useTransactions'
import KhBreadcrumbs from '@/components/kh/KhBreadcrumbs.vue'
import KhCheckoutSteps from '@/components/kh/KhCheckoutSteps.vue'
import { campaignBySlug } from '@/data/campaigns'
import StatusChip from '@/components/flow/StatusChip.vue'
import StatusTimeline from '@/components/flow/StatusTimeline.vue'

/**
 * Where the payment happens. For cards this stands in for the gateway's own hosted page: no card
 * fields, three outcomes to simulate. For eFAWATEERCOM and CliQ it shows the payment reference and
 * stays pending until the bank's notification; only then does the ERP issue a receipt.
 */
const route = useRoute()
const router = useRouter()
const { t, l, tx: text, price } = useLocalized()
const { to, app } = useDoor()
const { byRef } = useTransactions()
const { gatewayResult, bankConfirmed, pay, retrySettlement } = useFlows()
const explain = useServiceError()
useTitle(() => l('الدفع', 'Payment'))

const ref_ = computed(() => String(route.params.ref))
const tx = computed(() => byRef(ref_.value))
const review = computed(() => !app.value && tx.value?.type === 'donation' && tx.value.reviewMethod && tx.value.status === 'initiated' && !tx.value.payMethod)
const accepted = ref(false)
const campaign = computed(() => tx.value?.campaign ? campaignBySlug(tx.value.campaign) : undefined)
const giftFor = computed(() => campaign.value?.slug === 'children' ? l('العودة إلى المدرسة', 'Back to school') : campaign.value ? text(campaign.value.title) : t(`donate.purposes.${tx.value?.purpose ?? 'general'}`))
const edit = computed(() => ({ path: to('donate'), query: { step: 'details', edit: tx.value?.ref, amount: tx.value?.amount, freq: tx.value?.frequency, purpose: tx.value?.purpose, campaign: tx.value?.campaign } }))
async function proceed() {
  if (!accepted.value || busy.value || !tx.value) return
  await run('review', () => pay(ref_.value, tx.value?.reviewMethod ?? 'card'))
  if (!error.value) await router.replace({ query: {} })
}
const busy = ref<string | null>(null)
const error = ref('')

async function run(action: string, update: () => ReturnType<typeof pay>) {
  if (busy.value) return
  busy.value = action
  error.value = ''
  try {
    const done = await update()
    if (done.status === 'confirmed' && done.receiptNo && ref_.value === done.ref) await router.push(to(`receipt/${done.receiptNo}`))
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = null
  }
}
const outcome = (result: 'approved' | 'declined' | 'cancelled') => run(result, () => gatewayResult(ref_.value, result))
const bank = () => run('bank', () => bankConfirmed(ref_.value))
const retry = (method: PayMethod) => run('retry', () => pay(ref_.value, method))
const resume = () => run('settle', () => retrySettlement(ref_.value))
const what = computed(() => (tx.value ? t(`tx.type.${tx.value.type}`) : ''))
</script>

<template>
  <div :class="{ 'kh kh-main-page checkout-page web-pay': !app }">
  <KhBreadcrumbs v-if="!app" :current="{ ar: 'المراجعة والدفع', en: 'Review and payment' }" :parents="tx?.type === 'donation' ? [{ label: { ar: 'التبرّع والدعم', en: 'Donate and support' }, path: 'donate' }] : tx ? [{ label: { ar: 'تأمين رعاية', en: 'Care insurance' }, path: 'cci' }] : []" />
  <section :class="app ? 'container-page wrap' : 'kh-main-container wrap'">
    <div v-if="!tx" class="stone stone--pale p-8">
      <h1 class="text-[1.35rem] font-bold">{{ l('لا توجد معاملة بهذا الرقم', 'No transaction with this reference') }}</h1>
      <RouterLink :to="to('track')" class="link mt-3 inline-flex min-h-11 items-center">{{ l('تتبّع معاملة', 'Track a transaction') }}</RouterLink>
    </div>

    <template v-else-if="review">
      <KhCheckoutSteps :step="2" />
      <h1 class="kh-title review-title">{{ l('المراجعة والدفع', 'Review and payment') }}</h1>
      <div class="grid">
        <div class="stone review-content">
          <div class="review-head">
            <h2>{{ l('بيانات المتبرّع', 'Donor details') }}</h2>
            <RouterLink :to="edit" class="link">{{ l('تعديل البيانات', 'Edit details') }}</RouterLink>
          </div>
          <dl class="review-facts">
            <div><dt>{{ l('الاسم', 'Name') }}</dt><dd>{{ tx.payer.name || l('فاعل خير', 'Anonymous donor') }}</dd></div>
            <div v-if="tx.payer.email"><dt>{{ l('البريد الإلكتروني', 'Email address') }}</dt><dd dir="ltr">{{ tx.payer.email }}</dd></div>
          </dl>
          <h2>{{ l('طريقة الدفع', 'Payment method') }}</h2>
          <p class="review-method">{{ !tx.reviewMethod || tx.reviewMethod === 'card' ? l('بطاقة ائتمانية أو بطاقة خصم', 'Credit or debit card') : t('tx.method.' + tx.reviewMethod) }}</p>
          <p>{{ l('ستنتقل إلى محاكاة الدفع. لن نطلب بيانات البطاقة أو نخصم أي مبلغ.', 'You’ll continue to the payment simulation. We won’t ask for card details or charge anything.') }}</p>
          <label class="review-consent"><input v-model="accepted" type="checkbox" /> {{ l('أوافق على شروط التبرّع وسياسة الخصوصية', 'I agree to the donation terms and privacy policy') }}</label>
          <p v-if="error" role="alert" class="fail">{{ error }}</p>
          <div class="review-actions">
            <button class="kh-btn kh-btn--primary" type="button" :disabled="!accepted || !!busy" @click="proceed">{{ l('المتابعة إلى الدفع', 'Continue to payment') }}</button>
            <RouterLink :to="edit" class="kh-btn kh-outline">{{ l('العودة إلى بيانات التبرّع', 'Back to donation details') }}</RouterLink>
          </div>
        </div>
        <aside class="stone review-content">
          <h2>{{ l('ملخص التبرّع', 'Donation summary') }}</h2>
          <dl class="review-facts">
            <div><dt>{{ l('الحملة', 'Campaign') }}</dt><dd>{{ giftFor }}</dd></div>
            <div><dt>{{ l('نوع التبرّع', 'Donation type') }}</dt><dd>{{ tx.frequency === 'monthly' ? l('شهريًا', 'Monthly') : l('لمرة واحدة', 'One time') }}</dd></div>
            <div><dt>{{ l('مبلغ التبرّع', 'Donation amount') }}</dt><dd>{{ price(tx.amount) }} {{ t('donate.currency') }}</dd></div>
            <div><dt>{{ l('الإجمالي', 'Total') }}</dt><dd>{{ price(tx.amount) }} {{ t('donate.currency') }}</dd></div>
          </dl>
          <RouterLink :to="edit" class="link">{{ l('تعديل التبرّع', 'Edit donation') }}</RouterLink>
        </aside>
      </div>
    </template>

    <template v-else>
      <div class="top">
        <h1 class="font-display carved text-[clamp(1.9rem,3.4vw,2.6rem)] font-bold">{{ l('الدفع', 'Payment') }}</h1>
        <p class="flex flex-wrap items-center gap-3 text-[15px]">
          <span class="engraved font-bold" dir="ltr">{{ tx.ref }}</span>
          <StatusChip :status="tx.status" />
        </p>
      </div>

      <div class="grid">
        <!-- The gateway's hosted page, simulated -->
        <div class="gateway" :aria-labelledby="'gw-title'">
          <p class="gw-bar">
            <Lock :size="14" aria-hidden="true" />
            <span dir="auto">{{ tx.payMethod === 'card' || tx.payMethod === 'link' ? 'HyperPay' : tx.payMethod ? t(`tx.method.${tx.payMethod}`) : l('الدفع', 'Payment') }}</span>
            <span class="sim">{{ l('محاكاة', 'Simulated') }}</span>
          </p>
          <div class="gw-body">
            <p class="text-[15px] text-ink-700">{{ l('مؤسسة الحسين للسرطان', 'King Hussein Cancer Foundation') }} · {{ what }}</p>
            <p id="gw-title" class="amount" dir="ltr">{{ price(tx.amount) }} <small>JOD</small></p>

            <!-- Card: initiated -->
            <template v-if="tx.payMethod === 'card' && tx.status === 'initiated' || tx.payMethod === 'link' && tx.status === 'pending' && !tx.gatewayRef">
              <p class="note">
                {{ l('اختر نتيجة لاختبار استجابة المنصة لإشعار بوابة الدفع.', 'Choose an outcome to test how the platform handles the gateway callback.') }}
              </p>
              <div class="outcomes">
                <button type="button" class="btn btn-ink" :disabled="!!busy" @click="outcome('approved')">
                  <CircleCheck :size="18" aria-hidden="true" />{{ busy === 'approved' ? l('يُرحَّل إلى ERP…', 'Posting to ERP…') : l('محاكاة: الدفع ناجح', 'Simulate: payment approved') }}
                </button>
                <button type="button" class="btn btn-line" :disabled="!!busy" @click="outcome('declined')">
                  <CircleX :size="18" aria-hidden="true" />{{ l('محاكاة: البطاقة مرفوضة', 'Simulate: card declined') }}
                </button>
                <button type="button" class="btn btn-line" :disabled="!!busy" @click="outcome('cancelled')">{{ l('محاكاة: إلغاء', 'Simulate: cancel') }}</button>
              </div>
            </template>

            <template v-else-if="tx.status === 'pending' && (tx.gatewayRef || tx.bankRef || tx.inPersonRef)">
              <p class="pending-note" role="status">{{ l('وصل تأكيد الدفع. الإيصال بانتظار ترحيل المعاملة في ERP.', 'Payment confirmed. The receipt is waiting for ERP posting.') }}</p>
              <button type="button" class="btn btn-ink mt-3" :disabled="!!busy" @click="resume">
                {{ busy ? l('يُرحَّل إلى ERP…', 'Posting to ERP…') : l('تابع إصدار الإيصال', 'Continue to issue receipt') }}
              </button>
            </template>

            <!-- eFAWATEERCOM / CliQ: pending -->
            <template v-else-if="tx.status === 'pending' && (tx.payMethod === 'efawateercom' || tx.payMethod === 'cliq')">
              <dl class="refs">
                <template v-if="tx.payMethod === 'efawateercom'">
                  <div><dt>{{ l('المفوتر التجريبي', 'Demo biller') }}</dt><dd><bdi>{{ DEMO_BILLER }}</bdi></dd></div>
                  <div><dt>{{ l('رقم الفاتورة', 'Bill number') }}</dt><dd dir="ltr" class="big">{{ tx.billNo }}</dd></div>
                </template>
                <template v-else>
                  <div><dt>{{ l('الاسم المستعار', 'Alias') }}</dt><dd dir="ltr" class="big">{{ DEMO_CLIQ_ALIAS }}</dd></div>
                  <div><dt>{{ l('المرجع في التحويل', 'Transfer reference') }}</dt><dd dir="ltr" class="big">{{ tx.ref }}</dd></div>
                </template>
              </dl>
              <p class="pending-note">
                <Clock :size="18" aria-hidden="true" />
                {{ l('هذه بيانات دفع تجريبية. تبقى المعاملة معلّقة حتى تحاكي وصول إشعار البنك.', 'These are sample payment details. The transaction stays pending until you simulate the bank notice.') }}
              </p>
              <div class="evaluator">
                <p class="text-[13px] font-semibold">{{ l('للمقيّم: في الواقع يصل إشعار البنك تلقائياً، أو يؤكده فريق التسوية من لوحة الإدارة.', 'For the evaluator: in reality the bank’s notice arrives on its own, or the reconciliation team confirms it in the admin.') }}</p>
                <button type="button" class="btn btn-ink mt-3" :disabled="!!busy" @click="bank">
                  <Landmark :size="18" aria-hidden="true" />{{ busy === 'bank' ? l('يُرحَّل إلى ERP…', 'Posting to ERP…') : l('محاكاة: وصول إشعار البنك', 'Simulate: bank notice arrives') }}
                </button>
              </div>
            </template>

            <!-- Failed -->
            <p v-else-if="tx.status === 'initiated' && (tx.payMethod === 'cash' || tx.payMethod === 'pos')" class="note">{{ l('يتولّى الوكيل تسجيل هذا الدفع.', 'The agent records this payment in the workspace.') }}</p>
            <template v-else-if="tx.status === 'failed' || tx.status === 'initiated'">
              <p v-if="tx.status === 'failed'" class="fail" role="alert">
                <CircleX :size="20" aria-hidden="true" />
                {{ l('لم يتم الدفع، ولم يُخصم أي مبلغ. لم يصدر إيصال.', 'The payment did not go through and nothing was charged. No receipt was issued.') }}
              </p>
              <p class="mt-4 text-[15px] font-semibold">{{ l('اختر طريقة الدفع', 'Choose a payment method') }}</p>
              <div class="outcomes">
                <button type="button" class="btn btn-ink" :disabled="!!busy" @click="retry('card')">{{ l('بطاقة', 'Card') }}</button>
                <button v-if="tx.frequency !== 'monthly' && tx.payMethod !== 'link'" type="button" class="btn btn-line" :disabled="!!busy" @click="retry('efawateercom')">eFAWATEERCOM</button>
                <button v-if="tx.frequency !== 'monthly' && tx.payMethod !== 'link'" type="button" class="btn btn-line" :disabled="!!busy" @click="retry('cliq')">CliQ</button>
              </div>
            </template>

            <!-- Confirmed -->
            <template v-else-if="tx.status === 'confirmed' && tx.receiptNo">
              <p class="ok" role="status"><CircleCheck :size="20" aria-hidden="true" />{{ l('تم الدفع وصدر الإيصال الرسمي.', 'Paid, and the official receipt is issued.') }}</p>
              <RouterLink :to="to(`receipt/${tx.receiptNo}`)" class="btn btn-ink mt-4">{{ l('اعرض الإيصال', 'View the receipt') }} <span dir="ltr">{{ tx.receiptNo }}</span></RouterLink>
            </template>
            <p v-else-if="tx.status === 'reversed'" class="note">{{ l('عُكست هذه المعاملة.', 'This transaction was reversed.') }}</p>
            <p v-if="error" role="alert" class="fail mt-3">{{ error }}</p>
            <RouterLink :to="to(`track?ref=${tx.ref}`)" class="link mt-4 inline-flex min-h-11 items-center">{{ l('تتبّع المعاملة', 'Track transaction') }}</RouterLink>
          </div>
        </div>

        <aside class="stone stone--pale side">
          <h2 class="text-[1.15rem] font-bold">{{ t('tx.history') }}</h2>
          <p class="mt-1 text-[13px] text-ink-700">{{ l('كل خطوة تُضاف ولا تُعدّل. افتح «سجل API» من الشريط لترى النداءات.', 'Each step is added, never edited. Open “API log” in the ribbon to see the calls.') }}</p>
          <div class="mt-4"><StatusTimeline :tx="tx" /></div>
        </aside>
      </div>
    </template>
  </section>
  </div>
</template>

<style scoped>
.wrap {
  padding-block: clamp(28px, 4vw, 48px);
}
.top {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 8px 20px;
  margin-bottom: 18px;
}
.grid {
  display: grid;
  gap: 10px;
  align-items: start;
}
@container flow (width >= 64rem) {
  .grid {
    grid-template-columns: 7fr 5fr;
  }
}
/* Hosted payment simulator */
.gateway {
  background: #fff;
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-16);
  box-shadow: var(--shadow-kh-lift);
  overflow: hidden;
}
.gw-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: var(--color-kh-fog);
  font-size: 13px;
  color: var(--color-ink-700);
}
.sim {
  margin-inline-start: auto;
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--color-warn-100);
  color: var(--color-warn-800);
  font-weight: 700;
  font-size: 12px;
}
.gw-body {
  padding: clamp(22px, 3vw, 34px);
}
.amount {
  margin: 6px 0 16px;
  font-size: 2.6rem;
  font-weight: 700;
  text-align: start;
  unicode-bidi: plaintext;
}
.amount small {
  font-size: 0.45em;
  color: var(--color-ink-700);
}
.note {
  padding: 12px 14px;
  background: var(--color-brand-50);
  font-size: 15px;
  line-height: 1.75;
  color: var(--color-ink-900);
}
.outcomes {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
.refs {
  display: grid;
  gap: 12px;
}
.refs dt {
  font-size: 13px;
  font-weight: 700;
  color: var(--color-ink-700);
}
.refs dd {
  font-weight: 600;
}
.refs .big {
  font-size: 1.35rem;
  letter-spacing: 0.04em;
  text-align: start;
  unicode-bidi: plaintext;
}
.pending-note,
.fail,
.ok {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 16px;
  padding: 12px 14px;
  font-weight: 600;
  line-height: 1.7;
}
.pending-note {
  background: var(--color-warn-100);
  color: var(--color-warn-800);
}
.fail {
  background: var(--color-err-100);
  color: var(--color-err-700);
}
.ok {
  background: var(--color-ok-100);
  color: var(--color-ok-700);
}
.pending-note svg,
.fail svg,
.ok svg {
  flex: none;
  margin-top: 4px;
}
.evaluator {
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px dashed var(--color-stone-400);
}
.side {
  padding: 24px;
}

.web-pay { background: var(--color-kh-fog); }
.web-pay .gateway { border: 1px solid var(--color-kh-line); border-radius: var(--radius-kh-16); overflow: hidden; }
.review-title { margin-block-end: 16px; }
.review-content { align-self: start; display: grid; gap: 13px; padding: clamp(16px, 3vw, 36px); }
.review-content h2 { font-size: 22px; font-weight: 800; }
.review-head, .review-facts div, .review-actions { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px 14px; }
.review-facts div { padding-block: 8px; border-block-end: 1px solid var(--color-kh-line); }
.review-facts dd { font-weight: 700; overflow-wrap: anywhere; }
.review-method { border: 1px solid var(--color-kh-line); border-radius: 10px; padding: 10px; }
.review-consent { display: flex; align-items: center; gap: 8px; }
.review-actions { justify-content: flex-start; }
.review-actions button:disabled { opacity: .55; }
</style>
