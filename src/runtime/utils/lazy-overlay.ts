import { defineAsyncComponent } from 'vue'

const loaders = {
  modal: () => import('../components/Dialog.vue'),
  drawer: () => import('../components/Drawer.vue')
}

export const lazyOverlays = {
  modal: defineAsyncComponent(loaders.modal),
  drawer: defineAsyncComponent(loaders.drawer)
}

export function loadOverlay(name: keyof typeof loaders) {
  return loaders[name]()
}
