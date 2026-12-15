
<script setup lang="ts">
import { computed, nextTick, reactive, ref } from 'vue'
import { CircleCheck, Send } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useDoor } from '@/composables/useDoor'
import { useEnquiries, type Enquiry } from '@/stores/useEnquiries'
import type { DocForm } from '@/data/docs'

/**
 * One request form for every team on the public site (volunteering, SIWAR, partnerships, the
 * International Patient Office, the Academy). It asks only for what the team needs to call back,
 * never for card or medical details, and answers with a reference the visitor can quote.
 */
const props = defineProps<{ form: DocForm; idPrefix: string }>()
const { t, tx, l } = useLocalized()
const { door, to } = useDoor()
const { submit } = useEnquiries()

const v = reactive({ name: '', phone: '', email: '', topic: '', message: '', consent: false })
const tried = ref(false)
const sent = ref<Enquiry | null>(null)
const root = ref<HTMLElement | null>(null)

const errors = computed(() => {
  const e: Partial<Record<keyof typeof v, string>> = {}
  if (v.name.trim().length < 2) e.name = t('form.err.name')
  if (!/^\+?\d[\d\s-]{6,16}$/.test(v.phone.trim())) e.phone = t('form.err.phone')
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = t('form.err.email')
  if (!v.topic) e.topic = t('form.err.topic')
  if (props.form.messageRequired && !v.message.trim()) e.message = l('اكتب تفاصيل الشكوى.', 'Enter the details of your complaint.')
  if (!v.consent) e.consent = t('form.err.consent')
  return e
})
const show = (k: keyof typeof v) => (tried.value ? errors.value[k] : undefined)
const id = (k: string) => `${props.idPrefix}-${k}`

async function send() {
  tried.value = true
  const first = Object.keys(errors.value)[0]
  if (first) {
    await nextTick()
    document.getElementById(id(first))?.focus()
    return
  }
  sent.value = submit({
    kind: props.form.kind,
    door: door.value,
    name: v.name.trim(),
    phone: v.phone.trim(),
    email: v.email.trim(),
    topic: v.topic,
    message: v.message.trim(),
  })
  await nextTick()
  root.value?.querySelector<HTMLElement>('[data-focus]')?.focus()
}

function again() {
  Object.assign(v, { name: '', phone: '', email: '', topic: '', message: '', consent: false })
  tried.value = false
  sent.value = null
}
</script>

<template>
  <section ref="root" class="stone stone--sun enquiry" :aria-labelledby="id('title')">
    <template v-if="!sent">
      <h2 :id="id('title')" class="text-[1.5rem] font-bold">{{ tx(form.title) }}</h2>
      <p class="mt-1 text-[15.5px] leading-7 text-ink-700">{{ tx(form.text) }}</p>

      <form class="grid-form" novalidate @submit.prevent="send">
        <div class="f">
          <label :for="id('name')">{{ t('form.name') }}</label>
          <input :id="id('name')" v-model="v.name" class="field" autocomplete="name" :aria-invalid="!!show('name')" :aria-describedby="show('name') ? id('name-e') : undefined" />
          <p v-if="show('name')" :id="id('name-e')" class="err">{{ show('name') }}</p>
        </div>
        <div class="f">
          <label :for="id('phone')">{{ t('form.phone') }}</label>
          <input :id="id('phone')" v-model="v.phone" class="field" type="tel" dir="ltr" autocomplete="tel" inputmode="tel" placeholder="07X XXX XXXX" :aria-invalid="!!show('phone')" :aria-describedby="show('phone') ? id('phone-e') : undefined" />
          <p v-if="show('phone')" :id="id('phone-e')" class="err">{{ show('phone') }}</p>
        </div>
        <div class="f">
          <label :for="id('email')">{{ t('form.email') }} <span class="opt">{{ t('form.optional') }}</span></label>
          <input :id="id('email')" v-model="v.email" class="field" type="email" dir="ltr" autocomplete="email" :aria-invalid="!!show('email')" :aria-describedby="show('email') ? id('email-e') : undefined" />
          <p v-if="show('email')" :id="id('email-e')" class="err">{{ show('email') }}</p>
        </div>
        <div class="f">
          <label :for="id('topic')">{{ t('form.topic') }}</label>
          <select :id="id('topic')" v-model="v.topic" class="field" :aria-invalid="!!show('topic')" :aria-describedby="show('topic') ? id('topic-e') : undefined">
            <option value="" disabled>{{ t('form.choose') }}</option>
            <option v-for="(o, i) in form.topics" :key="i" :value="tx(o)">{{ tx(o) }}</option>
          </select>
          <p v-if="show('topic')" :id="id('topic-e')" class="err">{{ show('topic') }}</p>
        </div>
        <div class="f wide">
          <label :for="id('message')">{{ t('form.message') }} <span v-if="!form.messageRequired" class="opt">{{ t('form.optional') }}</span></label>
          <p v-if="form.caution" :id="id('caution')" class="caution">{{ tx(form.caution) }}</p>
          <textarea :id="id('message')" v-model="v.message" class="field" rows="4" :aria-required="form.messageRequired" :aria-invalid="!!show('message')" :aria-describedby="[form.caution ? id('caution') : '', show('message') ? id('message-e') : ''].filter(Boolean).join(' ') || undefined" />
          <p v-if="show('message')" :id="id('message-e')" class="err">{{ show('message') }}</p>
        </div>
        <div class="f wide">
          <label class="check">
            <input :id="id('consent')" v-model="v.consent" type="checkbox" :aria-invalid="!!show('consent')" :aria-describedby="show('consent') ? id('consent-e') : undefined" />
            <span>{{ t('form.consent') }}</span>
          </label>
          <p v-if="show('consent')" :id="id('consent-e')" class="err">{{ show('consent') }}</p>
        </div>
        <div class="wide actions">
          <button type="submit" class="btn btn-ink">
            <Send :size="17" aria-hidden="true" />
            {{ t('form.send') }}
          </button>
          <p class="note">{{ t('form.demo') }}</p>
        </div>
      </form>
    </template>

    <div v-else class="done" role="status">
      <CircleCheck :size="34" :stroke-width="2" aria-hidden="true" class="tick" />
      <h2 data-focus tabindex="-1" class="text-[1.5rem] font-bold">{{ t('form.sent') }}</h2>
      <p class="mt-1 leading-7 text-ink-700">{{ t('form.sentText') }}</p>
      <p class="ref">
        <span class="engraved">{{ t('form.ref') }}</span>
        <strong dir="ltr">{{ sent.ref }}</strong>
      </p>
      <div class="mt-5 flex flex-wrap gap-2">
        <RouterLink v-if="form.kind === 'cci-complaint'" :to="to(`track?ref=${sent.ref}`)" class="btn btn-ink">{{ l('تابع الشكوى', 'Track complaint') }}</RouterLink>
        <button type="button" class="btn btn-line" @click="again">{{ t('form.again') }}</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.enquiry {
  padding: clamp(24px, 3.4vw, 40px);
}
.grid-form {
  display: grid;
  gap: 16px 14px;
  margin-top: 20px;
}
@media (width >= 40rem) {
  .grid-form {
    grid-template-columns: 1fr 1fr;
  }
  .wide {
    grid-column: 1 / -1;
  }
}
.f label:not(.check) {
  display: block;
  margin-bottom: 6px;
  font-size: 14.5px;
  font-weight: 600;
}
.opt {
  font-weight: 500;
  color: var(--color-ink-500);
}
textarea.field {
  min-height: 112px;
  resize: vertical;
}
.field[aria-invalid='true'] {
  border-color: var(--color-err-700);
}
.err {
  margin-top: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-err-700);
}
.caution {
  margin-bottom: 8px;
  font-size: 14px;
  color: var(--color-ink-700);
}
.check {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 15px;
  line-height: 1.6;
}
.check input {
  flex: none;
  width: 20px;
  height: 20px;
  margin-top: 3px;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
}
.note {
  font-size: 13.5px;
  color: var(--color-ink-700);
}
.done {
  text-align: start;
}
.tick {
  color: var(--color-brand-700);
  margin-bottom: 8px;
}
.done h2:focus {
  outline: none;
}
.ref {
  display: inline-flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 16px;
  padding: 12px 18px;
  background: var(--color-stone-50);
  border: 1px solid var(--color-kh-line);
  border-radius: var(--radius-kh-12);
}
.ref span {
  font-size: 13px;
  font-weight: 700;
}
.ref strong {
  font-size: 1.35rem;
  letter-spacing: 0.04em;
  font-variant-numeric: tabular-nums;
}
</style>
