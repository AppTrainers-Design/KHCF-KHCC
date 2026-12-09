<script setup lang="ts">
import { computed, ref } from 'vue'
import { integrations } from '@/data/integrations'
import { runSandbox } from '@/services/platformOps'
import { useApiLog } from '@/services/api'
import { setDemoProvider } from '@/services/notify'
import { requireAdmin } from '@/services/workspaceIdentity'
import { useNotifications, type Provider } from '@/stores/useNotifications'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'

const { l, tx } = useLocalized()
const explain = useServiceError()
const { log } = useApiLog()
const { provider } = useNotifications()
const selected = ref(integrations[0].id)
const busy = ref(false)
const error = ref('')
const record = computed(() => integrations.find((item) => item.id === selected.value)!)
const trace = computed(() => log.value.find((item) => item.op === 'sandbox.probe' && (item.request as { interface?: string }).interface === selected.value))

async function run() {
  if (busy.value) return
  error.value = ''
  busy.value = true
  try { await runSandbox(selected.value) }
  catch (e) { error.value = explain(e) }
  finally { busy.value = false }
}

async function change(event: Event) {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try { await setDemoProvider((event.target as HTMLSelectElement).value as Provider, requireAdmin('integrations').id) }
  catch (e) { error.value = explain(e) }
  finally { busy.value = false }
}
</script>

<template>
  <section class="stone admin-panel">
    <div class="admin-fields">
      <div>
        <label for="interface-key">{{ l('واجهة التكامل', 'Interface') }}</label>
        <select id="interface-key" v-model="selected" class="field" :disabled="busy">
          <option v-for="item in integrations" :key="item.id" :value="item.id">{{ tx(item.name) }}</option>
        </select>
      </div>
      <div>
        <label for="admin-notify-provider">{{ l('مزوّد الرسائل في المحاكاة', 'Demo messaging provider') }}</label>
        <select id="admin-notify-provider" class="field" :value="provider" :disabled="busy" @change="change">
          <option value="local-gateway">{{ l('المزوّد المحلي', 'Local gateway') }}</option><option value="infobip">Infobip</option>
        </select>
      </div>
    </div>
    <dl class="admin-metadata my-4">
      <div><dt>{{ l('المالك المقترح', 'Proposed owner') }}</dt><dd>{{ tx(record.owner) }}</dd></div>
      <div><dt>{{ l('النظام المرجعي', 'System of record') }}</dt><dd><bdi>{{ record.authority }}</bdi></dd></div>
      <div><dt>{{ l('حالة الاكتشاف', 'Discovery status') }}</dt><dd>{{ record.discovery === 'prototype' ? l('محاكى بالديمو، وبانتظار تحقق التكامل الفعلي', 'Simulated in the demo, pending production discovery') : l('مطلوب اكتشاف الواجهة', 'Interface discovery needed') }}</dd></div>
      <div><dt>{{ l('الفجوة المراد التحقق منها', 'Gap to confirm') }}</dt><dd>{{ tx(record.gap) }}</dd></div>
      <div><dt>{{ l('البيئة', 'Environment') }}</dt><dd>{{ l('محاكاة محلية', 'Local simulation') }}</dd></div>
    </dl>
    <button type="button" class="btn btn-ink" :disabled="busy" @click="run">{{ l('شغّل نداء sandbox', 'Run sandbox call') }}</button>
    <p v-if="error" class="mt-3 text-err-700" role="alert">{{ error }}</p>
  </section>
  <section v-if="trace" class="stone stone--pale admin-panel" aria-live="polite">
    <h3>{{ l('آخر نداء تجريبي', 'Latest sandbox call') }}</h3>
    <p class="mt-2"><bdi>{{ trace.correlationId }} · {{ trace.ms }} ms</bdi></p>
    <div class="admin-fields mt-3">
      <div class="min-w-0"><p class="font-semibold">{{ l('الطلب', 'Request') }}</p><pre dir="ltr">{{ JSON.stringify(trace.request, null, 2) }}</pre></div>
      <div class="min-w-0"><p class="font-semibold">{{ l('الاستجابة', 'Response') }}</p><pre dir="ltr">{{ JSON.stringify(trace.response, null, 2) }}</pre></div>
    </div>
  </section>
</template>
