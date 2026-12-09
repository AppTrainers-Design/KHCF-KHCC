import { ref } from 'vue'

const message = ref('')
let timer: number | undefined

export function useToast() {
  function show(text: string) {
    message.value = text
    window.clearTimeout(timer)
    timer = window.setTimeout(() => (message.value = ''), 3200)
  }
  return { message, show }
}
