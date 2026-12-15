<script setup lang="ts">
import { computed } from 'vue'
import {
  Activity, Building2, CalendarCheck, CalendarSearch, Check, ClipboardList, FileText, FlaskConical, Folder, Gauge, Heart,
  Image, Info, LayoutGrid, MapPin, Pill, Plane, UserRound, Users,
} from 'lucide-vue-next'

/** The patient portal's icon set (Figma "Portal icons/…": Lucide outlines). */
const ICONS = {
  Activity, Building2, CalendarCheck, CalendarSearch, Check, ClipboardList, FileText, FlaskConical, Folder, Gauge, Heart,
  Image, LayoutGrid, MapPin, Pill, Plane, UserRound, Users,
}
const props = withDefaults(defineProps<{ name: string; size?: number }>(), { size: 20 })
const icon = computed(() => ICONS[props.name as keyof typeof ICONS] ?? Info)
</script>

<template>
  <component :is="icon" :size="size" :stroke-width="1.9" aria-hidden="true" />
</template>
