<script setup lang="ts">
import { ArrowLeft } from 'lucide-vue-next'
import { useLocalized, type L10n } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import type { MainAction } from '@/data/khMainPages'
import { breastTeam } from '@/data/khDoctors'

withDefaults(defineProps<{ title?: L10n; link?: MainAction; doctors?: typeof breastTeam }>(), { doctors: () => breastTeam })
const { l, tx } = useLocalized()
const { to } = useDoor()
</script>

<template>
  <section class="kh-main-container tiles">
    <div v-if="title" class="heading">
      <h2 class="kh-title">{{ tx(title) }}</h2>
      <RouterLink v-if="link" :to="to(link.path)">{{ tx(link.label) }} <ArrowLeft class="kh-flip" :size="20" aria-hidden="true" /></RouterLink>
    </div>
    <div class="doctor-grid">
      <RouterLink v-for="doctor in doctors" :key="doctor.id" :to="to('khcc/doctors/' + doctor.id)" class="doctor-tile">
        <img :src="doctor.photo" alt="" width="414" height="414" loading="lazy" />
        <div>
          <h3>{{ tx(doctor.name) }}</h3>
          <p>{{ tx(doctor.role) }}</p>
          <p class="focus">{{ tx(doctor.focus) }}</p>
          <span class="doctor-action">{{ l('عرض الملف', 'View profile') }} <span class="kh-circle"><ArrowLeft class="kh-flip" :size="20" aria-hidden="true" /></span></span>
        </div>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.tiles { padding-block: 40px 46px; }
.heading { display: flex; align-items: center; flex-wrap: wrap; justify-content: space-between; gap: 12px; margin-block-end: 26px; }
.heading a { display: inline-flex; align-items: center; gap: 8px; color: var(--color-kh-primary); font-weight: 700; }
.doctor-grid { display: grid; gap: 20px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.doctor-tile { display: flex; flex-direction: column; overflow: hidden; min-width: 0; color: var(--color-kh-body); background: #fff; border: 1px solid var(--color-kh-line); border-radius: var(--radius-kh-16); box-shadow: var(--shadow-kh-lift); }
.doctor-tile img { width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; }
.doctor-tile > div { display: grid; align-content: start; gap: 5px; padding: clamp(11px, 1.6vw, 24px); }
.doctor-tile h3 { font-weight: 800; color: var(--color-kh-ink); font-size: var(--text-kh-emphasis); }
.focus { font-size: var(--text-kh-small); }
.doctor-action { display: flex; justify-content: space-between; align-items: center; gap: 6px; margin-block-start: 8px; color: var(--color-kh-primary); font-weight: 700; }
.doctor-action .kh-circle { width: 32px; height: 32px; flex: none; }
@media (width >= 64rem) { .doctor-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 24px; } }
</style>
