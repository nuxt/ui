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
    // `nuxt-ui migrate`, the v4 to v5 codemod
    './src/cli'
  ],
  hooks: {
    'mkdist:entry:options'(ctx, entry, options) {
      options.addRelativeDeclarationExtensions = false
      // Tailwind scans the built themes, so a class keeps its characters as
      // written: `content-['·']` rather than esbuild's `content-['\xB7']`
      options.esbuild = { ...options.esbuild, charset: 'utf8' }
    }
  },
  externals: ['#build/ui', 'vite', 'eslint', 'eslint-plugin-better-tailwindcss']
})
