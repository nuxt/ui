import { createHead as createClientHead } from '@unhead/vue/client'
import { createHead as createServerHead } from '@unhead/vue/server'
import type { Plugin } from 'vue'

export default {
  install(app) {
    // check for existing head instance to avoid replacement
    // bit hacky but we can't use injectHead() here
    if (app._context.provides.usehead) {
      return
    }
    const head = import.meta.env.SSR ? createServerHead() : createClientHead()
    app.use(head)
  }
} satisfies Plugin
