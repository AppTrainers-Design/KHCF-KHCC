<script setup lang="ts">
import { ref, watch } from 'vue'
import { assistantSources, useAssistant } from '@/services/assistant'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useServiceError } from '@/composables/useServiceError'

const { settings, save } = useAssistant()
const { l, tx } = useLocalized()
const { to } = useDoor()
const explain = useServiceError()
const enabled = ref(settings.value.enabled)
const approved = ref([...settings.value.approved])
const feedback = ref('')
const error = ref('')

watch(settings, (state) => { enabled.value = state.enabled; approved.value = [...state.approved] })
function update() {
  try {
    save(enabled.value, approved.value)
    feedback.value = l('حُفظت ضوابط المعاينة.', 'Preview controls saved.')
    error.value = ''
  } catch (e) { feedback.value = ''; error.value = explain(e) }
}
</script>

<template>
  <section class="stone admin-panel">
    <p>{{ l('معاينة المرحلة الثالثة باسترجاع من صفحات عامة معتمدة. ميزة المساعد مؤجّلة عند الإطلاق.', 'Phase 3 preview uses approved public pages. Assistant activation is deferred at launch.') }}</p>
    <form class="mt-3" @submit.prevent="update">
      <label class="flex min-h-11 items-center gap-2 font-semibold"><input v-model="enabled" type="checkbox" />{{ l('أتح المعاينة في الديمو', 'Allow the demo preview') }}</label>
      <fieldset class="mt-3">
        <legend class="font-bold">{{ l('مصادر الإجابة المعتمدة', 'Approved answer sources') }}</legend>
        <label v-for="item in assistantSources" :key="item.path" class="flex min-h-11 items-center gap-2"><input v-model="approved" :value="item.path" type="checkbox" />{{ tx(item) }}</label>
      </fieldset>
      <div class="mt-3 flex flex-wrap gap-2">
        <button type="submit" class="btn btn-ink">{{ l('احفظ الضوابط', 'Save controls') }}</button>
        <RouterLink :to="to('assistant')" class="btn btn-line">{{ l('افتح المعاينة', 'Open preview') }}</RouterLink>
      </div>
    </form>
    <p v-if="feedback" class="mt-3" role="status">{{ feedback }}</p>
    <p v-if="error" class="mt-3 text-err-700" role="alert">{{ error }}</p>
  </section>
</template>
