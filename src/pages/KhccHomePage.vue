<script setup lang="ts">
import { patients, patientsPlaque, research, researchPlaque, services, servicesPlaque } from '@/data/home'
import DoorsHero from '@/components/home/DoorsHero.vue'
import SectionPlaque from '@/components/stone/SectionPlaque.vue'
import CourseBlock from '@/components/stone/CourseBlock.vue'
import PhotoBlock from '@/components/stone/PhotoBlock.vue'

/** khcc.jo: the Center's door, laid from the same courses as the Foundation's. */
const [adult, pediatric, bmt, surgery, radiation] = services
const [firstVisit, international, support] = patients
const [groups, trials, academy] = research
</script>

<template>
  <DoorsHero current="khcc" />

  <!-- Clinical services -->
  <section class="container-page course-section" aria-labelledby="sec-services">
    <div class="courses">
      <SectionPlaque :plaque="servicesPlaque" heading-id="sec-services" class="col-span-12 lg:col-span-7" />
      <PhotoBlock
        photo="khccFacade"
        sizes="(width < 64rem) 100vw, 500px"
        position="center 40%"
        class="col-span-12 lg:col-span-5 lg:row-span-2 photo"
      />
      <CourseBlock :block="adult" class="col-span-12 sm:col-span-6 lg:col-span-4" />
      <CourseBlock :block="pediatric" alt class="col-span-12 sm:col-span-6 lg:col-span-3" />
      <CourseBlock :block="bmt" alt class="col-span-12 sm:col-span-6 lg:col-span-3" />
      <CourseBlock :block="surgery" class="col-span-12 sm:col-span-6 lg:col-span-5" />
      <CourseBlock :block="radiation" alt class="col-span-12 lg:col-span-4" />
    </div>
  </section>

  <!-- Patients and visitors -->
  <section class="container-page course-section" aria-labelledby="sec-patients">
    <div class="courses">
      <SectionPlaque :plaque="patientsPlaque" heading-id="sec-patients" class="col-span-12 lg:col-span-5" />
      <CourseBlock :block="international" class="col-span-12 lg:col-span-7" />
      <CourseBlock :block="firstVisit" alt class="col-span-12 sm:col-span-6 lg:col-span-7" />
      <CourseBlock :block="support" class="col-span-12 sm:col-span-6 lg:col-span-5" />
    </div>
  </section>

  <!-- Research and education -->
  <section class="container-page course-section" aria-labelledby="sec-research">
    <div class="courses">
      <SectionPlaque :plaque="researchPlaque" heading-id="sec-research" wide class="col-span-12" />
      <CourseBlock :block="groups" class="col-span-12 sm:col-span-6 lg:col-span-5" />
      <CourseBlock :block="trials" alt class="col-span-12 sm:col-span-6 lg:col-span-4" />
      <CourseBlock :block="academy" class="col-span-12 lg:col-span-3" />
    </div>
  </section>
</template>

<style scoped>
.course-section {
  margin-top: clamp(48px, 7vw, 88px);
}
.courses {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 10px;
}
.photo {
  min-height: 300px;
}
@media (width < 64rem) {
  .photo {
    min-height: 0;
    aspect-ratio: 16 / 9;
  }
}
</style>
