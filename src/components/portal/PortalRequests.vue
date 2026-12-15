<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { khTarget } from '@/data/khPages'
import { requestsPage as r, portalPath } from '@/data/khPortal'
import PortalIcon from './PortalIcon.vue'
import building from '@/assets/portal/khcc-building.jpg'

/** Figma 30 · طلباتي (65:1514). */
const { to } = useDoor()
const { tx } = useLocalized()
useTitle(() => tx(r.title))
</script>

<template>
  <div>
    <div class="pt-head">
      <h1 class="pt-title">{{ tx(r.title) }}</h1>
      <RouterLink :to="to(portalPath('requests/new'))" class="pt-btn pt-btn--solid">{{ tx(r.newRequest) }}</RouterLink>
    </div>

    <div class="stats">
      <ul class="stat-list">
        <li v-for="(stat, i) in r.stats" :key="stat.label.ar" class="pt-card stat" :class="{ lead: !i }">
          <PortalIcon :name="stat.icon" :size="22" />
          <span class="stat-label">{{ tx(stat.label) }}</span>
          <strong class="stat-value">{{ stat.value }}</strong>
        </li>
      </ul>
      <img class="stats-photo" :src="building" alt="" width="364" height="172" />
    </div>

    <section class="pt-card list">
      <ul class="cards-list">
        <li v-for="row in r.rows" :key="row.no">
          <RouterLink :to="to(portalPath(row.view))" class="mini">
            <span class="mini-copy"><strong>{{ tx(row.kind) }}</strong><span dir="ltr">{{ row.no }}</span></span>
            <span class="pt-badge">{{ tx(r.state) }}</span>
            <ArrowLeft class="kh-flip mini-arrow" :size="18" :aria-label="tx(r.details)" />
          </RouterLink>
        </li>
      </ul>
      <div class="pt-scroll table">
        <table class="pt-table">
          <thead><tr><th v-for="h in r.head" :key="h.ar" scope="col">{{ tx(h) }}</th></tr></thead>
          <tbody>
            <tr v-for="row in r.rows" :key="row.no">
              <td><span class="kind"><span class="pt-tile kind-icon"><PortalIcon :name="row.icon" :size="20" /></span>{{ tx(row.kind) }}</span></td>
              <td dir="ltr" class="no">{{ row.no }}</td>
              <td><span class="pt-badge">{{ tx(r.state) }}</span></td>
              <td><RouterLink :to="to(portalPath(row.view))" class="pt-link">{{ tx(r.details) }} <ArrowLeft class="kh-flip" :size="16" aria-hidden="true" /></RouterLink></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <RouterLink :to="to(khTarget('65:1539') ?? 'contact')" class="pt-link help">{{ tx(r.help) }} <ArrowLeft class="kh-flip" :size="16" aria-hidden="true" /></RouterLink>
  </div>
</template>

<style scoped>
.stats {
  display: none;
  gap: 16px;
  margin-block-end: 20px;
}
.stat-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.stat {
  display: grid;
  gap: 6px;
  padding: 16px 18px;
  color: var(--color-kh-primary);
}
.stat.lead {
  border-color: transparent;
  background: var(--pt-gradient);
  color: #fff;
}
.stat-label {
  color: var(--color-kh-ink);
  font-size: 0.9375rem;
  font-weight: 700;
}
.stat-value {
  color: var(--color-kh-ink);
  font-size: 1.75rem;
  line-height: 2.25rem;
}
.lead .stat-label,
.lead .stat-value {
  color: #fff;
}
.stats-photo {
  display: none;
  width: 100%;
  height: 100%;
  border-radius: var(--pt-radius);
  object-fit: cover;
}
.list {
  padding: 14px;
}
.kind {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--color-kh-ink);
  font-size: 1rem;
  font-weight: 700;
  white-space: nowrap;
}
.kind-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
}
.no {
  color: var(--color-kh-ink) !important;
  font-weight: 700;
  text-align: end;
}
.help {
  margin-block-start: 22px;
}

.table {
  display: none;
}
.mini {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 6px;
}
.mini-copy {
  display: grid;
  flex: 1;
  gap: 4px;
}
.mini-copy strong {
  color: var(--color-kh-ink);
  font-size: 1rem;
}
.mini-copy span {
  justify-self: start;
  color: var(--color-kh-body);
  font-size: 0.8125rem;
}
.mini-arrow {
  color: var(--color-kh-primary);
}
.mini:hover strong {
  color: var(--color-kh-primary);
}
@media (width >= 48rem) {
  .stats {
    display: grid;
  }
  .cards-list {
    display: none;
  }
  .table {
    display: block;
  }
  .stat-list {
    grid-template-columns: repeat(4, 1fr);
  }
}
@media (width >= 64rem) {
  .stats {
    grid-template-columns: minmax(0, 1fr) 364px;
  }
  .stats-photo {
    display: block;
    max-height: 172px;
  }
  .stat {
    min-height: 160px;
    align-content: space-between;
  }
}
</style>
