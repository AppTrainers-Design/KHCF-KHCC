<script setup lang="ts">
import { computed, ref } from 'vue'
import { FileText, Search } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { reports as r, portalPath } from '@/data/khPortal'

/** Figma 109 · التقارير الطبية (138:10551): type chips and a search narrow the table. */
const { to } = useDoor()
const { tx, l } = useLocalized()
useTitle(() => tx(r.title))
const filter = ref('all')
const query = ref('')
const current = computed(() => r.filters.find((item) => item.key === filter.value)!)
const rows = computed(() => r.rows.filter((row) =>
  (filter.value === 'all' || row.dept === filter.value) &&
  (!query.value.trim() || `${row.name.ar} ${row.name.en}`.toLowerCase().includes(query.value.trim().toLowerCase()))))
</script>

<template>
  <div>
    <div class="pt-head">
      <div>
        <h1 class="pt-title"><FileText :size="26" aria-hidden="true" />{{ tx(r.title) }}</h1>
        <p class="pt-lede pt-pre">{{ tx(r.lede) }}</p>
      </div>
    </div>

    <div class="pt-card bar">
      <p class="bar-current" aria-live="polite">{{ tx(current.label) }}</p>
      <div class="pt-tabs" role="group" :aria-label="l('نوع التقرير', 'Report type')">
        <button v-for="item in r.filters" :key="item.key" type="button" class="pt-tab" :aria-pressed="filter === item.key" @click="filter = item.key">{{ tx(item.label) }}</button>
      </div>
      <label class="bar-search">
        <Search :size="16" aria-hidden="true" />
        <input v-model="query" type="search" :placeholder="tx(r.search)" :aria-label="tx(r.search)" />
      </label>
    </div>

    <div class="rep-grid">
      <div class="pt-card table-card pt-scroll">
        <table class="pt-table pt-table--stack rep-table">
          <thead><tr><th v-for="h in r.head" :key="h.ar" scope="col">{{ tx(h) }}</th></tr></thead>
          <tbody>
            <tr v-for="row in rows" :key="row.view">
              <td class="stack-title"><span class="rep-name"><FileText :size="18" aria-hidden="true" />{{ tx(row.name) }}</span></td>
              <td class="stack-hide">{{ tx(row.deptLabel) }}</td>
              <td class="rep-date" dir="ltr">{{ row.date }}</td>
              <td><RouterLink :to="to(portalPath(row.view))" class="rep-open">{{ tx(r.open) }}</RouterLink></td>
            </tr>
            <tr v-if="!rows.length"><td colspan="4" class="rep-empty">{{ tx(r.empty) }}</td></tr>
          </tbody>
        </table>
      </div>

      <aside class="pt-card summary" aria-labelledby="rep-summary">
        <h2 id="rep-summary" class="pt-card-title">{{ tx(r.summary) }}</h2>
        <div class="donut" role="img" :aria-label="l('تقريران: مختبر وأشعة', 'Two reports: one lab, one imaging')"><span>{{ tx(r.total) }}</span></div>
        <ul class="counts">
          <li v-for="(count, i) in r.counts" :key="count.ar" class="pt-pre" :class="{ lab: !i }">{{ tx(count) }}</li>
        </ul>
        <RouterLink :to="to(portalPath('documents'))" class="pt-btn pt-btn--solid">{{ tx(r.documents) }}</RouterLink>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  margin-block-end: 16px;
  padding: 12px 16px;
}
.bar-current {
  font-size: 0.875rem;
  font-weight: 700;
}
.bar-search {
  display: flex;
  flex: 1 1 220px;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding-inline: 16px;
  border-radius: 99px;
  background: var(--color-kh-primary);
  color: #fff;
}
.bar-search input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  color: #fff;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 700;
}
.bar-search input::placeholder {
  color: rgb(255 255 255 / 0.9);
}
.bar-search input:focus {
  outline: none;
}
.bar-search:focus-within {
  outline: 2px solid var(--color-kh-ink);
  outline-offset: 2px;
}
.rep-grid {
  display: grid;
  gap: 16px;
  align-items: start;
}
.table-card {
  padding: 14px;
}
.rep-name {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--color-kh-ink);
  font-size: 1rem;
  font-weight: 700;
}
.rep-name svg {
  flex: none;
  color: var(--color-kh-primary);
}
.rep-date {
  color: var(--color-kh-primary);
  font-weight: 700;
  text-align: end;
}
.rep-open {
  display: inline-flex;
  min-height: 34px;
  align-items: center;
  padding-inline: 14px;
  border-radius: 99px;
  background: var(--color-kh-sky);
  color: var(--color-kh-primary);
  font-size: 0.8125rem;
  font-weight: 700;
  white-space: nowrap;
}
.rep-open:hover {
  background: #cfe5ff;
}
.rep-empty {
  text-align: center;
}
.summary {
  display: grid;
  justify-items: center;
  gap: 14px;
  text-align: center;
}
.donut {
  display: grid;
  place-items: center;
  width: 118px;
  height: 118px;
  border-radius: 50%;
  background: conic-gradient(var(--color-kh-primary) 0 50%, #a9d2ff 50% 100%);
}
.donut span {
  display: grid;
  place-items: center;
  width: 82px;
  height: 82px;
  border-radius: 50%;
  background: #fff;
  font-size: 1.625rem;
  font-weight: 700;
}
.counts {
  display: grid;
  gap: 8px;
  font-size: 0.9375rem;
  font-weight: 700;
}
.counts .lab {
  color: var(--color-kh-primary);
}

@media (width >= 48rem) {
  .rep-grid {
    grid-template-columns: minmax(0, 1fr) 236px;
  }
}
@media (width < 48rem) {
  .rep-table tr {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    gap: 10px;
  }
  .rep-table .stack-title {
    grid-column: 1 / -1;
  }
}
</style>
