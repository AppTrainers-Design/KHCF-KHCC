<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft, ClipboardList, Download, FileText, Search } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { useToast } from '@/stores/useToast'
import { khTarget } from '@/data/khPages'
import { documents as d, portalPath } from '@/data/khPortal'

/** Figma 106 · وثائقي (127:8660): search and type filter over the demo files; upload and download are simulated. */
const { to } = useDoor()
const { tx } = useLocalized()
const toast = useToast()
useTitle(() => tx(d.title))
const query = ref('')
const type = ref('')
const rows = computed(() => d.rows.filter((row) =>
  (!type.value || row.type === type.value) &&
  (!query.value.trim() || `${row.name.ar} ${row.name.en}`.toLowerCase().includes(query.value.trim().toLowerCase()))))
const tag = ref('')
const searching = ref(false)
const groups = computed(() => d.groups
  .map((group) => ({ ...group, files: group.files.filter((file) =>
    (!tag.value || file.tag === tag.value) &&
    (!query.value.trim() || `${file.name.ar} ${file.name.en}`.toLowerCase().includes(query.value.trim().toLowerCase()))) }))
  .filter((group) => group.files.length))
</script>

<template>
  <div>
    <div class="pt-head">
      <div>
        <h1 class="pt-title">{{ tx(d.title) }}</h1>
        <p class="pt-lede narrow">{{ tx(d.lede) }}</p>
      </div>
    </div>

    <!-- phones and tablets: files grouped by request -->
    <div class="narrow by-request">
      <div class="pt-card filters">
        <span class="filters-label">{{ tx(d.filterLabel) }}</span>
        <button v-for="f in d.filters" :key="f.id" type="button" class="filter" :aria-pressed="tag === f.id" @click="tag = f.id">{{ tx(f.label) }}</button>
        <button type="button" class="filter" :aria-pressed="searching" @click="searching = !searching">{{ tx(d.searchChip) }}</button>
        <label v-if="searching" class="search filter-search">
          <Search :size="18" aria-hidden="true" />
          <input v-model="query" type="search" :placeholder="tx(d.search)" :aria-label="tx(d.search)" />
        </label>
      </div>

      <section v-for="group in groups" :key="group.no" class="pt-card group" :aria-label="`${tx(group.title)} ${group.no}`">
        <div class="group-head">
          <h2 class="pt-card-title">{{ tx(group.title) }}</h2>
          <RouterLink :to="to(portalPath(group.view))" class="pt-link group-no" dir="ltr"><ArrowLeft :size="16" aria-hidden="true" />{{ group.no }}</RouterLink>
        </div>
        <div class="group-cols" aria-hidden="true"><span v-for="h in d.groupHead" :key="h.ar">{{ tx(h) }}</span></div>
        <ul class="files">
          <li v-for="file in group.files" :key="file.name.ar" class="file">
            <span class="file-name"><span class="pt-tile" :class="file.tag === 'id' ? '' : 'pt-tile--lilac'"><component :is="file.tag === 'id' ? FileText : ClipboardList" :size="20" aria-hidden="true" /></span>{{ tx(file.name) }}</span>
            <span class="file-kind">{{ tx(file.kind) }}</span>
            <span class="file-fmt">PDF</span>
            <button type="button" class="file-view" @click="toast.show(tx(d.downloaded))">{{ tx(d.view) }}</button>
          </li>
        </ul>
      </section>
      <p v-if="!groups.length" class="pt-card empty">{{ tx(d.empty) }}</p>
    </div>

    <section class="pt-card docs wide">
      <div class="tools">
        <label class="search">
          <Search :size="18" aria-hidden="true" />
          <input v-model="query" type="search" :placeholder="tx(d.search)" :aria-label="tx(d.search)" />
        </label>
        <select v-model="type" class="type" :aria-label="tx(d.types)">
          <option value="">{{ tx(d.types) }}</option>
          <option value="PDF">PDF</option>
          <option value="JPG">JPG</option>
        </select>
        <button type="button" class="pt-btn pt-btn--solid upload" @click="toast.show(tx(d.uploaded))">{{ tx(d.upload) }}</button>
      </div>

      <div class="pt-scroll">
        <table class="pt-table">
          <thead><tr><th v-for="h in d.head" :key="h.ar" scope="col">{{ tx(h) }}</th></tr></thead>
          <tbody>
            <tr v-for="row in rows" :key="row.date">
              <td><span class="kind" :class="row.type.toLowerCase()">{{ row.type }}</span></td>
              <td class="name">{{ tx(row.name) }}</td>
              <td dir="ltr" class="num">{{ row.date }}</td>
              <td dir="ltr" class="num">{{ row.size }}</td>
              <td>
                <button type="button" class="get" :aria-label="`${tx(d.download)} ${tx(row.name)}`" @click="toast.show(tx(d.downloaded))"><Download :size="20" aria-hidden="true" /></button>
              </td>
            </tr>
            <tr v-if="!rows.length"><td colspan="5" class="empty">{{ tx(d.empty) }}</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <RouterLink :to="to(khTarget('65:1506') ?? '')" class="pt-link guide">{{ tx(d.guide) }} <ArrowLeft class="kh-flip" :size="16" aria-hidden="true" /></RouterLink>
  </div>
</template>

<style scoped>
.docs {
  display: grid;
  gap: 18px;
}
.tools {
  display: grid;
  gap: 10px;
}
.search {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 46px;
  padding-inline: 16px;
  border-radius: 10px;
  background: var(--color-kh-fog);
  color: var(--color-kh-muted);
}
.search input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  color: var(--color-kh-ink);
  font: inherit;
}
.search input:focus {
  outline: none;
}
.search:focus-within {
  outline: 2px solid var(--color-kh-primary);
  outline-offset: 2px;
}
.type {
  min-height: 46px;
  padding-inline: 16px;
  border: 0;
  border-radius: 10px;
  background: var(--color-kh-sky);
  color: var(--color-kh-primary);
  font: inherit;
  font-weight: 700;
}
.upload {
  min-height: 46px;
}
.kind {
  font-weight: 700;
}
.kind.pdf {
  color: #c62828;
}
.kind.jpg {
  color: var(--color-kh-violet);
}
.name {
  color: var(--color-kh-ink) !important;
  font-weight: 700;
}
.num {
  text-align: end;
}
.get {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  color: var(--color-kh-ink);
}
.get:hover {
  background: var(--color-kh-sky);
  color: var(--color-kh-primary);
}
.empty {
  text-align: center;
}
.guide {
  margin-block-start: 22px;
}

@media (width >= 48rem) {
  .docs {
    padding: 28px;
  }
  .tools {
    grid-template-columns: minmax(0, 1fr) 180px 180px;
  }
  .pt-table {
    font-size: 1rem;
  }
}
.wide {
  display: none;
}
.by-request {
  display: grid;
  gap: 16px;
}
.filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px;
}
.filters-label {
  display: none;
  color: var(--color-kh-ink);
  font-size: 0.875rem;
  font-weight: 700;
}
.filter {
  flex: 1 1 0;
  min-height: 40px;
  padding-inline: 14px;
  border: 0;
  border-radius: 12px;
  background: var(--color-kh-sky);
  color: var(--color-kh-primary);
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
}
.filter[aria-pressed='true'] {
  background: var(--color-kh-primary);
  color: #fff;
}
.filter-search {
  flex-basis: 100%;
}
.group {
  padding-block-end: 8px;
}
.group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-block-end: 8px;
}
.group-no {
  font-size: 0.8125rem;
}
.group-cols {
  display: none;
}
.file {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 14px;
  padding-block: 12px;
  border-block-start: 1px solid var(--pt-line);
}
.file-name {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--color-kh-ink);
  font-weight: 700;
}
.file-kind {
  display: none;
}
.file-fmt {
  color: #d23b3b;
  font-size: 0.75rem;
  font-weight: 700;
}
.file-view {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 26px;
  padding-inline: 10px;
  border: 0;
  border-radius: 99px;
  background: #e3f6ee;
  color: #1a8f63;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
}
.file-view::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
@media (width >= 48rem) {
  .filters-label {
    display: inline;
    padding-inline: 4px 8px;
  }
  .filter {
    flex: 0 1 110px;
  }
  .group-cols,
  .file {
    grid-template-columns: 1fr 160px 90px 70px;
  }
  .group-cols {
    display: grid;
    gap: 14px;
    padding: 10px 12px;
    border-radius: 10px;
    background: var(--color-kh-fog);
    color: var(--color-kh-ink);
    font-size: 0.8125rem;
    font-weight: 700;
  }
  .file {
    padding-inline: 12px;
  }
  .file-kind {
    display: block;
    color: var(--color-kh-ink);
    font-size: 0.875rem;
  }
}
@media (width >= 64rem) {
  .narrow,
  .by-request {
    display: none;
  }
  .wide {
    display: grid;
  }
}
</style>
