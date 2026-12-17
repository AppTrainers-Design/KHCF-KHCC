<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { appPromo } from '@/data/landing'
import phone from '@/assets/home/app-phone.png'
import logo from '@/assets/brand/khcf-khcc-logo.png'
import appStore from '@/assets/home/app-appstore.png'
import googlePlay from '@/assets/home/app-playstore.png'
import backdrop from '@/assets/home/app-backdrop.svg'

const { tx } = useLocalized()
const { to } = useDoor()
</script>

<template>
  <section class="app" aria-labelledby="home-app">
    <img :src="backdrop" alt="" class="backdrop" />
    <div class="inner">
      <div class="copy">
        <div class="identity">
          <span class="tile"><img :src="logo" alt="" /></span>
          {{ tx(appPromo.identity) }}
        </div>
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
      <img class="preview" :src="phone" :alt="tx(appPromo.phone)" width="734" height="400" loading="lazy" />
    </div>
  </section>
</template>

<style scoped>
.app {
  position: relative;
  overflow: hidden;
  background: linear-gradient(90deg, #c5e1ff, #d5ecff 30%, #edf7ff 65%, #f3f9ff);
}
.backdrop {
  position: absolute;
  width: 100%;
  height: 100%;
}
.inner {
  position: relative;
  display: grid;
  max-width: 1440px;
  margin-inline: auto;
}
.copy {
  display: grid;
  gap: 12px;
  padding: 28px 16px 0;
}
.identity {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-kh-primary);
}
.tile {
  padding: 8px;
  background: white;
  border-radius: 13px;
  box-shadow: 0 4px 12px #0535651a;
}
.tile img {
  width: 32px;
  height: 32px;
  object-fit: cover;
  object-position: right;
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
  width: min(100%, 370px);
}
.store {
  display: flex;
  justify-content: center;
  aspect-ratio: 175 / 53;
  overflow: hidden;
  border-radius: var(--radius-kh-8);
}
.store img {
  height: 100%;
  width: 100%;
  object-fit: cover;
  transform: scale(1.075, 1.064);
}
.store:hover img {
  filter: brightness(1.15);
}
.preview {
  width: 100%;
  max-width: 734px;
  height: auto;
  align-self: end;
  justify-self: center;
  mask-image: linear-gradient(transparent, black 10%), linear-gradient(90deg, transparent, black 3%, black 97%, transparent);
  mask-composite: intersect;
}
@media (width >= 48rem) {
  .inner {
    grid-template-columns: 1fr 51%;
    align-items: center;
  }
  .copy { padding: 32px 24px; }
  .title { font-size: clamp(1.625rem, 2.92vw, 2.625rem); line-height: 1.52; }
  .caption { font-size: 1.125rem; line-height: 2.125rem; }
  .stores { gap: 20px; margin-top: 20px; }
}
@media (width >= 72rem) {
  .app { border-top: 20px solid white; }
  .inner { margin-top: -20px; }
  .preview { position: relative; inset-inline-end: 4.6%; }
  .copy { padding-inline: min(9.3vw, 134px) 0; }
}
</style>
