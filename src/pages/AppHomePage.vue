<script setup lang="ts">
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import PageHero from '@/components/page/PageHero.vue'
import QuickDonate from '@/components/home/QuickDonate.vue'
import DoctorSearch from '@/components/home/DoctorSearch.vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'

const { to } = useDoor()
const { l, tx, isAr } = useLocalized()
const title = { ar: 'تطبيق المؤسسة والمركز', en: 'KHCF · KHCC app' }
useTitle(() => tx(title))
</script>

<template>
  <PageHero :title="title" :lede="{ ar: 'تبرّع وتابع تأمين CCI وابحث عن طبيب من التطبيق.', en: 'Give, manage CCI cover and find a doctor from the app.' }" />
  <div class="container-page hub">
    <QuickDonate />
    <section class="stone stone--pale panel" aria-labelledby="app-cover-heading">
      <h2 id="app-cover-heading" class="text-[1.35rem] font-bold">{{ l('تأمين CCI', 'CCI cover') }}</h2>
      <ul class="actions">
        <li v-for="action in [
          { to: 'account', ar: 'بطاقتي وإيصالاتي', en: 'My card and receipts' },
          { to: 'cci/renew', ar: 'جدّد اشتراكك', en: 'Renew cover' },
        ]" :key="action.to">
          <RouterLink :to="to(action.to)" class="link">
            {{ l(action.ar, action.en) }} <component :is="isAr ? ArrowLeft : ArrowRight" :size="16" aria-hidden="true" />
          </RouterLink>
        </li>
      </ul>
    </section>
    <DoctorSearch id-prefix="app-doctor" />
  </div>
</template>

<style scoped>
.hub { display: grid; gap: 10px; margin-top: 20px; }
.panel { padding: 22px; }
.actions { margin-top: 10px; }
.actions li { border-top: 1px solid var(--color-stone-400); }
.actions a { min-height: 46px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
</style>
