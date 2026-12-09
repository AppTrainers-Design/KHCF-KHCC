<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import PageHero from '@/components/page/PageHero.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'
import { useTitle } from '@/composables/useTitle'
import { partners, useReferral, type PartnerId } from '@/services/referral'

const route = useRoute()
const { to } = useDoor()
const { l, tx } = useLocalized()
const explain = useServiceError()
const { resolve } = useReferral()
const title = { ar: 'إحالة الشريك', en: 'Partner referral' }
const partner = ref<PartnerId>()
const pending = ref(true)
const error = ref('')
useTitle(() => tx(title))

watch(() => String(route.params.token), async (token, _, onCleanup) => {
  let cancelled = false
  onCleanup(() => { cancelled = true })
  pending.value = true
  error.value = ''
  partner.value = undefined
  try {
    const id = await resolve(token)
    if (!cancelled) partner.value = id
  } catch (e) {
    if (!cancelled) error.value = explain(e)
  } finally {
    if (!cancelled) pending.value = false
  }
}, { immediate: true })
</script>

<template>
  <PageHero :title="title" />
  <section class="container-page mt-6" aria-live="polite">
    <div class="stone max-w-2xl p-6">
      <p v-if="pending" role="status">{{ l('جارٍ التحقق من الرابط…', 'Checking the referral link…') }}</p>
      <p v-else-if="error" class="font-semibold text-err-700" role="alert">{{ error }}</p>
      <h2 v-else-if="partner" class="text-[1.35rem] font-bold">{{ tx(partners[partner]) }}</h2>
      <div v-if="!pending" class="mt-4 flex flex-wrap gap-2">
        <RouterLink class="btn btn-sun" :to="to('app/cci')">{{ l('افتح تأمين CCI في التطبيق', 'Open CCI in the app') }}</RouterLink>
        <RouterLink class="btn btn-line" :to="to('cci')">{{ l('تابع على الموقع', 'Continue on the website') }}</RouterLink>
        <RouterLink class="btn btn-line" :to="to('donate')">{{ l('تبرّع', 'Give') }}</RouterLink>
      </div>
    </div>
  </section>
</template>
