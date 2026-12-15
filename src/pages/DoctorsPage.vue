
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
import KhBreadcrumbs from '@/components/kh/KhBreadcrumbs.vue'
import KhDoctorTiles from '@/components/kh/KhDoctorTiles.vue'
import KhPageBanner from '@/components/kh/KhPageBanner.vue'
import { breastTeam } from '@/data/khDoctors'
import PageHero from '@/components/page/PageHero.vue'
import DoctorCard from '@/components/page/DoctorCard.vue'

/**
 * Find a doctor: by name, specialty, focus or language, in either language and forgiving of
 * Arabic spelling. The filters live in the URL, so a search can be shared or bookmarked.
 */
const route = useRoute()
const router = useRouter()
const { t, tx, num, l, isAr } = useLocalized()
const { app } = useDoor()
const { specialtyName } = useDoctors()
useTitle(() => t('doctors.title'))

const clinic = ref(String(route.query.clinic ?? ''))
const byName = ref(true)
const breastResults = computed(() => {
  const needle = norm(q.value.trim())
  const matches = breastTeam.filter((doctor) =>
    (!specialty.value || doctor.specialty === specialty.value)
    && (!language.value || ['ar', 'en'].includes(language.value))
    && (!needle || [doctor.name.ar, doctor.name.en, doctor.focus.ar, doctor.focus.en, doctor.role.ar, doctor.role.en].some((value) => norm(value).includes(needle))),
  )
  return byName.value ? matches : [...matches].reverse()
})

const q = ref(String(route.query.q ?? ''))
const specialty = ref(String(route.query.specialty ?? ''))
const language = ref(String(route.query.lang ?? ''))
const newOnly = ref(route.query.new === '1')

watch([q, specialty, language, newOnly, clinic], () => {
  const query: Record<string, string> = {}
  if (q.value.trim()) query.q = q.value.trim()
  if (specialty.value) query.specialty = specialty.value
  if (language.value) query.lang = language.value
  if (newOnly.value) query.new = '1'
  if (!app.value && clinic.value) query.clinic = clinic.value
  router.replace({ query })
})
watch(
  () => route.query,
  (query) => {
    q.value = String(query.q ?? '')
    specialty.value = String(query.specialty ?? '')
    language.value = String(query.lang ?? '')
    newOnly.value = query.new === '1'
    clinic.value = String(query.clinic ?? '')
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
  clinic.value = ''
}
const title = { ar: 'ابحث عن طبيب', en: 'Find a doctor' }
const lede = {
  ar: 'ابحث بالاسم أو التخصص أو مجال الاهتمام. كل الملفات هنا تجريبية، بأسماء مختصرة لا تعود لأطباء حقيقيين.',
  en: 'Search by name, specialty or area of focus. Every profile here is a demo, with shortened names that belong to no real doctor.',
}
</script>

<template>
  <div v-if="!app" class="kh kh-main-page web-directory">
    <KhBreadcrumbs :current="title" :parents="[{ label: { ar: 'خدمات المرضى', en: 'Patient services' }, path: 'khcc/patients' }]" />
    <header class="kh-title-band">
      <div class="kh-main-container">
        <h1>{{ tx(title) }}</h1>
        <p>{{ l('ابحث بالاسم أو حدّد العيادة والتخصص للوصول إلى الفريق المناسب.', 'Search by name or select a clinic and specialty to find the right team.') }}</p>
      </div>
    </header>
    <div class="kh-main-container search-panel">
      <form role="search" class="directory-form" @submit.prevent="($event.target as HTMLFormElement).querySelector('input')?.blur()">
        <label>{{ l('اسم الطبيب', 'Doctor name') }}
          <input v-model="q" type="search" :placeholder="l('اكتب الاسم أو جزءًا منه', 'Enter a name or part of a name')" />
        </label>
        <label>{{ l('التخصص', 'Specialty') }}
          <select v-model="specialty">
            <option value="">{{ l('جميع التخصصات', 'All specialties') }}</option>
            <option v-for="item in specialties" :key="item.id" :value="item.id">{{ tx(item.name) }}</option>
          </select>
        </label>
        <label>{{ l('العيادة', 'Clinic') }}
          <select v-model="clinic">
            <option value="">{{ l('جميع العيادات', 'All clinics') }}</option>
            <option value="breast">{{ l('عيادة أورام الثدي', 'Breast Cancer Clinic') }}</option>
          </select>
        </label>
        <button class="kh-btn kh-btn--primary" type="submit">{{ l('بحث', 'Search') }}</button>
      </form>
      <details v-if="!clinic || language || newOnly" class="advanced">
        <summary>{{ l('خيارات البحث', 'Search options') }}</summary>
        <label>{{ t('doctors.language') }}
          <select v-model="language">
            <option value="">{{ t('doctors.anyLanguage') }}</option>
            <option v-for="locale in ['ar', 'en', 'fr', 'de']" :key="locale" :value="locale">{{ t('doctors.lang.' + locale) }}</option>
          </select>
        </label>
        <label class="check"><input v-model="newOnly" type="checkbox" /> {{ t('doctors.newOnly') }}</label>
      </details>
      <div v-if="q || specialty || language || newOnly || clinic" class="directory-chips">
        <button type="button" @click="reset">{{ l('مسح الفلاتر', 'Clear filters') }}</button>
        <button v-if="clinic" type="button" @click="clinic = ''">{{ l('عيادة أورام الثدي', 'Breast Cancer Clinic') }} ×</button>
      </div>
    </div>
    <section class="directory-results">
      <div class="kh-main-container directory-heading">
        <div>
          <h2 class="kh-title">{{ clinic ? l('فريق عيادة أورام الثدي', 'Breast Cancer Clinic team') : tx(title) }}</h2>
          <p v-if="clinic" aria-live="polite">{{ clinic && breastResults.length === 4 && isAr ? '٤ نتائج متطابقة' : t('doctors.count', { n: num(breastResults.length) }, breastResults.length) }}</p>
          <p v-else aria-live="polite">{{ t('doctors.count', { n: num(breastResults.length + results.length) }, breastResults.length + results.length) }}</p>
        </div>
        <label>{{ l('ترتيب حسب', 'Sort by') }}
          <select v-model="byName">
            <option :value="true">{{ l('الاسم', 'Name') }}</option>
            <option :value="false">{{ l('الاسم تنازليًا', 'Name descending') }}</option>
          </select>
        </label>
      </div>
      <KhDoctorTiles v-if="breastResults.length" :doctors="breastResults" />
      <div v-if="!clinic && results.length" class="kh-main-container courses directory-legacy">
        <DoctorCard v-for="d in (byName ? results : [...results].reverse())" :key="d.id" :doctor="d" class="col-span-12 sm:col-span-6 lg:col-span-4" />
      </div>
      <div v-if="!breastResults.length && (clinic || !results.length)" class="kh-main-container directory-empty">
        <p>{{ t('doctors.none') }}</p>
        <button class="kh-btn kh-outline" type="button" @click="reset">{{ l('مسح الفلاتر', 'Clear filters') }}</button>
      </div>
    </section>
    <KhPageBanner
      :title="{ ar: 'لم تجد ما تبحث عنه؟', en: 'Didn’t find what you were looking for?' }"
      :caption="{ ar: 'تصفّح الأقسام لتتعرّف على الخدمات والفرق المرتبطة بها.', en: 'Browse departments to find their services and care teams.' }"
      :action="{ ar: 'استكشف العيادات', en: 'Explore the clinics' }"
      path="khcc/services"
    />
  </div>
  <template v-else>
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

.web-directory { background: #fff; }
.search-panel { padding-block: 38px 22px; }
.directory-form { display: grid; gap: 14px; padding: 18px; border-radius: 16px; border: 1px solid var(--color-kh-line); box-shadow: var(--shadow-kh-lift); }
.directory-form label, .directory-heading label, .advanced label:not(.check) { display: grid; gap: 5px; font-size: var(--text-kh-small); font-weight: 700; }
.web-directory input:not([type=checkbox]), .web-directory select { width: 100%; min-height: 44px; padding: 8px 12px; border: 1px solid var(--color-kh-line); border-radius: 10px; background: #fff; }
.directory-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-block: 14px 0; }
.directory-chips button { padding: 6px 12px; color: var(--color-kh-primary); background: var(--color-kh-fog); border: 1px solid var(--color-kh-line); border-radius: 99px; font-weight: 700; }
.directory-heading { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 12px; padding-block-start: 20px; }
.directory-results :deep(.tiles) { padding-block-start: 18px; }
.directory-empty, .directory-legacy { padding-block: 20px 42px; }
.advanced { margin-block-start: 10px; color: var(--color-kh-body); }
.advanced summary { cursor: pointer; }
.advanced label { max-width: 240px; }
@media (width >= 48rem) { .directory-form { grid-template-columns: minmax(0, 1.4fr) 1fr 1fr auto; align-items: end; } }
</style>
