<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { siwar } from '@/data/landing'
import volunteers from '@/assets/home/siwar-volunteers.png'
import arrowWhite from '@/assets/home/icons/arrow-white-24.svg'

/** Figma 15 · SIWAR: the photograph at the start, the call to volunteer beside it. */
const { tx, l } = useLocalized()
const { to } = useDoor()
</script>

<template>
  <section class="kh-container siwar" aria-labelledby="home-siwar">
    <div class="media">
      <img
        :src="volunteers"
        :alt="l('متطوّعون من سوار بستراتهم الزرقاء', 'SIWAR volunteers in their blue vests')"
        width="545"
        height="179"
        loading="lazy"
      />
    </div>
    <div class="copy">
      <h2 id="home-siwar" class="kh-title">{{ tx(siwar.title) }}</h2>
      <p class="lede">{{ tx(siwar.lede) }}</p>
      <RouterLink :to="to(siwar.action.path)" class="kh-btn kh-btn--primary action">
        <span>{{ tx(siwar.action.label) }}</span>
        <img :src="arrowWhite" alt="" width="24" height="24" class="kh-flip" />
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.siwar {
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding-block: 28px;
}
.media {
  aspect-ratio: 358 / 144;
  overflow: hidden;
  border-radius: var(--radius-kh-16);
}
.media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}
.lede {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  font-weight: 500;
  color: var(--color-kh-body);
}
.action {
  position: relative;
  min-width: 218px;
  min-height: 50px;
  padding-inline: 16px 60px;
  font-size: 1.0625rem;
}
.action img {
  position: absolute;
  inset-inline-end: 24px;
  top: 50%;
  translate: 0 -50%;
}

@media (width >= 48rem) {
  .siwar {
    flex-direction: row;
    align-items: center;
    gap: 48px;
    padding: 44px 48px;
  }
  .media {
    flex: 1 1 0;
    min-width: 0;
    aspect-ratio: 848 / 284.928;
  }
  .copy {
    flex: 1 1 0;
    max-width: 448px;
  }
  .lede {
    font-size: var(--text-kh-body);
    line-height: var(--text-kh-body--line-height);
  }
  .action {
    min-width: 192px;
    min-height: 48px;
    padding-inline: 12px 36px;
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
  .action img {
    inset-inline-end: 18px;
    width: 20px;
    height: 20px;
  }
}

@media (48rem <= width < 64rem) {
  .siwar { padding: 36px 32px; gap: 24px; }
  .media { aspect-ratio: 2; }
}
</style>
