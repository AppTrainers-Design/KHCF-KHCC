import { ref, watch, type Ref } from 'vue'

export const STORAGE_PREFIX = 'khcf-demo:v1:'

/**
 * A ref mirrored to localStorage, so the demo keeps its state across reloads and resets cleanly.
 * Every open tab stays in step: a payment made in one tab (the customer's phone) updates the
 * agent's tab and the admin panel in the others, the way the live platform's shared services would.
 */
export function persisted<T>(key: string, initial: T): Ref<T> {
  const storageKey = STORAGE_PREFIX + key
  let start = initial
  try {
    const raw = localStorage.getItem(storageKey)
    if (raw) start = JSON.parse(raw) as T
  } catch {
    /* storage unavailable: keep the in-memory default */
  }
  const state = ref(start) as Ref<T>
  let applyingRemote = false

  watch(
    state,
    (value) => {
      if (applyingRemote) return
      try {
        localStorage.setItem(storageKey, JSON.stringify(value))
      } catch {
        /* ignore */
      }
    },
    { deep: true },
  )

  // another tab wrote this key: take its value without writing it back
  window.addEventListener('storage', (event) => {
    if (event.storageArea !== localStorage) return
    if (event.key !== storageKey && event.key !== null) return
    applyingRemote = true
    try {
      state.value = event.newValue ? (JSON.parse(event.newValue) as T) : structuredClone(initial)
    } catch {
      /* ignore malformed values */
    } finally {
      queueMicrotask(() => (applyingRemote = false))
    }
  })

  return state
}

/** Clears every demo key (the guide's "reset the demo" button). */
export function resetDemo() {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(STORAGE_PREFIX))
    .forEach((k) => localStorage.removeItem(k))
}
