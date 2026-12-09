<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, Search, UserRound, X } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { HOME_PATH, NAV, NAV_KHCF_EXTRA, DOMAINS, type Door } from '@/data/site'
import BrandMark from './BrandMark.vue'
import DoorSwitch from './DoorSwitch.vue'

/** One header for both institutions: the navigation follows the door the visitor stands at. */
const { t } = useLocalized()
const { door, to, switchLocale, locale } = useDoor()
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

const doors: Door[] = ['khcf', 'khcc']
const menuItems = (d: Door) => (d === 'khcf' ? [...NAV.khcf, ...NAV_KHCF_EXTRA] : NAV.khcc)
</script>

<template>
  <header class="site-header vt-header">
    <div class="container-page bar">
      <RouterLink :to="to(HOME_PATH[door])" class="brand" :aria-label="`${t(`brand.${door}`)} · ${t('brand.home')}`">
        <BrandMark />
      </RouterLink>

      <nav class="primary" :aria-label="t('nav.primary')">
        <RouterLink v-for="item in NAV[door].filter((i) => !i.menuOnly)" :key="item.key" :to="to(item.path)" class="nav-link">
          {{ t(`nav.${door}.${item.key}`) }}
        </RouterLink>
      </nav>

      <div class="tools">
        <DoorSwitch class="door-switch" />
        <RouterLink :to="to('search')" class="icon-btn push" :aria-label="t('nav.search')" :title="t('nav.search')">
          <Search :size="20" aria-hidden="true" />
        </RouterLink>
        <RouterLink :to="to('account')" class="icon-btn hide-sm" :aria-label="t('nav.account')" :title="t('nav.account')">
          <UserRound :size="20" aria-hidden="true" />
        </RouterLink>
        <RouterLink
          :to="switchLocale"
          class="icon-btn lang"
          :lang="locale === 'ar' ? 'en' : 'ar'"
          :aria-label="t('lang.label')"
          :title="t('lang.label')"
        >
          {{ t('lang.short') }}
        </RouterLink>
        <button
          ref="menuButton"
          type="button"
          class="icon-btn menu-btn"
          :aria-expanded="open"
          aria-controls="site-menu"
          :aria-label="open ? t('nav.close') : t('nav.menu')"
          @click="open = !open"
        >
          <X v-if="open" :size="22" aria-hidden="true" />
          <Menu v-else :size="22" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div v-show="open" id="site-menu" class="menu-panel">
      <div class="container-page menu-grid">
        <section v-for="d in doors" :key="d" class="stone menu-col" :aria-labelledby="`menu-${d}`">
          <h2 :id="`menu-${d}`" class="text-[1.1rem] font-bold">
            {{ t(`brand.${d}`) }} <span class="engraved text-[12px]" dir="ltr">{{ DOMAINS[d] }}</span>
          </h2>
          <ul class="mt-2">
            <li v-for="item in menuItems(d)" :key="item.key">
              <RouterLink :to="to(item.path)" class="menu-link">{{ t(`nav.${d}.${item.key}`) }}</RouterLink>
            </li>
          </ul>
        </section>
        <RouterLink :to="to('account')" class="btn btn-line menu-account">
          <UserRound :size="18" aria-hidden="true" /> {{ t('nav.account') }}
        </RouterLink>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: relative;
  z-index: 30;
  background: var(--color-brand-700);
  color: #fff;
}
.bar {
  display: flex;
  align-items: center;
  gap: 18px;
  min-height: 76px;
}
.brand {
  flex: none;
  border-radius: 3px;
}
.brand:focus-visible,
.icon-btn:focus-visible,
.nav-link:focus-visible {
  outline-color: var(--color-sun-400);
}
.primary {
  display: flex;
  flex: 1;
  flex-wrap: nowrap;
  gap: 2px 4px;
}
.nav-link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 9px;
  border-radius: 2px;
  font-weight: 600;
  font-size: 15px;
  white-space: nowrap;
}
.nav-link:hover {
  background: rgb(255 255 255 / 0.1);
}
.nav-link.router-link-active {
  box-shadow: inset 0 -3px 0 var(--color-stone-100);
}
.tools {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-inline-start: auto;
}
.door-switch {
  margin-inline-end: 8px;
}
.icon-btn {
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 2px;
  font-weight: 700;
  font-size: 15px;
  color: #fff;
}
.icon-btn:hover {
  background: rgb(255 255 255 / 0.12);
}
.lang {
  font-size: 16px;
  box-shadow: inset 0 0 0 1.5px rgb(255 255 255 / 0.55);
}
.menu-btn {
  display: none;
}

.menu-panel {
  padding: 6px 0 22px;
  border-top: 1px solid rgb(255 255 255 / 0.18);
  background: var(--color-brand-700);
}
.menu-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding-top: 12px;
}
.menu-col {
  padding: 18px 18px 12px;
}
.menu-link {
  display: flex;
  align-items: center;
  min-height: 44px;
  border-bottom: 1px solid var(--color-stone-300);
  font-weight: 600;
  color: var(--color-ink-900);
}
li:last-child .menu-link {
  border-bottom: 0;
}
.menu-link:hover {
  color: var(--color-brand-700);
}
.menu-account {
  grid-column: 1 / -1;
  justify-self: start;
  color: #fff;
  box-shadow: inset 0 0 0 1.5px rgb(255 255 255 / 0.6);
}

@media (width < 75rem) {
  .primary {
    display: none;
  }
  .menu-btn {
    display: inline-grid;
  }
}
/* Phones: the two doors get their own full-width strip under the bar. */
@media (width < 44rem) {
  .bar {
    flex-wrap: wrap;
    gap: 10px 4px;
    padding-top: 10px;
  }
  .tools {
    display: contents;
  }
  .push {
    margin-inline-start: auto;
  }
  .door-switch {
    order: 10;
    display: flex;
    flex-basis: 100%;
    margin: 0 0 12px;
  }
  .door-switch :deep(.door) {
    flex: 1;
  }
  .hide-sm {
    display: none;
  }
  .menu-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
