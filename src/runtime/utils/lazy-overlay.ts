import { defineAsyncComponent } from 'vue'
import type Dialog from '../components/Dialog.vue'
import type Drawer from '../components/Drawer.vue'

const loaders = {
  modal: () => import('../components/Dialog.vue'),
  drawer: () => import('../components/Drawer.vue')
}

export const lazyOverlays: { modal: typeof Dialog, drawer: typeof Drawer } = {
  modal: defineAsyncComponent(loaders.modal),
  drawer: defineAsyncComponent(loaders.drawer)
}

export function loadOverlay(name: keyof typeof loaders) {
  return loaders[name]()
}
