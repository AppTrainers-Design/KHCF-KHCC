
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
import StatusChip from '@/components/flow/StatusChip.vue'
import StatusTimeline from '@/components/flow/StatusTimeline.vue'

/**
 * Where the payment happens. For cards this stands in for the gateway's own hosted page: no card
 * fields, three outcomes to simulate. For eFAWATEERCOM and CliQ it shows the payment reference and
 * stays pending until the bank's notification; only then does the ERP issue a receipt.
 */
const route = useRoute()
const router = useRouter()
const { t, l, price } = useLocalized()
const { to } = useDoor()
const { byRef } = useTransactions()
const { gatewayResult, bankConfirmed, pay, retrySettlement } = useFlows()
const explain = useServiceError()
useTitle(() => l('الدفع', 'Payment'))

const ref_ = computed(() => String(route.params.ref))
const tx = computed(() => byRef(ref_.value))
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
  <section class="container-page wrap">
    <div v-if="!tx" class="stone stone--pale p-8">
      <h1 class="text-[1.35rem] font-bold">{{ l('لا توجد معاملة بهذا الرقم', 'No transaction with this reference') }}</h1>
      <RouterLink :to="to('track')" class="link mt-3 inline-flex min-h-11 items-center">{{ l('تتبّع معاملة', 'Track a transaction') }}</RouterLink>
    </div>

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
/* The gateway is someone else's page: plain white, its own address bar, no limestone. */
.gateway {
  background: #fff;
  border-radius: 3px;
  box-shadow: 0 0 0 1px rgb(11 34 51 / 0.12), 0 10px 30px rgb(11 34 51 / 0.12);
  overflow: hidden;
}
.gw-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: #eef2f5;
  font-size: 13px;
  color: var(--color-ink-700);
}
.sim {
  margin-inline-start: auto;
  padding: 1px 8px;
  border-radius: 2px;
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
</style>
