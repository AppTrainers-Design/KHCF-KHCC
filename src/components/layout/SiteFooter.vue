<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { HOME_PATH, NAV, NAV_KHCF_EXTRA, DOMAINS, type Door } from '@/data/site'

/** The foundation course: both institutions' maps side by side, under one platform. */
const { t } = useLocalized()
const { to } = useDoor()
const doors: Door[] = ['khcf', 'khcc']
const items = (d: Door) => (d === 'khcf' ? [...NAV.khcf, ...NAV_KHCF_EXTRA] : NAV.khcc)
const platform = [
  { key: 'guide', path: 'guide' },
  { key: 'track', path: 'track' },
  { key: 'privacy', path: 'privacy' },
  { key: 'credits', path: 'credits' },
  { key: 'app', path: 'app' },
  { key: 'agent', path: 'agent' },
  { key: 'partner', path: 'partner' },
  { key: 'admin', path: 'admin' },
]
</script>

<template>
  <footer class="site-footer">
    <div class="foundation" aria-hidden="true" />
    <div class="container-page cols">
      <section v-for="d in doors" :key="d" :aria-labelledby="`foot-${d}`">
        <h2 :id="`foot-${d}`" class="text-[1.15rem] font-bold text-white">
          <RouterLink :to="to(HOME_PATH[d])">{{ t(`brand.${d}`) }}</RouterLink>
        </h2>
        <p class="domain" dir="ltr">{{ DOMAINS[d] }}</p>
        <ul class="links">
          <li v-for="item in items(d)" :key="item.key">
            <RouterLink :to="to(item.path)">{{ t(`nav.${d}.${item.key}`) }}</RouterLink>
          </li>
        </ul>
      </section>
      <section aria-labelledby="foot-platform">
        <h2 id="foot-platform" class="text-[1.15rem] font-bold text-white">{{ t('footer.platform') }}</h2>
        <p class="domain">{{ t('brand.platform') }}</p>
        <ul class="links">
          <li v-for="item in platform" :key="item.key">
            <RouterLink :to="to(item.path)">{{ t(`footer.${item.key}`) }}</RouterLink>
          </li>
        </ul>
      </section>
    </div>
    <div class="container-page fine">
      <p>{{ t('footer.note') }}</p>
      <p>{{ t('footer.photos') }}</p>
      <p dir="ltr" class="pair">© 2026 · {{ t('brand.pair') }}</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: clamp(56px, 8vw, 96px);
  background: var(--color-brand-950);
  color: var(--color-brand-100);
}
/* Two courses of limestone in running bond: the wall's footing. */
.foundation {
  height: 24px;
  background:
    repeating-linear-gradient(90deg, var(--color-stone-200) 0 136px, var(--color-stone-400) 136px 138px) 0 0 / 100% 12px no-repeat,
    repeating-linear-gradient(90deg, var(--color-stone-300) 0 68px, var(--color-stone-400) 68px 70px, var(--color-stone-300) 70px 136px, var(--color-stone-400) 136px 138px) 0 12px / 100% 12px no-repeat;
  box-shadow: inset 0 -1px 0 rgb(92 74 46 / 0.4), inset 0 12px 0 -11px rgb(92 74 46 / 0.35);
}
.cols {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
  padding-block: 44px 28px;
}
.domain {
  margin-top: 2px;
  font-size: 13px;
  color: var(--color-brand-200);
}
.links {
  margin-top: 14px;
  display: grid;
  gap: 2px;
}
.links a {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  font-size: 15px;
}
.links a:hover,
h2 a:hover {
  color: #fff;
  text-decoration: underline;
}
.site-footer :focus-visible {
  outline-color: var(--color-sun-400);
}
.fine {
  display: grid;
  gap: 6px;
  padding-block: 20px 32px;
  border-top: 1px solid rgb(210 234 244 / 0.16);
  font-size: 13px;
  line-height: 1.8;
  color: var(--color-brand-200);
}
.pair {
  text-align: start;
}
@media (width < 48rem) {
  .cols {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
}
</style>
