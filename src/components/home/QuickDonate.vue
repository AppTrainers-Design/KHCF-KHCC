<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { HeartHandshake } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { khcfHero } from '@/data/home'
import StonePlate from '@/components/stone/StonePlate.vue'

/** First-course giving block: amount, frequency and purpose, then on to the donation journey. No card fields here or anywhere. */
const { t, num } = useLocalized()
const { to } = useDoor()
const router = useRouter()

const PRESETS = [10, 25, 50, 100]
const PURPOSES = ['general', 'zakat', 'sadaqa', 'patients', 'children', 'research', 'tribute'] as const

const freq = ref<'once' | 'monthly'>('once')
const preset = ref<number | 'other'>(25)
const other = ref('')
const purpose = ref<(typeof PURPOSES)[number]>('general')

const amount = computed(() => {
  if (preset.value !== 'other') return preset.value
  const n = Number(other.value.replace(/[^\d.]/g, ''))
  return Number.isFinite(n) && n >= 1 ? Math.round(n) : 0
})

const label = computed(() => {
  if (!amount.value) return t('donate.ctaEmpty')
  const params = { amount: num(amount.value), currency: t('donate.currency') }
  return freq.value === 'monthly' ? t('donate.ctaMonthly', params) : t('donate.cta', params)
})

function submit() {
  if (!amount.value) return
  router.push({ path: to('donate'), query: { amount: String(amount.value), freq: freq.value, purpose: purpose.value } })
}
</script>

<template>
  <form class="stone stone--sun donate" @submit.prevent="submit">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h2 class="text-[1.5rem] font-bold text-ink-900">{{ t('donate.title') }}</h2>
      <fieldset class="seg">
        <legend class="visually-hidden">{{ t('donate.frequency') }}</legend>
        <label v-for="f in (['once', 'monthly'] as const)" :key="f" :class="{ on: freq === f }">
          <input v-model="freq" type="radio" name="freq" :value="f" class="visually-hidden" />
          {{ t(`donate.${f}`) }}
        </label>
      </fieldset>
    </div>

    <fieldset class="mt-4">
      <legend class="visually-hidden">{{ t('donate.amount') }}</legend>
      <div class="amounts">
        <label v-for="a in PRESETS" :key="a" class="amt" :class="{ on: preset === a }">
          <input v-model="preset" type="radio" name="amount" :value="a" class="visually-hidden" />
          <span class="tabular-nums">{{ num(a) }}</span>
        </label>
        <label class="amt" :class="{ on: preset === 'other' }">
          <input v-model="preset" type="radio" name="amount" value="other" class="visually-hidden" />
          {{ t('donate.other') }}
        </label>
      </div>
      <label v-if="preset === 'other'" class="mt-3 block">
        <span class="visually-hidden">{{ t('donate.otherLabel') }}</span>
        <input
          v-model="other"
          class="field tabular-nums"
          inputmode="numeric"
          autocomplete="off"
          :placeholder="t('donate.otherLabel')"
        />
      </label>
    </fieldset>

    <div class="mt-4 flex flex-wrap items-end gap-3">
      <label class="min-w-[11rem] flex-1">
        <span class="mb-1 block text-[13px] font-semibold text-ink-700">{{ t('donate.purpose') }}</span>
        <select v-model="purpose" class="field">
          <option v-for="p in PURPOSES" :key="p" :value="p">{{ t(`donate.purposes.${p}`) }}</option>
        </select>
      </label>
      <button type="submit" class="btn btn-sun flex-1" :disabled="!amount">
        <HeartHandshake :size="19" aria-hidden="true" />
        {{ label }}
      </button>
    </div>

    <p class="mt-3 text-[13px] leading-6 text-ink-700">{{ t('donate.note') }}</p>
    <StonePlate :plate="khcfHero.donatePlate" />
  </form>
</template>

<style scoped>
.donate {
  display: flex;
  flex-direction: column;
  padding: 26px 24px 14px;
}
.seg {
  display: inline-flex;
  max-width: 100%;
  gap: 8px;
}
.seg label {
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-10);
  background: white;
  text-align: center;
  padding: 6px 12px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-ink-700);
  cursor: pointer;
}
.seg label.on {
  background: var(--color-kh-sky);
  border-color: var(--color-kh-primary);
  color: var(--color-ink-900);
}
.amounts {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
}
.amt {
  border-radius: var(--radius-kh-10);
  display: grid;
  place-items: center;
  min-height: 48px;
  background: white;
  border: 1px solid var(--color-stone-400);
  font-weight: 700;
  font-size: 17px;
  cursor: pointer;
  transition:
    background-color 0.15s var(--ease-out),
    border-color 0.15s var(--ease-out);
}
.amt:last-child {
  font-size: 14px;
}
.amt:hover {
  border-color: var(--color-kh-primary);
}
.amt.on {
  background: var(--color-kh-sky);
  border-color: var(--color-kh-primary);
  color: var(--color-kh-ink);
}
.seg label:has(:focus-visible),
.amt:has(:focus-visible) {
  outline: 2.5px solid var(--color-brand-600);
  outline-offset: 2px;
}
@container flow (width < 30rem) {
  .amounts {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
