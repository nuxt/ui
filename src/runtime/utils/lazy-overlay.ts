import { defineAsyncComponent } from 'vue'
import type Dialog from '../components/Dialog.vue'
import type Drawer from '../components/Drawer.vue'

const loaders = {
  dialog: () => import('../components/Dialog.vue'),
  drawer: () => import('../components/Drawer.vue')
}

export const lazyOverlays: { dialog: typeof Dialog, drawer: typeof Drawer } = {
  dialog: defineAsyncComponent(loaders.dialog),
  drawer: defineAsyncComponent(loaders.drawer)
}

export function loadOverlay(name: keyof typeof loaders) {
  return loaders[name]()
}
