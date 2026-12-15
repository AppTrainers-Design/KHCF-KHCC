<script setup lang="ts">
import { ArrowDown } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { KH_PHOTOS } from '@/data/khPhotos'
import KhBreadcrumbs from './KhBreadcrumbs.vue'
import KhFeatureCards from './KhFeatureCards.vue'
import KhMainHero from './KhMainHero.vue'

defineEmits<{ quote: [] }>()
const { to } = useDoor()
const { l, tx } = useLocalized()
const t = (ar: string, en: string) => ({ ar, en })
const cards = [
  { title: t('الأفراد والعائلات', 'Individuals and families'), caption: t('تعرّف على شروط الاشتراك لك ولأفراد عائلتك، والوثائق التي تحتاجها قبل التقديم.', 'Learn about eligibility and the documents you and your family need before applying.'), action: t('تغطية الأفراد', 'Individual cover'), path: 'cci/individuals', icon: 'Users2' },
  { title: t('الشركات والمؤسسات', 'Companies and organisations'), caption: t('استكشف اشتراك الموظفين وخيارات التغطية الجماعية، وتواصل مع فريق البرنامج.', 'Explore employee membership and group cover options, and contact the programme team.'), action: t('تغطية الشركات', 'Corporate cover'), path: 'cci/companies', icon: 'Building2' },
]
const membership = [
  { label: t('تجديد العضوية', 'Renew membership'), path: 'cci/renew' },
  { label: t('تقديم شكوى', 'Submit a complaint'), path: 'cci/complaint' },
  { label: t('طلب مساعدة', 'Get help'), path: 'contact' },
  { label: t('تفاصيل العضوية', 'Membership details'), path: 'cci/membership' },
]
</script>

<template>
  <KhBreadcrumbs :current="t('تأمين رعاية', 'Care insurance')" />
  <KhMainHero :title="t('تأمين', 'Care')" :accent="t('رعاية', 'insurance')" :badge="t('التأمين ضد السرطان', 'Cancer care insurance')"
    :lede="t('تعرّف على خيارات التأمين ضد السرطان للأفراد والشركات، أو انتقل مباشرة لتجديد اشتراكك.', 'Explore cancer care insurance for individuals and companies, or go straight to renewing your membership.')" :photo="KH_PHOTOS.health">
    <template #actions>
      <button class="kh-btn kh-btn--primary" type="button" @click="$emit('quote')">{{ l('اشترك الآن', 'Enrol now') }}<ArrowDown :size="18" aria-hidden="true" /></button>
      <RouterLink class="kh-btn kh-outline" :to="to('cci/renew')">{{ l('تجديد الاشتراك', 'Renew membership') }}</RouterLink>
    </template>
  </KhMainHero>
  <KhFeatureCards :title="t('اختر نوع الاشتراك', 'Choose your membership type')" :cards="cards" class="cci-cards" />
  <section class="membership">
    <div class="kh-main-container member-layout">
      <div>
        <h2 class="kh-title">{{ l('هل لديك اشتراك قائم؟', 'Already a member?') }}</h2>
        <p>{{ l('انتقل إلى بوابة رعاية لمراجعة عضويتك وتفاصيل التجديد قبل إتمام الدفع.', 'Go to the Care portal to review your membership and renewal details before paying.') }}</p>
        <RouterLink class="kh-btn kh-btn--primary" :to="to('account')">{{ l('الانتقال إلى بوابة رعاية', 'Go to the Care portal') }}</RouterLink>
      </div>
      <ul>
        <li v-for="item in membership" :key="item.path"><RouterLink :to="to(item.path)">{{ tx(item.label) }}</RouterLink></li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.membership { background: var(--color-kh-fog); }
.member-layout { display: grid; align-items: center; gap: 24px; padding-block: 46px; }
.member-layout p { color: var(--color-kh-body); margin-block: 10px 14px; }
.member-layout ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.member-layout li a { display: grid; place-content: center; padding: 14px 8px; text-align: center; min-height: 78px; border-radius: var(--radius-kh-12); border: 1px solid var(--color-kh-line); background: #fff; font-weight: 700; color: var(--color-kh-primary); }
.cci-cards :deep(ul) { grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); }
.cci-cards :deep(.card) { min-height: 230px; }
@media (width >= 64rem) { .member-layout { grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); min-height: 350px; } }
</style>
