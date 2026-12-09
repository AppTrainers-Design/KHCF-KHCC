
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { useDoctors } from '@/composables/useDoctors'
import { norm } from '@/composables/search'
import { doctors } from '@/data/doctors'
import { specialties } from '@/data/home'
import PageHero from '@/components/page/PageHero.vue'
import DoctorCard from '@/components/page/DoctorCard.vue'

/**
 * Find a doctor: by name, specialty, focus or language, in either language and forgiving of
 * Arabic spelling. The filters live in the URL, so a search can be shared or bookmarked.
 */
const route = useRoute()
const router = useRouter()
const { t, tx, num } = useLocalized()
const { app } = useDoor()
const { specialtyName } = useDoctors()
useTitle(() => t('doctors.title'))

const q = ref(String(route.query.q ?? ''))
const specialty = ref(String(route.query.specialty ?? ''))
const language = ref(String(route.query.lang ?? ''))
const newOnly = ref(route.query.new === '1')

watch([q, specialty, language, newOnly], () => {
  const query: Record<string, string> = {}
  if (q.value.trim()) query.q = q.value.trim()
  if (specialty.value) query.specialty = specialty.value
  if (language.value) query.lang = language.value
  if (newOnly.value) query.new = '1'
  router.replace({ query })
})
watch(
  () => route.query,
  (query) => {
    q.value = String(query.q ?? '')
    specialty.value = String(query.specialty ?? '')
    language.value = String(query.lang ?? '')
    newOnly.value = query.new === '1'
  },
)

const results = computed(() => {
  const needle = norm(q.value.trim())
  return doctors.filter((d) => {
    if (specialty.value && d.specialty !== specialty.value) return false
    if (language.value && !d.languages.includes(language.value as never)) return false
    if (newOnly.value && !d.newPatients) return false
    if (!needle) return true
    const hay = [d.name.ar, d.name.en, ...d.focus.flatMap((f) => [f.ar, f.en]), specialtyName(d.specialty)]
    const s = specialties.find((x) => x.id === d.specialty)
    if (s) hay.push(s.name.ar, s.name.en)
    return hay.some((h) => norm(h).includes(needle))
  })
})

function reset() {
  q.value = ''
  specialty.value = ''
  language.value = ''
  newOnly.value = false
}
const title = { ar: 'ابحث عن طبيب', en: 'Find a doctor' }
const lede = {
  ar: 'ابحث بالاسم أو التخصص أو مجال الاهتمام. كل الملفات هنا تجريبية، بأسماء مختصرة لا تعود لأطباء حقيقيين.',
  en: 'Search by name, specialty or area of focus. Every profile here is a demo, with shortened names that belong to no real doctor.',
}
</script>

<template>
  <PageHero :title="title" :lede="lede">
    <form role="search" class="filters" @submit.prevent>
      <div class="f q">
        <label for="doc-q">{{ t('doctor.query') }}</label>
        <input id="doc-q" v-model="q" type="search" class="field" autocomplete="off" />
      </div>
      <div class="f">
        <label for="doc-s">{{ t('doctor.specialty') }}</label>
        <select id="doc-s" v-model="specialty" class="field">
          <option value="">{{ t('doctor.any') }}</option>
          <option v-for="s in specialties" :key="s.id" :value="s.id">{{ tx(s.name) }}</option>
        </select>
      </div>
      <div class="f">
        <label for="doc-l">{{ t('doctors.language') }}</label>
        <select id="doc-l" v-model="language" class="field">
          <option value="">{{ t('doctors.anyLanguage') }}</option>
          <option v-for="l in ['ar', 'en', 'fr', 'de']" :key="l" :value="l">{{ t(`doctors.lang.${l}`) }}</option>
        </select>
      </div>
      <label class="check">
        <input v-model="newOnly" type="checkbox" />
        <span>{{ t('doctors.newOnly') }}</span>
      </label>
    </form>
  </PageHero>

  <section class="container-page body" aria-labelledby="doc-count">
    <div class="count-row">
      <h2 id="doc-count" class="text-[1.15rem] font-bold" aria-live="polite">{{ t('doctors.count', { n: num(results.length) }, results.length) }}</h2>
      <button v-if="q || specialty || language || newOnly" type="button" class="link min-h-11" @click="reset">{{ t('doctors.reset') }}</button>
    </div>
    <div v-if="results.length" class="courses">
      <DoctorCard v-for="(d, i) in results" :key="d.id" :doctor="d" :alt="i % 2 === 1" :class="app ? 'col-span-12' : 'col-span-12 sm:col-span-6 lg:col-span-4'" />
    </div>
    <div v-else class="stone stone--pale none">
      <p class="text-[1.1rem] font-bold">{{ t('doctors.none') }}</p>
      <p class="mt-1 text-ink-700">{{ t('doctors.noneHint') }}</p>
      <button type="button" class="btn btn-ink mt-4" @click="reset">{{ t('doctors.reset') }}</button>
    </div>
  </section>
</template>

<style scoped>
.filters {
  display: grid;
  gap: 12px;
  margin-top: 22px;
}
@container flow (width >= 48rem) {
  .filters {
    grid-template-columns: 1.4fr 1fr 1fr;
    align-items: end;
  }
  .check {
    grid-column: 1 / -1;
  }
}
.f label {
  display: block;
  margin-bottom: 6px;
  font-size: 14.5px;
  font-weight: 600;
}
.check {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  font-weight: 600;
  font-size: 15px;
}
.check input {
  width: 20px;
  height: 20px;
}
.body {
  margin-top: clamp(28px, 4vw, 44px);
}
.count-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}
.courses {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 10px;
}
.none {
  padding: 32px;
}
</style>
