<script setup lang="ts">
import { useToast } from '@/stores/useToast'

/** Short confirmations, announced politely to screen readers. */
const { message } = useToast()
</script>

<template>
  <div class="region" role="status" aria-live="polite">
    <Transition name="toast">
      <p v-if="message" class="toast">{{ message }}</p>
    </Transition>
  </div>
</template>

<style scoped>
.region {
  position: fixed;
  inset-inline: 0;
  bottom: 20px;
  z-index: 70;
  display: flex;
  justify-content: center;
  pointer-events: none;
}
.toast {
  max-width: min(92vw, 32rem);
  padding: 12px 18px;
  border-radius: var(--radius-kh-8);
  background: var(--color-ink-900);
  color: #fff;
  font-weight: 600;
  box-shadow: 0 8px 24px rgb(16 45 83 / 0.3);
}
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s var(--ease-out), transform 0.2s var(--ease-out);
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
