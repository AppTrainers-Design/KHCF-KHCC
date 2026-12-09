<script setup lang="ts">
import { computed, ref } from 'vue'
import { useCashDesk } from '@/services/cashDesk'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'

const props = defineProps<{ operator: string; offline: boolean }>()
const { l, price } = useLocalized()
const explain = useServiceError()
const desk = useCashDesk()
const active = computed(() => desk.openFor(props.operator))
const history = computed(() => desk.sessions.value.filter((session) => session.operator === props.operator && session.closing))
const expected = computed(() => active.value ? desk.expected(active.value.id) : 0)
const opening = ref<number | string>(0)
const deposited = ref<number | string>('')
const reference = ref('')
const evidence = ref<{ name: string; image: string } | null>(null)
const busy = ref(false)
const reading = ref(false)
const error = ref('')
const evidenceInput = ref<HTMLInputElement | null>(null)
let fileAttempt = 0

async function attach(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  error.value = ''
  evidence.value = null
  const attempt = ++fileAttempt
  reading.value = false
  if (!file) return
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 500 * 1024) {
    error.value = l('اختر صورة JPG أو PNG أو WebP بحجم 500 كيلوبايت أو أقل.', 'Choose a JPG, PNG or WebP image up to 500 KB.')
    input.value = ''
    return
  }
  reading.value = true
  try {
    const image = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(String(reader.result))
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
    if (attempt === fileAttempt) evidence.value = { name: file.name, image }
  } catch {
    if (attempt === fileAttempt) error.value = l('تعذّر قراءة صورة القسيمة.', 'Could not read the deposit image.')
  } finally {
    if (attempt === fileAttempt) reading.value = false
  }
}

async function update() {
  if (props.offline || busy.value || reading.value) return
  error.value = ''
  busy.value = true
  try {
    if (!active.value) {
      await desk.open(Number(opening.value))
      deposited.value = ''
      reference.value = ''
    } else if (evidence.value && deposited.value !== '') {
      await desk.close(active.value.id, Number(deposited.value), reference.value, evidence.value)
      evidence.value = null
      if (evidenceInput.value) evidenceInput.value.value = ''
    } else {
      error.value = l('أدخل مبلغ الإيداع وأرفق صورة القسيمة.', 'Enter the deposited amount and attach its image.')
    }
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="stone desk-panel" aria-labelledby="cash-title">
    <h3 id="cash-title" class="text-[1.35rem] font-bold">{{ l('العهدة النقدية', 'Cash session') }}</h3>
    <form class="mt-3" @submit.prevent="update">
      <template v-if="!active">
        <label for="cash-opening">{{ l('رصيد البداية (د.أ)', 'Opening float (JOD)') }}</label>
        <input id="cash-opening" v-model="opening" type="number" min="0" step=".001" class="field" dir="ltr" required />
        <button type="submit" class="btn btn-ink mt-3" :disabled="offline || busy">{{ l('افتح العهدة', 'Open cash session') }}</button>
      </template>
      <template v-else>
        <p class="mt-2 text-sm"><bdi>{{ active.id }}</bdi> · {{ l('مفتوحة', 'Open') }}</p>
        <dl class="ledger mt-3">
          <div><dt>{{ l('رصيد البداية', 'Opening float') }}</dt><dd><bdi>{{ price(active.opening) }} JOD</bdi></dd></div>
          <div><dt>{{ l('النقد المتوقع إيداعه', 'Expected deposit') }}</dt><dd data-cash-expected><bdi>{{ price(expected) }} JOD</bdi></dd></div>
        </dl>
        <label for="cash-deposited" class="mt-3">{{ l('المبلغ المودع (د.أ)', 'Deposited amount (JOD)') }}</label>
        <input id="cash-deposited" v-model="deposited" type="number" min="0" step=".001" class="field" dir="ltr" required />
        <label for="cash-reference" class="mt-3">{{ l('مرجع الإيداع', 'Deposit reference') }}</label>
        <input id="cash-reference" v-model="reference" class="field" dir="ltr" maxlength="50" required />
        <label for="cash-evidence" class="mt-3">{{ l('صورة قسيمة الإيداع', 'Deposit slip image') }}</label>
        <input id="cash-evidence" ref="evidenceInput" type="file" class="evidence" accept="image/jpeg,image/png,image/webp" @change="attach" />
        <button type="submit" class="btn btn-ink mt-4" :disabled="offline || busy || reading">{{ l('أغلق العهدة', 'Close cash session') }}</button>
      </template>
      <p v-if="error" class="mt-2 font-semibold text-err-700" role="alert">{{ error }}</p>
    </form>
    <ul v-if="history.length" class="mt-4">
      <li v-for="entry in history" :key="entry.id" class="closing">
        <h4 class="font-bold"><bdi>{{ entry.id }}</bdi> · {{ entry.status === 'review' ? l('فرق بانتظار مراجعة المشرف', 'Difference awaiting supervisor review') : l('مغلقة', 'Closed') }}</h4>
        <dl v-if="entry.closing" class="ledger mt-2">
          <div><dt>{{ l('مرجع الإيداع', 'Deposit reference') }}</dt><dd><bdi>{{ entry.closing.reference }}</bdi></dd></div>
          <div><dt>{{ l('المبلغ المتوقع', 'Expected amount') }}</dt><dd><bdi>{{ price(entry.closing.expected) }} JOD</bdi></dd></div>
          <div><dt>{{ l('المبلغ المودع', 'Deposited amount') }}</dt><dd><bdi>{{ price(entry.closing.deposited) }} JOD</bdi></dd></div>
          <div><dt>{{ l('الفرق', 'Difference') }}</dt><dd data-cash-difference><bdi>{{ price(entry.closing.difference) }} JOD</bdi></dd></div>
        </dl>
        <details v-if="entry.closing" class="mt-2">
          <summary class="link">{{ l('اعرض القسيمة', 'View deposit slip') }}</summary>
          <img class="slip" :src="entry.closing.evidence.image" :alt="l('صورة قسيمة الإيداع', 'Deposit slip image')" />
        </details>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.desk-panel { min-width: 0; padding: clamp(20px, 3vw, 28px); }
label { display: block; margin-bottom: 4px; font-weight: 600; }
.ledger div { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px; border-top: 1px solid var(--color-stone-400); padding: 6px 0; }
.ledger dd { font-weight: 600; }
.closing { border-top: 1px solid var(--color-stone-400); padding-top: 12px; margin-top: 12px; }
.evidence { width: 100%; font-size: 13px; }
.slip { margin-top: 8px; max-height: 15rem; object-fit: contain; }
</style>
