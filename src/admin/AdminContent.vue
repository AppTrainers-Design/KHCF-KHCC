<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useServiceError } from '@/composables/useServiceError'
import { docs } from '@/data/docs'
import { initialCopy } from '@/data/publicContent'
import { pagesInCms, type PageCopy } from '@/stores/usePublicationState'
import { restorePage, savePage, transitionPage } from '@/services/content'
import { hasPermission, workspaceAccount } from '@/services/workspaceIdentity'

const { l, tx, locale } = useLocalized()
const { to } = useDoor()
const explain = useServiceError()
const path = ref('about')
const state = computed(() => pagesInCms.value[path.value])
const working = computed(() => state.value?.working)
const form = ref<PageCopy>(initialCopy(path.value))
const edit = computed(() => hasPermission(workspaceAccount('admin'), 'edit'))
const publish = computed(() => hasPermission(workspaceAccount('admin'), 'publish'))
const writable = computed(() => edit.value && (!working.value || working.value.stage === 'draft'))
const busy = ref(false)
const preview = ref(false)
const scheduled = ref('')
const error = ref('')
const feedback = ref('')
const fields = ['title', 'lede', 'body', 'owner'] as const
const names = computed(() => ({
  title: l('العنوان', 'Title'), lede: l('المقدمة', 'Introduction'), body: l('الفقرة الأولى', 'Opening paragraph'), owner: l('المالك', 'Owner'),
}))
const stages = computed(() => ({
  draft: l('مسودة', 'Draft'),
  review: l('قيد المراجعة', 'In review'),
  approved: l('معتمدة', 'Approved'),
  scheduled: l('مجدولة', 'Scheduled'),
}))
const time = (value: number | string) => new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-JO-u-nu-latn' : 'en-JO', {
  timeZone: 'Asia/Amman', dateStyle: 'medium', timeStyle: 'short',
}).format(new Date(value))

watch([path, working, () => state.value?.live], () => {
  const record = working.value ?? state.value?.live ?? initialCopy(path.value)
  form.value = {
    title: { ...record.title }, lede: { ...record.lede }, body: { ...record.body }, owner: { ...record.owner },
    reviewDate: record.reviewDate, expiresOn: record.expiresOn,
  }
}, { immediate: true })
watch(path, () => {
  preview.value = false
  error.value = ''
  feedback.value = ''
  scheduled.value = ''
})

async function apply(action: 'draft' | 'submit' | 'approve' | 'return' | 'publish' | 'schedule' | 'restore', version?: string) {
  if (busy.value) return
  error.value = ''
  feedback.value = ''
  busy.value = true
  try {
    if (action === 'draft') await savePage(path.value, form.value)
    else if (action === 'restore' && version) await restorePage(path.value, version)
    else if (working.value && action !== 'restore') await transitionPage(path.value, working.value.id, action, action === 'schedule' ? Date.parse(scheduled.value) : undefined)
    feedback.value = l('تم تحديث سجل النشر.', 'The publication record was updated.')
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="stone admin-panel">
    <div class="admin-fields">
      <div>
        <label for="cms-page">{{ l('الصفحة', 'Page') }}</label>
        <select id="cms-page" v-model="path" :disabled="busy" class="field">
          <option v-for="(doc, key) in docs" :key="key" :value="key">{{ tx(doc.title) }}</option>
        </select>
      </div>
      <div class="flex flex-wrap items-end gap-3">
        <button type="button" class="btn btn-line" :aria-expanded="preview" @click="preview = !preview">{{ l('معاينة النسخة', 'Preview version') }}</button>
        <RouterLink :to="to(path)" class="link inline-flex min-h-11 items-center">{{ l('افتح الصفحة العامة', 'Open public page') }}</RouterLink>
      </div>
    </div>
    <dl class="admin-metadata my-4">
      <div><dt>{{ l('حالة النسخة الحالية', 'Current version status') }}</dt><dd>{{ working ? stages[working.stage] : l('منشورة', 'Published') }}</dd></div>
      <div v-if="working?.reviewer || state?.live?.reviewer"><dt>{{ l('المراجع', 'Reviewer') }}</dt><dd><bdi>{{ working?.reviewer ?? state?.live?.reviewer }}</bdi></dd></div>
      <div v-if="working?.publishAt"><dt>{{ l('وقت النشر المجدول', 'Scheduled publication') }}</dt><dd>{{ time(working.publishAt) }}</dd></div>
    </dl>
    <form v-if="writable" class="admin-fields" @submit.prevent="apply('draft')">
      <template v-for="key in fields" :key="key">
        <div v-if="key !== 'body' || docs[path].kind === 'doc'">
          <label :for="`cms-${key}-ar`">{{ names[key] }} · {{ l('العربية', 'Arabic') }}</label>
          <textarea v-if="key === 'lede' || key === 'body'" :id="`cms-${key}-ar`" v-model="form[key].ar" class="field" rows="3" dir="rtl" :required="key !== 'body'" />
          <input v-else :id="`cms-${key}-ar`" v-model="form[key].ar" class="field" dir="rtl" required />
        </div>
        <div v-if="key !== 'body' || docs[path].kind === 'doc'">
          <label :for="`cms-${key}-en`">{{ names[key] }} · {{ l('الإنجليزية', 'English') }}</label>
          <textarea v-if="key === 'lede' || key === 'body'" :id="`cms-${key}-en`" v-model="form[key].en" class="field" rows="3" dir="ltr" :required="key !== 'body'" />
          <input v-else :id="`cms-${key}-en`" v-model="form[key].en" class="field" dir="ltr" required />
        </div>
      </template>
      <div><label for="cms-review-date">{{ l('تاريخ المراجعة', 'Review date') }}</label><input id="cms-review-date" v-model="form.reviewDate" class="field" type="date" /></div>
      <div><label for="cms-expiry">{{ l('تاريخ انتهاء النشر', 'Publication expiry') }}</label><input id="cms-expiry" v-model="form.expiresOn" class="field" type="date" /></div>
      <div class="admin-wide"><button class="btn btn-ink" type="submit" :disabled="busy">{{ l('احفظ المسودة', 'Save draft') }}</button></div>
    </form>
    <div v-if="working" class="mt-4 flex flex-wrap gap-2">
      <button v-if="edit && working.stage === 'draft'" class="btn btn-line" type="button" :disabled="busy" @click="apply('submit')">{{ l('أرسل للمراجعة', 'Submit for review') }}</button>
      <template v-if="publish && working.stage === 'review'">
        <button class="btn btn-ink" type="button" :disabled="busy" @click="apply('approve')">{{ l('اعتمد النسخة', 'Approve version') }}</button>
        <button class="btn btn-line" type="button" :disabled="busy" @click="apply('return')">{{ l('أعد للمحرّر', 'Return to editor') }}</button>
      </template>
      <button v-if="publish && working.stage === 'approved'" class="btn btn-ink" type="button" :disabled="busy" @click="apply('publish')">{{ l('انشر الآن', 'Publish now') }}</button>
    </div>
    <form v-if="publish && working?.stage === 'approved'" class="admin-fields mt-4" @submit.prevent="apply('schedule')">
      <div><label for="cms-schedule">{{ l('وقت النشر حسب الجهاز', 'Publication time on this device') }}</label><input id="cms-schedule" v-model="scheduled" class="field" type="datetime-local" required /></div>
      <div class="flex items-end"><button type="submit" :disabled="busy" class="btn btn-line">{{ l('جدوِل النشر', 'Schedule publication') }}</button></div>
    </form>
    <p v-if="error" class="mt-3 text-err-700" role="alert">{{ error }}</p>
    <p v-if="feedback" class="mt-3 text-brand-800" role="status">{{ feedback }}</p>
  </section>
  <section v-if="preview" class="stone stone--pale admin-panel">
    <h3>{{ tx(form.title) }}</h3>
    <p class="mt-2">{{ tx(form.lede) }}</p>
    <p v-if="tx(form.body)" class="mt-2">{{ tx(form.body) }}</p>
    <p class="mt-4 text-sm">{{ l('المالك', 'Owner') }} · {{ tx(form.owner) }}</p>
  </section>
  <section v-if="state?.versions.length" class="stone admin-panel">
    <h3>{{ l('النسخ السابقة', 'Previous versions') }}</h3>
    <ul class="mt-3 divide-y divide-stone-400">
      <li v-for="version in state.versions" :key="version.id" class="flex flex-wrap items-center justify-between gap-3 py-2">
        <p>{{ tx(version.title) }} <span class="text-sm">{{ version.publishedAt ? time(version.publishedAt) : l('النسخة الأصلية', 'Original version') }}</span></p>
        <button v-if="publish" type="button" class="btn btn-line" :disabled="busy" @click="apply('restore', version.id)">{{ l('استرجع النسخة', 'Restore version') }}</button>
      </li>
    </ul>
  </section>
</template>
