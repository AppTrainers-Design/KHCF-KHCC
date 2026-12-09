<script setup lang="ts">
import { ref } from 'vue'
import PageHero from '@/components/page/PageHero.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { useServiceError } from '@/composables/useServiceError'
import { useAssistant } from '@/services/assistant'

const { l, tx } = useLocalized()
const { to } = useDoor()
const { ask, settings } = useAssistant()
const explain = useServiceError()
const title = { ar: 'معاينة مساعد المنصة', en: 'Platform assistant preview' }
useTitle(() => tx(title))
const question = ref('')
const answer = ref<Awaited<ReturnType<typeof ask>> | null>(null)
const pending = ref(false)
const error = ref('')

async function submit() {
  if (pending.value || !question.value.trim()) return
  pending.value = true
  error.value = ''
  answer.value = null
  try { answer.value = await ask(question.value.trim()) }
  catch (e) { error.value = explain(e) }
  finally { pending.value = false }
}
</script>

<template>
  <PageHero :title="title" compact :lede="{ ar: 'معاينة من محتوى الموقع العام. تفعيل المساعد مؤجّل عند الإطلاق.', en: 'Preview using the public site. Assistant activation is deferred at launch.' }" />
  <section class="container-page mt-6">
    <div class="stone max-w-3xl p-6">
      <form v-if="settings.enabled" @submit.prevent="submit">
        <label for="assistant-question" class="block font-semibold">{{ l('سؤال عن خدمات المنصة', 'Question about platform services') }}</label>
        <input id="assistant-question" v-model="question" dir="auto" class="field mt-2" autocomplete="off" maxlength="240" required :placeholder="l('كيف أجد بوابة المرضى؟', 'Where is the patient portal?')" />
        <button class="btn btn-ink mt-3" type="submit" :disabled="pending">{{ l('ابحث عن إجابة', 'Find an answer') }}</button>
      </form>
      <p v-else>{{ l('المعاينة متوقفة من لوحة الحوكمة.', 'The governance workspace has paused the preview.') }}</p>
      <div v-if="settings.enabled" class="mt-4" aria-live="polite">
        <p v-if="pending">{{ l('جارٍ البحث في الصفحات المعتمدة…', 'Searching approved pages…') }}</p>
        <p v-else-if="error" class="text-err-700">{{ error }}</p>
        <template v-else-if="answer?.kind === 'page'">
          <h2 class="text-[1.35rem] font-bold">{{ tx(answer.title) }}</h2>
          <p class="mt-2">{{ tx(answer.summary) }}</p>
          <RouterLink :to="to(answer.path)" class="link mt-2 inline-flex min-h-11 items-center">{{ l('افتح المصدر', 'Open source page') }}</RouterLink>
        </template>
        <p v-else-if="answer?.kind === 'restricted'">{{ l('للاستفسار الطبي الشخصي أو عن سجل مريض، استخدم قنوات المركز المعتمدة أو تواصل مع فريق الرعاية.', 'For personal medical questions or patient records, use the Center’s approved channels or contact your care team.') }}</p>
        <p v-else-if="answer?.kind === 'missing'">{{ l('جرّب اسم خدمة عامة مثل بوابة المرضى أو التبرع أو أكاديمية التدريب.', 'Try a public service such as the patient portal, donations or the Training Academy.') }}</p>
      </div>
    </div>
  </section>
</template>
