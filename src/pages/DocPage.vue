
<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import type { DocAction } from '@/data/docs'
import { publicDoc } from '@/data/publicContent'
import { doctors } from '@/data/doctors'
import PageHero from '@/components/page/PageHero.vue'
import DocSections from '@/components/page/DocSections.vue'
import RelatedLinks from '@/components/page/RelatedLinks.vue'
import ReviewNote from '@/components/page/ReviewNote.vue'
import EnquiryForm from '@/components/page/EnquiryForm.vue'
import DoctorCard from '@/components/page/DoctorCard.vue'
import CourseBlock from '@/components/stone/CourseBlock.vue'
import PhotoBlock from '@/components/stone/PhotoBlock.vue'
import StonePlate from '@/components/stone/StonePlate.vue'
import KhInnerPage from '@/components/kh/KhInnerPage.vue'
import { khPage } from '@/data/khPages'
import ComingSoon from './ComingSoon.vue'

/**
 * Every CMS page of both doors, resolved from its path: an index laid as a course of blocks,
 * or a page with its body, its aside and, where a team works from it, a request form.
 * Paths with no page yet fall through to the honest "being built" plaque.
 */
const route = useRoute()
const { t, tx, num, isAr } = useLocalized()
const { to } = useDoor()

const path = computed(() => route.path.replace(/^\/(ar|en)\/(?:app\/)?/, '').replace(/\/$/, ''))
// A page rebuilt from the Figma template takes the path over from the older content.
const kh = computed(() => khPage(path.value))
const page = computed(() => (kh.value ? undefined : publicDoc(path.value)))
const doc = computed(() => (page.value?.kind === 'doc' ? page.value : undefined))
const index = computed(() => (page.value?.kind === 'index' ? page.value : undefined))
const team = computed(() => (doc.value?.team ? doctors.filter((d) => d.specialty === doc.value!.team) : []))

useTitle(() => (kh.value ? '' : page.value ? tx(page.value.title) : t('soon.title')))
watchEffect(() => {
  if (kh.value) return
  const description = page.value?.lede
  if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', tx(description))
})

/** Index courses alternate wide and narrow blocks; a last block on its own takes the whole course. */
function span(i: number, n: number) {
  if (i === n - 1 && n % 2 === 1) return 'col-span-12'
  const wide = i % 4 === 0 || i % 4 === 3
  return `col-span-12 sm:col-span-6 ${wide ? 'lg:col-span-7' : 'lg:col-span-5'}`
}
const btn = (a: DocAction) => ({ sun: 'btn btn-sun', ink: 'btn btn-ink', line: 'btn btn-line' })[a.tone]
const arrow = () => (isAr.value ? ArrowLeft : ArrowRight)
const formKey = computed(() => `f-${path.value.replace(/\W+/g, '-')}`)
</script>

<template>
  <KhInnerPage v-if="kh" :key="kh.id" :page="kh" />
  <ComingSoon v-else-if="!page" />

  <!-- An index: the section's pages as one course of blocks -->
  <template v-else-if="index">
    <PageHero :title="index.title" :lede="index.lede" />
    <section class="container-page body" :aria-label="tx(index.title)">
      <dl v-if="index.figures" class="stone figures">
        <div v-for="(f, i) in index.figures" :key="i">
          <dt class="text-[15px] font-semibold text-ink-700">{{ tx(f.label) }}</dt>
          <dd class="font-display carved numeral">{{ f.value }}</dd>
        </div>
      </dl>
      <div class="courses">
        <CourseBlock
          v-for="(b, i) in index.blocks"
          :key="b.id"
          :block="b"
          :alt="i % 3 === 1"
          :class="span(i, index.blocks.length)"
        />
      </div>
    </section>
  </template>

  <!-- A page: body and aside -->
  <template v-else-if="doc">
    <PageHero :title="doc.title" :lede="doc.lede" :tone="doc.tone">
      <template v-if="doc.photo" #side>
        <PhotoBlock :photo="doc.photo" sizes="(width < 64rem) 100vw, 400px" eager class="hero-photo" />
      </template>
    </PageHero>

    <section class="container-page body">
      <div class="courses">
        <div class="main">
          <DocSections v-if="doc.sections.length" :sections="doc.sections" />
          <EnquiryForm v-if="doc.form" :key="formKey" :form="doc.form" :id-prefix="formKey" />
        </div>
        <aside class="aside">
          <div v-if="doc.actions" class="stone stone--alt act">
            <RouterLink v-for="a in doc.actions" :key="a.path" :to="to(a.path)" :class="btn(a)">{{ tx(a.label) }}</RouterLink>
          </div>
          <ReviewNote v-if="doc.review" :review="doc.review" />
          <RelatedLinks v-if="doc.related" :paths="doc.related" />
          <div class="stone stone--alt plate-block">
            <StonePlate :plate="doc.plate" />
          </div>
        </aside>
      </div>
    </section>

    <section v-if="team.length" class="container-page body" aria-labelledby="team-title">
      <div class="team-head">
        <h2 id="team-title" class="font-display carved text-[clamp(1.8rem,3vw,2.4rem)] font-bold">{{ t('page.team') }}</h2>
        <RouterLink :to="to(`khcc/doctors?specialty=${doc.team}`)" class="link inline-flex min-h-11 items-center gap-1.5">
          {{ t('page.teamAll') }}
          <component :is="arrow()" :size="16" aria-hidden="true" />
        </RouterLink>
      </div>
      <div class="courses">
        <DoctorCard v-for="(d, i) in team" :key="d.id" :doctor="d" :alt="i % 2 === 1" class="col-span-12 sm:col-span-6 lg:col-span-4" />
      </div>
      <p class="mt-3 text-[14px] text-ink-700">{{ t('doctors.demoNote') }}</p>
    </section>
  </template>
</template>

<style scoped>
.body {
  margin-top: clamp(32px, 5vw, 56px);
}
.courses {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 10px;
}
.main {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.aside {
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
@container flow (width >= 64rem) {
  .main {
    grid-column: span 8;
  }
  .aside {
    grid-column: span 4;
  }
}
.act {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 20px;
}
.hero-photo {
  height: 100%;
  min-height: 220px;
}
.plate-block {
  padding: 0 22px 14px;
}
.figures {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-bottom: 10px;
  padding: 22px clamp(20px, 3vw, 36px);
}
.figures > div {
  display: flex;
  flex-direction: column-reverse;
  gap: 4px;
}
.figures > div + div {
  padding-inline-start: 22px;
  border-inline-start: 1px solid var(--color-stone-400);
}
.numeral {
  font-size: clamp(2.6rem, 5vw, 3.6rem);
  font-weight: 700;
  line-height: 1;
}
.team-head {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 8px 20px;
  margin-bottom: 14px;
}
</style>
