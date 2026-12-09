import { ref } from 'vue'

/** Shell-level UI state: the API log drawer opened from the demo ribbon. */
const apiLogOpen = ref(false)

export function useUi() {
  return { apiLogOpen }
}
