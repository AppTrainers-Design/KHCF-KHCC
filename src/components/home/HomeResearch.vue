<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { research } from '@/data/landing'
import cells from '@/assets/home/research-cells.png'
import arrowWhite from '@/assets/home/icons/arrow-white.svg'

/** Figma 14 · Research & education: navy band, the copy reaching 200px over the photograph. */
const { tx } = useLocalized()
const { to } = useDoor()
</script>

<template>
  <section class="research" aria-labelledby="home-research">
    <div class="media">
      <img :src="cells" alt="" width="527" height="251" loading="lazy" />
    </div>
    <div class="inner">
      <div class="copy">
        <h2 id="home-research" class="title">
          <RouterLink :to="to(research.title.path)">{{ tx(research.title.label) }}</RouterLink>
        </h2>
        <p class="lede">{{ tx(research.lede) }}</p>
        <RouterLink v-for="a in research.actions" :key="a.path" :to="to(a.path)" class="action">
          <span>{{ tx(a.label) }}</span>
          <img :src="arrowWhite" alt="" width="30" height="30" class="kh-flip" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.research {
  position: relative;
  overflow: hidden;
  background: #06224c;
  color: #fff;
}
/* Phones: the photograph on top, fading into the navy. */
.media {
  position: relative;
  height: 160px;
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
  background: linear-gradient(to bottom, rgb(6 34 76 / 0) 62%, #06224c);
}
.inner {
  position: relative;
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
}
.copy {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 32px 16px;
}
.title {
  font-size: 1.5rem;
  line-height: 2.25rem;
  font-weight: 800;
}
.title a:hover {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
.lede {
  font-size: var(--text-kh-body);
  line-height: var(--text-kh-body--line-height);
  font-weight: 500;
}
.action {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 50px;
  padding: 8px 52px;
  border: 1.6px solid #fff;
  border-radius: var(--radius-kh-10);
  font-size: 1rem;
  line-height: 1.625rem;
  font-weight: 700;
  transition: background-color 0.15s;
}
.action img {
  position: absolute;
  inset-inline-end: 20px;
  top: 50%;
  width: 20px;
  height: 20px;
  translate: 0 -50%;
}
.action:hover {
  background: rgb(255 255 255 / 0.1);
}
.research :focus-visible {
  outline-color: #fff;
}

@media (width >= 48rem) {
  .research {
    min-height: 322px;
  }
  /* 720 of the 1440 artboard; the copy column (920) slides 200px over it. */
  .media {
    position: absolute;
    inset-block: 0;
    inset-inline-end: 0;
    width: 50%;
    height: auto;
  }
  .media::after {
    background: linear-gradient(to right, rgb(6 34 76 / 0) 62%, #06224c);
  }
  .media:dir(ltr)::after {
    background: linear-gradient(to left, rgb(6 34 76 / 0) 62%, #06224c);
  }
  .copy {
    gap: 18px;
    width: calc(50% + 200px);
    padding-block: 48px;
    padding-inline: 56px 144px;
  }
  .title {
    font-size: var(--text-kh-section);
    line-height: var(--text-kh-section--line-height);
    font-weight: 700;
  }
  .lede {
    font-size: var(--text-kh-intro);
    line-height: var(--text-kh-intro--line-height);
  }
  .action {
    width: 222px;
    min-height: 48px;
    padding-inline: 12px 38px;
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
  .action img {
    inset-inline-end: 18px;
  }
}

@media (48rem <= width < 64rem) {
  .research { min-height: 264px; }
  .copy { width: 55%; padding: 20px 32px; gap: 10px; }
  .title { font-size: 1.6rem; line-height: 1.5; }
  .action { width: 100%; }
}
</style>
