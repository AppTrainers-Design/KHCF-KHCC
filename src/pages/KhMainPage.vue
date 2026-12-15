<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { ArrowDown, ArrowLeft, Award, Play } from 'lucide-vue-next'
import { useRoute } from 'vue-router'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { publicDoc } from '@/data/publicContent'
import { mainPages } from '@/data/khMainPages'
import KhBreadcrumbs from '@/components/kh/KhBreadcrumbs.vue'
import KhMainHero from '@/components/kh/KhMainHero.vue'
import KhBrowseCards from '@/components/kh/KhBrowseCards.vue'
import KhDoctorTiles from '@/components/kh/KhDoctorTiles.vue'
import KhPageSteps from '@/components/kh/KhPageSteps.vue'
import KhPageFaq from '@/components/kh/KhPageFaq.vue'
import KhPageBanner from '@/components/kh/KhPageBanner.vue'
import EnquiryForm from '@/components/page/EnquiryForm.vue'
import HomeApp from '@/components/home/HomeApp.vue'

const route = useRoute()
const { to } = useDoor()
const { l, tx } = useLocalized()
const page = computed(() => mainPages[String(route.meta.khPath)])
const international = publicDoc('khcc/international')
const form = international?.kind === 'doc' ? international.form : undefined
const showEnquiry = ref(false)
const tone = computed(() => {
  if (route.meta.khPath === 'khcc/research') return 'dark'
  if (route.meta.khPath === 'jbcp') return 'pink'
  if (route.meta.khPath === 'khcc') return 'center'
  return undefined
})
useTitle(() => page.value && tx(page.value.title))

async function jump(path: string) {
  if (path === '#international-request') {
    showEnquiry.value = true
    await nextTick()
  }
  document.getElementById(path.slice(1))?.focus()
}
</script>

<template>
  <div v-if="page" class="kh kh-main-page">
    <KhBreadcrumbs :current="page.title" :parents="page.crumbs" />
    <div id="page-intro" tabindex="-1">
      <KhMainHero v-if="page.photo" :title="page.heading ?? page.title" :accent="page.accent" :lede="page.lede" :badge="page.badge ?? page.title" :photo="page.photo" :shortcuts="page.shortcuts" :tone="tone">
        <template #actions>
          <template v-for="(item, index) in page.actions" :key="item.path">
            <button v-if="item.path.startsWith('#')" type="button" class="kh-btn" :class="index ? 'kh-outline' : 'kh-btn--primary'" @click="jump(item.path)">
              {{ tx(item.label) }} <ArrowDown :size="18" aria-hidden="true" />
            </button>
            <RouterLink v-else :to="to(item.path)" class="kh-btn" :class="index ? 'kh-outline' : 'kh-btn--primary'">
              {{ tx(item.label) }} <ArrowLeft class="kh-flip" :size="18" aria-hidden="true" />
            </RouterLink>
          </template>
        </template>
      </KhMainHero>
      <header v-else class="kh-title-band">
        <div class="kh-main-container">
          <h1>{{ tx(page.title) }}</h1>
          <p>{{ tx(page.lede) }}</p>
        </div>
      </header>
    </div>
    <template v-for="(section, index) in page.sections" :key="route.meta.khPath + ':' + index">
      <KhBrowseCards v-if="section.kind === 'cards'" :section="section" />
      <KhPageSteps v-else-if="section.kind === 'steps'" v-bind="section" />
      <KhPageFaq v-else-if="section.kind === 'faq'" :questions="section.items" />
      <div v-else-if="section.kind === 'banner'" :id="section.id" tabindex="-1">
        <KhPageBanner :title="section.title" :caption="section.caption" :action="section.action.label" :path="section.action.path" />
      </div>
      <section v-else-if="section.kind === 'split'" :id="section.id" class="split-band" :class="{ dark: section.dark, 'story-band': section.imageLink }" tabindex="-1">
        <div class="kh-main-container split">
          <RouterLink v-if="section.imageLink" class="story-image" :to="to(section.imageLink)" :aria-label="tx(section.title)">
            <img :src="section.image" alt="" loading="lazy" /><span><Play :size="24" aria-hidden="true" /></span>
          </RouterLink>
          <img v-else :src="section.image" alt="" loading="lazy" />
          <div class="split-copy">
            <p v-if="section.badge" class="kh-tag">{{ tx(section.badge) }}</p>
            <h2 class="kh-title">{{ tx(section.title) }}</h2>
            <p v-if="section.caption">{{ tx(section.caption) }}</p>
            <div v-if="section.actions.length" class="split-actions">
              <RouterLink v-for="item in section.actions" :key="item.path" :to="to(item.path)" class="kh-btn kh-btn--primary">
                {{ tx(item.label) }}<ArrowLeft class="kh-flip" :size="18" aria-hidden="true" />
              </RouterLink>
            </div>
          </div>
        </div>
      </section>
      <div v-else-if="section.kind === 'team'" :id="section.id" :class="{ fog: section.fog }" tabindex="-1">
        <KhDoctorTiles :title="section.title" :link="section.link" />
      </div>
      <nav v-else-if="section.kind === 'tabs'" class="tabs" :aria-label="tx(page.title)">
        <button v-for="item in section.items" :key="item.path" type="button" @click="jump(item.path)">{{ tx(item.label) }}</button>
      </nav>
      <HomeApp v-else-if="section.kind === 'app'" />
      <section v-else-if="section.kind === 'enquiry' && form" v-show="showEnquiry" id="international-request" class="kh-main-container enquiry" tabindex="-1">
        <EnquiryForm :form="form" id-prefix="international-enquiry" />
      </section>
      <section v-else-if="section.kind === 'awards'" class="fog">
        <div class="kh-main-container awards">
          <div class="awards-top">
            <h2 class="kh-title">{{ l('اعتمادات المركز', 'Center accreditations') }}</h2>
            <RouterLink :to="to('about')">{{ l('جميع الجوائز والاعتمادات', 'All awards and accreditations') }}</RouterLink>
          </div>
          <ul>
            <li><Award :size="30" /><strong>JCI</strong><span>{{ l('جودة الرعاية الصحية', 'Quality of healthcare') }}</span></li>
            <li><Award :size="30" /><strong>MAGNET</strong><span>{{ l('التميّز في التمريض', 'Nursing excellence') }}</span></li>
            <li><Award :size="30" /><strong>AAHRPP</strong><span>{{ l('حماية المشاركين في الأبحاث', 'Protection of research participants') }}</span></li>
          </ul>
        </div>
      </section>
    </template>
  </div>
</template>

<style scoped>
.kh-main-page { background: #fff; }
.fog, .split-band { background: var(--color-kh-fog); }
.kh-btn { padding-inline: 18px; white-space: normal; }
.split { display: grid; gap: 24px; align-items: center; padding-block: 46px; }
.split img { width: 100%; max-height: 380px; object-fit: cover; border-radius: var(--radius-kh-20); }
.split-copy { display: grid; justify-items: start; gap: 12px; }
.split-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.story-band { background: #fff; }
.story-image { display: block; position: relative; }
.story-image span { display: grid; place-items: center; position: absolute; inset: 50% auto auto 50%; transform: translate(-50%, -50%); width: 54px; height: 54px; border: 1px solid #fff; border-radius: 50%; color: #fff; background: rgb(10 31 65 / 0.5); }
.dark { color: #fff; background: #06224c; }
.dark .kh-title { color: #fff; }
.dark .split-actions { flex-direction: column; align-items: start; }
.dark .split-actions .kh-btn { min-width: 200px; background: transparent; border: 1px solid #fff; }
.awards, .enquiry { padding-block: 42px; }
.awards-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-block-end: 24px; }
.awards-top a { font-weight: 700; color: var(--color-kh-primary); }
.awards ul { display: grid; gap: 16px; }
.awards li { display: grid; justify-items: center; gap: 10px; text-align: center; padding: 22px; border-radius: var(--radius-kh-16); background: #fff; border: 1px solid var(--color-kh-line); }
.awards li svg { color: var(--color-kh-primary); }
.tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 24px; padding: 12px; border-bottom: 1px solid var(--color-kh-line); }
.tabs button { min-height: 44px; padding-inline: 12px; color: var(--color-kh-primary); font-weight: 700; }
[tabindex="-1"] { scroll-margin-block-start: 115px; }
@media (width >= 48rem) {
  .split { grid-template-columns: 1fr 1fr; gap: 42px; }
  .split img { grid-column: 2; grid-row: 1; }
  .split-copy { grid-column: 1; grid-row: 1; }
  .story-image { grid-column: 1; grid-row: 1; }
  .story-band .split-copy { grid-column: 2; }
  .awards ul { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (width >= 64rem) {
  .split-band.dark { position: relative; overflow: hidden; }
  .dark .split { min-height: 322px; }
  .dark img { position: absolute; inset-block: 0; inset-inline-end: 0; width: 50%; height: 100%; max-height: none; border-radius: 0; mask-image: linear-gradient(to left, transparent, #000 44%); }
  .dark:dir(ltr) img { mask-image: linear-gradient(to right, transparent, #000 44%); }
}
</style>
