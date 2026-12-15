<script setup lang="ts">
import { CalendarCheck } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { calendar } from '@/data/khPortal'

/**
 * December 2026, Saturday first. Days with an appointment are buttons; the chosen one is filled blue,
 * the others tinted (on the dashboard both appointment days are filled, as in the design).
 */
const props = defineProps<{ marked: number[]; selected?: number; allFilled?: boolean; large?: boolean }>()
const emit = defineEmits<{ select: [day: number] }>()
const { tx, l } = useLocalized()
const cells = [...Array(calendar.lead).fill(0), ...Array.from({ length: calendar.days }, (_, i) => i + 1)] as number[]
const filled = (day: number) => props.allFilled || day === props.selected
</script>

<template>
  <div class="cal" :class="{ large }">
    <div class="cal-head">
      <p class="cal-month">{{ tx(calendar.month) }}</p>
      <CalendarCheck :size="20" aria-hidden="true" />
    </div>
    <div class="cal-grid">
      <div class="cal-row">
        <span v-for="day in calendar.weekdays" :key="day.ar" aria-hidden="true" class="cal-weekday">{{ tx(day) }}</span>
      </div>
      <div class="cal-row">
        <template v-for="(day, i) in cells" :key="i">
          <span v-if="!day" class="cal-day" aria-hidden="true" />
          <span v-else-if="!marked.includes(day)" class="cal-day" aria-hidden="true">{{ day }}</span>
          <span v-else class="cal-day">
            <button
              type="button"
              class="cal-mark"
              :class="{ on: filled(day) }"
              :aria-pressed="day === selected"
              :aria-label="l(`موعد يوم ${day} كانون الأول`, `Appointment on ${day} December`)"
              @click="emit('select', day)"
            >{{ day }}</button>
          </span>
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cal {
  padding: 16px;
  border-radius: 14px;
  background: var(--color-kh-fog);
}
.cal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--color-kh-primary);
}
.cal-month {
  color: var(--color-kh-ink);
  font-size: 1rem;
  font-weight: 700;
}
.cal-grid {
  margin-block-start: 12px;
}
.cal-row {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  row-gap: 4px;
}
.cal-weekday {
  padding-block: 4px 8px;
  color: var(--color-kh-muted);
  font-size: 0.8125rem;
  text-align: center;
}
.cal-day {
  display: grid;
  place-items: center;
  min-height: 34px;
  color: var(--color-kh-ink);
  font-size: 0.875rem;
  font-weight: 500;
}
.cal-mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--color-kh-sky);
  color: var(--color-kh-primary);
  font-weight: 700;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.cal-mark:hover {
  background: #cfe5ff;
}
.cal-mark.on {
  background: var(--color-kh-primary);
  color: #fff;
}
/* the large calendar is the 1440 one; tablets and phones keep the compact size */
@media (width >= 64rem) {
  .large .cal-day {
    min-height: 43px;
    font-size: 1rem;
  }
  .large .cal-mark {
    width: 40px;
    height: 40px;
  }
  .large .cal-month {
    font-size: 1.125rem;
  }
}
@media (width >= 48rem) {
  .cal {
    padding: 18px 20px;
  }
}
</style>
