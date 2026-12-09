<script setup lang="ts">
import { computed, ref } from 'vue'
import { useTransactions } from '@/stores/useTransactions'
import { useFlows } from '@/services/flows'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'
import StatusChip from '@/components/flow/StatusChip.vue'
import StatusTimeline from '@/components/flow/StatusTimeline.vue'

const { transactions, byRef } = useTransactions()
const { reconcilePayment, reverseDonation } = useFlows()
const { l, t, price } = useLocalized()
const { to } = useDoor()
const explain = useServiceError()
const status = ref('')
const channel = ref('')
const query = ref('')
const selectedRef = ref('')
const reason = ref('')
const busy = ref(false)
const error = ref('')
const selected = computed(() => byRef(selectedRef.value))
const states = ['initiated', 'pending', 'confirmed', 'failed', 'reversed']
const channels = ['web', 'app', 'agent', 'partner']
const visible = computed(() => transactions.value.filter((entry) =>
  (!status.value || entry.status === status.value) && (!channel.value || entry.channel === channel.value)
  && [entry.ref, entry.erpDoc, entry.receiptNo, entry.partner].some((field) => field?.toLowerCase().includes(query.value.trim().toLowerCase())),
))
const eligible = computed(() => {
  const tx = selected.value
  return tx?.status === 'pending' && (tx.payMethod === 'efawateercom' || tx.payMethod === 'cliq' || !!tx.bankRef || !!tx.gatewayRef || !!tx.inPersonRef)
})

function select(ref: string) {
  selectedRef.value = ref
  reason.value = ''
  error.value = ''
}

async function action(type: 'settle' | 'reverse') {
  if (!selected.value || busy.value) return
  error.value = ''
  busy.value = true
  try {
    if (type === 'settle') await reconcilePayment(selected.value.ref)
    else await reverseDonation(selected.value.ref, reason.value)
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="stone admin-panel">
    <form class="admin-fields" @submit.prevent>
      <div>
        <label for="tx-filter">{{ l('المرجع أو رقم الإيصال', 'Reference or receipt number') }}</label>
        <input id="tx-filter" v-model="query" class="field" type="search" dir="ltr" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label for="tx-status">{{ l('الحالة', 'Status') }}</label>
          <select id="tx-status" v-model="status" class="field"><option value="">{{ l('الكل', 'All') }}</option><option v-for="state in states" :key="state" :value="state">{{ t(`tx.status.${state}`) }}</option></select>
        </div>
        <div>
          <label for="tx-channel">{{ l('القناة', 'Channel') }}</label>
          <select id="tx-channel" v-model="channel" class="field"><option value="">{{ l('الكل', 'All') }}</option><option v-for="entry in channels" :key="entry" :value="entry">{{ entry }}</option></select>
        </div>
      </div>
    </form>
    <div class="admin-table">
      <table>
        <thead><tr><th scope="col">{{ l('المرجع', 'Reference') }}</th><th scope="col">{{ l('الحالة', 'Status') }}</th><th scope="col">{{ l('المبلغ', 'Amount') }}</th><th scope="col">{{ l('القناة', 'Channel') }}</th><th scope="col">{{ l('الوسيط', 'Partner') }}</th></tr></thead>
        <tbody>
          <tr v-for="entry in visible" :key="entry.ref">
            <td><button type="button" class="link" :aria-pressed="selectedRef === entry.ref" @click="select(entry.ref)"><bdi>{{ entry.ref }}</bdi></button></td>
            <td><StatusChip :status="entry.status" /></td><td><bdi>{{ price(entry.amount) }} JOD</bdi></td><td>{{ entry.channel }}</td><td><bdi>{{ entry.partner ?? '—' }}</bdi></td>
          </tr>
        </tbody>
      </table>
      <p v-if="!visible.length" class="mt-3">{{ l('جرّب مرجعاً أو فلتر حالة مختلفاً.', 'Try another reference or status filter.') }}</p>
    </div>
  </section>
  <section v-if="selected" class="stone stone--pale admin-panel" aria-live="polite">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3><bdi>{{ selected.ref }}</bdi></h3><StatusChip :status="selected.status" />
    </div>
    <dl class="admin-metadata mt-3">
      <div><dt>{{ l('النوع', 'Type') }}</dt><dd>{{ t(`tx.type.${selected.type}`) }}</dd></div>
      <div><dt>{{ l('مرجع الترحيل', 'ERP posting') }}</dt><dd><bdi>{{ selected.erpDoc ?? '—' }}</bdi></dd></div>
      <div v-if="selected.operator"><dt>{{ l('الوكيل', 'Agent') }}</dt><dd><bdi>{{ selected.operator }}</bdi></dd></div>
      <div v-if="selected.partner"><dt>{{ l('الوسيط', 'Partner') }}</dt><dd><bdi>{{ selected.partner }}</bdi></dd></div>
      <div v-if="selected.reversalDoc"><dt>{{ l('قيد العكس', 'Reversal posting') }}</dt><dd><bdi>{{ selected.reversalDoc }}</bdi></dd></div>
    </dl>
    <button v-if="eligible" type="button" class="btn btn-ink mt-4" :disabled="busy" @click="action('settle')">{{ l('أكّد الدفع المحاكى وسوِّ المعاملة', 'Confirm simulated payment and reconcile') }}</button>
    <RouterLink v-if="selected.status === 'confirmed' && selected.receiptNo" :to="to(`receipt/${selected.receiptNo}`)" class="link mt-3 inline-flex min-h-11 items-center">{{ l('اعرض الإيصال', 'View receipt') }}</RouterLink>
    <form v-if="selected.status === 'confirmed' && selected.type === 'donation' && selected.payMethod !== 'cash'" class="admin-fields mt-4" @submit.prevent="action('reverse')">
      <div>
        <label for="reverse-reason">{{ l('سبب عكس التبرع المحاكى', 'Reason for simulated donation reversal') }}</label>
        <input id="reverse-reason" v-model="reason" class="field" required maxlength="160" />
      </div>
      <div class="flex items-end"><button type="submit" class="btn btn-line" :disabled="busy || !reason.trim()">{{ l('اعكس التبرع', 'Reverse donation') }}</button></div>
    </form>
    <p v-if="error" class="mt-3 text-err-700" role="alert">{{ error }}</p>
    <div class="mt-4"><StatusTimeline :tx="selected" /></div>
  </section>
</template>
