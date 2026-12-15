<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { impact, type ImpactId } from '@/data/landing'
import inpatient from '@/assets/home/icons/inpatient.svg'
import funded from '@/assets/home/icons/funded-care.svg'
import support from '@/assets/home/icons/support-care.svg'

/** Figma 07 · Impact / 2024: three figures on the impact blue. */
defineProps<{ mainPage?: boolean }>()
const { tx } = useLocalized()
const icons: Record<ImpactId, string> = { inpatient, funded, support }
</script>

<template>
  <section class="impact" :class="{ 'main-impact': mainPage }" aria-labelledby="home-impact">
    <div class="kh-container inner">
      <h2 id="home-impact" class="title">{{ tx(impact.title) }}</h2>
      <ul class="metrics">
        <li v-for="item in impact.items" :key="item.id" class="metric">
          <img :src="icons[item.id]" alt="" width="86" height="86" />
          <span class="value" dir="ltr">{{ item.value }}</span>
          <span class="label">{{ tx(item.label) }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* KHCC / Impact / Blue */
.impact {
  background: linear-gradient(135.8deg, rgb(25 143 219) 0%, rgb(7 81 165) 100%);
  color: #fff;
}
.inner {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-block: 32px;
}
.title {
  font-size: 1.5rem;
  line-height: 2.25rem;
  font-weight: 700;
  text-align: center;
}
.metrics {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 41px;
}
.metric {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  text-align: center;
}
/* Phones: a short rule between the figures. */
.metric + .metric::before {
  content: '';
  position: absolute;
  top: -21px;
  left: 50%;
  width: 140px;
  height: 1px;
  margin-left: -70px;
  background: rgb(255 255 255 / 0.65);
}
.metric img {
  width: 54px;
  height: 54px;
}
.value {
  font-size: 1.75rem;
  line-height: 2.375rem;
  font-weight: 800;
}
.label {
  font-size: 1.125rem;
  line-height: 1.625rem;
  font-weight: 700;
}

@media (width >= 48rem) {
  .metrics {
    flex-direction: row;
    gap: 41px;
  }
  .metric {
    flex: 1 1 0;
    min-width: 0;
  }
  /* Divider: 142px hairlines between the figures. */
  .metric + .metric::before {
    top: 50%;
    left: auto;
    inset-inline-start: -21px;
    width: 1px;
    height: 142px;
    margin: -71px 0 0;
  }
}
@media (width >= 64rem) {
  .title {
    font-size: var(--text-kh-section);
    line-height: var(--text-kh-section--line-height);
  }
  .metric img {
    width: 86px;
    height: 86px;
  }
  .value {
    font-size: var(--text-kh-metric);
    line-height: var(--text-kh-metric--line-height);
    font-weight: 700;
  }
  .label {
    font-size: var(--text-kh-emphasis);
    line-height: var(--text-kh-emphasis--line-height);
  }
  .main-impact .title { font-size: 42px; line-height: 61px; }
  .main-impact .value { font-size: 58px; line-height: 83px; font-weight: 800; }
  .main-impact .label { font-size: 22px; line-height: 36px; }
}
</style>
