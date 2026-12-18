import type { Plugin } from 'vue'
import { installOverlay } from '../../composables/useOverlay'

// `useOverlay().create()` outside a component setup renders its overlays in this app
export default {
  install(app) {
    installOverlay(app)
  }
} satisfies Plugin
