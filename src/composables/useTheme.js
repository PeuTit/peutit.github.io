import { ref, watchEffect, onUnmounted } from 'vue'

export function useTheme() {
  const theme = ref('light')

  if (typeof window === 'undefined' || !window.matchMedia) {
    document.documentElement.dataset.theme = 'light'
    return { theme }
  }

  const mq = window.matchMedia('(prefers-color-scheme: dark)')

  function update() {
    theme.value = mq.matches ? 'dark' : 'light'
  }

  update()
  mq.addEventListener('change', update)

  watchEffect(() => {
    document.documentElement.dataset.theme = theme.value
  })

  onUnmounted(() => {
    mq.removeEventListener('change', update)
  })

  return { theme }
}
