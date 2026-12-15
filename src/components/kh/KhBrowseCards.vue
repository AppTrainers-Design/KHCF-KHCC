<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { norm } from '@/composables/search'
import type { MainCardSection } from '@/data/khMainPages'
import KhFeatureCards from './KhFeatureCards.vue'

const props = defineProps<{ section: MainCardSection }>()
const { l, tx } = useLocalized()
const { to } = useDoor()
const category = ref('')
const query = ref('')
const type = ref('')
const selected = ref<string[]>(Array.from({ length: props.section.filters?.length ?? 0 }, () => ''))
const search = ref({ query: '', type: '', selected: [] as string[] })
const visible = computed(() => props.section.cards.filter((card) => {
  if (category.value && card.category !== category.value) return false
  if (search.value.type && !card.filters?.includes(search.value.type)) return false
  if (!search.value.selected.every((choice) => !choice || card.filters?.includes(choice))) return false
  const needle = norm(search.value.query.trim())
  return !needle || [card.title.ar, card.title.en, card.caption.ar, card.caption.en].some((value) => norm(value).includes(needle))
}))
const types = computed(() => props.section.categories
  ? [{ id: 'adult', label: l('البالغون', 'Adults') }, { id: 'child', label: l('الأطفال', 'Children') }]
  : props.section.cards.flatMap((card) => (card.filters ?? []).map((id) => ({ id, label: tx(card.title) }))))
const titleAbove = computed(() => props.section.title.ar.length > 0 && !!(props.section.search || props.section.filters || props.section.categories))
const controls = computed(() => !!(props.section.search || props.section.filters || props.section.categories))
const empty = { ar: '', en: '' }

function applyFilters() {
  search.value = { query: query.value, type: type.value, selected: [...selected.value] }
}
</script>

<template>
  <section :id="section.id" class="browse" :class="{ fog: section.fog }" tabindex="-1">
    <div v-if="controls" class="kh-main-container controls">
      <div v-if="titleAbove" class="browse-heading">
        <h2 class="kh-title">{{ tx(section.title) }}</h2>
        <RouterLink v-if="section.link" :to="to(section.link.path)">{{ tx(section.link.label) }}</RouterLink>
      </div>
      <form v-if="section.search || section.filters" class="browse-form" @submit.prevent="applyFilters">
        <template v-if="section.search">
          <label class="wide">
            <span>{{ tx(section.search.label) }}</span>
            <input v-model="query" type="search" :placeholder="tx(section.search.hint)" />
          </label>
          <label>
            <span>{{ tx(section.search.filter) }}</span>
            <select v-model="type">
              <option value="">{{ tx(section.search.all) }}</option>
              <option v-for="option in types" :key="option.id" :value="option.id">{{ option.label }}</option>
            </select>
          </label>
        </template>
        <label v-for="(filter, index) in section.filters" :key="filter.label.ar">
          <span>{{ tx(filter.label) }}</span>
          <select v-model="selected[index]">
            <option v-for="option in filter.options" :key="option.path" :value="option.path">{{ tx(option.label) }}</option>
          </select>
        </label>
        <button class="kh-btn kh-btn--primary" type="submit">{{ section.filters ? l('عرض النتائج', 'Show results') : l('بحث', 'Search') }}</button>
      </form>
      <div v-if="section.categories" class="categories">
        <button v-for="tab in section.categories" :key="tab.path" type="button" :aria-pressed="category === tab.path" @click="category = tab.path">{{ tx(tab.label) }}</button>
      </div>
      <p v-if="!visible.length" class="no-results" role="status">{{ l('لا توجد نتائج مطابقة.', 'No matching results.') }}</p>
    </div>
    <KhFeatureCards v-if="visible.length" :class="{ 'no-title': controls }" :title="controls ? empty : section.title" :cards="visible" :heading-link="controls ? undefined : section.link" />
  </section>
</template>

<style scoped>
.fog { background: var(--color-kh-fog); }
.controls { padding-block: 34px 0; }
.browse-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-block-end: 22px; }
.browse-heading a { color: var(--color-kh-primary); font-weight: 700; }
.browse-form { display: grid; gap: 14px; padding: 20px; background: #fff; border: 1px solid var(--color-kh-line); border-radius: var(--radius-kh-16); box-shadow: var(--shadow-kh-lift); }
label { display: grid; gap: 5px; min-width: 0; font-size: var(--text-kh-small); font-weight: 700; }
input, select { width: 100%; min-height: 46px; padding: 9px 12px; border: 1px solid var(--color-kh-line); border-radius: var(--radius-kh-10); }
.categories { display: flex; flex-wrap: wrap; gap: 8px; margin-block-start: 18px; }
.categories button { padding: 8px 16px; border: 1px solid var(--color-kh-line); border-radius: 99px; font-weight: 700; }
.categories button[aria-pressed=true] { background: var(--color-kh-primary); border-color: var(--color-kh-primary); color: #fff; }
.no-title { padding-block-start: 24px; }
.no-results { padding-block: 28px; }
@media (width >= 64rem) {
  .browse-form { grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); align-items: end; gap: 16px; }
  .wide { grid-column: span 2; }
}
</style>
