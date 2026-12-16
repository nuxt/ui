export default defineNuxtConfig({
  modules: [
    '@nuxt/ui'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  content: {
    experimental: {
      sqliteConnector: 'native'
    }
  },

  routeRules: {
    '/docs/components/**': { redirect: { to: '/components/**', statusCode: 301 }, prerender: false }
  },

  future: {
    compatibilityVersion: 5
  },

  experimental: {
    // `@nuxt/content` still imports Nitro helpers from `#imports`, which compat v5
    // no longer provides. Remove once nuxt/content#3889 is released.
    nitroAutoImports: true,
    // Typed routes make `to` a union of 3 members per route, and the Link props pair `to` with `href`.
    // From 106 routes on, TypeScript refuses that union (TS2590).
    typedPages: false
  },

  compatibilityDate: '2024-07-09',

  vite: {
    optimizeDeps: {
      include: [
        '@ai-sdk/vue',
        '@comark/vue',
        '@comark/vue/plugins/shiki',
        '@tanstack/charts',
        '@tanstack/charts/crosshair',
        '@tanstack/charts/mark/decorative',
        '@tanstack/charts/polar',
        '@tanstack/charts/scales/band',
        '@tanstack/charts/scales/linear',
        '@tanstack/charts/scales/ordinal',
        '@tanstack/charts/scales/point',
        '@tanstack/charts/vue',
        // Only imported by auto-imported composables, which Vite's dependency scan doesn't reach
        '@ui-sdk/vue/agent',
        '@ui-sdk/vue/async-options',
        '@ui-sdk/vue/history',
        '@ui-sdk/vue/shortcuts',
        '@vueuse/core',
        '@vueuse/shared',
        'ai',
        'cn/engine',
        'cn/tables',
        'tailwindcss/colors',
        'zod'
      ]
    }
  }
})
