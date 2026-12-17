<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { UserRound } from 'lucide-vue-next'
import { useRoute } from 'vue-router'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { KH_NAV, KH_PORTAL } from '@/data/site'
import logo from '@/assets/brand/khcf-khcc-logo.png'
import searchIcon from '@/assets/home/icons/search.svg'

/** One header for the joint platform (Figma 01 · Header); phones fold the links into a menu. */
const { t, tx } = useLocalized()
const { to, switchLocale, locale } = useDoor()
const route = useRoute()

const open = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
watch(() => route.fullPath, () => (open.value = false))

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) {
    open.value = false
    menuButton.value?.focus()
  }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <header class="site-header kh vt-header" :class="{ home: route.name === 'home' }">
    <div class="kh-page bar">
      <RouterLink :to="to('')" class="brand" :aria-label="`${t('brand.khcf')} · ${t('brand.khcc')} · ${t('brand.home')}`">
        <img :src="logo" alt="" width="376" height="72" />
      </RouterLink>

      <nav class="primary" :aria-label="t('nav.primary')">
        <RouterLink v-for="item in KH_NAV" :key="item.path" :to="to(item.path)" class="nav-link">
          {{ tx(item.label) }}
        </RouterLink>
      </nav>

      <div class="tools">
        <RouterLink
          :to="switchLocale"
          class="kh-circle tool lang"
          :lang="locale === 'ar' ? 'en' : 'ar'"
          :aria-label="t('lang.label')"
          :title="t('lang.label')"
        >
          {{ t('lang.short') }}
        </RouterLink>
        <RouterLink :to="to('account')" class="kh-circle tool account" :aria-label="t('nav.account')" :title="t('nav.account')">
          <UserRound :size="20" aria-hidden="true" />
        </RouterLink>
        <RouterLink :to="to('search')" class="kh-circle tool search" :aria-label="t('nav.search')" :title="t('nav.search')">
          <img :src="searchIcon" alt="" width="24" height="24" />
        </RouterLink>
        <RouterLink :to="to(KH_PORTAL.path)" class="kh-btn kh-btn--primary portal">{{ tx(KH_PORTAL.label) }}</RouterLink>
        <button
          ref="menuButton"
          type="button"
          class="menu-btn"
          :class="{ open }"
          :aria-expanded="open"
          aria-controls="site-menu"
          :aria-label="open ? t('nav.close') : t('nav.menu')"
          @click="open = !open"
        >
          <span class="line" />
          <span class="line" />
          <span class="line" />
        </button>
      </div>
    </div>

    <div v-show="open" id="site-menu" class="menu-panel">
      <nav class="kh-page" :aria-label="t('nav.menu')">
        <ul>
          <li v-for="item in KH_NAV" :key="item.path">
            <RouterLink :to="to(item.path)" class="menu-link">{{ tx(item.label) }}</RouterLink>
          </li>
          <li v-if="route.name === 'home'">
            <RouterLink :to="switchLocale" class="menu-link">{{ t('lang.label') }}</RouterLink>
          </li>
          <li v-else>
            <RouterLink :to="to('account')" class="menu-link">{{ t('nav.account') }}</RouterLink>
          </li>
        </ul>
        <RouterLink :to="to(KH_PORTAL.path)" class="kh-btn kh-btn--primary menu-portal">{{ tx(KH_PORTAL.label) }}</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: relative;
  z-index: 30;
  background: #fff;
}
.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 72px;
}
.brand {
  flex: none;
  border-radius: 4px;
}
.brand img {
  display: block;
  width: 166px;
  height: auto;
}

.primary {
  display: none;
}
.nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-size: 1rem;
  line-height: 2rem;
  font-weight: 700;
  white-space: nowrap;
  color: var(--color-kh-ink);
}
.nav-link:hover,
.nav-link.router-link-active {
  color: var(--color-kh-primary);
}
.nav-link:hover {
  text-decoration: underline;
}

.tools {
  display: flex;
  align-items: center;
  gap: 4px;
}
.tool {
  width: 44px;
  height: 44px;
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--color-kh-ink);
}
.tool:hover {
  border-color: var(--color-kh-primary);
}
/* Phones show the bare search glyph and a small language switch (Figma mobile header). */
.search {
  border-color: transparent;
}
.search img {
  width: 22px;
  height: 22px;
}
.lang {
  border-color: transparent;
}
.portal {
  display: none;
}

.menu-btn {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 4px;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-kh-8);
}
.menu-btn .line {
  width: 22px;
  height: 2px;
  border-radius: 2px;
  background: var(--color-kh-ink);
  transition:
    transform 0.2s var(--ease-out),
    opacity 0.2s;
}
.menu-btn.open .line:nth-child(1) {
  transform: translateY(6px) rotate(45deg);
}
.menu-btn.open .line:nth-child(2) {
  opacity: 0;
}
.menu-btn.open .line:nth-child(3) {
  transform: translateY(-6px) rotate(-45deg);
}

.menu-panel {
  position: absolute;
  inset-inline: 0;
  top: 100%;
  padding-bottom: 20px;
  border-top: 1px solid var(--color-kh-line);
  background: #fff;
  box-shadow: var(--shadow-kh-lift);
}
.menu-link {
  display: flex;
  align-items: center;
  min-height: 52px;
  border-bottom: 1px solid var(--color-kh-line);
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-kh-ink);
}
.menu-link:hover,
.menu-link.router-link-active {
  color: var(--color-kh-primary);
}
.menu-portal {
  width: 100%;
  min-height: 50px;
  margin-top: 16px;
  font-size: var(--text-kh-title);
}

/* Desktop: Web / Header / Desktop, 1440 × 68 on 96px margins; the links share the free space evenly. */
.account { display: none; }
.home .account {
  display: inline-grid;
  color: var(--color-kh-primary);
  border-color: #cfe4ff;
  background: #edf5ff;
}
@media (width < 72rem) {
  .home .lang { display: none; }
  .home .search { order: -1; }
  .home .portal { order: -2; }
}
@media (width < 48rem) {
  .home .brand img { width: min(41vw, 166px); }
  .home .tools { gap: 0; }
  .home .account { width: 40px; height: 40px; }
}
@media (width >= 48rem) {
  .account { display: inline-grid; }
}
@media (48rem <= width < 72rem) {
  .bar { min-height: 86px; padding-inline: 32px; }
  .brand img { width: 210px; }
  .tools { flex: 1; max-width: 472px; justify-content: space-between; }
  .portal { display: inline-flex; order: -1; min-height: 50px; min-width: 134px; }
  .tool { border-color: var(--color-kh-line); }
}
@media (width >= 72rem) {
  .bar {
    min-height: 68px;
    padding-block: 12px;
  }
  .brand img {
    width: 200px;
  }
  .primary {
    display: flex;
    flex: 1;
    justify-content: space-evenly;
  }
  .nav-link {
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
  .tools {
    gap: 16px;
  }
  .tool {
    border-color: var(--color-kh-line);
  }
  .search img {
    width: 20px;
    height: 20px;
  }
  .portal {
    display: inline-flex;
    width: 132px;
    height: 44px;
    min-height: 0;
    padding-block: 0;
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
  .menu-btn,
  .menu-panel {
    display: none !important;
  }
}
</style>
