<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { FileText } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { khTarget } from '@/data/khPages'
import { newRequest as n, portalPath, type Track } from '@/data/khPortal'
import PortalIcon from './PortalIcon.vue'
import photo from '@/assets/pages/main/patient-portal.jpg'

/** Figma 05 · طلب علاج جديد (51:1058): choose where you live, then continue to that form. */
const router = useRouter()
const { to } = useDoor()
const { tx } = useLocalized()
useTitle(() => tx(n.title))
const choice = ref<Track>('local')
</script>

<template>
  <div class="new">
    <form class="new-copy" @submit.prevent="router.push(to(portalPath(`requests/new/${choice}`)))">
      <h1 class="pt-title">{{ tx(n.title) }}</h1>
      <p class="pt-lede new-lede">{{ tx(n.lede) }}</p>
      <fieldset class="choices">
        <legend class="sr-only">{{ tx(n.lede) }}</legend>
        <label v-for="item in n.choices" :key="item.key" class="choice" :class="{ on: choice === item.key }">
          <input v-model="choice" type="radio" name="track" :value="item.key" />
          <PortalIcon :name="item.icon" :size="34" />
          <strong>{{ tx(item.title) }}</strong>
          <span>{{ tx(item.caption) }}</span>
        </label>
      </fieldset>
      <button type="submit" class="pt-btn pt-btn--primary next pt-pre">{{ tx(n.next) }}</button>
      <RouterLink :to="to(khTarget('65:1506') ?? '')" class="pt-link prepare"><FileText :size="18" aria-hidden="true" />{{ tx(n.prepare) }}</RouterLink>
    </form>
    <img class="pt-photo new-photo" :src="photo" alt="" width="410" height="398" />
  </div>
</template>

<style scoped>
.new {
  display: grid;
  gap: 24px;
  align-items: center;
  padding-block: 12px;
}
.new-lede {
  font-weight: 500;
}
.choices {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-block-start: 22px;
  border: 0;
  padding: 0;
}
.choice {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 6px;
  padding: 26px 14px 22px;
  border: 1px solid var(--pt-line);
  border-radius: 14px;
  background: #fff;
  color: var(--color-kh-primary);
  text-align: center;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}
.choice:hover {
  border-color: #9ec9ff;
}
.choice.on {
  border-color: var(--color-kh-primary);
  background: #f0f7ff;
}
.choice input {
  position: absolute;
  top: 12px;
  inset-inline-start: 12px;
  width: 16px;
  height: 16px;
  accent-color: var(--color-kh-primary);
}
.choice strong {
  margin-block-start: 8px;
  color: var(--color-kh-ink);
  font-size: 1.0625rem;
}
.choice span {
  color: var(--color-kh-body);
  font-size: 0.8125rem;
}
.next {
  min-width: 160px;
  margin-block-start: 22px;
  border-radius: 99px;
}
.prepare {
  display: flex;
  width: fit-content;
  margin-block-start: 24px;
  font-size: 1rem;
}
.new-photo {
  display: none;
}

@media (width >= 48rem) {
  .new {
    grid-template-columns: minmax(0, 1fr) minmax(0, 340px);
    gap: 36px;
  }
  .new-photo {
    display: block;
    aspect-ratio: 410 / 398;
  }
  .choice strong {
    font-size: 1.125rem;
  }
  .next {
    display: flex;
    width: fit-content;
  }
}
@media (width >= 64rem) {
  .new {
    grid-template-columns: minmax(0, 640px) minmax(0, 410px);
    justify-content: space-between;
    padding-block: 40px;
  }
}
/* 390 frame: the two tracks stack as rows, icon first and the radio at the far end */
@media (width < 48rem) {
  .choices {
    grid-template-columns: 1fr;
  }
  .choice {
    grid-template-columns: auto 1fr;
    justify-items: start;
    column-gap: 14px;
    row-gap: 2px;
    padding: 16px 16px 16px 44px;
    text-align: start;
  }
  .choice > :deep(svg) {
    grid-row: 1 / span 2;
    align-self: center;
    box-sizing: content-box;
    width: 22px;
    height: 22px;
    padding: 9px;
    border-radius: 50%;
    background: var(--color-kh-sky);
  }
  .choice strong {
    margin: 0;
  }
  .choice input {
    top: 50%;
    inset-inline: auto 16px;
    translate: 0 -50%;
  }
  .next {
    width: 100%;
  }
}
</style>
