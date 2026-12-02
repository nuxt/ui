import { reactive } from 'vue'
import type { ToasterProps } from '@nuxt/ui'

// The props of the one `<UToaster>` in `app.vue`, which the Toast page edits.
export const toaster = reactive<Required<Pick<ToasterProps, 'position' | 'expand' | 'max'>>>({
  position: 'bottom-right',
  expand: false,
  max: 3
})
