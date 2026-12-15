<script setup lang="ts">
import { computed, ref } from 'vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { liveCampaigns } from '@/data/campaigns'

const props = defineProps<{ campaign?: string }>()
const { l, tx } = useLocalized()
const { to } = useDoor()
const amount = ref(50)
const frequency = ref('once')
const selectedCampaign = ref(props.campaign ?? 'children')
const campaigns = computed(() => liveCampaigns())
const destination = computed(() => {
  const campaign = campaigns.value.find((item) => item.slug === selectedCampaign.value)
  return { path: to('donate'), query: { step: 'details', amount: amount.value, freq: frequency.value, campaign: campaign?.slug, purpose: campaign?.purpose } }
})
</script>

<template>
  <section class="quick-gift">
    <h2>{{ l('ادعم الحملة', 'Support the campaign') }}</h2>
    <fieldset class="gift-options">
      <legend class="sr-only">{{ l('التكرار', 'Frequency') }}</legend>
      <label v-for="item in [{ key: 'once', label: l('لمرة واحدة', 'One time') }, { key: 'monthly', label: l('شهريًا', 'Monthly') }]" :key="item.key">
        <input v-model="frequency" type="radio" name="quick-gift-frequency" :value="item.key" />
        <span>{{ item.label }}</span>
      </label>
    </fieldset>
    <label class="destination">
      {{ l('وجهة التبرّع', 'Donation destination') }}
      <select v-model="selectedCampaign">
        <option v-for="item in campaigns" :key="item.slug" :value="item.slug">{{ item.slug === 'children' ? l('العودة إلى المدرسة', 'Back to school') : tx(item.title) }}</option>
      </select>
    </label>
    <fieldset class="gift-options amounts">
      <legend>{{ l('المبلغ بالدينار الأردني', 'Amount in Jordanian dinars') }}</legend>
      <label v-for="item in [10, 25, 50, 75, 100]" :key="item">
        <input v-model="amount" type="radio" name="quick-gift-amount" :value="item" />
        <span>{{ item }}</span>
      </label>
    </fieldset>
    <RouterLink :to="destination" class="kh-btn kh-btn--donate">{{ l('متابعة التبرّع', 'Continue donation') }}</RouterLink>
    <p>{{ l('يمكنك مراجعة المبلغ قبل الدفع.', 'You can review the amount before paying.') }}</p>
  </section>
</template>

<style scoped>
.quick-gift { display: grid; gap: 17px; min-width: 0; padding: clamp(18px, 2.4vw, 34px); background: #fff; border: 1px solid var(--color-kh-line); border-radius: var(--radius-kh-20); box-shadow: var(--shadow-kh-lift); }
h2 { font-size: 24px; font-weight: 800; }
.gift-options { display: flex; flex-wrap: wrap; gap: 8px; min-width: 0; }
.gift-options label { flex: 1 1 auto; }
.gift-options legend { margin-block-end: 7px; font-weight: 700; }
.gift-options input { position: absolute; opacity: 0; }
.gift-options span { display: flex; justify-content: center; min-height: 44px; align-items: center; padding: 6px 10px; border: 1px solid var(--color-kh-line); border-radius: 10px; cursor: pointer; font-weight: 700; }
.gift-options input:checked + span { color: var(--color-kh-primary); background: var(--color-kh-sky); border-color: var(--color-kh-primary); }
.gift-options input:focus-visible + span { outline: 2px solid var(--color-kh-primary); outline-offset: 2px; }
.destination { display: grid; gap: 6px; font-weight: 700; }
.destination select { min-height: 44px; padding-inline: 12px; border: 1px solid var(--color-kh-line); border-radius: 10px; }
p { text-align: center; color: var(--color-kh-body); font-size: var(--text-kh-small); }
</style>
