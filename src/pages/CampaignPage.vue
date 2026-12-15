
<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowDown, Copy, Share2 } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { campaignBySlug } from '@/data/campaigns'
import { useTransactions } from '@/stores/useTransactions'
import KhBreadcrumbs from '@/components/kh/KhBreadcrumbs.vue'
import KhFeatureCards from '@/components/kh/KhFeatureCards.vue'
import KhQuickGift from '@/components/kh/KhQuickGift.vue'
import school from '@/assets/home/campaign-school.png'
import QrCode from '@/components/ui/QrCode.vue'
import ComingSoon from './ComingSoon.vue'

/**
 * A campaign page as the campaign factory publishes it: the story, what a gift does, the total so
 * far, and the campaign's own link and QR code. Gifts made from here carry the campaign through to
 * the receipt.
 */
const route = useRoute()
const { t, tx, num, locale, pct: percent, l } = useLocalized()
const { to } = useDoor()
const { transactions } = useTransactions()

const c = computed(() => {
  const campaign = campaignBySlug(String(route.params.slug))
  if (!campaign) return
  const gifts = transactions.value.filter((gift) => gift.campaign === campaign.slug && gift.status === 'confirmed' && !gift.correlationId.startsWith('corr-seed'))
  return { ...campaign, raised: campaign.raised + gifts.reduce((sum, gift) => sum + gift.amount, 0), donors: campaign.donors + gifts.length }
})
useTitle(() => (c.value ? tx(c.value.title) : t('soon.title')))

const share = computed(() => (c.value ? `${location.origin}${location.pathname}#/${locale.value}/c/${c.value.slug}` : ''))
const qrValue = computed(() =>
  c.value ? `${location.origin}${location.pathname}#/${locale.value}/c/${c.value.slug}?src=qr` : '',
)
const pct = computed(() => (c.value ? Math.min(100, Math.round((c.value.raised / c.value.goal) * 100)) : 0))
const isSchool = computed(() => c.value?.slug === 'children')
const shareSection = ref<HTMLElement>()
const shareDetails = ref<HTMLDetailsElement>()
function previewShare() {
  if (shareDetails.value) shareDetails.value.open = true
  shareSection.value?.focus()
}
const schoolUses = [
  { title: { ar: 'حقيبة مدرسية', en: 'School bag' }, caption: { ar: 'تجهيز الأطفال بمستلزمات العودة إلى المدرسة.', en: 'Give children the supplies they need to return to school.' }, icon: 'BookOpen', path: '' },
  { title: { ar: 'دفاتر وقرطاسية', en: 'Notebooks and stationery' }, caption: { ar: 'توفير الأدوات التي يحتاجها الأطفال في الصف.', en: 'Provide the tools children need in the classroom.' }, icon: 'FileText', path: '' },
  { title: { ar: 'دعم الأسرة', en: 'Family support' }, caption: { ar: 'المساهمة في تخفيف أعباء بداية العام الدراسي.', en: 'Help ease the costs of the start of the school year.' }, icon: 'Users2', path: '' },
]

const copied = ref(false)
async function copy() {
  try {
    await navigator.clipboard.writeText(share.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2400)
  } catch {
    /* clipboard unavailable: the link stays visible to copy by hand */
  }
}
</script>

<template>
  <ComingSoon v-if="!c" />
  <div v-else class="kh kh-main-page">
    <KhBreadcrumbs :current="c.title" :parents="[{ label: { ar: 'التبرّع والدعم', en: 'Donate and support' }, path: 'donate' }, { label: { ar: 'حملات التبرّع', en: 'Donation campaigns' }, path: 'campaigns' }]" />
    <div class="campaign-band">
      <div class="kh-main-container campaign-layout">
        <article class="campaign-story">
          <img v-if="isSchool" :src="school" alt="" />
          <div class="story-copy">
            <p class="kh-tag">{{ isSchool ? l('برامج دعم الأطفال', 'Children’s support programmes') : tx(c.period) }}</p>
            <h1 class="kh-title">{{ isSchool ? l('حملة العودة إلى المدرسة', 'Back-to-school campaign') : tx(c.title) }}</h1>
            <p>{{ tx(c.lede) }}</p>
            <p v-if="!isSchool" v-for="line in c.story" :key="line.ar">{{ tx(line) }}</p>
            <p class="raised"><strong>{{ num(c.raised) }} {{ t('donate.currency') }}</strong><span>{{ l(`${percent(pct)} من الهدف`, `${percent(pct)} of the goal`) }}</span></p>
            <progress :value="pct" max="100" :aria-label="l('تقدّم الحملة', 'Campaign progress')" />
            <p>{{ l(`الهدف ${num(c.goal)} دينار أردني`, `Goal: JOD ${num(c.goal)}`) }}</p>
            <button class="kh-btn kh-outline" type="button" @click="previewShare"><Share2 :size="18" aria-hidden="true" />{{ l('مشاركة الحملة', 'Share campaign') }}</button>
          </div>
        </article>
        <KhQuickGift :key="c.slug" :campaign="c.slug" />
      </div>
    </div>
    <KhFeatureCards v-if="isSchool" :title="{ ar: 'كيف يساهم تبرّعك؟', en: 'What does your donation do?' }" :cards="schoolUses" />
    <section v-else-if="c.uses.length" class="kh-main-container campaign-uses">
      <h2 class="kh-title">{{ t('campaign.uses') }}</h2>
      <ul><li v-for="item in c.uses" :key="item.amount">{{ num(item.amount) }} {{ t('donate.currency') }} · {{ tx(item.text) }}</li></ul>
      <p>{{ t('campaign.usesNote') }}</p>
    </section>
    <div class="share-band">
      <div class="kh-main-container share-banner">
        <div><h2 class="kh-title">{{ l('شارك الحملة مع من تحب', 'Share this campaign with others') }}</h2><p>{{ l('ساعد في إيصال الحملة إلى المزيد من الداعمين.', 'Help the campaign reach more supporters.') }}</p></div>
        <button class="kh-btn" type="button" @click="previewShare">{{ l('معاينة المشاركة', 'Preview sharing') }}<ArrowDown :size="18" aria-hidden="true" /></button>
      </div>
    </div>
    <section ref="shareSection" tabindex="-1" class="kh-main-container campaign-share">
      <details ref="shareDetails">
        <summary>{{ l('مشاركة الحملة', 'Share campaign') }}</summary>
        <p>{{ t('campaign.shareText') }}</p>
        <div class="qr-wrap"><QrCode :value="qrValue" :label="t('campaign.qr', { link: share })" /></div>
        <p class="link-text" dir="ltr">{{ share }}</p>
        <button type="button" class="kh-btn kh-outline" @click="copy">
          <Copy :size="16" aria-hidden="true" />{{ copied ? t('campaign.copied') : t('campaign.copy') }}
        </button>
        <p class="visually-hidden" role="status">{{ copied ? t('campaign.copied') : '' }}</p>
      </details>
    </section>
  </div>
</template>

<style scoped>
.campaign-band { background: var(--color-kh-fog); }
.campaign-layout { display: grid; align-items: start; gap: 24px; padding-block: 46px; }
.campaign-story { min-width: 0; overflow: hidden; background: #fff; border: 1px solid var(--color-kh-line); border-radius: var(--radius-kh-20); box-shadow: var(--shadow-kh-lift); }
.campaign-story img { width: 100%; height: clamp(200px, 26vw, 374px); object-fit: cover; }
.story-copy { display: grid; justify-items: start; gap: 12px; padding: clamp(18px, 3vw, 36px); color: var(--color-kh-body); }
.raised { display: flex; align-items: center; flex-wrap: wrap; justify-content: space-between; gap: 7px; width: 100%; font-size: 19px; }
.raised strong { font-size: 24px; color: var(--color-kh-primary); }
progress { width: 100%; height: 12px; accent-color: var(--color-kh-primary); }
.campaign-share, .campaign-uses { padding-block: 24px; scroll-margin-block-start: 115px; }
.campaign-share details { padding: 16px; border: 1px solid var(--color-kh-line); border-radius: var(--radius-kh-16); }
.campaign-share summary { font-weight: 700; cursor: pointer; }
.qr-wrap { width: 116px; margin-block: 8px; }
.link-text { overflow-wrap: anywhere; text-align: start; margin-block: 8px; }
.share-band { background: linear-gradient(120deg,#06488f,#168ed5); color: #fff; }
.share-banner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 18px; padding-block: 36px; min-height: 158px; }
.share-banner .kh-title { color: #fff; }
.share-banner button { color: var(--color-kh-primary); background: #fff; padding-inline: 20px; min-height: 52px; }
@media (width >= 64rem) { .campaign-layout { grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr); } }
</style>
