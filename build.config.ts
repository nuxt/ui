import { defineBuildConfig } from 'unbuild'

export default defineBuildConfig({
  entries: [
    // Vue support
    './src/unplugin',
    './src/vite',
    // ESLint config for apps
    './src/eslint',
    // Tailwind CSS plugin for colors
    './src/colors',
    // UnoCSS preset, for apps that swap Tailwind CSS
    './src/unocss',
    // `nuxt-ui migrate`, the v4 to v5 codemod
    './src/cli'
  ],
  hooks: {
    'rollup:dts:options'(ctx, options) {
      // A bin has no types to ship, and one more entry in the types build
      // takes it past the 4 GB heap of CI runners
      delete (options.input as Record<string, string>).cli
    },
    'mkdist:entry:options'(ctx, entry, options) {
      options.addRelativeDeclarationExtensions = false
      // Tailwind scans the built themes, so a class keeps its characters as
      // written: `content-['·']` rather than esbuild's `content-['\xB7']`
      options.esbuild = { ...options.esbuild, charset: 'utf8' }
    }
  },
  externals: ['#build/ui', 'vite', 'eslint', 'eslint-plugin-better-tailwindcss', 'unocss', 'unocss/vite', 'unocss/preset-wind4']
})
