<script setup lang="ts">
/* Amman's hills of cube houses, drawn once from a fixed seed: rooftops, water tanks and all. */
function skyline() {
  let seed = 1997
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  const shapes: string[] = []
  let x = 0
  while (x < 1600) {
    const w = 22 + Math.round(rnd() * 34)
    const hill = 30 + 26 * Math.sin(x / 260) + 14 * Math.sin(x / 97)
    const h = Math.round(hill + rnd() * 30)
    shapes.push(`M${x} 140V${140 - h}h${w}V140Z`)
    if (rnd() > 0.55) shapes.push(`M${x + 5} ${140 - h}v-6h7v6Z`)
    x += w + (rnd() > 0.7 ? 3 : 0)
  }
  return shapes.join('')
}
const city = skyline()
</script>

<template>
  <svg class="city" viewBox="0 0 1600 140" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path :d="city" />
  </svg>
</template>

<style scoped>
.city {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  width: 100%;
  height: 120px;
  fill: rgb(3 44 66 / 0.32);
  pointer-events: none;
}
</style>
