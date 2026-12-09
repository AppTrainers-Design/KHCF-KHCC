<script setup lang="ts">
import { computed, ref } from 'vue'
import { useTransactions } from '@/stores/useTransactions'
import { useLocalized } from '@/composables/useLocalized'
import { downloadCsv } from '@/composables/csv'

const { transactions } = useTransactions()
const { l, t, num, price } = useLocalized()
const channel = ref('')
const from = ref('')
const until = ref('')
const channels = ['web', 'app', 'agent', 'partner']
const rows = computed(() => transactions.value.filter((event) => {
  const day = new Date(event.createdAt).toLocaleDateString('en-CA', { timeZone: 'Asia/Amman' })
  return (!channel.value || event.channel === channel.value) && (!from.value || day >= from.value) && (!until.value || day <= until.value)
}))
const confirmed = computed(() => rows.value.filter((entry) => entry.status === 'confirmed'))
const total = computed(() => confirmed.value.reduce((sum, tx) => sum + Math.round(tx.amount * 1000), 0) / 1000)

function exportFile() {
  downloadCsv('transaction-report.csv', [
    ['reference', 'created_at', 'type', 'status', 'amount_jod', 'channel', 'method', 'campaign', 'operator', 'partner', 'erp_document', 'receipt', 'reversal'],
    ...rows.value.map((tx) => [tx.ref, tx.createdAt, tx.type, tx.status, tx.amount, tx.channel, tx.payMethod ?? '', tx.campaign ?? '', tx.operator ?? '', tx.partner ?? '', tx.erpDoc ?? '', tx.receiptNo ?? '', tx.reversalDoc ?? '']),
  ])
}
</script>

<template>
  <section class="stone admin-panel">
    <form class="admin-fields" @submit.prevent>
      <div><label for="report-from">{{ l('من تاريخ', 'From date') }}</label><input id="report-from" v-model="from" class="field" type="date" /></div>
      <div><label for="report-until">{{ l('إلى تاريخ', 'Through date') }}</label><input id="report-until" v-model="until" class="field" type="date" :min="from || undefined" /></div>
      <div><label for="report-channel">{{ l('القناة', 'Channel') }}</label><select id="report-channel" v-model="channel" class="field"><option value="">{{ l('كل القنوات', 'All channels') }}</option><option v-for="name in channels" :key="name">{{ name }}</option></select></div>
      <div class="flex items-end"><button type="button" class="btn btn-ink" :disabled="!rows.length" @click="exportFile">{{ l('نزّل التقرير CSV', 'Download CSV report') }}</button></div>
    </form>
    <dl class="admin-metadata mt-4" aria-live="polite">
      <div><dt>{{ l('المعاملات المطابقة', 'Matching transactions') }}</dt><dd>{{ num(rows.length) }}</dd></div>
      <div><dt>{{ l('المعاملات المؤكدة', 'Confirmed transactions') }}</dt><dd>{{ num(confirmed.length) }}</dd></div>
      <div><dt>{{ l('المبلغ المؤكد', 'Confirmed amount') }}</dt><dd><bdi>{{ price(total) }} JOD</bdi></dd></div>
    </dl>
    <div class="admin-table"><table>
      <thead><tr><th scope="col">{{ l('المرجع', 'Reference') }}</th><th scope="col">{{ l('الحالة', 'Status') }}</th><th scope="col">{{ l('القناة', 'Channel') }}</th><th scope="col">{{ l('المبلغ', 'Amount') }}</th></tr></thead>
      <tbody><tr v-for="entry in rows" :key="entry.ref">
        <td><bdi>{{ entry.ref }}</bdi></td><td>{{ t(`tx.status.${entry.status}`) }}</td><td><bdi>{{ entry.channel }}</bdi></td><td><bdi>{{ price(entry.amount) }} JOD</bdi></td>
      </tr></tbody>
    </table></div>
  </section>
</template>
