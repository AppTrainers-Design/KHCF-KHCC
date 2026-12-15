<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { giving } from '@/data/landing'
import photo from '@/assets/home/donation-giving.png'

/**
 * Figma 09 · Donation / Quick donation: how often, where it goes and a preset amount, then on to the
 * donation journey with those choices filled in. No payment details are asked for here.
 */
const { tx, num } = useLocalized()
const { to } = useDoor()
const router = useRouter()

const freq = ref<'once' | 'monthly'>('once')
const amount = ref(50)

function submit() {
  router.push({
    path: to('donate'),
    query: { freq: freq.value, campaign: giving.destination.campaign, amount: String(amount.value) },
  })
}
</script>

<template>
  <section class="donation" aria-labelledby="home-giving">
    <div class="media">
      <img :src="photo" alt="" width="500" height="433" loading="lazy" />
    </div>
    <div class="form-area">
      <form class="card" @submit.prevent="submit">
        <h2 id="home-giving" class="title">{{ tx(giving.title) }}</h2>

        <fieldset class="pick">
          <legend class="visually-hidden">{{ tx(giving.frequency) }}</legend>
          <div class="row two">
            <label v-for="f in (['once', 'monthly'] as const)" :key="f" class="choice" :class="{ on: freq === f }">
              <input v-model="freq" type="radio" name="home-freq" :value="f" class="visually-hidden" />
              {{ tx(giving[f]) }}
            </label>
          </div>
        </fieldset>

        <p class="destination">
          <span class="cause"><span class="visually-hidden">{{ tx(giving.destinationLabel) }}: </span>{{ tx(giving.destination.title) }}</span>
          <RouterLink :to="to(giving.change.path)" class="change">{{ tx(giving.change.label) }}</RouterLink>
        </p>

        <fieldset class="pick">
          <legend class="label">{{ tx(giving.amountLabel) }}</legend>
          <div class="row five">
            <label v-for="a in giving.amounts" :key="a" class="choice" :class="{ on: amount === a }">
              <input v-model="amount" type="radio" name="home-amount" :value="a" class="visually-hidden" />
              {{ num(a) }}
            </label>
          </div>
        </fieldset>

        <p class="summary" aria-live="polite">
          <span class="total">{{ num(amount) }} {{ tx(giving.currency) }}</span>
          <span class="cycle">{{ tx(giving[freq]) }}</span>
        </p>

        <button type="submit" class="kh-btn kh-btn--donate submit">{{ tx(giving.submit) }}</button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.donation {
  position: relative;
  background: var(--color-kh-fog);
}

/* Phones: the photograph on top, dissolving into the fog behind the card (390 frame). */
.media {
  position: relative;
  aspect-ratio: 390 / 280.8;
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
  background: linear-gradient(to bottom, rgb(240 247 255 / 0) 84%, var(--color-kh-fog));
}
.form-area {
  position: relative;
  padding: 20px 16px;
}
/* Quick donation / Interactive: sizes include the 1px card line. */
.card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px 15px;
  border: 1px solid var(--color-kh-line);
  border-radius: 18px;
  background: #fff;
  box-shadow: var(--shadow-kh-lift);
}
.title {
  font-size: var(--text-kh-heading-compact);
  line-height: var(--text-kh-heading-compact--line-height);
  font-weight: 700;
}
.pick {
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
}
.row {
  display: grid;
  gap: 8px;
}
.two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.five {
  grid-template-columns: repeat(5, minmax(0, 1fr));
}
.choice {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 4px;
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-10);
  background: #fff;
  font-size: var(--text-kh-action);
  line-height: var(--text-kh-action--line-height);
  font-weight: 700;
  cursor: pointer;
}
.choice:hover {
  border-color: var(--color-kh-primary);
}
.choice.on {
  background: var(--color-kh-sky);
}
.choice:has(input:focus-visible) {
  outline: 2.5px solid var(--color-kh-primary);
  outline-offset: 2px;
}
.destination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-radius: var(--radius-kh-10);
  background: var(--color-kh-fog);
  font-weight: 700;
}
.cause {
  font-size: var(--text-kh-action);
  line-height: var(--text-kh-action--line-height);
}
.change {
  flex: none;
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  color: var(--color-kh-primary);
}
.change:hover {
  text-decoration: underline;
}
.label {
  margin-bottom: 12px;
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  font-weight: 700;
  color: var(--color-kh-body);
}
.summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 700;
}
.total {
  font-size: var(--text-kh-title);
  line-height: var(--text-kh-title--line-height);
  color: var(--color-kh-primary);
}
.cycle {
  font-size: var(--text-kh-small-action);
  line-height: var(--text-kh-small-action--line-height);
  color: var(--color-kh-body);
}
.submit {
  min-height: 48px;
  font-size: var(--text-kh-action);
  line-height: var(--text-kh-action--line-height);
}

/* Desktop: a 698px card on 52 × 48 of fog; the photograph covers 770 of the 1440 artboard and
   dissolves before the card. */
@media (width >= 48rem) {
  .donation {
    display: flex;
    min-height: 541px;
  }
  .media {
    position: absolute;
    inset-block: 0;
    inset-inline-end: 0;
    width: calc(50% + 50px);
    aspect-ratio: auto;
  }
  .media::after {
    background: linear-gradient(to right, rgb(240 247 255 / 0) 84%, var(--color-kh-fog));
  }
  .media:dir(ltr)::after {
    background: linear-gradient(to left, rgb(240 247 255 / 0) 84%, var(--color-kh-fog));
  }
  .form-area {
    display: flex;
    align-items: center;
    width: 100%;
    padding-block: 52px;
    padding-inline: max(48px, (100% - 1440px) / 2 + 48px) 0;
  }
  .card {
    width: min(698px, 56%);
    gap: 16px;
    padding: 28px 31px;
  }
  .title {
    font-size: var(--text-kh-heading-small);
    line-height: var(--text-kh-heading-small--line-height);
  }
  .label {
    margin-bottom: 16px;
  }
}

@media (48rem <= width < 64rem) {
  .donation { min-height: 435px; }
  .form-area { padding: 24px 32px; }
  .card { width: 51%; padding: 18px 14px; gap: 12px; }
  .media { width: 47%; }
  .label { margin-bottom: 8px; }
}
</style>
