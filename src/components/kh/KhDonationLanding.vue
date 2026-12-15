<script setup lang="ts">
import { computed } from 'vue'
import { ArrowDown, Gift, HandHeart, Heart, RefreshCw } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { campaignCards } from '@/data/landing'
import child from '@/assets/pages/main/children.png'
import KhBreadcrumbs from './KhBreadcrumbs.vue'
import KhMainHero from './KhMainHero.vue'
import KhQuickGift from './KhQuickGift.vue'
import KhPageFaq from './KhPageFaq.vue'
import HomeCampaigns from '@/components/home/HomeCampaigns.vue'
import HomeImpact from '@/components/home/HomeImpact.vue'

const { l } = useLocalized()
const { to } = useDoor()
const t = (ar: string, en: string) => ({ ar, en })
const paths = { school: 'c/children', gaza: 'campaigns/gaza-fund', fund: 'campaigns/charity-funds' }
const campaigns = [...campaignCards.items].reverse().map((item) => ({ ...item, path: paths[item.id] }))
const ways = [
  { title: t('التبرع من الأردن', 'Giving from Jordan'), caption: t('نقاط التبرع والتحويلات المتاحة.', 'Available donation points and transfers.'), path: 'donate/ways' },
  { title: t('التبرع من الخارج', 'Giving from abroad'), caption: t('قنوات الدعم الدولية.', 'International giving options.'), path: 'donate/ways' },
  { title: t('الشراكات والمبادرات', 'Partnerships and initiatives'), caption: t('للشركات والمجموعات والأفراد.', 'For companies, groups and individuals.'), path: 'get-involved/fundraise' },
]
const faq = [
  { label: t('هل أستطيع تحديد وجهة تبرّعي؟', 'Can I choose where my donation goes?'), path: 'donate?step=details', action: t('وجهة التبرّع', 'Donation destination') },
  { label: t('كيف أحصل على إيصال التبرّع؟', 'How do I get a donation receipt?'), path: 'track', action: t('تتبّع المعاملة', 'Track the transaction') },
  { label: t('كيف يمكنني تعديل تبرّعي الدوري؟', 'How do I change my recurring donation?'), path: 'account', action: t('حسابي', 'My account') },
]
const shortcuts = [
  { label: t('صناديق الخير', 'Charity funds'), caption: t('ساهم في تكاليف العلاج', 'Help cover treatment costs'), path: 'campaigns/charity-funds', icon: HandHeart },
  { label: t('التبرّع الشهري', 'Monthly giving'), caption: t('دعم مستمر', 'Ongoing support'), path: 'donate/monthly', icon: RefreshCw },
  { label: t('الزكاة والصدقة', 'Zakat and sadaqa'), caption: t('استكشف أوجه العطاء', 'Explore ways to give'), path: 'donate?purpose=zakat', icon: Heart },
  { label: t('هدية الخير', 'Gift of giving'), caption: t('تبرّع باسم من تحب', 'Give in someone’s name'), path: 'donate?purpose=tribute', icon: Gift },
]
const { tx } = useLocalized()
const quickTitle = computed(() => l('طرق الدعم', 'Ways to give'))
</script>

<template>
  <KhBreadcrumbs :current="t('التبرّع والدعم', 'Donate and support')" />
  <KhMainHero :title="t('كل عطاء', 'Every gift')" :accent="t('يفتح بابًا', 'opens a door')" :badge="t('مؤسسة الحسين للسرطان', 'King Hussein Cancer Foundation')"
    :lede="t('اختر حملة قريبة من قلبك أو قدّم تبرّعًا شهريًا لدعم مرضى السرطان وعائلاتهم.', 'Choose a cause close to your heart or give monthly to support people with cancer and their families.')" :photo="child" :shortcuts="shortcuts">
    <template #actions>
      <button class="kh-btn kh-btn--donate" type="button" @click="($refs.quick as HTMLElement)?.focus()">{{ l('تبرّع الآن', 'Donate now') }} <ArrowDown :size="18" aria-hidden="true" /></button>
      <RouterLink class="kh-btn kh-outline" :to="to('about/reports')">{{ l('أين تذهب التبرعات؟', 'Where do donations go?') }}</RouterLink>
    </template>
  </KhMainHero>
  <HomeCampaigns :title="t('حملات التبرّع', 'Donation campaigns')" :all-label="t('استعرض الحملات', 'Browse campaigns')" :items="campaigns" main-page />
  <section ref="quick" tabindex="-1" class="giving">
    <div class="kh-main-container giving-inner">
      <div>
        <h2 class="kh-title">{{ quickTitle }}</h2>
        <p>{{ l('اختر الطريقة الأنسب لك', 'Choose the best way for you') }}</p>
        <ul>
          <li v-for="way in ways" :key="way.title.ar">
            <RouterLink :to="to(way.path)"><strong>{{ tx(way.title) }}</strong><span>{{ tx(way.caption) }}</span></RouterLink>
          </li>
        </ul>
      </div>
      <KhQuickGift />
    </div>
  </section>
  <HomeImpact main-page />
  <KhPageFaq :questions="faq" />
</template>

<style scoped>
.giving { background: var(--color-kh-fog); scroll-margin-block-start: 110px; }
.giving-inner { display: grid; gap: 25px; padding-block: 46px; }
.giving p { color: var(--color-kh-body); }
ul { display: grid; gap: 10px; margin-block-start: 16px; }
li a { display: grid; gap: 4px; padding: 15px; border: 1px solid var(--color-kh-line); border-radius: var(--radius-kh-12); background: #fff; }
li span { color: var(--color-kh-body); }
@media (width >= 64rem) { .giving-inner { grid-template-columns: minmax(0, 1.48fr) minmax(0, 1fr); } }
</style>
