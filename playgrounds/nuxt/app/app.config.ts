import type { Direction } from '@nuxt/ui'

export default defineAppConfig({
  dir: 'ltr' as Direction,
  toaster: {
    position: 'bottom-end' as const,
    duration: 5000,
    max: 5,
    expand: false,
    disableSwipe: false
  }
})
