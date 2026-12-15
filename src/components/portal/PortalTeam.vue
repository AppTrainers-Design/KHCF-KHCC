<script setup lang="ts">
import { ArrowLeft, Users } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { khTarget } from '@/data/khPages'
import { doctors, team, portalPath } from '@/data/khPortal'
import { DOCTOR_PHOTOS } from './photos'

/** Figma 111 · فريق الرعاية (138:11457). */
const { to } = useDoor()
const { tx } = useLocalized()
useTitle(() => tx(team.title))
const site = (frame: string) => to(khTarget(frame) ?? '')
</script>

<template>
  <div>
    <div class="pt-head">
      <div>
        <h1 class="pt-title"><Users :size="26" aria-hidden="true" />{{ tx(team.title) }}</h1>
        <p class="pt-lede pt-pre">{{ tx(team.lede) }}</p>
      </div>
    </div>

    <div class="team-grid">
      <section class="intro" aria-labelledby="team-intro">
        <h2 id="team-intro" class="intro-title">{{ tx(team.intro) }}</h2>
        <p class="intro-count">{{ tx(team.count) }}</p>
        <p class="intro-hint">{{ tx(team.hint) }}</p>
        <RouterLink :to="to(portalPath('appointments'))" class="pt-btn pt-btn--solid">{{ tx(team.appointments) }}</RouterLink>
      </section>
      <ul class="people">
        <li v-for="person in doctors" :key="person.id" class="pt-card person">
          <img :src="DOCTOR_PHOTOS[person.id]" alt="" width="135" height="135" />
          <h2 class="person-name"><RouterLink :to="site(person.to)">{{ tx(person.name) }}</RouterLink></h2>
          <p class="person-role">{{ tx(person.specialty) }}</p>
          <span class="person-link" aria-hidden="true">{{ tx(team.profile) }}</span>
        </li>
      </ul>
    </div>

    <RouterLink :to="site('65:1539')" class="pt-link contact">{{ tx(team.contact) }} <ArrowLeft class="kh-flip" :size="16" aria-hidden="true" /></RouterLink>
  </div>
</template>

<style scoped>
.team-grid {
  display: grid;
  gap: 16px;
}
.intro {
  display: grid;
  align-content: center;
  gap: 12px;
  padding: 24px;
  border-radius: var(--pt-radius);
  background: var(--color-kh-sky);
}
.intro-title {
  font-size: 1.25rem;
  font-weight: 700;
}
.intro-count,
.intro-hint {
  font-size: 0.875rem;
  font-weight: 700;
}
.intro-hint {
  color: var(--color-kh-body);
}
.intro .pt-btn {
  margin-block-start: 6px;
}
.people {
  display: grid;
  gap: 16px;
}
.person {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 8px;
  text-align: center;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}
.person:hover {
  box-shadow: 0 12px 28px rgb(16 41 70 / 0.1);
  transform: translateY(-2px);
}
.person:focus-within {
  outline: 2px solid var(--color-kh-primary);
  outline-offset: 2px;
}
.person img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
}
.person-name {
  margin-block-start: 6px;
  font-size: 1.25rem;
  font-weight: 700;
}
/* the whole card opens the doctor's profile */
.person-name a::after {
  content: '';
  position: absolute;
  inset: 0;
}
.person-name a:focus-visible {
  outline: none;
}
.person-role {
  color: var(--color-kh-body);
  font-size: 0.875rem;
  font-weight: 700;
}
.person-link {
  margin-block-start: 6px;
  padding: 6px 16px;
  border-radius: 99px;
  background: var(--color-kh-sky);
  color: var(--color-kh-primary);
  font-size: 0.875rem;
  font-weight: 700;
}
.contact {
  margin-block-start: 22px;
}

@media (width >= 48rem) {
  .people {
    grid-template-columns: repeat(3, 1fr);
  }
}
@media (width >= 64rem) {
  .team-grid {
    grid-template-columns: 1fr 3fr;
    gap: 16px;
  }
  .person img {
    width: 135px;
    height: 135px;
  }
}
/* 834 and 390 frames: no intro panel; phones show each doctor as a row with the photo beside the name */
@media (width < 64rem) {
  .intro {
    display: none;
  }
}
@media (width < 48rem) {
  .people {
    display: flex;
    flex-direction: column-reverse;
  }
  .person {
    grid-template-columns: auto 1fr;
    grid-template-rows: auto auto auto;
    justify-items: start;
    column-gap: 16px;
    row-gap: 6px;
    text-align: start;
  }
  .person img {
    grid-row: 1 / span 3;
    align-self: center;
    width: 86px;
    height: 86px;
  }
  .person-name {
    margin: 0;
    font-size: 1.0625rem;
  }
}
@media (width >= 48rem) and (width < 64rem) {
  .people {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
