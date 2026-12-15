
<script setup lang="ts">
import { ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useUi } from '@/stores/useUi'
import { useApiLog } from '@/services/api'
import { setDemoProvider } from '@/services/notify'
import { useNotifications, type Provider } from '@/stores/useNotifications'

/**
 * The evaluator's window onto the shared service layer: every simulated call to the ERP, the
 * payment channels and the messaging provider, with its correlation ID and idempotency key.
 */
const { t, l, locale } = useLocalized()
const { apiLogOpen } = useUi()
const { log, clear } = useApiLog()
const panel = ref<HTMLDialogElement | null>(null)
const open = ref<string | null>(null)
const { provider } = useNotifications()
const changingProvider = ref(false)

async function changeProvider(event: Event) {
  const value = (event.target as HTMLSelectElement).value as Provider
  if (value === provider.value || changingProvider.value) return
  changingProvider.value = true
  try {
    await setDemoProvider(value)
  } finally {
    changingProvider.value = false
  }
}

watch(apiLogOpen, (visible) => {
  if (visible && !panel.value?.open) panel.value?.showModal()
  if (!visible && panel.value?.open) panel.value.close()
})
const time = (iso: string) => new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-JO-u-nu-latn' : 'en-JO', {
  timeZone: 'Asia/Amman', hour: '2-digit', minute: '2-digit', second: '2-digit',
}).format(new Date(iso))
const json = (v: unknown) => JSON.stringify(v, null, 2)
</script>

<template>
  <dialog id="api-log" ref="panel" class="drawer" aria-labelledby="api-log-title" @close="apiLogOpen = false">
    <header class="head">
      <div>
        <h2 id="api-log-title" class="text-[1.35rem] font-bold">{{ t('ribbon.api') }}</h2>
        <p class="text-[13px] text-ink-700">
          {{ l('نداءات طبقة الخدمات المشتركة، محاكاة: ERP وبوابات الدفع ومزوّد الرسائل.', 'Calls to the shared service layer, simulated: ERP, payment channels and the messaging provider.') }}
        </p>
      </div>
      <button type="button" class="close" autofocus :aria-label="l('إغلاق', 'Close')" @click="apiLogOpen = false">
        <X :size="20" aria-hidden="true" />
      </button>
    </header>
    <div class="provider">
      <label for="notify-provider">{{ l('مزوّد الرسائل في المحاكاة', 'Demo messaging provider') }}</label>
      <select id="notify-provider" class="field" :value="provider" :disabled="changingProvider" @change="changeProvider">
        <option value="local-gateway">{{ l('المزوّد المحلي', 'Local gateway') }}</option>
        <option value="infobip">Infobip</option>
      </select>
    </div>
    <div class="tools">
      <span class="text-[13px] font-semibold">{{ l(`${log.length} نداء`, `${log.length} calls`) }}</span>
      <button v-if="log.length" type="button" class="link min-h-9 text-[13px]" @click="clear">{{ l('امسح السجل', 'Clear log') }}</button>
    </div>
    <p v-if="!log.length" class="empty">
      {{ l('لا نداءات بعد. جرّب التبرع أو حساب سعر CCI، وستظهر النداءات هنا.', 'No calls yet. Try a donation or a CCI quote and the calls appear here.') }}
    </p>
    <ol class="calls">
      <li v-for="c in log" :key="c.id" :class="{ fail: !c.ok }">
        <button type="button" class="row" :aria-expanded="open === c.id" @click="open = open === c.id ? null : c.id">
          <span class="sys" :data-sys="c.system">{{ c.system }}</span>
          <span class="op" dir="ltr">{{ c.op }}</span>
          <span class="ms" dir="ltr">{{ c.ok ? '200' : 'ERR' }} · {{ c.ms }}ms</span>
        </button>
        <div v-if="open === c.id" class="detail" dir="ltr">
          <p><b>time</b> {{ time(c.at) }} · <b>channel</b> {{ c.channel }}</p>
          <p><b>correlation</b> {{ c.correlationId }}</p>
          <p v-if="c.idempotencyKey"><b>idempotency</b> {{ c.idempotencyKey }}</p>
          <p class="mt-2"><b>request</b></p>
          <pre>{{ json(c.request) }}</pre>
          <p><b>response</b></p>
          <pre>{{ json(c.response) }}</pre>
        </div>
      </li>
    </ol>
  </dialog>
</template>

<style scoped>
.drawer::backdrop {
  background: rgb(16 45 83 / 0.45);
}
.drawer {
  position: fixed;
  inset-block: 0;
  inset-inline-start: auto;
  inset-inline-end: 0;
  margin: 0;
  width: min(100vw, 30rem);
  max-width: none;
  max-height: none;
  overflow-y: auto;
  background: var(--color-stone-50);
  color: var(--color-ink-900);
  box-shadow: -12px 0 32px rgb(16 45 83 / 0.3);
}
.head {
  position: sticky;
  top: 0;
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 20px 12px;
  background: var(--color-stone-100);
  border-bottom: 1px solid var(--color-stone-400);
}
.close {
  display: grid;
  place-items: center;
  flex: none;
  width: 44px;
  height: 44px;
}
.tools {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 20px;
}
.provider {
  padding: 12px 20px;
  border-bottom: 1px solid var(--color-stone-400);
}
.provider label {
  display: block;
  margin-bottom: 4px;
  font-size: 13px;
  font-weight: 600;
}
.empty {
  padding: 8px 20px;
  color: var(--color-ink-700);
}
.calls li {
  border-bottom: 1px solid var(--color-stone-300);
}
.row {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 48px;
  padding: 6px 20px;
  text-align: start;
}
.row:hover {
  background: var(--color-stone-100);
}
.sys {
  min-width: 6.5rem;
  padding: 2px 8px;
  border-radius: var(--radius-kh-8);
  font-size: 12px;
  font-weight: 700;
  text-align: center;
  background: var(--color-brand-100);
  color: var(--color-brand-800);
}
.sys[data-sys='ERP'] {
  background: var(--color-ink-900);
  color: #fff;
}
.sys[data-sys='Notify'] {
  background: var(--color-stone-200);
  color: var(--color-stone-800);
}
.op {
  font-family: ui-monospace, monospace;
  font-size: 13px;
  text-align: start;
}
.ms {
  font-size: 12px;
  color: var(--color-ink-700);
}
.fail .ms {
  color: var(--color-err-700);
  font-weight: 700;
}
.detail {
  padding: 4px 20px 14px;
  font-size: 12.5px;
  text-align: left;
}
.detail pre {
  margin: 4px 0 8px;
  padding: 10px;
  overflow-x: auto;
  background: var(--color-ink-900);
  color: var(--color-brand-100);
  border-radius: var(--radius-kh-8);
  font-size: 12px;
  line-height: 1.5;
}
</style>
