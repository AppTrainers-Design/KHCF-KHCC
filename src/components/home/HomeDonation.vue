<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { giving } from '@/data/landing'
import photo from '@/assets/home/donation-giving.png'
import heart from '@/assets/home/icons/heart.svg'

/**
 * Figma 09 · Donation: frequency, purpose and amount, then on to the donation journey with the
 * choices filled in. No payment details are asked for here.
 */
const { t, tx } = useLocalized()
const { to } = useDoor()
const router = useRouter()

const PURPOSES = ['general', 'zakat', 'sadaqa', 'patients', 'children', 'research', 'tribute'] as const
const freq = ref<'once' | 'monthly'>('once')
const purpose = ref('')
const amountText = ref('')
const amount = computed(() => {
  const n = Number(amountText.value.replace(/[^\d.]/g, ''))
  return Number.isFinite(n) && n >= 1 ? Math.round(n) : 0
})

function submit() {
  const query: Record<string, string> = { freq: freq.value, purpose: purpose.value || 'general' }
  if (amount.value) query.amount = String(amount.value)
  router.push({ path: to('donate'), query })
}
</script>

<template>
  <section class="donation" aria-labelledby="home-giving">
    <div class="media">
      <img :src="photo" alt="" width="500" height="433" loading="lazy" />
    </div>
    <div class="inner">
      <div class="form-area">
        <form class="card" @submit.prevent="submit">
          <h2 id="home-giving" class="title">{{ tx(giving.title) }}</h2>

          <fieldset class="choices">
            <legend class="visually-hidden">{{ tx(giving.frequency) }}</legend>
            <label v-for="f in (['once', 'monthly'] as const)" :key="f" class="choice" :class="{ on: freq === f }">
              <input v-model="freq" type="radio" name="home-freq" :value="f" class="visually-hidden" />
              {{ tx(giving[f]) }}
            </label>
          </fieldset>

          <label class="group">
            <span class="label">{{ tx(giving.purposeLabel) }}</span>
            <span class="control">
              <select v-model="purpose" :class="{ empty: !purpose }">
                <option value="">{{ tx(giving.purposePlaceholder) }}</option>
                <option v-for="p in PURPOSES" :key="p" :value="p">{{ t(`donate.purposes.${p}`) }}</option>
              </select>
              <span class="chevron" aria-hidden="true">⌄</span>
            </span>
          </label>

          <label class="group">
            <span class="label">{{ tx(giving.amountLabel) }}</span>
            <span class="control amount">
              <input v-model="amountText" type="text" inputmode="numeric" :placeholder="tx(giving.amountPlaceholder)" autocomplete="off" />
              <span class="currency">{{ tx(giving.currency) }}</span>
            </span>
          </label>

          <button type="submit" class="kh-btn kh-btn--donate submit">
            <img :src="heart" alt="" width="20" height="20" />
            {{ tx(giving.submit) }}
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.donation {
  position: relative;
  background: var(--color-kh-fog);
}

/* Phones: the photograph on top, dissolving into the fog behind the form. */
.media {
  position: relative;
  height: clamp(260px, 72vw, 420px);
  overflow: hidden;
}
.media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.media::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgb(240 247 255 / 0) 70%, var(--color-kh-fog));
}
.inner {
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
}
.form-area {
  position: relative;
  padding: 20px 16px;
}
.card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 20px 16px;
  border-radius: 20px;
  background: #fff;
  box-shadow: var(--shadow-kh-lift);
}
.title {
  font-size: 1.25rem;
  line-height: 2rem;
  font-weight: 700;
  text-align: center;
}
.choices {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
}
.choice {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 8px;
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-8);
  background: #fff;
  color: var(--color-kh-body);
  font-weight: 700;
  cursor: pointer;
}
.choice.on {
  border-color: var(--color-kh-primary);
  background: var(--color-kh-primary);
  color: #fff;
}
.choice:has(input:focus-visible) {
  outline: 2.5px solid var(--color-kh-primary);
  outline-offset: 2px;
}
.group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.label {
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  font-weight: 700;
}
.control {
  position: relative;
  display: flex;
}
.control select,
.control input {
  width: 100%;
  height: 50px;
  padding: 8px 16px;
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-10);
  background: #fff;
  font: inherit;
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-kh-ink);
}
.control select {
  appearance: none;
  padding-inline-end: 44px;
  cursor: pointer;
}
.control select.empty,
.control input::placeholder {
  color: var(--color-kh-muted);
  opacity: 1;
}
.control select:focus-visible,
.control input:focus-visible {
  outline: 2.5px solid var(--color-kh-primary);
  outline-offset: 1px;
}
.chevron {
  position: absolute;
  inset-inline-end: 16px;
  top: 50%;
  translate: 0 -62%;
  color: var(--color-kh-primary);
  font-size: var(--text-kh-title);
  font-weight: 700;
  pointer-events: none;
}
/* Currency / JOD: a sky tab on the far end of the amount field. */
.amount input {
  padding-inline-end: 72px;
}
.currency {
  position: absolute;
  inset-block: 1px;
  inset-inline-end: 1px;
  display: grid;
  place-items: center;
  width: 54px;
  border-start-end-radius: var(--radius-kh-8);
  border-end-end-radius: var(--radius-kh-8);
  background: var(--color-kh-sky);
  color: var(--color-kh-body);
  font-weight: 700;
}
.submit {
  min-height: 50px;
  font-size: 1.125rem;
}

@media (width >= 64rem) {
  .donation {
    min-height: 637px;
  }
  /* 698 + 842 on the 1440 artboard: the photograph runs 100px under the form area. */
  .media {
    position: absolute;
    inset-block: 0;
    inset-inline-end: 0;
    width: calc(50% - 22px);
    height: auto;
  }
  .media::after {
    background: linear-gradient(to right, rgb(240 247 255 / 0) 84%, var(--color-kh-fog));
  }
  .media:dir(ltr)::after {
    background: linear-gradient(to left, rgb(240 247 255 / 0) 84%, var(--color-kh-fog));
  }
  .form-area {
    width: calc(50% + 122px);
    padding-block: 52px;
    padding-inline: 48px 96px;
  }
  .card {
    gap: 22px;
    padding: 36px;
    border-radius: 28px;
  }
  .title {
    font-size: var(--text-kh-metric);
    line-height: var(--text-kh-metric--line-height);
  }
  .choice {
    min-height: 56px;
    font-size: var(--text-kh-title);
    line-height: var(--text-kh-title--line-height);
  }
  .label {
    font-size: var(--text-kh-title);
    line-height: var(--text-kh-title--line-height);
  }
  .control select,
  .control input {
    height: 58px;
    font-size: var(--text-kh-lead);
  }
  .amount input {
    padding-inline-end: 104px;
  }
  .currency {
    width: 88px;
    font-size: var(--text-kh-title);
  }
  .submit {
    min-height: 64px;
    font-size: var(--text-kh-heading-small);
    line-height: var(--text-kh-heading-small--line-height);
  }
}
</style>
