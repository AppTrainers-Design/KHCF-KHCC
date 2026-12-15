<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft, CalendarCheck, CalendarDays, ChevronLeft, Clock, ClipboardList, MapPin } from 'lucide-vue-next'
import { useDoor } from '@/composables/useDoor'
import { useLocalized } from '@/composables/useLocalized'
import { useTitle } from '@/composables/useTitle'
import { useToast } from '@/stores/useToast'
import { khTarget } from '@/data/khPages'
import { appointments, appointmentsPage as p, doctors, portalPath } from '@/data/khPortal'
import { DOCTOR_PHOTOS } from './photos'
import PortalCalendar from './PortalCalendar.vue'

/** Figma 27 · مواعيدي (65:1511): the calendar picks which appointment the details card shows. */
const { to } = useDoor()
const { tx } = useLocalized()
const toast = useToast()
useTitle(() => tx(p.title))
const tab = ref(0)
const day = ref(appointments[0].day)
const appt = computed(() => appointments.find((item) => item.day === day.value)!)
const doctor = computed(() => doctors.find((item) => item.id === appt.value.doctor)!)
const site = (frame: string) => to(khTarget(frame) ?? '')
const rows = computed(() => [
  { icon: CalendarDays, label: p.rows.day, value: appt.value.date },
  { icon: Clock, label: p.rows.time, value: appt.value.time },
  { icon: ClipboardList, label: p.rows.kind, value: appt.value.kind },
  { icon: MapPin, label: p.rows.place, value: appt.value.clinic },
])
</script>

<template>
  <div>
    <div class="pt-head">
      <div>
        <h1 class="pt-title">{{ tx(p.title) }}</h1>
        <p class="pt-lede lede-wide">{{ tx(p.lede) }}</p>
        <p class="pt-lede lede-phone">{{ tx(p.phoneLede) }}</p>
      </div>
    </div>

    <div class="chips" role="group" :aria-label="tx(p.calendar)">
      <button v-for="item in appointments" :key="item.day" type="button" class="chip" :aria-pressed="tab === 0 && day === item.day" @click="day = item.day; tab = 0">
        <CalendarCheck :size="18" aria-hidden="true" />{{ tx(item.short) }}
      </button>
    </div>

    <div class="appt-grid">
      <section class="pt-card details" aria-labelledby="appt-details">
        <div class="pt-tabs tabs" role="tablist">
          <button v-for="(label, i) in p.tabs" :key="label.ar" type="button" role="tab" class="pt-tab" :aria-selected="tab === i" @click="tab = i">{{ tx(label) }}</button>
        </div>

        <template v-if="tab === 0">
          <div class="details-head">
            <h2 id="appt-details" class="pt-card-title">{{ tx(p.details) }}</h2>
            <span class="pt-badge pt-badge--sky">{{ tx(p.demo) }}</span>
          </div>
          <RouterLink :to="site(doctor.to)" class="doctor">
            <img :src="DOCTOR_PHOTOS[doctor.id]" alt="" width="54" height="54" />
            <span class="doctor-copy"><strong>{{ tx(doctor.name) }}</strong><span>{{ tx(doctor.title) }}</span></span>
            <ChevronLeft class="kh-flip" :size="18" aria-hidden="true" />
          </RouterLink>
          <dl class="rows">
            <div v-for="row in rows" :key="row.label.ar" class="row">
              <dt><component :is="row.icon" :size="16" aria-hidden="true" />{{ tx(row.label) }}</dt>
              <dd>{{ tx(row.value) }}</dd>
            </div>
          </dl>
          <div class="acts">
            <button type="button" class="pt-btn pt-btn--danger" @click="toast.show(tx(p.cancelled))">{{ tx(p.cancel) }}</button>
            <RouterLink :to="to(portalPath('appointments/book'))" class="pt-btn pt-btn--soft">{{ tx(p.reschedule) }}</RouterLink>
          </div>
          <RouterLink :to="site('65:1580')" class="pt-btn pt-btn--primary pt-btn--block">{{ tx(p.location) }}</RouterLink>
          <RouterLink :to="site('65:1539')" class="pt-link enquire">{{ tx(p.enquire) }} <ArrowLeft class="kh-flip" :size="16" aria-hidden="true" /></RouterLink>
        </template>
        <p v-else id="appt-details" class="empty">{{ tx(p.noPast) }}</p>
      </section>

      <section class="pt-card cal-card" aria-labelledby="appt-cal">
        <h2 id="appt-cal" class="pt-card-title cal-title">{{ tx(p.calendar) }}</h2>
        <PortalCalendar :marked="appointments.map((a) => a.day)" :selected="tab === 0 ? day : undefined" large @select="(d) => { day = d; tab = 0 }" />
        <p class="hint">{{ tx(p.hint) }}</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
.appt-grid {
  display: grid;
  gap: 20px;
  align-items: start;
}
.tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.tabs .pt-tab {
  min-height: 44px;
  border-radius: 10px;
  font-size: 1rem;
}
.details-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-block-start: 22px;
}
.doctor {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-block-start: 14px;
  padding-block-end: 16px;
  border-block-end: 1px solid var(--pt-line);
  color: var(--color-kh-muted);
}
.doctor img {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  object-fit: cover;
}
.doctor-copy {
  display: grid;
  flex: 1;
}
.doctor-copy strong {
  color: var(--color-kh-ink);
  font-size: 0.875rem;
}
.doctor-copy span {
  font-size: 0.8125rem;
}
.doctor:hover strong {
  color: var(--color-kh-primary);
}
.rows {
  padding-block: 8px;
  border-block-end: 1px solid var(--pt-line);
}
.row {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-block: 9px;
}
.row dt {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-kh-muted);
  font-size: 0.8125rem;
}
.row dt svg {
  color: var(--color-kh-primary);
}
.row dd {
  color: var(--color-kh-ink);
  font-size: 0.875rem;
  font-weight: 700;
}
.acts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-block: 14px;
}
.acts .pt-btn {
  border-radius: 99px;
  font-size: 0.8125rem;
}
.details > .pt-btn--block {
  border-radius: 99px;
}
.enquire {
  margin-block-start: 18px;
  font-size: 0.8125rem;
}
.empty {
  margin-block-start: 24px;
  padding: 20px;
  border-radius: 12px;
  background: var(--color-kh-fog);
  color: var(--color-kh-body);
  text-align: center;
}
.cal-title {
  margin-block-end: 18px;
  font-size: 1.25rem;
}
.hint {
  margin-block-start: 14px;
  color: var(--color-kh-body);
  font-size: 0.875rem;
}

/* the 390 frame swaps the tabs for one chip per appointment; the 834 frame has neither */
.tabs,
.lede-wide {
  display: none;
}
.chips {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-block-end: 16px;
}
.chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  border: 1px solid var(--pt-line);
  border-radius: 12px;
  background: #fff;
  color: var(--color-kh-primary);
  font-size: 0.9375rem;
  font-weight: 700;
  cursor: pointer;
}
.chip[aria-pressed='true'] {
  border-color: var(--color-kh-primary);
  background: var(--color-kh-primary);
  color: #fff;
}
@media (width >= 48rem) {
  .chips,
  .lede-phone {
    display: none;
  }
  .lede-wide {
    display: block;
  }
  .appt-grid {
    grid-template-columns: 448fr 322fr;
    align-items: start;
  }
}
@media (width >= 64rem) {
  .tabs {
    display: grid;
  }
  .appt-grid {
    grid-template-columns: minmax(0, 640px) minmax(0, 488px);
    justify-content: space-between;
  }
}
</style>
