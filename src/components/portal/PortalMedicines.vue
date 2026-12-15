<script setup lang="ts">
import { computed, ref } from 'vue'
import { Pill } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { medicines as m, portalPath } from '@/data/khPortal'

/** Figma 110 · أدويتي (138:11004): prescriptions by state, and a simulated reminder. */
const { to } = useDoor()
const { tx, l } = useLocalized()
useTitle(() => tx(m.title))
const tab = ref('all')
const time = ref(m.times[0])
const reminder = ref(false)
const rows = computed(() => m.rows.filter((row) => tab.value === 'all' || row.state === tab.value))
</script>

<template>
  <div>
    <div class="pt-head">
      <div>
        <h1 class="pt-title"><Pill :size="26" aria-hidden="true" />{{ tx(m.title) }}</h1>
        <p class="pt-lede pt-pre">{{ tx(m.lede) }}</p>
      </div>
    </div>

    <div class="pt-tabs med-tabs" role="tablist" :aria-label="l('حالة الوصفة', 'Prescription state')">
      <button v-for="item in m.tabs" :key="item.key" type="button" role="tab" class="pt-tab" :aria-selected="tab === item.key" aria-controls="med-panel" @click="tab = item.key">{{ tx(item.label) }}</button>
    </div>

    <div class="med-grid">
      <section id="med-panel" class="pt-card" role="tabpanel">
        <div class="pt-scroll">
          <table class="pt-table pt-table--stack">
            <thead><tr><th v-for="h in m.head" :key="h.ar" scope="col">{{ tx(h) }}</th></tr></thead>
            <tbody>
              <tr v-for="row in rows" :key="row.name.ar">
                <td class="stack-title"><span class="med-name"><Pill :size="20" aria-hidden="true" />{{ tx(row.name) }}</span></td>
                <td :data-label="tx(m.head[1])"><span class="med-state" :class="row.state">{{ tx(row.stateLabel) }}</span></td>
                <td class="med-strong" :data-label="tx(m.head[2])">{{ tx(row.date) }}</td>
                <td class="med-strong" :data-label="tx(m.head[3])">{{ tx(row.by) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="med-note">{{ tx(m.note) }}</p>
        <RouterLink :to="to(portalPath('team'))" class="pt-btn pt-btn--solid med-team">{{ tx(m.team) }}</RouterLink>
      </section>

      <aside class="pt-card remind" aria-labelledby="med-remind">
        <h2 id="med-remind" class="pt-card-title">{{ tx(m.reminders) }}</h2>
        <p class="remind-for">{{ tx(m.reminderFor) }}</p>
        <div class="remind-box">
          <p class="remind-head"><span>{{ tx(m.alarm) }}</span><strong>{{ time }}</strong></p>
          <div class="remind-times" role="radiogroup" :aria-label="tx(m.alarm)">
            <button v-for="item in m.times" :key="item" type="button" role="radio" :aria-checked="time === item" @click="time = item">{{ item }}</button>
          </div>
        </div>
        <label class="remind-toggle">
          <span>{{ tx(m.enable) }}</span>
          <input v-model="reminder" type="checkbox" role="switch" />
          <span class="switch" aria-hidden="true" />
        </label>
        <p class="remind-sim">{{ tx(m.simulated) }}</p>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.med-tabs {
  margin-block-end: 16px;
}
.med-grid {
  display: grid;
  gap: 16px;
  align-items: start;
}
.med-name {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--color-kh-ink);
  font-size: 1rem;
  font-weight: 700;
  white-space: nowrap;
}
.med-name svg {
  color: var(--color-kh-primary);
}
.med-state {
  font-weight: 700;
}
.med-state.current {
  color: var(--color-kh-teal);
}
.med-state.past {
  color: var(--color-kh-muted);
}
.med-strong {
  color: var(--color-kh-ink) !important;
  font-weight: 700;
  white-space: nowrap;
}
.med-note {
  margin-block-start: 14px;
  color: var(--color-kh-body);
  font-size: 0.875rem;
}
.med-team {
  display: flex;
  width: fit-content;
  min-width: 150px;
  margin-block-start: 16px;
  margin-inline-start: auto;
}
.remind {
  display: grid;
  gap: 12px;
}
.remind-for {
  font-size: 0.9375rem;
  font-weight: 700;
}
.remind-box {
  display: grid;
  gap: 12px;
  padding: 14px;
  border-radius: 12px;
  background: var(--color-kh-fog);
}
.remind-head {
  display: flex;
  justify-content: space-between;
  font-size: 0.875rem;
  font-weight: 700;
}
.remind-head strong {
  color: var(--color-kh-primary);
  font-size: 1rem;
}
.remind-times {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.remind-times button {
  min-height: 38px;
  border-radius: 10px;
  background: var(--color-kh-sky);
  color: var(--color-kh-ink);
  font-size: 0.875rem;
  font-weight: 700;
}
.remind-times button[aria-checked='true'] {
  background: var(--color-kh-primary);
  color: #fff;
}
.remind-toggle {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-radius: 12px;
  background: var(--color-kh-fog);
  font-size: 0.875rem;
  font-weight: 700;
  cursor: pointer;
}
.remind-toggle input {
  position: absolute;
  opacity: 0;
  inset: 0;
  cursor: pointer;
}
.switch {
  position: relative;
  width: 44px;
  height: 24px;
  border-radius: 99px;
  background: #b8c4d4;
  transition: background-color 0.2s ease;
}
.switch::after {
  content: '';
  position: absolute;
  top: 3px;
  inset-inline-start: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  transition: inset-inline-start 0.2s ease;
}
.remind-toggle input:checked + .switch {
  background: var(--color-kh-primary);
}
.remind-toggle input:checked + .switch::after {
  inset-inline-start: 23px;
}
.remind-toggle input:focus-visible + .switch {
  outline: 2px solid var(--color-kh-primary);
  outline-offset: 2px;
}
.remind-sim {
  color: var(--color-kh-body);
  font-size: 0.8125rem;
  font-weight: 700;
}

@media (width >= 64rem) {
  .med-grid {
    grid-template-columns: minmax(0, 1fr) 286px;
  }
}
</style>
