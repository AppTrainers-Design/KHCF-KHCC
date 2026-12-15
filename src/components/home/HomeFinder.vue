<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { finder } from '@/data/landing'
import { specialties } from '@/data/home'
import finderIcon from '@/assets/home/icons/finder.svg'
import searchIcon from '@/assets/home/icons/search-white.svg'

/** Figma 06 · Physician finder: name and specialty go straight into the doctors' directory. */
const { tx } = useLocalized()
const { to } = useDoor()
const router = useRouter()

const name = ref('')
const specialty = ref('')

function search() {
  const query: Record<string, string> = {}
  if (name.value.trim()) query.q = name.value.trim()
  if (specialty.value) query.specialty = specialty.value
  router.push({ path: to('khcc/doctors'), query })
}
</script>

<template>
  <section class="finder-wrap" aria-labelledby="home-finder">
    <form class="finder" role="search" @submit.prevent="search">
      <h2 id="home-finder" class="label">
        <img :src="finderIcon" alt="" width="66" height="66" />
        <span>{{ tx(finder.title) }}</span>
      </h2>
      <span class="divider" aria-hidden="true" />
      <div class="fields">
        <label class="finder-field">
          <span class="visually-hidden">{{ tx(finder.name) }}</span>
          <input v-model="name" type="search" :placeholder="tx(finder.name)" autocomplete="off" />
        </label>
        <label class="finder-field select">
          <span class="visually-hidden">{{ tx(finder.specialty) }}</span>
          <select v-model="specialty">
            <option value="">{{ tx(finder.allSpecialties) }}</option>
            <option v-for="s in specialties" :key="s.id" :value="s.id">{{ tx(s.name) }}</option>
          </select>
          <span class="chevron" aria-hidden="true">⌄</span>
        </label>
        <button type="submit" class="kh-btn kh-btn--primary submit">
          <img :src="searchIcon" alt="" width="30" height="30" />
          {{ tx(finder.submit) }}
        </button>
      </div>
    </form>
  </section>
</template>

<style scoped>
.finder-wrap {
  width: 100%;
  max-width: 1440px;
  margin-inline: auto;
  padding: 32px 16px;
}
.finder {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px 16px;
  border-radius: var(--radius-kh-24);
  background: var(--color-kh-sky);
}
.label {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: var(--text-kh-title);
  line-height: var(--text-kh-title--line-height);
  font-weight: 700;
}
.label img {
  width: 38px;
  height: 38px;
}
.divider {
  display: none;
}
.fields {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.finder-field {
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-width: 0;
}
.finder-field input,
.finder-field select {
  width: 100%;
  height: 50px;
  padding: 8px 16px;
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-10);
  background: #fff;
  font: inherit;
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-kh-ink);
}
.finder-field input::placeholder {
  color: var(--color-kh-muted);
  opacity: 1;
}
.finder-field input:focus-visible,
.finder-field select:focus-visible {
  outline: 2.5px solid var(--color-kh-primary);
  outline-offset: 1px;
}
.select select {
  appearance: none;
  padding-inline-end: 44px;
  color: var(--color-kh-muted);
  cursor: pointer;
}
.chevron {
  position: absolute;
  inset-inline-end: 16px;
  top: 50%;
  translate: 0 -62%;
  color: var(--color-kh-primary);
  font-size: var(--text-kh-title);
  font-weight: 700;
  pointer-events: none;
}
.submit {
  min-height: 46px;
  font-size: 1.125rem;
}
.submit img {
  width: 20px;
  height: 20px;
}

@media (width >= 64rem) {
  .finder-wrap {
    padding: 24px 24px 28px;
  }
  .finder {
    flex-direction: row;
    align-items: center;
    gap: 32px;
    padding: 26px 36px;
  }
  .label {
    flex: none;
    font-size: var(--text-kh-title);
    line-height: var(--text-kh-title--line-height);
  }
  .label img {
    width: 66px;
    height: 66px;
  }
  .divider {
    display: block;
    flex: none;
    width: 1px;
    height: 62px;
    background: var(--color-kh-gray);
  }
  .fields {
    flex: 1;
    flex-direction: row;
    align-items: center;
    gap: 12px;
  }
  .finder-field input,
  .finder-field select {
    height: 50px;
    font-size: var(--text-kh-body);
  }
  .submit {
    flex: none;
    width: 180px;
    min-height: 48px;
    font-size: var(--text-kh-action);
    line-height: var(--text-kh-action--line-height);
  }
  .submit img {
    width: 20px;
    height: 20px;
  }
}

@media (48rem <= width < 64rem) {
  .finder-wrap { padding-inline: 32px; }
  .fields { flex-direction: row; gap: 10px; }
  .submit { width: 120px; }
}
</style>
