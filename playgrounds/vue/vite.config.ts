import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'

// https://vitejs.dev/config/
const css = process.env.UI_CSS === 'unocss' ? 'unocss' : 'tailwindcss'

export default defineConfig({
  // `UI_CSS=unocss pnpm run dev:vue` runs the playground on UnoCSS
  resolve: {
    alias: css === 'unocss' ? [{ find: /^\.\/assets\/css\/main\.css$/, replacement: fileURLToPath(new URL('./src/assets/css/unocss.css', import.meta.url)) }] : []
  },
  plugins: [
    vue(),
    ui({
      css,
      autoImport: {
        dirs: ['../nuxt/app/composables'],
        imports: ['vue']
      },
      components: {
        dirs: ['../nuxt/app/components']
      },
      // The pages come from the Nuxt playground, outside this root, which detection doesn't scan
      componentDetection: false
    })
  ]
})
