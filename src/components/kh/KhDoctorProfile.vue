<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft, Languages, Stethoscope } from 'lucide-vue-next'
import type { breastTeam } from '@/data/khDoctors'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import KhBreadcrumbs from './KhBreadcrumbs.vue'
import KhPageBanner from './KhPageBanner.vue'

const props = defineProps<{ doctor: typeof breastTeam[number] }>()
const { l, tx } = useLocalized()
const { to } = useDoor()
const clinic = { ar: 'عيادة أورام الثدي', en: 'Breast Cancer Clinic' }
const directory = 'khcc/doctors?clinic=breast'
const layla = computed(() => props.doctor.id === 'layla-al-khatib')
const about = computed(() => props.doctor.f ? l('نبذة عن الطبيبة', 'About the doctor') : l('نبذة عن الطبيب', 'About the doctor'))
</script>

<template>
  <div class="kh kh-main-page">
    <KhBreadcrumbs :current="doctor.name" :parents="[{ label: { ar: 'ابحث عن طبيب', en: 'Find a doctor' }, path: directory }]" />
    <section class="profile-top">
      <div class="kh-main-container profile-layout">
        <img :src="doctor.photo" alt="" width="414" height="414" />
        <div class="profile-copy">
          <RouterLink class="kh-tag" :to="to('khcc/services/breast')"><Stethoscope :size="18" />{{ tx(clinic) }}</RouterLink>
          <h1>{{ tx(doctor.name) }}</h1>
          <p class="role">{{ tx(doctor.role) }}</p>
          <p v-if="layla">{{ l('تعمل ضمن فريق متعدد التخصصات لتقييم حالات أورام الثدي ومتابعة العلاج بالتعاون مع فرق الجراحة والأشعة.', 'She works with a multidisciplinary team to assess breast cancer cases and follow up on treatment with surgery and radiology teams.') }}</p>
          <p class="language"><Languages :size="20" />{{ l('العربية والإنجليزية', 'Arabic and English') }}</p>
          <div class="profile-actions">
            <RouterLink class="kh-btn kh-btn--primary" :to="to('khcc/patients/portal/appointments')">{{ l('كيفية طلب موعد', 'How to request an appointment') }}</RouterLink>
            <RouterLink class="kh-btn kh-outline" :to="to('khcc/services/breast')">{{ l('عرض ملف العيادة', 'View the clinic profile') }}</RouterLink>
          </div>
        </div>
      </div>
    </section>
    <nav class="profile-tabs" :aria-label="tx(doctor.name)">
      <button type="button" @click="$refs.about && ($refs.about as HTMLElement).focus()">{{ about }}</button>
      <button type="button" @click="$refs.focus && ($refs.focus as HTMLElement).focus()">{{ l('مجالات الاهتمام', 'Areas of interest') }}</button>
      <RouterLink :to="to('khcc/services/breast')">{{ l('الفريق الطبي', 'Medical team') }}</RouterLink>
    </nav>
    <div class="kh-main-container profile-body">
      <article>
        <h2 ref="about" tabindex="-1" class="kh-title">{{ about }}</h2>
        <p v-if="layla">{{ l('ترافق د. ليلى المرضى خلال تقييم الحالة ومناقشة الخطة العلاجية ومتابعة الزيارات، وتحرص على إشراك المريضة وعائلتها في فهم الخطوات المقبلة.', 'Dr Layla supports patients through assessment, treatment planning and follow-up, helping patients and their families understand the next steps.') }}</p>
        <p v-else>{{ tx(doctor.role) }}</p>
        <h2 ref="focus" tabindex="-1" class="kh-title">{{ l('مجالات الاهتمام', 'Areas of interest') }}</h2>
        <ul class="profile-focus">
          <li>{{ tx(doctor.focus) }}</li>
          <li v-if="layla">{{ l('العلاج الدوائي', 'Drug treatment') }}</li>
          <li v-if="layla">{{ l('متابعة المرضى', 'Patient follow-up') }}</li>
        </ul>
      </article>
      <aside>
        <h2>{{ l('روابط تهمّك', 'Useful links') }}</h2>
        <RouterLink :to="to('khcc/services/breast')">{{ l('العيادة والفريق الطبي', 'Clinic and care team') }} <ArrowLeft class="kh-flip" :size="18" /></RouterLink>
        <RouterLink :to="to('khcc/patients/first-visit')">{{ l('إجراءات القبول', 'Admission procedures') }} <ArrowLeft class="kh-flip" :size="18" /></RouterLink>
        <RouterLink :to="to(directory)">{{ l('العودة لنتائج البحث', 'Back to search results') }} <ArrowLeft class="kh-flip" :size="18" /></RouterLink>
      </aside>
    </div>
    <KhPageBanner :title="{ ar: 'هل هذه زيارتك الأولى؟', en: 'Is this your first visit?' }" :caption="{ ar: 'تعرّف على خطوات التقديم والوثائق التي قد تحتاجها.', en: 'Learn about applying and the documents you may need.' }" :action="{ ar: 'تقديم طلب علاج', en: 'Request treatment' }" path="khcc/patients/portal/requests/new" />
  </div>
</template>

<style scoped>
.profile-top { background: var(--color-kh-fog); }
.profile-layout, .profile-body { display: grid; gap: 24px; padding-block: 42px; }
.profile-layout img { width: 100%; height: auto; max-width: 414px; border-radius: var(--radius-kh-20); }
.profile-copy { align-self: center; display: grid; justify-items: start; gap: 10px; color: var(--color-kh-body); }
h1 { color: var(--color-kh-ink); font-weight: 800; font-size: clamp(2rem, 3.3vw, 44px); }
.role { color: var(--color-kh-primary); font-weight: 700; }
.language, .profile-actions, .profile-tabs { display: flex; flex-wrap: wrap; gap: 8px 14px; align-items: center; }
.profile-tabs { justify-content: center; border-block-end: 1px solid var(--color-kh-line); padding: 15px; color: var(--color-kh-primary); font-weight: 700; }
.profile-tabs > * { padding: 8px; }
.profile-body article, .profile-body aside { border: 1px solid var(--color-kh-line); border-radius: var(--radius-kh-16); padding: clamp(16px, 3vw, 36px); }
.profile-body article p { margin-block: 12px 24px; color: var(--color-kh-body); }
.profile-body aside { align-self: start; display: grid; gap: 12px; background: var(--color-kh-fog); }
.profile-body aside h2 { font-weight: 800; }
.profile-body aside a { display: flex; gap: 8px; justify-content: space-between; color: var(--color-kh-primary); font-weight: 700; }
.profile-focus { display: flex; flex-wrap: wrap; gap: 8px; margin-block-start: 10px; }
.profile-focus li { background: var(--color-kh-sky); border-radius: 99px; padding: 6px 14px; }
[tabindex="-1"] { scroll-margin-block-start: 110px; }
@media (width >= 64rem) { .profile-layout { grid-template-columns: minmax(0, 1fr) 414px; } .profile-layout img { grid-row: 1; grid-column: 2; } .profile-copy { grid-row: 1; grid-column: 1; } .profile-body { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); } }
</style>
