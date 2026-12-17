import { defineNuxtModule } from '@nuxt/kit'

// `@nuxt/content` v3 renders through `@nuxtjs/mdc`, which only resolves global components.
// Remove once the docs move to `@nuxt/content` v4.
export default defineNuxtModule({
  setup(_, nuxt) {
    nuxt.hook('components:extend', (components) => {
      for (const component of components) {
        if (component.pascalName.startsWith('Prose')) {
          component.global = true
        }
      }
    })
  }
})
