<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Check } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { appointments, booking as b, appointmentsPage, portalPath } from '@/data/khPortal'

/** Figma 113 · حجز موعد جديد (230:11836) and 112 · تأكيد الموعد (230:11435). */
const props = defineProps<{ done: boolean }>()
const router = useRouter()
const { to } = useDoor()
const { tx } = useLocalized()
useTitle(() => tx(props.done ? b.done : b.title))
const picked = ref(true)
const slot = appointments[0]

/** "Add to calendar" hands over a real .ics file for the demo slot. */
function addToCalendar() {
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//KHCC demo//Patient portal//AR', 'BEGIN:VEVENT',
    `UID:demo-${slot.iso}@khcc-demo`, `DTSTAMP:${slot.iso}Z`, `DTSTART;TZID=Asia/Amman:${slot.iso}`, `DURATION:PT30M`,
    `SUMMARY:${tx(b.kind)} · ${tx(b.rows[0].value)}`, `LOCATION:${tx(b.place)}`, 'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: 'khcc-appointment-demo.ics' })
  link.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <div>
    <div class="pt-head">
      <div>
        <h1 class="pt-title">{{ tx(done ? appointmentsPage.title : b.title) }}</h1>
        <p v-if="!done" class="pt-lede book-lede">{{ tx(b.lede) }}</p>
      </div>
    </div>

    <section v-if="!done" class="pt-card book" aria-labelledby="book-kind">
      <h2 id="book-kind" class="book-kind">{{ tx(b.kind) }}</h2>
      <p class="book-with pt-pre">{{ tx(b.with) }}</p>
      <p class="book-place">{{ tx(b.place) }}</p>
      <button type="button" class="slot" :aria-pressed="picked" @click="picked = !picked">
        <strong>{{ tx(slot.fullDate) }}</strong>
        <span>{{ tx(slot.time) }}</span>
      </button>
      <p class="book-note">{{ tx(b.note) }}</p>
      <div class="book-acts">
        <button type="button" class="pt-btn pt-btn--solid" :disabled="!picked" @click="router.push(to(portalPath('appointments/confirmed')))">{{ tx(b.confirm) }}</button>
        <RouterLink :to="to(portalPath('appointments'))" class="pt-btn pt-btn--soft">{{ tx(b.back) }}</RouterLink>
      </div>
    </section>

    <section v-else class="pt-card book done" aria-labelledby="book-done" role="status">
      <span class="tick"><Check :size="30" aria-hidden="true" /></span>
      <h2 id="book-done" class="done-title">{{ tx(b.done) }}</h2>
      <p class="done-text">{{ tx(b.doneText) }}</p>
      <dl class="rows">
        <div v-for="row in b.rows" :key="row.label.ar" class="row">
          <dt>{{ tx(row.label) }}</dt>
          <dd>{{ tx(row.value) }}</dd>
        </div>
      </dl>
      <div class="book-acts">
        <button type="button" class="pt-btn pt-btn--solid" @click="addToCalendar">{{ tx(b.addToCalendar) }}</button>
        <RouterLink :to="to(portalPath('appointments'))" class="pt-btn pt-btn--soft">{{ tx(b.back) }}</RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.book-lede {
  font-weight: 700;
}
.book {
  max-width: 740px;
  margin-inline: auto;
  padding: 24px 20px;
}
.book-kind {
  font-size: 1.375rem;
  font-weight: 700;
}
.book-with {
  margin-block-start: 10px;
  font-size: 1rem;
  font-weight: 700;
}
.book-place {
  margin-block-start: 8px;
  color: var(--color-kh-body);
  font-weight: 700;
}
.slot {
  display: grid;
  gap: 4px;
  width: 100%;
  margin-block-start: 18px;
  padding: 16px 20px;
  border: 2px solid transparent;
  border-radius: 12px;
  background: var(--color-kh-fog);
  text-align: start;
  transition: border-color 0.15s ease;
}
.slot[aria-pressed='true'] {
  border-color: var(--color-kh-primary);
  background: var(--color-kh-sky);
}
.slot strong {
  color: var(--color-kh-primary);
  font-size: 1.125rem;
}
.slot span {
  color: var(--color-kh-ink);
  font-weight: 700;
}
.book-note {
  margin-block-start: 14px;
  color: var(--color-kh-body);
  font-size: 0.875rem;
}
.book-acts {
  display: grid;
  gap: 10px;
  margin-block-start: 22px;
}
.done {
  display: grid;
  justify-items: center;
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
.done-title {
  margin-block-start: 16px;
  color: var(--color-kh-teal);
  font-size: 1.625rem;
  font-weight: 700;
}
.done-text {
  margin-block-start: 8px;
  color: var(--color-kh-body);
}
.done .rows {
  width: 100%;
  margin-block-start: 16px;
  text-align: start;
}
.row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-block: 16px;
  border-block-end: 1px solid var(--pt-line);
}
.row dt {
  color: var(--color-kh-body);
  font-weight: 700;
}
.row dd {
  color: var(--color-kh-ink);
  font-weight: 700;
}
.done .book-acts {
  width: 100%;
}

@media (width >= 48rem) {
  .book {
    padding: 36px 48px;
  }
  .book-kind {
    font-size: 1.5rem;
  }
  .book-with {
    font-size: 1.1875rem;
  }
  .slot strong {
    font-size: 1.25rem;
  }
  .book-acts {
    grid-template-columns: 1fr 1fr;
  }
  .done .row {
    display: grid;
    grid-template-columns: 1fr 1.6fr;
  }
}
</style>
