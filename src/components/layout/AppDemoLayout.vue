<script setup lang="ts">
import { House, HandHeart, ShieldCheck, UserRound, Bell } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import logo from '@/assets/brand/khcf-khcc-logo.png'

const { to, website, switchLocale } = useDoor()
const { l, t } = useLocalized()
const tabs = [
  { path: '', icon: House, ar: 'الرئيسية', en: 'Home' },
  { path: 'donate', icon: HandHeart, ar: 'تبرّع', en: 'Give' },
  { path: 'cci', icon: ShieldCheck, ar: 'تأمين CCI', en: 'CCI' },
  { path: 'account', icon: UserRound, ar: 'حسابي', en: 'Account' },
  { path: 'app/notifications', icon: Bell, ar: 'الإشعارات', en: 'Alerts' },
]
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <RouterLink :to="to('')" class="stone logo">
        <img :src="logo" :alt="t('brand.pair')" width="154" height="30" />
      </RouterLink>
      <div class="flex flex-wrap items-center gap-2">
        <RouterLink :to="website('')" class="head-link">{{ l('الموقع', 'Website') }}</RouterLink>
        <RouterLink :to="switchLocale" class="head-link" :aria-label="t('lang.label')">{{ t('lang.short') }}</RouterLink>
      </div>
    </header>
    <div class="app-view">
      <RouterView />
    </div>
    <nav class="app-tabs" :aria-label="l('تنقّل التطبيق', 'App navigation')">
      <RouterLink v-for="tab in tabs" :key="tab.path" :to="to(tab.path)" :class="{ home: !tab.path }">
        <component :is="tab.icon" :size="19" aria-hidden="true" />
        <span>{{ l(tab.ar, tab.en) }}</span>
      </RouterLink>
    </nav>
  </div>
</template>

<style scoped>
.app-shell { min-height: calc(100dvh - 70px); background: var(--color-stone-50); }
.app-view { container: flow / inline-size; min-height: 65dvh; padding-bottom: 26px; }
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  background: var(--color-brand-700);
}
.logo { padding: 7px; flex-shrink: 0; }
.logo img { width: min(154px, 44vw); height: auto; }
.head-link { color: white; min-height: 42px; display: inline-flex; align-items: center; padding-inline: 6px; text-decoration: underline; }
.app-header :focus-visible { outline-color: var(--color-sun-400); }
.app-tabs {
  position: sticky;
  bottom: 0;
  z-index: 20;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  background: var(--color-stone-50);
  border-top: 1px solid var(--color-stone-400);
  padding-bottom: env(safe-area-inset-bottom);
}
.app-tabs a {
  display: grid;
  place-items: center;
  align-content: center;
  gap: 4px;
  min-height: 58px;
  padding: 3px;
  color: var(--color-brand-800);
  font-size: 12.5px;
  font-weight: 600;
  text-align: center;
}
.app-tabs a.router-link-exact-active,
.app-tabs a.router-link-active:not(.home) { background: var(--color-stone-200); color: var(--color-ink-900); }
.app-tabs a:focus-visible { outline-offset: -4px; }
@media (width >= 48rem) {
  .app-shell {
    --device-radius: 26px;
    --screen-radius: calc(var(--device-radius) - 8px);
    max-width: 32rem;
    margin: 28px auto 44px;
    border: 8px solid var(--color-brand-950);
    border-radius: var(--device-radius);
    box-shadow: var(--shadow-block);
  }
  .app-header { border-radius: var(--screen-radius) var(--screen-radius) 0 0; }
  .app-tabs { border-radius: 0 0 var(--screen-radius) var(--screen-radius); }
}
@media print {
  .app-shell { max-width: none; min-height: 0; margin: 0; border: 0; box-shadow: none; }
  .app-view { min-height: 0; padding: 0; }
  .app-header, .app-tabs { display: none; }
}
</style>
