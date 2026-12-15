
<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { CalendarCheck } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { useDoctors } from '@/composables/useDoctors'
import { doctorById } from '@/data/doctors'
import { trials } from '@/data/trials'
import KhDoctorProfile from '@/components/kh/KhDoctorProfile.vue'
import { breastTeam } from '@/data/khDoctors'
import PageHero from '@/components/page/PageHero.vue'
import RelatedLinks from '@/components/page/RelatedLinks.vue'
import StonePlate from '@/components/stone/StonePlate.vue'
import ComingSoon from './ComingSoon.vue'

/**
 * A doctor's profile: who they are, what they focus on, when they hold clinics, the trials they
 * lead, and the way to an appointment through My KHCC. Every profile is a demo.
 */
const route = useRoute()
const { t, tx, isAr } = useLocalized()
const { to } = useDoor()
const { role, rank, languages, days, plate, specialtyName } = useDoctors()

const figmaDoctor = computed(() => breastTeam.find((doctor) => doctor.id === route.params.id))
const d = computed(() => doctorById(String(route.params.id)))
const led = computed(() => (d.value ? trials.filter((x) => x.lead === d.value!.id) : []))
useTitle(() => (figmaDoctor.value ? tx(figmaDoctor.value.name) : (d.value ? tx(d.value.name) : t('soon.title'))))

const lede = computed(() => (d.value ? { ar: role(d.value), en: role(d.value) } : undefined))
const bio = computed(() => {
  if (!d.value) return ''
  const focus = d.value.focus.map((f) => tx(f)).join(isAr.value ? ' و' : ' and ')
  return t(d.value.f ? 'doctors.bioF' : 'doctors.bio', { rank: rank(d.value), focus, specialty: specialtyName(d.value.specialty) })
})
</script>

<template>
  <KhDoctorProfile v-if="figmaDoctor" :doctor="figmaDoctor" />
  <ComingSoon v-else-if="!d" />
  <template v-else>
    <PageHero :title="d.name" :lede="lede">
      <p class="demo">{{ t('doctors.demo') }}</p>
      <template #side>
        <div class="stone stone--sun book">
          <CalendarCheck :size="28" aria-hidden="true" class="text-brand-700" />
          <h2 class="mt-2 text-[1.25rem] font-bold">{{ t('doctors.book') }}</h2>
          <p class="mt-1 text-[14.5px] leading-6 text-ink-700">
            {{ d.newPatients ? t('doctors.bookText') : t('doctors.bookReferral') }}
          </p>
          <RouterLink :to="to('khcc/patients/portal')" class="btn btn-sun mt-4">{{ t('doctors.bookCta') }}</RouterLink>
        </div>
      </template>
    </PageHero>

    <section class="container-page body">
      <div class="courses">
        <article class="stone stone--pale profile">
          <h2 class="text-[1.45rem] font-bold">{{ t('doctors.about') }}</h2>
          <p class="mt-3 text-[16.5px] leading-8 text-ink-700">{{ bio }}</p>

          <h2 class="mt-8 text-[1.45rem] font-bold">{{ t('doctors.focus') }}</h2>
          <ul class="points">
            <li v-for="(f, i) in d.focus" :key="i">{{ tx(f) }}</li>
          </ul>

          <dl class="facts">
            <div>
              <dt class="engraved">{{ t('doctors.languages') }}</dt>
              <dd>{{ languages(d) }}</dd>
            </div>
            <div>
              <dt class="engraved">{{ t('doctors.clinics') }}</dt>
              <dd>{{ days(d) }}</dd>
            </div>
          </dl>

          <template v-if="led.length">
            <h2 class="mt-8 text-[1.45rem] font-bold">{{ t(d.f ? 'doctors.trialsF' : 'doctors.trials') }}</h2>
            <ul class="points">
              <li v-for="x in led" :key="x.id">
                <RouterLink :to="to(`khcc/trials?q=${x.id}`)" class="link">{{ tx(x.title) }}</RouterLink>
              </li>
            </ul>
          </template>
          <StonePlate :plate="plate(d)" />
        </article>
        <aside class="aside">
          <RelatedLinks :paths="[`khcc/services/${d.specialty}`, 'khcc/doctors', 'khcc/patients/first-visit', 'khcc/international']" />
        </aside>
      </div>
    </section>
  </template>
</template>

<style scoped>
.demo {
  display: inline-block;
  margin-top: 14px;
  padding: 4px 10px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--color-kh-primary);
  background: var(--color-kh-sky);
  border-radius: 999px;
}
.book {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  height: 100%;
  padding: 24px;
}
.body {
  margin-top: clamp(32px, 5vw, 56px);
}
.courses {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 10px;
}
.profile,
.aside {
  grid-column: 1 / -1;
}
@container flow (width >= 64rem) {
  .profile {
    grid-column: span 8;
  }
  .aside {
    grid-column: span 4;
  }
}
.profile {
  display: flex;
  flex-direction: column;
  padding: clamp(24px, 3.4vw, 44px) clamp(24px, 3.4vw, 44px) 16px;
}
.profile p {
  max-width: 66ch;
}
.points {
  margin-top: 12px;
  max-width: 62ch;
  border-top: 1px solid var(--color-stone-300);
}
.points li {
  padding: 11px 0;
  border-bottom: 1px solid var(--color-stone-300);
  font-weight: 600;
}
.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  gap: 16px;
  margin-top: 24px;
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
