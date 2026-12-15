<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { norm } from '@/composables/search'
import { searchIndex } from '@/data/searchIndex'
import type { Door } from '@/data/site'
import PageHero from '@/components/page/PageHero.vue'

/**
 * One search across both doors, in Arabic or English: pages, campaigns, news, doctors and trials.
 * Every word must match; titles weigh more than body text. Results stay grouped by institution.
 */
const route = useRoute()
const router = useRouter()
const { t, tx, num } = useLocalized()
const { to } = useDoor()
useTitle(() => t('search.title'))

const q = ref(String(route.query.q ?? ''))
const input = ref<HTMLInputElement | null>(null)
onMounted(() => input.value?.focus())
watch(q, (v) => router.replace({ query: v.trim() ? { q: v.trim() } : {} }))

const results = computed(() => {
  const words = norm(q.value.trim()).split(/\s+/).filter((w) => w.length > 1)
  if (!words.length) return []
  return searchIndex()
    .map((e) => {
      const title = norm(`${e.title.ar} ${e.title.en}`)
      const rest = norm(`${e.text.ar} ${e.text.en} ${e.keys}`)
      if (!words.every((w) => title.includes(w) || rest.includes(w))) return null
      const score = words.reduce((s, w) => s + (title.includes(w) ? 3 : 1), 0)
      return { e, score }
    })
    .filter((x): x is NonNullable<typeof x> => !!x)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.e)
})
const groups = computed(() =>
  (['khcf', 'khcc'] as Door[]).map((d) => ({ door: d, items: results.value.filter((r) => r.door === d) })).filter((g) => g.items.length),
)
const title = { ar: 'البحث في المنصة', en: 'Search the platform' }
const lede = {
  ar: 'ابحث في صفحات المؤسسة والمركز معاً: الحملات والأخبار والخدمات والأطباء والتجارب السريرية.',
  en: 'Search the Foundation and the Center together: campaigns, news, services, doctors and clinical trials.',
}
const suggestions = ['زكاة', 'CCI', 'سرطان الثدي', 'تطوع', 'leukaemia']
</script>

<template>
  <PageHero :title="title" :lede="lede">
    <form role="search" class="bar" @submit.prevent>
      <label for="site-q" class="visually-hidden">{{ t('search.label') }}</label>
      <input id="site-q" ref="input" v-model="q" type="search" class="field" :placeholder="t('search.placeholder')" autocomplete="off" />
    </form>
    <p class="mt-3 flex flex-wrap items-center gap-2 text-[14px] text-ink-700">
      <span>{{ t('search.try') }}</span>
      <button v-for="s in suggestions" :key="s" type="button" class="chip" @click="q = s">{{ s }}</button>
    </p>
  </PageHero>

  <section class="container-page body" aria-labelledby="search-count">
    <h2 v-if="q.trim()" id="search-count" class="mb-3 text-[1.15rem] font-bold" aria-live="polite">
      {{ t('search.count', { n: num(results.length) }, results.length) }}
    </h2>
    <div v-for="g in groups" :key="g.door" class="group">
      <h3 class="font-display carved text-[1.6rem] font-bold">{{ t(`brand.${g.door}`) }}</h3>
      <ol class="list">
        <li v-for="r in g.items" :key="r.path" class="stone row">
          <p class="engraved text-[12.5px] font-bold">{{ t(`search.type.${r.type}`) }}</p>
          <RouterLink :to="to(r.path)" class="name text-[1.15rem] font-bold">{{ tx(r.title) }}</RouterLink>
          <p class="mt-1 text-[15px] leading-7 text-ink-700">{{ tx(r.text) }}</p>
        </li>
      </ol>
    </div>
    <div v-if="q.trim() && !results.length" class="stone stone--pale p-8">
      <p class="text-[1.1rem] font-bold">{{ t('search.none') }}</p>
      <p class="mt-1 text-ink-700">{{ t('search.noneHint') }}</p>
    </div>
  </section>
</template>

<style scoped>
.bar {
  margin-top: 22px;
}
.bar .field {
  min-height: 54px;
  font-size: 1.1rem;
}
.chip {
  min-height: 36px;
  padding: 4px 12px;
  font-weight: 600;
  color: var(--color-ink-900);
  background: white;
  border: 1px solid var(--color-kh-line);
  border-radius: 999px;
}
.chip:hover {
  background: var(--color-stone-200);
}
.body {
  margin-top: clamp(28px, 4vw, 44px);
}
.group + .group {
  margin-top: 32px;
}
.list {
  display: grid;
  gap: 16px;
  margin-top: 12px;
}
.row {
  position: relative;
  padding: 18px 22px;
}
.name {
  color: var(--color-ink-900);
}
.name::after {
  content: '';
  position: absolute;
  inset: 0;
}
.row:hover .name {
  text-decoration: underline;
  text-decoration-color: var(--color-stone-600);
}
.row:has(.name:focus-visible) {
  outline: 2.5px solid var(--color-brand-600);
  outline-offset: 3px;
}
.name:focus-visible {
  outline: none;
}
</style>
