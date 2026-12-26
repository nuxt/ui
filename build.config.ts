import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { defineBuildConfig } from 'unbuild'

// The entries that only re-export a file of the runtime, which has its own types
const reexports = ['colors', 'unocss']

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
      // Every entry in the types build takes it closer to the 4 GB heap of CI runners:
      // a bin has no types to ship, and `rollup:done` writes the ones of the re-exports
      options.input = Object.fromEntries(Object.entries(options.input as Record<string, string>).filter(([entry]) => !['cli', ...reexports].includes(entry)))
    },
    async 'rollup:done'(ctx) {
      if (ctx.options.stub) {
        return
      }
      for (const entry of reexports) {
        const source = await readFile(join(ctx.options.rootDir, `src/${entry}.ts`), 'utf8')
        await writeFile(join(ctx.options.outDir, `${entry}.d.mts`), source.replaceAll(`'./runtime/css/${entry}'`, `'./runtime/css/${entry}.js'`))
      }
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
