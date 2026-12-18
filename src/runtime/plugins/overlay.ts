import { defineNuxtPlugin } from '#imports'
import { installOverlay } from '../composables/useOverlay'

// `useOverlay().create()` outside a component setup renders its overlays in this app
export default defineNuxtPlugin((nuxtApp) => {
  installOverlay(nuxtApp.vueApp)
})
