<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import AgentCashSession from './AgentCashSession.vue'
import AgentCheckout from './AgentCheckout.vue'
import StatusChip from './StatusChip.vue'
import QrCode from '@/components/ui/QrCode.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'
import { useFlows } from '@/services/flows'
import { useTransactions } from '@/stores/useTransactions'

const props = defineProps<{ operator: string }>()
const { to, locale } = useDoor()
const { t, l, price } = useLocalized()
const explain = useServiceError()
const flows = useFlows()
const { transactions, byRef } = useTransactions()
const network = ref(navigator.onLine)
const offlineDemo = ref(false)
const offline = computed(() => !network.value || offlineDemo.value)
const selectedRef = ref('')
const selected = computed(() => byRef(selectedRef.value))
const items = computed(() => transactions.value.filter((item) => item.operator === props.operator))
const linkInput = ref<HTMLInputElement | null>(null)
const error = ref('')
const message = ref('')
const busy = ref(false)
const terminal = ref('')
const url = computed(() => selected.value ? `${location.origin}${location.pathname}#${to(`pay/${selected.value.ref}`)}` : '')

const refreshNetwork = () => { network.value = navigator.onLine }
onMounted(() => {
  window.addEventListener('online', refreshNetwork)
  window.addEventListener('offline', refreshNetwork)
})
onUnmounted(() => {
  window.removeEventListener('online', refreshNetwork)
  window.removeEventListener('offline', refreshNetwork)
})

function select(reference: string) {
  selectedRef.value = reference
  error.value = ''
  message.value = ''
  terminal.value = ''
}

async function resume() {
  if (!selected.value || offline.value || busy.value) return
  const { ref, payMethod } = selected.value
  busy.value = true
  error.value = ''
  try {
    if (payMethod === 'link') await flows.pay(ref, 'link')
    else if (payMethod === 'cash' || payMethod === 'pos') await flows.confirmAssisted(ref, payMethod, terminal.value)
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}

async function copy() {
  try {
    await navigator.clipboard.writeText(url.value)
    message.value = l('تم نسخ الرابط.', 'Link copied.')
  } catch {
    linkInput.value?.focus()
    linkInput.value?.select()
  }
}

async function send(method: 'sms' | 'whatsapp') {
  if (!selected.value || offline.value || busy.value) return
  busy.value = true
  error.value = ''
  message.value = ''
  try {
    await flows.sendPaymentLink(selected.value.ref, locale.value, method)
    message.value = l('سُجّل إرسال الرابط في المحاكاة.', 'The demo recorded the link delivery.')
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="network">
    <label class="flex min-h-11 items-center gap-2 font-semibold">
      <input v-model="offlineDemo" type="checkbox" />{{ l('محاكاة انقطاع الاتصال', 'Simulate offline mode') }}
    </label>
    <p v-if="offline" class="text-warn-800" role="status">{{ l('وضع المسودة. استعد الاتصال لاعتماد المعاملة.', 'Draft mode. Reconnect to complete a transaction.') }}</p>
  </div>
  <div class="desk">
    <div class="operations">
      <AgentCheckout :operator="operator" :offline="offline" @created="select" />
      <section v-if="selected" class="stone panel" aria-labelledby="agent-selected">
        <div class="row">
          <h3 id="agent-selected" class="text-[1.35rem] font-bold"><bdi>{{ selected.ref }}</bdi></h3>
          <StatusChip :status="selected.status" />
        </div>
        <p class="mt-2 text-sm text-ink-700">{{ t(`tx.type.${selected.type}`) }} · <bdi>{{ price(selected.amount) }} JOD</bdi></p>
        <form v-if="selected.status === 'initiated' || selected.status === 'pending' && selected.inPersonRef" class="mt-3" @submit.prevent="resume">
          <template v-if="selected.payMethod === 'pos' && !selected.inPersonRef">
            <label for="resume-pos" class="font-semibold">{{ l('مرجع حركة POS', 'POS terminal reference') }}</label>
            <input id="resume-pos" v-model="terminal" class="field mt-1" dir="ltr" required />
          </template>
          <button type="submit" class="btn btn-ink mt-2" :disabled="offline || busy">{{ l('استأنف المعاملة', 'Resume transaction') }}</button>
        </form>
        <template v-if="selected.payMethod === 'link' && selected.status === 'pending' && !selected.gatewayRef">
          <div class="share">
            <QrCode class="qr-code" :value="url" :label="l('رمز QR للدفع', 'Payment QR code')" />
            <div class="link-details">
              <label for="agent-link" class="font-semibold">{{ l('رابط دفع العميل', 'Customer payment link') }}</label>
              <input id="agent-link" ref="linkInput" :value="url" class="field mt-1" readonly dir="ltr" />
              <div class="mt-2 flex flex-wrap gap-2">
                <button type="button" class="btn btn-line" @click="copy">{{ l('انسخ الرابط', 'Copy link') }}</button>
                <RouterLink :to="to(`pay/${selected.ref}`)" class="btn btn-line" target="_blank" rel="noopener">{{ l('افتح بتبويب جديد', 'Open in a new tab') }}</RouterLink>
              </div>
            </div>
          </div>
          <div class="mt-3 flex flex-wrap gap-2">
            <button type="button" class="btn btn-ink" :disabled="offline || busy" @click="send('sms')">{{ l('أرسل SMS تجريبي', 'Send demo SMS') }}</button>
            <button type="button" class="btn btn-line" :disabled="offline || busy" @click="send('whatsapp')">{{ l('أرسل WhatsApp تجريبي', 'Send demo WhatsApp') }}</button>
          </div>
        </template>
        <RouterLink v-if="selected.receiptNo && selected.status === 'confirmed'" :to="to(`receipt/${selected.receiptNo}`)" class="btn btn-ink mt-3">{{ l('اعرض الإيصال', 'View receipt') }}</RouterLink>
        <RouterLink v-else :to="to(`track?ref=${selected.ref}`)" class="link mt-2 inline-flex min-h-11 items-center">{{ l('تابع حالة المعاملة', 'Track transaction') }}</RouterLink>
        <p v-if="message" class="mt-2" role="status">{{ message }}</p>
        <p v-if="error" class="mt-2 text-err-700" role="alert">{{ error }}</p>
      </section>
    </div>
    <div class="operations">
      <AgentCashSession :operator="operator" :offline="offline" />
      <section class="stone stone--pale panel" aria-labelledby="agent-history">
        <h3 id="agent-history" class="text-[1.35rem] font-bold">{{ l('معاملاتي', 'My transactions') }}</h3>
        <p v-if="!items.length" class="mt-3 text-sm text-ink-700">{{ l('بتظهر هون المعاملات اللي سجّلتها.', 'Transactions you record appear here.') }}</p>
        <ul v-else class="mt-2">
          <li v-for="item in items" :key="item.ref" class="history-line">
            <div class="row">
              <button type="button" class="link min-h-11 font-semibold" :aria-pressed="selectedRef === item.ref" @click="select(item.ref)"><bdi>{{ item.ref }}</bdi></button>
              <StatusChip :status="item.status" />
            </div>
            <p class="text-sm text-ink-700">{{ item.payMethod ? t(`tx.method.${item.payMethod}`) : t(`tx.type.${item.type}`) }} · <bdi>{{ price(item.amount) }} JOD</bdi></p>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.network { margin-bottom: 12px; }
.desk, .operations { display: grid; gap: 10px; align-items: start; min-width: 0; }
.panel { min-width: 0; padding: clamp(20px, 3vw, 28px); }
.row, .share { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; }
.share { margin-top: 14px; }
.qr-code { width: 7rem; padding: 10px; background: white; flex: none; }
.link-details { min-width: 0; flex: 1 1 13rem; }
.history-line { border-top: 1px solid var(--color-stone-400); padding-bottom: 8px; }
@container flow (width >= 60rem) {
  .desk { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); }
}
</style>
