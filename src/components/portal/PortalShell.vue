<script setup lang="ts">
import { patientSession } from '@/services/patientSession'
import { computed, ref } from 'vue'
import { ArrowLeft, Bell, CircleHelp, LogOut, Search, UserRound } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { khTarget } from '@/data/khPages'
import { portalPath, shell, type NavKey } from '@/data/khPortal'
import PortalIcon from './PortalIcon.vue'
import logo from '@/assets/brand/khcf-khcc-logo.png'
import noor from '@/assets/portal/patient-noor.jpg'

/** Figma portal frame: the navy sidebar and white top bar around every signed-in screen. */
/** focus: the request flow, whose 834 and 390 frames drop the records pills; foot: the three links those frames end with */
const props = defineProps<{ active: NavKey; focus?: boolean; foot?: boolean }>()
const { to, switchLocale } = useDoor()
const { tx, l } = useLocalized()
const go = (view: string) => to(portalPath(view))
const contact = computed(() => to(khTarget('65:1539') ?? 'contact'))
const primary = computed(() => shell.primary.map((key) => shell.nav.find((item) => item.key === key)!))
const records = computed(() => shell.nav.filter((item) => !shell.primary.includes(item.key)))
const bell = ref(false)
const current = (key: NavKey) => (props.active === key ? 'page' : undefined)
</script>

<template>
  <div class="kh pt-shell">
    <aside class="pt-sidebar" :aria-label="tx(shell.portal)">
      <div class="pt-sidebar-inner">
      <RouterLink :to="to('')" class="pt-brand">
        <span class="pt-mark"><img :src="logo" alt="" width="376" height="72" /></span>
        <span class="pt-brand-names"><span>{{ tx(shell.brand[0]) }}</span><span>{{ tx(shell.brand[1]) }}</span></span>
      </RouterLink>
      <p class="pt-side-label">{{ tx(shell.portal) }}</p>
      <nav :aria-label="tx(shell.portal)">
        <ul class="pt-side-nav">
          <li v-for="item in shell.nav" :key="item.key">
            <RouterLink :to="go(item.view)" :aria-current="current(item.key)">
              <PortalIcon :name="item.icon" :size="20" />{{ tx(item.label) }}
            </RouterLink>
          </li>
        </ul>
      </nav>
      <div class="pt-side-foot">
        <RouterLink :to="contact" class="pt-help">
          <strong><CircleHelp :size="20" aria-hidden="true" />{{ tx(shell.help) }}</strong>
          <span>{{ tx(shell.helpLink) }} <ArrowLeft class="kh-flip" :size="16" aria-hidden="true" /></span>
        </RouterLink>
        <ul class="pt-side-nav pt-side-nav--end">
          <li><RouterLink :to="go('account')" :aria-current="current('settings')"><UserRound :size="20" aria-hidden="true" />{{ tx(shell.settings) }}</RouterLink></li>
          <li><RouterLink :to="go('sign-in')" @click.capture="patientSession.end()"><LogOut class="kh-flip" :size="20" aria-hidden="true" />{{ tx(shell.signOut) }}</RouterLink></li>
        </ul>
      </div>
      </div>
    </aside>

    <div class="pt-body">
      <header class="pt-top">
        <RouterLink :to="to('')" class="pt-top-brand" :aria-label="tx(shell.brand[0])">
          <img :src="logo" alt="" width="376" height="72" />
        </RouterLink>
        <nav class="pt-actions" :aria-label="l('إجراءات سريعة', 'Quick actions')">
          <RouterLink v-for="action in shell.actions" :key="action.view" :to="go(action.view)" class="pt-action" :class="{ 'pt-action--primary': action.primary }">
            {{ tx(action.label) }}
          </RouterLink>
        </nav>
        <div class="pt-tools">
          <div class="pt-bell">
            <button type="button" class="pt-tool" :aria-expanded="bell" :aria-label="tx(shell.notifications)" @click="bell = !bell"><Bell :size="19" aria-hidden="true" /></button>
            <p v-if="bell" class="pt-bell-panel" role="status">{{ tx(shell.noNotifications) }}</p>
          </div>
          <RouterLink :to="to(khTarget('65:1556') ?? 'search')" class="pt-tool pt-tool--wide" :aria-label="tx(shell.search)"><Search :size="19" aria-hidden="true" /></RouterLink>
          <RouterLink :to="contact" class="pt-tool pt-tool--narrow" :aria-label="tx(shell.help)"><CircleHelp :size="20" aria-hidden="true" /></RouterLink>
          <RouterLink :to="go('sign-in')" @click.capture="patientSession.end()" class="pt-tool pt-tool--narrow" :aria-label="tx(shell.signOut)"><LogOut class="kh-flip" :size="20" aria-hidden="true" /></RouterLink>
          <RouterLink :to="switchLocale" class="pt-tool pt-lang" :lang="l('en', 'ar')">{{ l('EN', 'ع') }}</RouterLink>
          <RouterLink :to="go('account')" class="pt-user">
            <img :src="noor" alt="" width="38" height="38" />
            <span><strong>{{ tx(shell.user) }}</strong><small>{{ tx(shell.userKind) }}</small></span>
          </RouterLink>
        </div>
      </header>

      <nav class="pt-pills" :aria-label="tx(shell.portal)">
        <ul class="pt-pills-main">
          <li v-for="item in primary" :key="item.key"><RouterLink :to="go(item.view)" :aria-current="current(item.key)">{{ tx(item.label) }}</RouterLink></li>
        </ul>
        <ul v-if="!focus" class="pt-pills-records">
          <li v-for="item in records" :key="item.key"><RouterLink :to="go(item.view)" :aria-current="current(item.key)">{{ tx(item.label) }}</RouterLink></li>
        </ul>
      </nav>

      <div class="pt-content">
        <slot />
        <nav v-if="foot" class="pt-foot" :aria-label="l('روابط الموقع', 'Site links')">
          <RouterLink :to="to(khTarget('51:1520') ?? 'khcc/doctors')">{{ tx(shell.foot[0]) }}</RouterLink>
          <RouterLink :to="to(khTarget('65:1580') ?? '')">{{ tx(shell.foot[1]) }}</RouterLink>
          <RouterLink :to="to('')">{{ tx(shell.foot[2]) }}</RouterLink>
        </nav>
      </div>
    </div>
  </div>
</template>
