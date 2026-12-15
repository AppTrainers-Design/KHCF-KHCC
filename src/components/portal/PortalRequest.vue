<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Check, Clock, FileText, Mail, Paperclip, UserRound } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { khTarget } from '@/data/khPages'
import { requestFlow as f, steps, portalPath, type Track } from '@/data/khPortal'
import PortalSteps from './PortalSteps.vue'
import tablet from '@/assets/portal/request-tablet.jpg'
import citadel from '@/assets/portal/amman-citadel.jpg'
import building from '@/assets/portal/khcc-building.jpg'
import nurse from '@/assets/portal/status-nurse.jpg'

/**
 * Figma request flow, both tracks: 90/29 · النموذج, 23/103 · المراجعة, 24/100 · تأكيد الطلب, 25/104 · حالة الطلب.
 * The contact choice carries from the form to the review and the status (kept for the visit, never sent).
 */
const props = defineProps<{ track: Track; step: 'form' | 'review' | 'sent' | 'status' }>()
const router = useRouter()
const { to } = useDoor()
const { tx } = useLocalized()
const copy = computed(() => f[props.track])
const base = computed(() => `requests/new/${props.track}`)
const go = (view: string) => to(portalPath(view))
const site = (frame?: string) => to(khTarget(frame) ?? '')
const photo = computed(() => ({
  form: props.track === 'local' ? tablet : citadel,
  review: building,
  sent: citadel,
  status: nurse,
})[props.step])
const title = computed(() => ({ form: copy.value.formTitle, review: f.reviewTitle, sent: f.sentTitle, status: copy.value.statusTitle })[props.step])
useTitle(() => tx(title.value))
</script>

<script lang="ts">
/* shared across the flow's screens for the visit */
const contact = ref<'email' | 'phone'>('email')
</script>

<template>
  <div class="flow" :class="`flow--${step}`">
    <PortalSteps v-if="step !== 'status' && step !== 'sent'" :steps="steps" :current="step === 'form' ? 0 : 1" class="flow-steps" />

    <div class="flow-grid">
      <div class="flow-main">
        <header class="flow-head">
          <h1 class="pt-title">{{ tx(title) }}</h1>
          <p class="pt-lede flow-lede">
            {{ tx(step === 'form' ? f.demoForm : step === 'review' ? copy.reviewLede : step === 'sent' ? f.sentLede : f.statusLede) }}
          </p>
        </header>

        <PortalSteps v-if="step === 'sent'" :steps="steps" :current="2" class="flow-steps flow-steps--inline" />

        <!-- 90 / 29 · the form -->
        <section v-if="step === 'form'" class="pt-card card">
          <div class="flow-field">
            <span class="pt-tile"><UserRound :size="18" aria-hidden="true" /></span>
            <div><p class="pt-row-label">{{ tx(f.patient) }}</p><p class="pt-row-value">{{ tx(f.patientName) }}</p></div>
          </div>
          <div class="attach">
            <p class="pt-row-value">{{ tx(f.required) }}</p>
            <p class="attach-list pt-pre">{{ tx(copy.attachments) }}</p>
            <RouterLink :to="go(`${base}/review`)" class="pt-btn pt-btn--solid attach-btn"><Paperclip :size="16" aria-hidden="true" />{{ tx(f.attach) }}</RouterLink>
          </div>
          <div class="flow-field">
            <span class="pt-tile"><Mail :size="18" aria-hidden="true" /></span>
            <div><p class="pt-row-label">{{ tx(f.contact) }}</p><p class="pt-row-value">{{ tx(f.contactValue[contact]) }}</p></div>
          </div>
          <div class="pt-tabs contact" role="radiogroup" :aria-label="tx(f.contact)">
            <button v-for="key in (['email', 'phone'] as const)" :key="key" type="button" role="radio" class="contact-opt" :aria-checked="contact === key" @click="contact = key">{{ tx(f.contactOptions[key]) }}</button>
          </div>
          <RouterLink :to="go('requests/new')" class="pt-link change">{{ tx(f.changeResidence) }}</RouterLink>
        </section>

        <!-- 23 / 103 · review -->
        <template v-else-if="step === 'review'">
          <section class="pt-card card" aria-labelledby="flow-details">
            <h2 id="flow-details" class="pt-card-title">{{ tx(f.details) }}</h2>
            <div class="flow-field">
              <span class="pt-tile"><UserRound :size="18" aria-hidden="true" /></span>
              <div><p class="pt-row-label">{{ tx(f.patient) }}</p><p class="pt-row-value">{{ tx(f.patientName) }}</p></div>
            </div>
            <p class="route"><span>{{ tx(f.route) }}</span><strong>{{ tx(copy.route) }}</strong></p>
            <div class="flow-field">
              <span class="pt-tile"><Mail :size="18" aria-hidden="true" /></span>
              <div><p class="pt-row-label">{{ tx(f.contact) }}</p><p class="pt-row-value">{{ tx(f.contactValue[contact]) }}</p></div>
            </div>
            <p class="pt-row-label edit-contact">{{ tx(f.editContact) }}</p>
            <div class="pt-tabs contact" role="radiogroup" :aria-label="tx(f.editContact)">
              <button v-for="key in (['email', 'phone'] as const)" :key="key" type="button" role="radio" class="contact-opt" :aria-checked="contact === key" @click="contact = key">{{ tx(f.contactOptions[key]) }}</button>
            </div>
          </section>
          <section class="pt-card card" aria-labelledby="flow-files">
            <h2 id="flow-files" class="pt-card-title files-title pt-pre">{{ tx(f.files) }}</h2>
            <ul class="files">
              <li v-for="file in copy.files" :key="file.ar"><FileText :size="18" aria-hidden="true" /><strong>{{ tx(file) }}</strong><span>PDF</span></li>
            </ul>
          </section>
          <p class="sim">{{ tx(f.simulation) }}</p>
          <div class="acts">
            <button type="button" class="pt-btn pt-btn--primary" @click="router.push(go(`${base}/sent`))">{{ tx(f.send) }}</button>
            <RouterLink :to="go(base)" class="pt-btn pt-btn--outline">{{ tx(f.edit) }}</RouterLink>
          </div>
        </template>

        <!-- 24 / 100 · sent -->
        <section v-else-if="step === 'sent'" class="pt-card card sent" role="status" aria-labelledby="flow-received">
          <span class="tick"><Check :size="30" aria-hidden="true" /></span>
          <h2 id="flow-received" class="sent-title">{{ tx(f.received) }}</h2>
          <p class="pt-row-label">{{ tx(f.number) }}</p>
          <p class="sent-no" dir="ltr">{{ copy.no }}</p>
          <p class="sent-note">{{ tx(copy.sentNote) }}</p>
          <div class="acts acts--center">
            <RouterLink :to="go(`requests/${copy.no}`)" class="pt-btn pt-btn--primary">{{ tx(f.viewStatus) }}</RouterLink>
            <RouterLink :to="to('')" class="pt-btn pt-btn--outline">{{ tx(f.home) }}</RouterLink>
          </div>
        </section>

        <!-- 25 / 104 · status -->
        <template v-else>
          <section class="pt-card card">
            <div class="flow-field">
              <span class="pt-tile"><FileText :size="18" aria-hidden="true" /></span>
              <div><p class="pt-row-label">{{ tx(f.statusNo) }}</p><p class="pt-row-value" dir="ltr">{{ copy.no }}</p></div>
            </div>
            <div class="flow-field">
              <span class="pt-tile"><Clock :size="18" aria-hidden="true" /></span>
              <div><p class="pt-row-label">{{ tx(f.current) }}</p><p class="pt-row-value">{{ tx(f.underReview) }}</p></div>
            </div>
            <p class="status-note">{{ tx(copy.statusNote) }}</p>
            <div class="flow-field">
              <span class="pt-tile"><Mail :size="18" aria-hidden="true" /></span>
              <div><p class="pt-row-label">{{ tx(f.channel) }}</p><p class="pt-row-value">{{ tx(f.contactValue[contact]) }}</p></div>
            </div>
          </section>
          <section class="pt-card card" aria-labelledby="flow-track">
            <h2 id="flow-track" class="pt-card-title track-title">{{ tx(f.track) }}</h2>
            <ol class="track">
              <li v-for="(label, i) in f.trackSteps" :key="label.ar" :class="['done', 'now', 'next', 'next'][i]" :aria-current="i === 1 ? 'step' : undefined">
                <span class="dot"><Check v-if="!i" :size="14" aria-hidden="true" /><template v-else>{{ i + 1 }}</template></span>
                <span class="label">{{ tx(label) }}</span>
              </li>
            </ol>
          </section>
          <div class="acts">
            <RouterLink :to="copy.primary.to ? site(copy.primary.to) : go(copy.primary.view)" class="pt-btn pt-btn--primary">{{ tx(copy.primary.label) }}</RouterLink>
            <RouterLink :to="go('requests')" class="pt-link another">{{ tx(f.another) }}</RouterLink>
          </div>
        </template>
      </div>

      <aside class="flow-side">
        <img class="pt-photo side-photo" :class="`photo-${step}`" :src="photo" alt="" width="372" height="372" />
        <ul v-if="step === 'status'" class="side-links">
          <li v-for="link in f.side" :key="link.label.ar">
            <RouterLink :to="link.to ? site(link.to) : go(link.view)" class="pt-card side-link">
              <span>{{ tx(link.label) }}</span><ArrowLeft class="kh-flip" :size="18" aria-hidden="true" />
            </RouterLink>
          </li>
        </ul>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.flow-steps {
  margin-block-end: 16px;
}
.flow-steps--inline {
  margin-block: 0;
}
.flow-grid {
  display: grid;
  gap: 20px;
  align-items: start;
}
.flow-main {
  display: grid;
  gap: 16px;
}
.flow-lede {
  font-weight: 500;
}
.flow--sent .flow-lede {
  font-weight: 700;
}
.card {
  display: grid;
  gap: 14px;
}
.flow-field {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-block-end: 14px;
  border-block-end: 1px solid var(--pt-line);
}
.flow-field .pt-tile {
  width: 38px;
  height: 38px;
  border-radius: 50%;
}
.attach {
  display: grid;
  gap: 8px;
  padding: 16px;
  border-radius: 12px;
  background: var(--color-kh-fog);
}
.attach-list {
  font-size: 0.8125rem;
  font-weight: 700;
}
.attach-btn {
  min-height: 40px;
  margin-block-start: 4px;
  border-radius: 10px;
  font-size: 0.8125rem;
}
.contact {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.contact-opt {
  min-height: 42px;
  border: 1px solid var(--pt-line);
  border-radius: 10px;
  background: #fff;
  color: var(--color-kh-ink);
  font-size: 0.875rem;
  font-weight: 700;
}
.contact-opt[aria-checked='true'] {
  border-color: #b9d8ff;
  background: var(--color-kh-sky);
  color: var(--color-kh-primary);
}
.change {
  justify-self: center;
}
.route {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-radius: 10px;
  background: var(--color-kh-fog);
  font-size: 0.875rem;
  font-weight: 700;
}
.route strong {
  color: var(--color-kh-primary);
}
.edit-contact {
  font-weight: 700;
}
.files-title {
  font-size: 1rem;
}
.files {
  display: grid;
  gap: 10px;
}
.files li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border: 1px solid var(--pt-line);
  border-radius: 10px;
  font-size: 0.875rem;
}
.files svg {
  color: #c62828;
}
.files strong {
  flex: 1;
}
.files span {
  color: var(--color-kh-muted);
  font-size: 0.75rem;
  font-weight: 700;
}
.sim {
  color: var(--color-kh-body);
  font-size: 0.8125rem;
}
.acts {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
}
.acts .pt-btn {
  min-width: 170px;
  border-radius: 99px;
}
.acts--center {
  justify-content: center;
}
.sent {
  justify-items: center;
  padding-block: 32px;
  text-align: center;
}
.tick {
  display: grid;
  place-items: center;
  width: 66px;
  height: 66px;
  border-radius: 50%;
  background: var(--color-kh-mint);
  color: var(--color-kh-teal);
}
.sent-title {
  font-size: 1.5rem;
  font-weight: 700;
}
.sent-no {
  margin-block-start: -8px;
  color: var(--color-kh-primary);
  font-size: 1.25rem;
  font-weight: 700;
}
.sent-note {
  color: var(--color-kh-body);
  font-size: 0.875rem;
  font-weight: 500;
}
.status-note {
  padding-block-end: 14px;
  border-block-end: 1px solid var(--pt-line);
  color: var(--color-kh-body);
  font-size: 0.875rem;
  font-weight: 500;
}
.track-title {
  font-size: 0.9375rem;
}
.track {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}
.track li {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 8px;
  text-align: center;
}
.track li + li::before {
  content: '';
  position: absolute;
  top: 13px;
  inset-inline-end: 50%;
  width: 100%;
  height: 2px;
  background: #dde5ee;
}
.track li.now::before {
  background: var(--color-kh-teal);
}
.dot {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #dde5ee;
  color: var(--color-kh-body);
  font-size: 0.75rem;
  font-weight: 700;
}
.done .dot {
  background: var(--color-kh-teal);
  color: #fff;
}
.now .dot {
  background: var(--color-kh-primary);
  color: #fff;
}
.label {
  font-size: 0.75rem;
  font-weight: 700;
}
.done .label {
  color: var(--color-kh-teal);
}
.now .label {
  color: var(--color-kh-primary);
}
.another {
  font-size: 0.875rem;
}
.flow-side {
  display: grid;
  gap: 12px;
}
.side-photo {
  aspect-ratio: 1;
}
.side-photo.photo-status {
  aspect-ratio: 372 / 238;
}
.side-photo.photo-form,
.side-photo.photo-review {
  display: none;
}
.side-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 18px;
  color: var(--color-kh-ink);
  font-size: 0.9375rem;
  font-weight: 700;
}
.side-link svg {
  color: var(--color-kh-primary);
}
.side-link:hover span {
  color: var(--color-kh-primary);
}
.side-photo.photo-sent {
  display: none;
}

@media (width >= 48rem) {
  .card {
    padding: 24px;
  }
  .files {
    grid-template-columns: 1fr 1fr;
  }
  .attach-btn {
    justify-self: center;
    min-width: 60%;
  }
}
@media (width >= 64rem) {
  .flow-grid {
    grid-template-columns: minmax(0, 1fr) 372px;
    gap: 22px;
  }
  .flow-main {
    max-width: 760px;
  }
  .side-photo.photo-form,
  .side-photo.photo-review,
  .side-photo.photo-sent {
    display: block;
  }
  .side-photo.photo-sent {
    aspect-ratio: 372 / 401;
  }
  .flow--form .flow-side,
  .flow--sent .flow-side {
    margin-block-start: 0;
  }
}
/* 390 frame: full-width actions, a vertical tracker, and no photo or side links */
@media (width < 48rem) {
  .acts {
    flex-direction: column;
    align-items: stretch;
  }
  .acts .another {
    align-self: center;
  }
  .flow--sent .flow-head {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .flow--status .flow-side {
    display: none;
  }
  .flow--sent .flow-steps--inline {
    margin-block-start: 0;
  }
  .track {
    grid-template-columns: none;
    gap: 10px;
  }
  .track li {
    display: flex;
    align-items: center;
    gap: 10px;
    text-align: start;
  }
  .track li + li::before {
    display: none;
  }
  .label {
    font-size: 0.875rem;
  }
}
</style>
