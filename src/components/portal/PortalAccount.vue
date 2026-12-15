<script setup lang="ts">
import { ArrowLeft, HandHeart, Heart, ShieldCheck, Stethoscope } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { khTarget } from '@/data/khPages'
import { useTitle } from '@/composables/useTitle'
import { useToast } from '@/stores/useToast'
import { account as a } from '@/data/khPortal'
import noor from '@/assets/portal/patient-noor.jpg'

/** Figma 71 · حسابي (65:1555). */
const { tx } = useLocalized()
const toast = useToast()
const { to } = useDoor()
const ICONS = { Stethoscope, Heart, HandHeart, ShieldCheck }
const link = (item: (typeof a.menu)[number]) => to(item.frame ? khTarget(item.frame) ?? '' : item.to ?? '')
useTitle(() => tx(a.title))
const simulate = () => toast.show(tx(a.demoNote))
</script>

<template>
  <div class="acct">
    <div class="pt-head">
      <div>
        <h1 class="pt-title">{{ tx(a.title) }}</h1>
        <p class="pt-lede narrow">{{ tx(a.lede) }}</p>
      </div>
    </div>

    <section class="pt-card menu narrow" aria-labelledby="acct-menu-name">
      <div class="menu-who">
        <img :src="noor" alt="" width="48" height="48" />
        <span><strong id="acct-menu-name">{{ tx(a.personalRows[0].value) }}</strong><span dir="ltr">{{ a.email }}</span></span>
      </div>
      <ul>
        <li v-for="item in a.menu" :key="item.icon">
          <RouterLink :to="link(item)" class="menu-link">
            <component :is="ICONS[item.icon]" :size="20" aria-hidden="true" />
            <span>{{ tx(item.label) }}</span>
            <ArrowLeft class="kh-flip" :size="18" aria-hidden="true" />
          </RouterLink>
        </li>
      </ul>
    </section>
<div class="wide">

    <section class="pt-card profile" aria-labelledby="acct-name">
      <img :src="noor" alt="" width="108" height="108" />
      <div class="profile-copy">
        <h2 id="acct-name">{{ tx(a.personalRows[0].value) }}</h2>
        <p>{{ tx(a.kind) }}</p>
      </div>
      <button type="button" class="pt-btn pt-btn--soft profile-edit" @click="simulate">{{ tx(a.edit) }}</button>
    </section>

    <div class="acct-grid">
      <section v-for="group in [{ id: 'personal', title: a.personal, rows: a.personalRows }, { id: 'contact', title: a.contact, rows: a.contactRows }]" :key="group.id" class="pt-card" :aria-labelledby="`acct-${group.id}`">
        <h2 :id="`acct-${group.id}`" class="acct-heading">{{ tx(group.title) }}</h2>
        <dl class="rows">
          <div v-for="row in group.rows" :key="row.label.ar" class="row">
            <dt>{{ tx(row.label) }}</dt>
            <dd :dir="/[@+]/.test(row.value.ar) ? 'ltr' : undefined">{{ tx(row.value) }}</dd>
          </div>
        </dl>
      </section>
    </div>

    <section class="pt-card security" aria-labelledby="acct-security">
      <h2 id="acct-security" class="acct-heading">{{ tx(a.security) }}</h2>
      <p>{{ tx(a.securityText) }}</p>
      <button type="button" class="pt-btn pt-btn--soft" @click="simulate">{{ tx(a.password) }}</button>
    </section>
  </div>
  </div>
</template>

<style scoped>
.acct {
  display: grid;
  gap: 16px;
}
.acct > .pt-head {
  margin-block-end: 4px;
}
.profile {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 20px;
}
.profile img {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  object-fit: cover;
}
.profile-copy {
  flex: 1;
}
.profile h2 {
  font-size: 1.375rem;
  font-weight: 700;
}
.profile p {
  color: var(--color-kh-body);
  font-weight: 700;
}
.profile-edit {
  min-width: 170px;
}
.acct-grid {
  display: grid;
  gap: 16px;
}
.acct-heading {
  font-size: 1.25rem;
  font-weight: 700;
}
.rows {
  margin-block-start: 12px;
}
.row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-block: 16px;
  border-block-start: 1px solid var(--pt-line);
}
.row dt {
  color: var(--color-kh-body);
}
.row dd {
  color: var(--color-kh-ink);
  font-weight: 700;
}
.security {
  display: grid;
  gap: 14px;
}
.security p {
  color: var(--color-kh-body);
  font-weight: 700;
}
.security .pt-btn {
  justify-self: start;
  min-width: 190px;
}

@media (width >= 48rem) {
  .acct-grid {
    grid-template-columns: 1fr 1fr;
  }
  .profile {
    padding: 28px 32px;
  }
  .profile img {
    width: 108px;
    height: 108px;
  }
  .profile h2 {
    font-size: 1.625rem;
  }
  .row {
    display: grid;
    grid-template-columns: 1fr 1.4fr;
    font-size: 1rem;
  }
  .row dd {
    font-size: 1.0625rem;
  }
  .security {
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: 40px;
  }
}
.wide {
  display: none;
}
.menu {
  padding-block: 8px;
}
.menu-who {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-block: 14px;
  border-block-end: 1px solid var(--pt-line);
}
.menu-who img {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}
.menu-who > span {
  display: grid;
  gap: 2px;
}
.menu-who strong {
  color: var(--color-kh-ink);
  font-size: 1.125rem;
}
.menu-who span span {
  justify-self: start;
  color: var(--color-kh-body);
  font-size: 0.875rem;
}
.menu li + li .menu-link {
  border-block-start: 1px solid var(--pt-line);
}
.menu-link {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 54px;
  color: var(--color-kh-ink);
  font-weight: 700;
}
.menu-link svg {
  color: var(--color-kh-primary);
}
.menu-link span {
  flex: 1;
}
.menu-link:hover span {
  color: var(--color-kh-primary);
}
@media (width >= 64rem) {
  .narrow {
    display: none;
  }
  .wide {
    display: grid;
    gap: 16px;
  }
}
</style>
