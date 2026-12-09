<script setup lang="ts">
import { computed, ref } from 'vue'
import { useCashDesk } from '@/services/cashDesk'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'

const { sessions, review } = useCashDesk()
const { l, price } = useLocalized()
const explain = useServiceError()
const filter = ref('review')
const shown = computed(() => sessions.value.filter((entry) => !filter.value || filter.value === entry.status))
const id = ref('')
const record = computed(() => sessions.value.find((entry) => entry.id === id.value))
const note = ref('')
const error = ref('')
const busy = ref(false)
const label = (status: 'open' | 'review' | 'closed') => ({
  open: l('مفتوحة', 'Open'),
  review: l('بانتظار المراجعة', 'Awaiting review'),
  closed: l('مغلقة', 'Closed'),
})[status]

function select(reference: string) {
  id.value = reference
  note.value = ''
  error.value = ''
}

async function close() {
  if (!record.value || busy.value || !note.value.trim()) return
  error.value = ''
  busy.value = true
  try {
    await review(record.value.id, note.value)
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="stone admin-panel">
    <div class="admin-fields max-w-sm">
      <div class="admin-wide">
        <label for="cash-review-filter">{{ l('حالة العهدة', 'Cash session status') }}</label>
        <select id="cash-review-filter" v-model="filter" class="field">
          <option value="review">{{ label('review') }}</option><option value="open">{{ label('open') }}</option><option value="closed">{{ label('closed') }}</option><option value="">{{ l('كل العهد', 'All sessions') }}</option>
        </select>
      </div>
    </div>
    <div class="admin-table">
      <table>
        <thead><tr><th scope="col">{{ l('العهدة', 'Session') }}</th><th scope="col">{{ l('الوكيل', 'Agent') }}</th><th scope="col">{{ l('الحالة', 'Status') }}</th><th scope="col">{{ l('الفرق', 'Difference') }}</th></tr></thead>
        <tbody>
          <tr v-for="entry in shown" :key="entry.id">
            <td><button type="button" class="link" :aria-pressed="id === entry.id" @click="select(entry.id)"><bdi>{{ entry.id }}</bdi></button></td>
            <td><bdi>{{ entry.operator }}</bdi></td><td>{{ label(entry.status) }}</td>
            <td><bdi>{{ entry.closing ? `${price(entry.closing.difference)} JOD` : '—' }}</bdi></td>
          </tr>
        </tbody>
      </table>
      <p v-if="!shown.length" class="mt-3">{{ l('بتظهر فروق الإيداع هون بعد إغلاق العهدة من مساحة الوكيل.', 'Deposit differences appear here when an agent closes a cash session.') }}</p>
    </div>
  </section>
  <section v-if="record" class="stone stone--pale admin-panel" aria-live="polite">
    <h3><bdi>{{ record.id }}</bdi> · {{ label(record.status) }}</h3>
    <template v-if="record.closing">
      <dl class="admin-metadata mt-3">
        <div><dt>{{ l('المبلغ المتوقع', 'Expected amount') }}</dt><dd><bdi>{{ price(record.closing.expected) }} JOD</bdi></dd></div>
        <div><dt>{{ l('المبلغ المودع', 'Deposited amount') }}</dt><dd><bdi>{{ price(record.closing.deposited) }} JOD</bdi></dd></div>
        <div><dt>{{ l('الفرق', 'Difference') }}</dt><dd><bdi>{{ price(record.closing.difference) }} JOD</bdi></dd></div>
        <div><dt>{{ l('مرجع الإيداع', 'Deposit reference') }}</dt><dd><bdi>{{ record.closing.reference }}</bdi></dd></div>
      </dl>
      <details class="mt-3">
        <summary class="link">{{ l('صورة قسيمة الإيداع', 'Deposit slip image') }}</summary>
        <img class="mt-2 max-h-60 object-contain" :src="record.closing.evidence.image" :alt="l('قسيمة الإيداع', 'Deposit slip')" />
      </details>
    </template>
    <form v-if="record.status === 'review'" class="admin-fields mt-4" @submit.prevent="close">
      <div class="admin-wide"><label for="cash-review-note">{{ l('ملاحظة المشرف', 'Supervisor note') }}</label><textarea id="cash-review-note" v-model="note" class="field" rows="3" maxlength="240" required /></div>
      <div><button type="submit" class="btn btn-ink" :disabled="busy || !note.trim()">{{ l('اعتمد المراجعة وأغلق العهدة', 'Approve review and close session') }}</button></div>
    </form>
    <p v-if="record.reviewed" class="mt-3"><bdi>{{ record.reviewed.actor }}</bdi> · {{ record.reviewed.note }}</p>
    <p v-if="error" class="mt-3 text-err-700" role="alert">{{ error }}</p>
  </section>
</template>
