<script setup lang="ts">
import { ref } from 'vue'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'
import { useDoor } from '@/composables/useDoor'
import { useRedirects } from '@/services/platformOps'

const { l } = useLocalized()
const { to } = useDoor()
const { redirectRules, save, remove } = useRedirects()
const explain = useServiceError()
const source = ref('')
const destination = ref('')
const error = ref('')

function update(action: 'save' | 'remove', key?: string) {
  error.value = ''
  try {
    if (action === 'save') {
      save(source.value, destination.value)
      source.value = ''
      destination.value = ''
    } else if (key) remove(key)
  } catch (e) { error.value = explain(e) }
}
</script>

<template>
  <section class="stone admin-panel">
    <h3>{{ l('النطاقات المقترحة', 'Domain mapping') }}</h3>
    <dl class="admin-metadata my-3">
      <div><dt>{{ l('المؤسسة', 'Foundation') }}</dt><dd><bdi>khcf.jo → /ar</bdi></dd></div>
      <div><dt>{{ l('المركز', 'Center') }}</dt><dd><bdi>khcc.jo → /ar/khcc</bdi></dd></div>
      <div><dt>{{ l('فهرسة الديمو', 'Demo indexing policy') }}</dt><dd><bdi>noindex</bdi></dd></div>
    </dl>
    <form class="admin-fields" @submit.prevent="update('save')">
      <div><label for="seo-source">{{ l('المسار القديم', 'Legacy path') }}</label><input id="seo-source" v-model="source" class="field" placeholder="khcc/old-directory" dir="ltr" required /></div>
      <div><label for="seo-target">{{ l('الوجهة الحالية', 'Current destination') }}</label><input id="seo-target" v-model="destination" class="field" placeholder="khcc/doctors" dir="ltr" required /></div>
      <div><button type="submit" class="btn btn-ink">{{ l('احفظ إعادة التوجيه', 'Save redirect') }}</button></div>
    </form>
    <p v-if="error" class="mt-3 text-err-700" role="alert">{{ error }}</p>
  </section>
  <section class="stone admin-panel">
    <h3>{{ l('إعادات التوجيه النشطة في الديمو', 'Active demo redirects') }}</h3>
    <ul class="mt-2 divide-y divide-stone-400">
      <li v-for="(target, origin) in redirectRules" :key="origin" class="flex flex-wrap items-center justify-between gap-2 py-2">
        <div class="flex flex-wrap items-center gap-2">
          <RouterLink :to="to(origin)" class="link min-h-11 inline-flex items-center"><bdi>{{ origin }}</bdi></RouterLink><span aria-hidden="true">·</span><bdi>{{ target }}</bdi>
        </div>
        <button type="button" class="btn btn-line" @click="update('remove', origin)">{{ l('احذف القاعدة', 'Remove rule') }}</button>
      </li>
    </ul>
  </section>
</template>
