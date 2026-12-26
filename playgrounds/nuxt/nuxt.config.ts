// `UI_CSS=unocss pnpm run dev` runs the playground on UnoCSS
const css = process.env.UI_CSS === 'unocss' ? 'unocss' : 'tailwindcss'

export default defineNuxtConfig({
  modules: [
    '@nuxt/ui'
  ],

  devtools: {
    enabled: true
  },

  css: [css === 'unocss' ? '~/assets/css/unocss.css' : '~/assets/css/main.css'],

  content: {
    experimental: {
      sqliteConnector: 'native'
    }
  },

  ui: {
    css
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
    nitroAutoImports: true
  },

  compatibilityDate: '2024-07-09',

  vite: {
    optimizeDeps: {
      include: [
        '@ai-sdk/vue',
        '@comark/vue',
        '@comark/plugin-shiki',
        '@internationalized/date',
        '@tanstack/charts',
        '@tanstack/charts/crosshair',
        '@tanstack/charts/mark/decorative',
        '@tanstack/charts/polar',
        '@tanstack/charts/scales/band',
        '@tanstack/charts/scales/linear',
        '@tanstack/charts/scales/ordinal',
        '@tanstack/charts/scales/point',
        '@tanstack/charts/vue',
        '@vueuse/core',
        '@vueuse/integrations/useFuse',
        '@vueuse/shared',
        'ai',
        'cn/engine',
        'cn/tables',
        'colortranslator',
        'tailwindcss/colors',
        'zod'
      ]
    }
  }
})
