
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { useDoctors } from '@/composables/useDoctors'
import { norm } from '@/composables/search'
import { trials, type Trial } from '@/data/trials'
import { doctorById } from '@/data/doctors'
import { specialties, type Plate } from '@/data/home'
import PageHero from '@/components/page/PageHero.vue'
import StonePlate from '@/components/stone/StonePlate.vue'

/** The clinical-trials register: filter by status and specialty, read eligibility, reach the lead. */
const route = useRoute()
const router = useRouter()
const { t, tx, num, date } = useLocalized()
const { to } = useDoor()
const { specialtyName } = useDoctors()
useTitle(() => t('trials.title'))

const q = ref(String(route.query.q ?? ''))
const status = ref(String(route.query.status ?? ''))
const specialty = ref(String(route.query.specialty ?? ''))
watch([q, status, specialty], () => {
  const query: Record<string, string> = {}
  if (q.value.trim()) query.q = q.value.trim()
  if (status.value) query.status = status.value
  if (specialty.value) query.specialty = specialty.value
  router.replace({ query })
})

const results = computed(() => {
  const needle = norm(q.value.trim())
  return trials.filter((x) => {
    if (status.value && x.status !== status.value) return false
    if (specialty.value && x.specialty !== specialty.value) return false
    if (!needle) return true
    return [x.id, x.title.ar, x.title.en, x.summary.ar, x.summary.en].some((h) => norm(h).includes(needle))
  })
})
const plate = (x: Trial): Plate => [
  'KHCC',
  { ar: t('trials.phase.' + x.phase, 1, { locale: 'ar' }), en: t('trials.phase.' + x.phase, 1, { locale: 'en' }) },
  { ar: t('trials.status.' + x.status, 1, { locale: 'ar' }), en: t('trials.status.' + x.status, 1, { locale: 'en' }) },
]
const title = { ar: 'التجارب السريرية', en: 'Clinical trials' }
const lede = {
  ar: 'سجل التجارب في المركز: الحالة، والمرحلة، وشروط المشاركة، والطبيب المسؤول. لا يُنشر أي تجربة قبل موافقة مجلس المراجعة المؤسسية IRB.',
  en: 'The Center’s trials register: status, phase, eligibility and the lead doctor. No trial is listed before Institutional Review Board approval.',
}
</script>

<template>
  <PageHero :title="title" :lede="lede">
    <form role="search" class="filters" @submit.prevent>
      <div class="f">
        <label for="tr-q">{{ t('trials.query') }}</label>
        <input id="tr-q" v-model="q" type="search" class="field" autocomplete="off" />
      </div>
      <div class="f">
        <label for="tr-st">{{ t('trials.statusLabel') }}</label>
        <select id="tr-st" v-model="status" class="field">
          <option value="">{{ t('trials.anyStatus') }}</option>
          <option v-for="s in ['recruiting', 'upcoming', 'closed']" :key="s" :value="s">{{ t(`trials.status.${s}`) }}</option>
        </select>
      </div>
      <div class="f">
        <label for="tr-sp">{{ t('doctor.specialty') }}</label>
        <select id="tr-sp" v-model="specialty" class="field">
          <option value="">{{ t('doctor.any') }}</option>
          <option v-for="s in specialties" :key="s.id" :value="s.id">{{ tx(s.name) }}</option>
        </select>
      </div>
    </form>
  </PageHero>

  <section class="container-page body" aria-labelledby="tr-count">
    <h2 id="tr-count" class="mb-3 text-[1.15rem] font-bold" aria-live="polite">{{ t('trials.count', { n: num(results.length) }, results.length) }}</h2>
    <ol class="list">
      <li v-for="(x, i) in results" :key="x.id" class="stone trial" :class="{ 'stone--alt': i % 2 === 1, 'stone--sun': x.status === 'recruiting' }">
        <p class="engraved text-[13px] font-bold"><bdi dir="ltr">{{ x.id }}</bdi></p>
        <h3 class="mt-1 text-[1.3rem] font-bold leading-snug">{{ tx(x.title) }}</h3>
        <p class="mt-2 max-w-[70ch] text-[15.5px] leading-7 text-ink-700">{{ tx(x.summary) }}</p>
        <details class="elig">
          <summary>{{ t('trials.eligibility') }}</summary>
          <ul>
            <li v-for="(e, j) in x.eligibility" :key="j">{{ tx(e) }}</li>
          </ul>
        </details>
        <dl class="facts">
          <div>
            <dt class="engraved">{{ t('doctor.specialty') }}</dt>
            <dd>{{ specialtyName(x.specialty) }}</dd>
          </div>
          <div>
            <dt class="engraved">{{ t('trials.lead') }}</dt>
            <dd>
              <RouterLink :to="to(`khcc/doctors/${x.lead}`)" class="link">{{ tx(doctorById(x.lead)!.name) }}</RouterLink>
            </dd>
          </div>
          <div>
            <dt class="engraved">{{ t('trials.irb') }}</dt>
            <dd>{{ date(`${x.irb}-15`, { month: 'long', year: 'numeric' }) }}</dd>
          </div>
        </dl>
        <StonePlate :plate="plate(x)" />
      </li>
    </ol>
    <p v-if="!results.length" class="stone stone--pale p-8 font-bold">{{ t('trials.none') }}</p>
    <p class="mt-4 max-w-[70ch] text-[14.5px] leading-7 text-ink-700">{{ t('trials.ask') }}</p>
  </section>
</template>

<style scoped>
.filters {
  display: grid;
  gap: 12px;
  margin-top: 22px;
}
@media (width >= 48rem) {
  .filters {
    grid-template-columns: 1.4fr 1fr 1fr;
  }
}
.f label {
  display: block;
  margin-bottom: 6px;
  font-size: 14.5px;
  font-weight: 600;
}
.body {
  margin-top: clamp(28px, 4vw, 44px);
}
.list {
  display: grid;
  gap: 10px;
}
.trial {
  display: flex;
  flex-direction: column;
  padding: 24px 26px 14px;
}
.elig {
  margin-top: 12px;
}
.elig summary {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  cursor: pointer;
  font-weight: 700;
  color: var(--color-brand-700);
}
.elig ul {
  border-top: 1px solid var(--color-stone-400);
  max-width: 62ch;
}
.elig li {
  padding: 8px 0;
  border-bottom: 1px solid var(--color-stone-400);
  font-weight: 600;
  font-size: 15px;
}
.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr));
  gap: 12px 20px;
  margin-top: 14px;
}
.facts dt {
  font-size: 13px;
  font-weight: 700;
}
.facts dd {
  margin-top: 2px;
  font-weight: 600;
}
</style>
