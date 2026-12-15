<script setup lang="ts">
import { ref } from 'vue'
import { ArrowDown, ArrowLeft, HandHeart, Heart, Ribbon, ShieldCheck, Users2 } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { campaignCards } from '@/data/landing'
import { KH_PHOTOS } from '@/data/khPhotos'
import KhBreadcrumbs from '@/components/kh/KhBreadcrumbs.vue'
import KhFeatureCards from '@/components/kh/KhFeatureCards.vue'
import KhMainHero from '@/components/kh/KhMainHero.vue'
import HomeCampaigns from '@/components/home/HomeCampaigns.vue'
import HomeImpact from '@/components/home/HomeImpact.vue'

const { to } = useDoor()
const { l, tx } = useLocalized()
const programs = ref<HTMLElement>()

const page = { ar: 'مؤسسة الحسين للسرطان', en: 'King Hussein Cancer Foundation' }
const title = { ar: 'بعطائك،', en: 'Your giving' }
const accent = { ar: 'يستمرّ العلاج', en: 'keeps treatment going' }
const lede = {
  ar: 'ساند المرضى وعائلاتهم، وشارك في برامج التوعية والتطوّع في الأردن.',
  en: 'Support patients and their families, and take part in awareness and volunteering programmes in Jordan.',
}
useTitle(() => tx(page))

const shortcuts = [
  { label: { ar: 'ادعم مريضًا', en: 'Support a patient' }, caption: { ar: 'اختر وجهة تبرّعك', en: 'Choose your cause' }, path: 'donate/patient-treatment', icon: HandHeart },
  { label: { ar: 'تأمين رعاية', en: 'Care insurance' }, caption: { ar: 'التغطية والاشتراك', en: 'Coverage and enrolment' }, path: 'cci', icon: ShieldCheck },
  { label: { ar: 'تطوّع مع سوار', en: 'Volunteer with SIWAR' }, caption: { ar: 'فرص لخدمة المرضى', en: 'Opportunities to support patients' }, path: 'get-involved/siwar', icon: Users2 },
  { label: { ar: 'التوعية والوقاية', en: 'Awareness and prevention' }, caption: { ar: 'برامجنا المجتمعية', en: 'Our community programmes' }, path: 'jbcp', icon: Ribbon },
]

const campaignTitle = { ar: 'حملات يمكنك دعمها', en: 'Campaigns you can support' }
const campaignPaths = { school: 'c/children', gaza: 'campaigns/gaza-fund', fund: 'campaigns/charity-funds' }
const campaigns = [...campaignCards.items].reverse().map((item) => ({ ...item, path: campaignPaths[item.id] }))

const featuresTitle = { ar: 'من قلب المؤسسة', en: 'From the heart of the Foundation' }
const features = [
  {
    photo: KH_PHOTOS.story, path: 'stories',
    title: { ar: 'قصص التعافي', en: 'Stories of recovery' },
    caption: { ar: 'حكايات المرضى وعائلاتهم بكلماتهم.', en: 'Patients and their families tell their stories in their own words.' },
    action: { ar: 'شاهد القصص', en: 'See their stories' },
  },
  {
    photo: KH_PHOTOS.aware, path: 'jbcp',
    title: { ar: 'التوعية المجتمعية', en: 'Community awareness' },
    caption: { ar: 'مبادرات توصل المعرفة إلى مختلف المحافظات.', en: 'Initiatives that share knowledge across the governorates.' },
    action: { ar: 'تعرّف على المبادرات', en: 'Explore the initiatives' },
  },
  {
    photo: KH_PHOTOS.vol, path: 'get-involved/siwar',
    title: { ar: 'متطوّعو سوار', en: 'SIWAR volunteers' },
    caption: { ar: 'شارك بوقتك في برامج الدعم والأنشطة.', en: 'Give your time to support programmes and activities.' },
    action: { ar: 'استكشف الفرص', en: 'Explore opportunities' },
  },
]
</script>

<template>
  <div class="kh kh-main-page">
    <KhBreadcrumbs :current="page" />
    <KhMainHero :title="title" :accent="accent" :lede="lede" :badge="page" :photo="KH_PHOTOS.giving" :shortcuts="shortcuts">
      <template #actions>
        <RouterLink :to="to('donate')" class="kh-btn kh-btn--donate kh-main-button">
          {{ l('تبرّع الآن', 'Donate now') }}<Heart :size="18" aria-hidden="true" />
        </RouterLink>
        <button type="button" class="kh-btn kh-main-button outline-action" @click="programs?.focus()">
          {{ l('استكشف برامجنا', 'Explore our programmes') }}<ArrowDown :size="18" aria-hidden="true" />
        </button>
      </template>
    </KhMainHero>

    <HomeCampaigns :title="campaignTitle" :items="campaigns" main-page />
    <HomeImpact main-page />

    <div ref="programs" tabindex="-1" class="programs">
      <KhFeatureCards :title="featuresTitle" :cards="features" />
    </div>

    <section class="reports">
      <div class="kh-main-container reports-inner">
        <div>
          <h2 class="kh-title">{{ l('أين تذهب تبرعاتك؟', 'Where do your donations go?') }}</h2>
          <p>{{ l('اطّلع على أوجه الدعم والتقارير السنوية للمؤسسة.', 'See the ways your gift helps and read the Foundation’s annual reports.') }}</p>
        </div>
        <RouterLink :to="to('about/reports')" class="kh-btn kh-main-button report-button">
          {{ l('استعرض التقارير', 'View reports') }}<ArrowLeft :size="22" class="kh-flip" aria-hidden="true" />
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.kh-main-page { background: #fff; }

.kh-main-button {
  gap: 12px;
  min-height: 44px;
  padding-inline: 24px;
  white-space: normal;
}

.outline-action {
  background: #fff;
  border: 1px solid var(--color-kh-primary);
  color: var(--color-kh-primary);
}

.outline-action:hover { background: var(--color-kh-sky); }
.programs { scroll-margin-block-start: 100px; }
.reports { background: linear-gradient(to left, #06488f, #168ed5); color: #fff; }
.reports:dir(ltr) { background: linear-gradient(to right, #06488f, #168ed5); }
.reports .kh-title { color: inherit; }

.reports-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 18px;
  padding-block: 36px;
}

.reports p { color: #ebf5ff; }
.report-button { min-height: 58px; min-width: 232px; background: #fff; color: var(--color-kh-primary); }
</style>
