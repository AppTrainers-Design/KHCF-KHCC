<script setup lang="ts">
import { computed } from 'vue'
import {
  BookOpen, Building2, CalendarDays, CalendarHeart, Check, ClipboardCheck, ClipboardList, Clock, CreditCard, FileCheck,
  FileText, Files, Globe, GraduationCap, HandHeart, Headphones, HeartHandshake, Hospital, IdCard, Info, Link,
  LockKeyhole, Mail, MapPin, Microscope, Phone, RefreshCw, Ribbon, ScanLine, Search, ShieldCheck, Users2,
} from 'lucide-vue-next'

/** Figma "Web icons/…": Lucide outlines in the primary blue, 1.95 wide at 26px. */
const ICONS = {
  BookOpen, Building2, CalendarDays, CalendarHeart, Check, ClipboardCheck, ClipboardList, Clock, CreditCard, FileCheck,
  FileText, Files, Globe, GraduationCap, HandHeart, Headphones, HeartHandshake, Hospital, IdCard, Info, Link,
  LockKeyhole, Mail, MapPin, Microscope, Phone, RefreshCw, Ribbon, ScanLine, Search, ShieldCheck, Users2,
}
const props = withDefaults(defineProps<{ name: string; size?: number }>(), { size: 26 })
const icon = computed(() => ICONS[props.name as keyof typeof ICONS] ?? Info)
</script>

<template>
  <component :is="icon" :size="size" :stroke-width="1.95 * (24 / size)" aria-hidden="true" />
</template>
