<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useServiceError } from '@/composables/useServiceError'
import { liveCampaigns, type Campaign } from '@/data/campaigns'
import { publishCampaign } from '@/services/content'

const { l, tx, price, t } = useLocalized()
const { to } = useDoor()
const explain = useServiceError()
const purposes: Campaign['purpose'][] = ['general', 'zakat', 'patients', 'children', 'research', 'tribute']
const title = () => ({ ar: '', en: '' })
const form = reactive({ slug: '', title: title(), lede: title(), story: title(), goal: '', purpose: 'general' as Campaign['purpose'] })
const error = ref('')
const busy = ref(false)
const preview = ref(false)
const published = ref('')
const period = { ar: 'حملة تجريبية', en: 'Demo campaign' }

async function publish() {
  if (busy.value) return
  error.value = ''
  busy.value = true
  try {
    const result = await publishCampaign({
      slug: form.slug.trim().toLowerCase(), title: { ...form.title }, lede: { ...form.lede },
      story: form.story.ar.trim() && form.story.en.trim() ? [{ ...form.story }] : [],
      goal: Number(form.goal), purpose: form.purpose, raised: 0, donors: 0, uses: [],
      tone: 'sun', period, plate: ['KHCF', { ar: 'حملة', en: 'Campaign' }, period],
    })
    published.value = result.slug
    Object.assign(form, { slug: '', title: title(), lede: title(), story: title(), goal: '', purpose: 'general' })
    preview.value = false
  } catch (e) {
    error.value = explain(e)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section class="stone admin-panel">
    <h3>{{ l('حملة جديدة', 'New campaign') }}</h3>
    <form class="admin-fields mt-3" @submit.prevent="publish">
      <div><label for="campaign-slug">{{ l('مسار الحملة', 'Campaign path') }}</label><input id="campaign-slug" v-model="form.slug" placeholder="community-care" class="field" dir="ltr" pattern="[a-z0-9]+(-[a-z0-9]+)*" maxlength="60" required /></div>
      <div><label for="campaign-goal">{{ l('الهدف بالدينار', 'Goal in JOD') }}</label><input id="campaign-goal" v-model="form.goal" type="number" class="field" min="1" step=".001" dir="ltr" required /></div>
      <template v-for="key in (['title', 'lede', 'story'] as const)" :key="key">
        <div v-for="lang in (['ar', 'en'] as const)" :key="lang">
          <label :for="`campaign-${key}-${lang}`">
            {{ key === 'title' ? l('العنوان', 'Title') : key === 'lede' ? l('المقدمة', 'Introduction') : l('القصة', 'Story') }} · {{ lang === 'ar' ? l('العربية', 'Arabic') : l('الإنجليزية', 'English') }}
          </label>
          <input v-if="key === 'title'" :id="`campaign-${key}-${lang}`" v-model="form[key][lang]" class="field" :dir="lang === 'ar' ? 'rtl' : 'ltr'" maxlength="85" required />
          <textarea v-else :id="`campaign-${key}-${lang}`" v-model="form[key][lang]" class="field" rows="3" :dir="lang === 'ar' ? 'rtl' : 'ltr'" :required="key === 'lede' || !!form.story[lang === 'ar' ? 'en' : 'ar']" />
        </div>
      </template>
      <div><label for="campaign-purpose">{{ t('donate.purpose') }}</label><select id="campaign-purpose" v-model="form.purpose" class="field"><option v-for="purpose in purposes" :key="purpose" :value="purpose">{{ t(`donate.purposes.${purpose}`) }}</option></select></div>
      <div class="admin-wide flex flex-wrap gap-2">
        <button type="button" class="btn btn-line" :aria-expanded="preview" @click="preview = !preview">{{ l('عاين الحملة', 'Preview campaign') }}</button>
        <button type="submit" class="btn btn-ink" :disabled="busy">{{ l('انشر الحملة', 'Publish campaign') }}</button>
      </div>
    </form>
    <p v-if="error" class="mt-3 text-err-700" role="alert">{{ error }}</p>
    <p v-if="published" class="mt-3" role="status">{{ l('نُشرت الحملة.', 'Campaign published.') }} <RouterLink class="link" :to="to(`c/${published}`)">{{ l('افتح الحملة الجديدة', 'Open the new campaign') }}</RouterLink></p>
  </section>
  <section v-if="preview" class="stone stone--pale admin-panel">
    <h3>{{ tx(form.title) }}</h3><p class="mt-2">{{ tx(form.lede) }}</p><p class="mt-2">{{ tx(form.story) }}</p>
    <p class="mt-2"><bdi>{{ price(Number(form.goal)) }} JOD</bdi></p>
  </section>
  <section class="stone admin-panel">
    <h3>{{ l('الحملات المنشورة', 'Published campaigns') }}</h3>
    <ul class="mt-2">
      <li v-for="campaign in liveCampaigns()" :key="campaign.slug"><RouterLink :to="to(`c/${campaign.slug}`)" class="link inline-flex min-h-11 items-center">{{ tx(campaign.title) }}</RouterLink></li>
    </ul>
  </section>
</template>
