
<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Copy, HeartHandshake } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useTitle } from '@/composables/useTitle'
import { campaignBySlug } from '@/data/campaigns'
import { useTransactions } from '@/stores/useTransactions'
import PageHero from '@/components/page/PageHero.vue'
import RelatedLinks from '@/components/page/RelatedLinks.vue'
import StonePlate from '@/components/stone/StonePlate.vue'
import QrCode from '@/components/ui/QrCode.vue'
import ComingSoon from './ComingSoon.vue'

/**
 * A campaign page as the campaign factory publishes it: the story, what a gift does, the total so
 * far, and the campaign's own link and QR code. Gifts made from here carry the campaign through to
 * the receipt.
 */
const route = useRoute()
const { t, tx, num, locale, pct: percent } = useLocalized()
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
const give = computed(() => ({ path: to('donate'), query: c.value ? { campaign: c.value.slug, purpose: c.value.purpose } : {} }))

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
  <template v-else>
    <PageHero :title="c.title" :lede="c.lede" :tone="c.tone === 'sun' ? undefined : c.tone">
      <template #side>
        <div class="stone stone--sun total">
          <p class="engraved text-[13px] font-bold">{{ tx(c.period) }}</p>
          <p class="raised">
            <strong class="font-display">{{ num(c.raised) }}</strong>
            <span>{{ t('donate.currency') }}</span>
          </p>
          <div class="bar" aria-hidden="true"><span :style="{ inlineSize: `${pct}%` }" /></div>
          <p class="text-[14.5px] text-ink-700">
            {{ t('campaign.of', { goal: num(c.goal), currency: t('donate.currency'), pct: percent(pct) }) }}
          </p>
          <p class="text-[14.5px] text-ink-700">{{ t('campaign.donors', { n: num(c.donors) }) }}</p>
          <RouterLink :to="give" class="btn btn-sun mt-4">
            <HeartHandshake :size="18" aria-hidden="true" />
            {{ t('campaign.give') }}
          </RouterLink>
          <p class="mt-2 text-[12.5px] text-ink-700">{{ t('campaign.illustrative') }}</p>
        </div>
      </template>
    </PageHero>

    <section class="container-page body">
      <div class="courses">
        <article class="stone stone--pale story">
          <p v-for="(p, i) in c.story" :key="i" class="text-[16.5px] leading-8 text-ink-700">{{ tx(p) }}</p>
          <h2 v-if="c.uses.length" class="mt-8 text-[1.45rem] font-bold">{{ t('campaign.uses') }}</h2>
          <ul v-if="c.uses.length" class="uses">
            <li v-for="(u, i) in c.uses" :key="i">
              <span class="amount font-display carved">{{ num(u.amount) }} <small>{{ t('donate.currency') }}</small></span>
              <span class="font-semibold">{{ tx(u.text) }}</span>
            </li>
          </ul>
          <p v-if="c.uses.length" class="mt-3 text-[13.5px] text-ink-700">{{ t('campaign.usesNote') }}</p>
          <StonePlate :plate="c.plate" />
        </article>

        <aside class="aside">
          <div class="stone stone--alt share">
            <h2 class="text-[1.15rem] font-bold">{{ t('campaign.share') }}</h2>
            <p class="mt-1 text-[14.5px] leading-6 text-ink-700">{{ t('campaign.shareText') }}</p>
            <div class="qr-wrap">
              <QrCode :value="qrValue" :label="t('campaign.qr', { link: share })" />
            </div>
            <p class="link-text" dir="ltr">{{ share }}</p>
            <button type="button" class="btn btn-line mt-2" @click="copy">
              <Copy :size="16" aria-hidden="true" />
              {{ copied ? t('campaign.copied') : t('campaign.copy') }}
            </button>
            <p class="visually-hidden" role="status">{{ copied ? t('campaign.copied') : '' }}</p>
          </div>
          <RelatedLinks :paths="['campaigns', 'get-involved/fundraise', 'about']" />
        </aside>
      </div>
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
.story,
.aside {
  grid-column: 1 / -1;
}
@media (width >= 64rem) {
  .story {
    grid-column: span 8;
  }
  .aside {
    grid-column: span 4;
  }
}
.story {
  display: flex;
  flex-direction: column;
  padding: clamp(24px, 3.4vw, 44px) clamp(24px, 3.4vw, 44px) 16px;
}
.story > p + p {
  margin-top: 12px;
}
.story > p {
  max-width: 66ch;
}
.aside {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.total {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 24px;
}
.raised {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-top: 6px;
}
.raised strong {
  font-size: clamp(2.2rem, 3.6vw, 2.8rem);
  line-height: 1.1;
  color: var(--color-ink-900);
}
.raised span {
  font-weight: 700;
}
.bar {
  height: 10px;
  margin: 10px 0 8px;
  background: var(--color-stone-300);
  box-shadow: inset 0 1px 2px rgb(90 66 30 / 0.3);
}
.bar span {
  display: block;
  height: 100%;
  background: var(--color-brand-700);
}
.uses {
  margin-top: 12px;
  border-top: 1px solid var(--color-stone-300);
}
.uses li {
  display: grid;
  grid-template-columns: 7.5rem 1fr;
  align-items: baseline;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid var(--color-stone-300);
}
.amount {
  font-size: 1.7rem;
  font-weight: 700;
  line-height: 1;
}
.amount small {
  font-size: 0.55em;
}
.share {
  padding: 22px;
}
.qr-wrap {
  width: 148px;
  margin-top: 14px;
  padding: 10px;
  background: var(--color-stone-50);
  box-shadow: inset 0 0 0 1px var(--color-stone-400);
}
.link-text {
  margin-top: 10px;
  font-weight: 600;
  font-size: 14.5px;
  word-break: break-all;
  text-align: start;
}
</style>
