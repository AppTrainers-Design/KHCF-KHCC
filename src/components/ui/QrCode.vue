<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import QRCode from 'qrcode'

/** A QR code drawn as inline SVG in the deep-sea ink, on a transparent ground. */
interface Props {
  value: string
  label: string
}
const props = defineProps<Props>()

const svg = ref('')
watchEffect(async () => {
  svg.value = await QRCode.toString(props.value, {
    type: 'svg',
    margin: 0,
    errorCorrectionLevel: 'M',
    color: { dark: '#0b2233', light: '#00000000' }, // ink-900
  })
})
</script>

<template>
  <div class="qr" role="img" :aria-label="label" v-html="svg" />
</template>

<style scoped>
.qr :deep(svg) {
  display: block;
  width: 100%;
  height: auto;
}
</style>
