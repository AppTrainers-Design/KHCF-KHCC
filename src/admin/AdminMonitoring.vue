<script setup lang="ts">
import { computed, ref } from 'vue'
import { useApiLog } from '@/services/api'
import { runSandbox } from '@/services/platformOps'
import { useUi } from '@/stores/useUi'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'

const { log } = useApiLog()
const { apiLogOpen } = useUi()
const { l, num } = useLocalized()
const explain = useServiceError()
const busy = ref(false)
const feedback = ref('')
const systems = computed(() => [...new Set(log.value.map((entry) => entry.system))].map((system) => {
  const calls = log.value.filter((entry) => entry.system === system)
  return { system, count: calls.length, errors: calls.filter((entry) => !entry.ok).length, average: calls.reduce((sum, entry) => sum + entry.ms, 0) / calls.length }
}))
async function run(fail: boolean) {
  if (busy.value) return
  busy.value = true
  feedback.value = ''
  try { await runSandbox('observability', fail); feedback.value = l('وصلت استجابة الاختبار.', 'The test response arrived.') }
  catch (e) { feedback.value = explain(e) }
  finally { busy.value = false }
}
</script>

<template>
  <section class="stone admin-panel">
    <p>{{ l('المؤشرات من آخر 200 نداء محاكى في هذا المتصفح.', 'Metrics cover the latest 200 simulated calls in this browser.') }}</p>
    <div class="mt-3 flex flex-wrap gap-2">
      <button type="button" class="btn btn-ink" :disabled="busy" @click="run(false)">{{ l('اختبر الاستجابة', 'Run a health probe') }}</button>
      <button type="button" class="btn btn-line" :disabled="busy" @click="run(true)">{{ l('حاكِ انتهاء المهلة', 'Simulate a timeout') }}</button>
      <button type="button" class="link min-h-11" @click="apiLogOpen = true">{{ l('افتح سجل API', 'Open API log') }}</button>
    </div>
    <p v-if="feedback" class="mt-3" role="status">{{ feedback }}</p>
    <div class="admin-table"><table>
      <thead><tr><th scope="col">{{ l('النظام', 'System') }}</th><th scope="col">{{ l('النداءات', 'Calls') }}</th><th scope="col">{{ l('الأخطاء', 'Errors') }}</th><th scope="col">{{ l('متوسط الزمن (مللي ثانية)', 'Average latency (ms)') }}</th></tr></thead>
      <tbody><tr v-for="system in systems" :key="system.system"><td><bdi>{{ system.system }}</bdi></td><td>{{ num(system.count) }}</td><td>{{ num(system.errors) }}</td><td>{{ num(system.average) }}</td></tr></tbody>
    </table></div>
  </section>
</template>
