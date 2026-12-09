<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { useTransactions } from '@/stores/useTransactions'
import { useEnquiries } from '@/stores/useEnquiries'
import { erp } from '@/services/erp'
import { useServiceError } from '@/composables/useServiceError'
import PageHero from '@/components/page/PageHero.vue'
import StatusChip from '@/components/flow/StatusChip.vue'
import StatusTimeline from '@/components/flow/StatusTimeline.vue'

/** Track any transaction by its reference or receipt number; pending is never shown as paid. */
const route = useRoute()
const router = useRouter()
const { t, l, price } = useLocalized()
const { to } = useDoor()
const { transactions } = useTransactions()
const { byRef: enquiryByRef } = useEnquiries()
const explain = useServiceError()
useTitle(() => l('تتبّع معاملة', 'Track a transaction'))

const asked = computed(() => String(route.query.ref ?? '').trim().toUpperCase())
const q = ref(asked.value)
watch(asked, (value) => { q.value = value })
const enquiry = computed(() => enquiryByRef(asked.value))
const found = ref<Awaited<ReturnType<typeof erp.getStatus>>>(null)
const checking = ref(false)
const error = ref('')
const refresh = ref(0)

watch([asked, transactions, enquiry, refresh], async ([key, , request], previous, onCleanup) => {
  if (key !== previous?.[0]) found.value = null
  error.value = ''
  checking.value = !!key && !request
  if (!checking.value) return
  let cancelled = false
  onCleanup(() => { cancelled = true })
  try {
    const status = await erp.getStatus(key)
    if (!cancelled) found.value = status
  } catch (e) {
    if (!cancelled) error.value = explain(e)
  } finally {
    if (!cancelled) checking.value = false
  }
}, { immediate: true })
const enquiryStatus = computed(() => ({
  received: l('تم الاستلام', 'Received'),
  assigned: l('قيد المتابعة', 'In review'),
  closed: l('مغلقة', 'Closed'),
}))
function find() {
  const key = q.value.trim().toUpperCase()
  if (key === asked.value) refresh.value++
  else void router.replace({ query: key ? { ref: key } : {} })
}
const title = { ar: 'تتبّع معاملة', en: 'Track a transaction' }
const lede = {
  ar: 'أدخل الرقم المرجعي أو رقم الإيصال لتتابع حالة تبرعك أو اشتراكك أو طلبك.',
  en: 'Enter a reference or receipt number to track your donation, subscription or request.',
}
</script>

<template>
  <PageHero :title="title" :lede="lede">
    <form role="search" class="bar" @submit.prevent="find">
      <label for="trk" class="visually-hidden">{{ l('الرقم المرجعي أو رقم الإيصال', 'Reference or receipt number') }}</label>
      <input id="trk" v-model="q" class="field" dir="ltr" autocomplete="off" placeholder="DON-261128-4410 · RCPT-2026-000123" />
      <button type="submit" class="btn btn-ink shrink-0"><Search :size="18" aria-hidden="true" />{{ l('تتبّع', 'Track') }}</button>
    </form>
  </PageHero>

  <section class="container-page body" aria-live="polite">
    <p v-if="error" class="stone stone--pale p-8 font-semibold text-err-700" role="alert">{{ error }}</p>
    <p v-else-if="checking && !found" class="stone stone--pale p-8" role="status">{{ l('جارٍ التحقق من حالة المعاملة…', 'Checking the transaction status…') }}</p>
    <div v-else-if="asked && !found && !enquiry" class="stone stone--pale p-8">
      <p class="text-[1.15rem] font-bold">{{ l('لم نجد معاملة أو طلباً بهذا الرقم.', 'No transaction or request matches this number.') }}</p>
      <p class="mt-1 text-ink-700">{{ l('تأكد من الرقم كما وصلك في الرسالة.', 'Check the number as it reached you in the message.') }}</p>
    </div>
    <div v-else-if="found" class="grid">
      <div class="stone stone--pale card">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-[1.35rem] font-bold">{{ t(`tx.type.${found.type}`) }}</h2>
          <StatusChip :status="found.status" />
        </div>
        <dl class="facts">
          <div><dt>{{ l('المرجع', 'Reference') }}</dt><dd dir="ltr">{{ found.ref }}</dd></div>
          <div><dt>{{ l('المبلغ', 'Amount') }}</dt><dd dir="ltr">{{ price(found.amount) }} JOD</dd></div>
          <div v-if="found.payMethod"><dt>{{ l('طريقة الدفع', 'Payment') }}</dt><dd>{{ t(`tx.method.${found.payMethod}`) }}</dd></div>
          <div v-if="found.policyNo"><dt>{{ l('رقم الاشتراك', 'Policy') }}</dt><dd dir="ltr">{{ found.policyNo }}</dd></div>
          <div v-if="found.status === 'confirmed' && found.receiptNo"><dt>{{ l('الإيصال', 'Receipt') }}</dt><dd dir="ltr">{{ found.receiptNo }}</dd></div>
        </dl>
        <p v-if="found.status === 'pending'" class="warn">{{ l('المعاملة معلّقة. يصدر الإيصال بعد تأكيد الدفع وترحيلها إلى نظام ERP.', 'The transaction is pending. The receipt is issued after payment confirmation and ERP posting.') }}</p>
        <p v-if="found.status === 'failed'" class="bad">{{ l('لم يتم الدفع، ولم يُخصم أي مبلغ.', 'The payment did not go through, and nothing was charged.') }}</p>
        <div class="mt-4 flex flex-wrap gap-2">
          <RouterLink v-if="found.status === 'confirmed' && found.receiptNo" :to="to(`receipt/${found.receiptNo}`)" class="btn btn-ink">{{ l('اعرض الإيصال', 'View the receipt') }}</RouterLink>
          <RouterLink v-else-if="found.status !== 'reversed' && found.status !== 'confirmed'" :to="to(`pay/${found.ref}`)" class="btn btn-line">{{ l('صفحة الدفع', 'Payment page') }}</RouterLink>
        </div>
      </div>
      <div class="stone card">
        <h2 class="text-[1.15rem] font-bold">{{ t('tx.history') }}</h2>
        <div class="mt-4"><StatusTimeline :tx="found" /></div>
      </div>
    </div>
    <div v-else-if="enquiry" class="stone stone--pale card">
      <h2 class="text-[1.35rem] font-bold">{{ enquiry.kind === 'cci-complaint' ? l('شكوى تأمين CCI', 'CCI complaint') : l('طلب متابعة', 'Service request') }}</h2>
      <dl class="facts">
        <div><dt>{{ l('المرجع', 'Reference') }}</dt><dd><bdi>{{ enquiry.ref }}</bdi></dd></div>
        <div><dt>{{ l('الحالة', 'Status') }}</dt><dd>{{ enquiryStatus[enquiry.status] }}</dd></div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 8px;
  margin-top: 22px;
  max-width: 36rem;
}
.body {
  margin-top: clamp(28px, 4vw, 44px);
}
.grid {
  display: grid;
  gap: 10px;
  align-items: start;
}
@container flow (width >= 64rem) {
  .grid {
    grid-template-columns: 1fr 1fr;
  }
}
.card {
  padding: 24px;
}
.facts {
  display: grid;
  gap: 8px;
  margin-top: 14px;
  font-size: 15px;
}
.facts div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--color-stone-300);
}
.facts dt {
  color: var(--color-stone-800);
  font-weight: 600;
}
.facts dd {
  font-weight: 600;
}
.warn,
.bad {
  margin-top: 14px;
  padding: 12px 14px;
  font-weight: 600;
  line-height: 1.7;
}
.warn {
  background: var(--color-warn-100);
  color: var(--color-warn-800);
}
.bad {
  background: var(--color-err-100);
  color: var(--color-err-700);
}
</style>
