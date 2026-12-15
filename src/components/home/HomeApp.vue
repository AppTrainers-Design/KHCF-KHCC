<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { appPromo } from '@/data/landing'
import phone from '@/assets/home/app-phone.png'
import phoneMask from '@/assets/home/app-phone-mask.svg'
import appStore from '@/assets/home/app-appstore.png'
import googlePlay from '@/assets/home/app-playstore.png'
import skyArc from '@/assets/home/app-sky-arc.svg'

/**
 * Figma 17 · MyKHCC: the sky band between the news (white seam on top) and the footer (navy seam
 * underneath), the phone standing across both seams.
 */
const { tx } = useLocalized()
const { to } = useDoor()
</script>

<template>
  <section class="app" aria-labelledby="home-app">
    <img :src="skyArc" alt="" class="arc" width="1166" height="639" />
    <span class="seam seam--top" aria-hidden="true" />
    <span class="seam seam--bottom" aria-hidden="true" />
    <div class="inner">
      <div class="copy">
        <h2 id="home-app" class="title">{{ tx(appPromo.title) }}</h2>
        <p class="caption">{{ tx(appPromo.caption) }}</p>
        <div class="stores">
          <RouterLink :to="to(appPromo.path)" class="store">
            <img :src="appStore" :alt="tx(appPromo.appStore)" width="178" height="57" loading="lazy" />
          </RouterLink>
          <RouterLink :to="to(appPromo.path)" class="store">
            <img :src="googlePlay" :alt="tx(appPromo.googlePlay)" width="178" height="57" loading="lazy" />
          </RouterLink>
        </div>
      </div>
      <div class="preview">
        <!-- JSON.stringify quotes the URL: Vite inlines small SVGs as data URIs full of single quotes. -->
        <div class="phone" :style="{ '--phone-mask': `url(${JSON.stringify(phoneMask)})` }">
          <img :src="phone" :alt="tx(appPromo.phone)" width="310" height="270" loading="lazy" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* KHCC / MyKHCC / Sky */
.app {
  position: relative;
  overflow: hidden;
  background: linear-gradient(147.08deg, #eaf5ff, #d9ecff);
}
.arc,
.seam {
  display: none;
}
.inner {
  position: relative;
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
  gap: 16px;
}
.title {
  font-size: 1.5rem;
  line-height: 2.25rem;
  font-weight: 800;
}
.caption {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  font-weight: 500;
  color: var(--color-kh-body);
}
.stores {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  max-width: 510px;
}
.store {
  display: flex;
  justify-content: center;
  height: 40px;
  border-radius: var(--radius-kh-8);
}
.store img {
  height: 100%;
  width: auto;
  border-radius: var(--radius-kh-8);
}
.store:hover img {
  filter: brightness(1.15);
}
.preview {
  display: flex;
  justify-content: center;
}
/* The handset outline, traced in Figma, trims the photo's background. */
.phone {
  width: 248px;
  aspect-ratio: 458.8 / 399.6;
  mask: var(--phone-mask) no-repeat 0 0 / 100% 100%;
}
.phone img {
  width: 100%;
  height: 100%;
  border-radius: 17.76px;
  object-fit: contain;
}

@media (width >= 48rem) {
  .arc,
  .seam {
    display: block;
    position: absolute;
  }
  /* Ellipse x −302 y 268 on the 1440 × 400 artboard: under the phone, at the end side. */
  .arc {
    top: 67%;
    inset-inline-end: -21%;
    width: 81%;
    height: 160%;
    max-width: none;
  }
  .seam {
    inset-inline: 0;
    height: 36px;
  }
  .seam--top {
    top: 0;
    background: #fff;
  }
  .seam--bottom {
    bottom: 0;
    background: var(--color-kh-footer);
  }
  .inner {
    flex-direction: row;
    align-items: center;
    padding: 0 56px;
  }
  .copy {
    flex: 1 1 0;
    min-width: 0;
  }
  .title {
    font-size: var(--text-kh-section);
    line-height: var(--text-kh-section--line-height);
    font-weight: 700;
  }
  .caption {
    font-size: var(--text-kh-intro);
    line-height: var(--text-kh-intro--line-height);
  }
  .stores {
    height: 78px;
    align-items: center;
  }
  .store {
    height: auto;
    aspect-ratio: 249 / 79.68;
  }
  .store img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .preview {
    flex: 1 1 0;
    min-width: 462px;
  }
  .phone {
    width: 458.8px;
  }
}

@media (48rem <= width < 64rem) {
  .inner { padding-inline: 32px; gap: 24px; }
  .preview { min-width: 0; }
  .phone { width: 248px; }
  .seam { height: 18px; }
  .title { font-size: 1.625rem; line-height: 1.4; }
  .stores { height: auto; }
}
</style>
