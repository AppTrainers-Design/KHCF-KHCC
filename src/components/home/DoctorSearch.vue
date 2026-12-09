<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { specialties } from '@/data/home'

/** Find a doctor by name or specialty. `compact` is the version set into the Center's pier. */
const props = defineProps<{ compact?: boolean; idPrefix: string }>()
const { t, tx } = useLocalized()
const { to } = useDoor()
const router = useRouter()

const q = ref('')
const specialty = ref('')

function submit() {
  const query: Record<string, string> = {}
  if (q.value.trim()) query.q = q.value.trim()
  if (specialty.value) query.specialty = specialty.value
  router.push({ path: to('khcc/doctors'), query })
}
</script>

<template>
  <form role="search" class="finder" :class="{ compact: props.compact }" @submit.prevent="submit">
    <label :for="`${idPrefix}-q`" class="visually-hidden">{{ t('doctor.query') }}</label>
    <div class="row">
      <input
        :id="`${idPrefix}-q`"
        v-model="q"
        class="field"
        type="search"
        autocomplete="off"
        :placeholder="t('doctor.query')"
      />
      <button v-if="compact" type="submit" class="btn btn-ink shrink-0" :aria-label="t('doctor.cta')">
        <Search :size="18" aria-hidden="true" />
      </button>
    </div>
    <div v-if="!compact" class="row mt-3">
      <label :for="`${idPrefix}-s`" class="visually-hidden">{{ t('doctor.specialty') }}</label>
      <select :id="`${idPrefix}-s`" v-model="specialty" class="field">
        <option value="">{{ t('doctor.any') }}</option>
        <option v-for="s in specialties" :key="s.id" :value="s.id">{{ tx(s.name) }}</option>
      </select>
      <button type="submit" class="btn btn-sun shrink-0">
        <Search :size="18" aria-hidden="true" />
        {{ t('doctor.cta') }}
      </button>
    </div>
  </form>
</template>

<style scoped>
.row {
  display: flex;
  gap: 8px;
}
.compact .btn {
  width: 46px;
  padding: 0;
}
</style>
