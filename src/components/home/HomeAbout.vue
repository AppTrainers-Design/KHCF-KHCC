<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { about } from '@/data/landing'
import hospital from '@/assets/home/about-hospital.png'
import silhouette from '@/assets/home/about-hospital-mask.svg'
import checked from '@/assets/home/icons/checked.svg'
import arrow from '@/assets/home/icons/arrow-white-24.svg'

/** Figma 04 · About KHCF & KHCC: the campus cut-out beside who we are. */
const { tx, l } = useLocalized()
const { to } = useDoor()
</script>

<template>
  <section class="about" aria-labelledby="home-about">
    <div class="copy">
      <div class="kh-heading">
        <p class="kh-tag">{{ tx(about.tag) }}</p>
        <h2 id="home-about" class="title">{{ tx(about.title) }}</h2>
      </div>
      <p class="lede">{{ tx(about.lede) }}</p>
      <ul class="points">
        <li v-for="(point, i) in about.points" :key="i" class="point">
          <img :src="checked" alt="" width="30" height="30" />
          <span>{{ tx(point) }}</span>
        </li>
      </ul>
      <RouterLink :to="to(about.cta.path)" class="kh-btn kh-btn--primary cta">
        {{ tx(about.cta.label) }}
        <img :src="arrow" alt="" width="24" height="24" class="kh-flip cta-arrow" />
      </RouterLink>
    </div>
    <div class="campus">
      <!-- JSON.stringify quotes the URL: Vite inlines small SVGs as data URIs full of single quotes. -->
      <div class="cutout" :style="{ '--silhouette': `url(${JSON.stringify(silhouette)})` }">
        <img
          :src="hospital"
          :alt="l('مبنى مركز الحسين للسرطان في عمّان', 'The King Hussein Cancer Center building in Amman')"
          width="532"
          height="392"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 28px 16px;
}
.copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}
.title {
  font-size: 1.5rem;
  line-height: 2.25rem;
  font-weight: 700;
}
.lede {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  font-weight: 500;
  color: var(--color-kh-body);
}
.points {
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-self: stretch;
}
.point {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  font-weight: 700;
}
.point img {
  flex: none;
  width: 24px;
  height: 24px;
}
.cta {
  position: relative;
  width: 186px;
  min-height: 50px;
  padding-inline-end: 36px;
  font-size: 1.125rem;
}
.cta-arrow {
  position: absolute;
  inset-inline-end: 20px;
  top: 50%;
  margin-top: -12px;
}

/* Campus / cutout: the photograph keeps its own frame; the silhouette trims the white around it. */
.campus {
  aspect-ratio: 432 / 318.3158;
  filter: drop-shadow(0 10px 9px rgb(5 31 66 / 0.12));
}
.cutout {
  width: 100%;
  height: 100%;
  mask: var(--silhouette) no-repeat 0 0 / 100% 100%;
}
.cutout img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

@media (width >= 48rem) {
  .about {
    flex-direction: row;
    align-items: flex-start;
    gap: 36px;
    padding-block: 56px 0;
    padding-inline: 56px 16px;
  }
  .copy {
    flex: 1 1 0;
    min-width: 0;
    max-width: 544px;
  }
  .campus {
    flex: 1 1 0;
    min-width: 0;
  }
  .title {
    font-size: var(--text-kh-section);
    line-height: var(--text-kh-section--line-height);
  }
  .lede {
    font-size: var(--text-kh-body);
    line-height: var(--text-kh-body--line-height);
  }
  .points {
    gap: 16px;
  }
  .point {
    min-height: 30px;
    font-size: var(--text-kh-body);
    line-height: var(--text-kh-body--line-height);
  }
  .point img {
    width: 30px;
    height: 30px;
  }
  .cta {
    width: 168px;
    min-height: 48px;
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
  .cta-arrow {
    inset-inline-end: 18px;
    width: 20px;
    height: 20px;
    margin-top: -10px;
  }
}

@media (48rem <= width < 64rem) {
  .about { padding: 36px 32px; gap: 24px; align-items: center; }
  .title { font-size: 1.5rem; line-height: 1.5; }
  .points { gap: 8px; }
}
</style>
