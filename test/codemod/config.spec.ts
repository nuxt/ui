import { describe, expect, it } from 'vitest'
import { migrate, migrateFiles, prefixOf } from '../../src/codemod'

const files = (input: Record<string, string>) => Object.fromEntries(
  migrateFiles(Object.entries(input).map(([filename, code]) => ({ filename, code }))).map(result => [result.filename, result])
)

describe('config', () => {
  it('migrates the Nuxt module options', () => {
    const { code, reports } = migrate(`export default defineNuxtConfig({
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  ui: {
    theme: {
      colors: ['primary', 'error'],
      transitions: true,
      prefix: 'tw'
    },
    experimental: {
      componentDetection: true
    },
    mdc: true,
    eslint: true
  }
})
`, 'nuxt.config.ts')
    expect(code).toBe(`export default defineNuxtConfig({
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  ui: {
    tailwindPrefix: 'tw',
    componentDetection: true,
    prose: true
  }
})
`)
    expect(reports.map(report => report.section)).toEqual(['mdc-option'])
  })

  it('replaces the `content` option with `prose`', () => {
    expect(migrate(`export default defineNuxtConfig({
  ui: {
    content: true
  }
})
`, 'nuxt.config.ts').code).toContain('    prose: true\n')
    const kept = migrate(`export default defineNuxtConfig({
  ui: {
    prose: false,
    content: true
  }
})
`, 'nuxt.config.ts').code
    expect(kept).toContain('prose: false')
    expect(kept).not.toContain('content')
    expect(migrate(`export default defineNuxtConfig({
  ui: {
    colorMode: false,
    content: false
  }
})
`, 'nuxt.config.ts').code).not.toContain('content')

    const mdc = migrate(`export default defineNuxtConfig({
  ui: {
    mdc: false,
    content: true
  }
})
`, 'nuxt.config.ts')
    expect(mdc.code.match(/prose/g)).toHaveLength(1)
    expect(mdc.code).not.toContain('content')
    expect(mdc.reports.map(report => report.section)).toContain('content-option')
  })

  it('removes `theme` once empty, and reports what it can\'t move', () => {
    const { code, reports } = migrate(`export default defineNuxtConfig({
  ui: { theme: { transitions: false, colors }, mdc: false, eslint: false, experimental: { componentDetection: ['Modal'], other: true } }
})
`, 'nuxt.config.ts')
    expect(code).toBe(`export default defineNuxtConfig({
  ui: { theme: { colors }, prose: false, eslint: false, componentDetection: ['Modal'], experimental: { other: true } }
})
`)
    expect(reports.map(report => report.section)).toEqual(['themeprefix-option', 'themetransitions-option', 'themecolors-option', 'experimentalcomponentdetection-option'])
  })

  it('removes the `ui` key `ui.colors` leaves empty', () => {
    const result = files({
      'app/app.config.ts': `export default defineAppConfig({
  ui: {
    colors: {
      primary: 'green'
    }
  }
})
`,
      'app/assets/css/main.css': `@import "tailwindcss";
@import "@nuxt/ui";
`
    })
    expect(result['app/app.config.ts']!.code).toBe(`export default defineAppConfig({})
`)
  })

  it('moves `ui.colors` to the stylesheet that imports `@nuxt/ui`', () => {
    const result = files({
      'nuxt.config.ts': `export default defineNuxtConfig({
  ui: {
    theme: {
      colors: ['primary', 'secondary', 'tertiary', 'brand'],
      defaultVariants: {
        color: 'neutral',
        size: 'sm'
      }
    }
  }
})
`,
      'app/app.config.ts': `export default defineAppConfig({
  ui: {
    colors: {
      primary: 'indigo',
      tertiary: 'pink',
      neutral: 'zinc'
    },
    button: {
      slots: { base: 'font-bold' }
    }
  }
})
`,
      'app/assets/css/main.css': `@import "tailwindcss";
@import "@nuxt/ui/runtime/index.css";

@theme {
  --font-sans: 'Public Sans', sans-serif;
}
`,
      'app/pages/index.vue': `<script setup lang="ts">
const appConfig = useAppConfig()
appConfig.ui.colors.primary = 'red'
updateAppConfig({ ui: { colors: { primary: 'blue' } } })
</script>
`
    })

    expect(result['nuxt.config.ts']!.code).toBe(`export default defineNuxtConfig({
  ui: {}
})
`)
    expect(result['app/app.config.ts']!.code).toBe(`export default defineAppConfig({
  ui: {
    button: {
      slots: { base: 'font-bold' }
    },
    defaultVariants: {
      color: 'neutral',
      size: 'sm'
    }
  }
})
`)
    expect(result['app/assets/css/main.css']!.code).toBe(`@import "tailwindcss";
@import "@nuxt/ui";

@plugin "@nuxt/ui/colors" {
  primary: indigo;
  tertiary: pink;
  neutral: zinc;
}

@theme {
  --font-sans: 'Public Sans', sans-serif;
}
`)
    expect(result['app/assets/css/main.css']!.changes).toEqual([['stylesheet-paths', 1], ['uicolors-option', 3]])
    expect(result['nuxt.config.ts']!.reports.map(report => report.message)).toEqual(['Give `brand` a palette in `@plugin "@nuxt/ui/colors"`, like `brand: indigo;`'])
    expect(result['app/pages/index.vue']!.reports.map(report => [report.section, report.line])).toEqual([['uicolors-option', 3], ['uicolors-option', 4]])
  })

  it('reports colors no stylesheet takes', () => {
    const result = files({
      'app.config.ts': `export default defineAppConfig({
  ui: {
    colors: { primary: 'indigo' }
  }
})
`
    })
    // They stay, so nothing is lost
    expect(result['app.config.ts']!.code).toBe(`export default defineAppConfig({
  ui: {
    colors: { primary: 'indigo' }
  }
})
`)
    expect(result['app.config.ts']!.reports.map(report => [report.line, report.message])).toEqual([[3, 'Add `primary: indigo;` to `@plugin "@nuxt/ui/colors"` in the stylesheet that imports `@nuxt/ui`']])
  })

  it('leaves `ui` keys in place when no file takes them', () => {
    const nuxt = `export default defineNuxtConfig({
  ui: {
    theme: {
      defaultVariants: { color: 'neutral' }
    }
  }
})
`
    const result = files({ 'nuxt.config.ts': nuxt, 'app/app.vue': '<template><div /></template>\n' })
    expect(result['nuxt.config.ts']!.code).toBe(nuxt)
    expect(result['nuxt.config.ts']!.reports.map(report => [report.line, report.message])).toEqual([
      [3, '`theme` is removed, see the guide for each of its options'],
      [4, 'Move this to `ui.defaultVariants` in `app.config.ts`']
    ])

    // Two Vue plugin files tie: neither takes them
    const vite = `import ui from '@nuxt/ui/vite'

export default {
  plugins: [ui({ ui: { button: { slots: { base: 'px-2' } } } })]
}
`
    const plugin = `import ui from '@nuxt/ui/vue-plugin'

app.use(ui)
`
    const vue = files({ 'vite.config.ts': vite, 'src/main.ts': plugin, '.storybook/preview.ts': plugin })
    expect(vue['vite.config.ts']!.code).toBe(vite)
    expect(vue['src/main.ts']!.code).toBe(plugin)
    expect(vue['vite.config.ts']!.reports.map(report => report.message)).toEqual(['Move this to `ui.button` in the Vue plugin options, `app.use(ui, { ui })`'])
  })

  it('writes one value per key, the app\'s over a layer\'s', () => {
    const config = (color: string) => `export default defineNuxtConfig({
  ui: {
    theme: {
      defaultVariants: { color: '${color}' }
    }
  }
})
`
    const result = files({
      'nuxt.config.ts': config('neutral'),
      'layers/base/nuxt.config.ts': config('primary'),
      'app/app.config.ts': 'export default defineAppConfig({})\n'
    })
    expect(result['app/app.config.ts']!.code).toBe(`export default defineAppConfig({
  ui: {
    defaultVariants: { color: 'neutral' }
  }
})
`)
    expect(result['layers/base/nuxt.config.ts']!.code).toBe(config('primary'))
    expect(result['layers/base/nuxt.config.ts']!.reports.map(report => report.message)).toEqual([
      '`theme` is removed, see the guide for each of its options',
      '`ui.defaultVariants` in app.config.ts is set from nuxt.config.ts, merge this into it'
    ])
  })

  it('reports an alias whose own stylesheet gets no palette for it', () => {
    const css = '@import "tailwindcss";\n@import "@nuxt/ui";\n'
    const result = files({
      'apps/a/nuxt.config.ts': 'export default defineNuxtConfig({ ui: { theme: { colors: [\'brand\'] } } })\n',
      'apps/a/app/assets/css/main.css': css,
      'apps/b/app/app.config.ts': 'export default defineAppConfig({ ui: { colors: { brand: \'pink\' } } })\n',
      'apps/b/app/assets/css/main.css': css
    })
    expect(result['apps/b/app/assets/css/main.css']!.code).toContain('brand: pink;')
    expect(result['apps/a/app/assets/css/main.css']!.code).toBe(css)
    expect(result['apps/a/nuxt.config.ts']!.reports.map(report => report.message)).toEqual(['Give `brand` a palette in `@plugin "@nuxt/ui/colors"`, like `brand: indigo;`'])
  })

  it('leaves a setting in place when a spread in app.config may already give `ui`', () => {
    const config = `export default defineNuxtConfig({
  ui: {
    theme: {
      defaultVariants: { color: 'neutral' }
    }
  }
})
`
    const result = files({
      'nuxt.config.ts': config,
      'app/app.config.ts': 'export default defineAppConfig({ ...base })\n'
    })
    expect(result['app/app.config.ts']!.code).toBe('export default defineAppConfig({ ...base })\n')
    expect(result['nuxt.config.ts']!.code).toBe(config)
    expect(result['nuxt.config.ts']!.reports.length).toBeGreaterThan(0)
  })

  it('leaves a setting in place when a later spread or `ui` in app.config may replace it', () => {
    const config = `export default defineNuxtConfig({
  ui: {
    theme: {
      defaultVariants: { color: 'neutral' }
    }
  }
})
`
    for (const appConfig of [
      'export default defineAppConfig({ ui: { button: {} }, ...base })\n',
      'export default defineAppConfig({ ui: { button: {} }, get ui() { return base } })\n',
      'export default defineAppConfig({ ui: { button: {} }, ui: base })\n'
    ]) {
      const result = files({
        'nuxt.config.ts': config,
        'app/app.config.ts': appConfig
      })
      expect(result['app/app.config.ts']!.code).toBe(appConfig)
      expect(result['nuxt.config.ts']!.code).toBe(config)
      expect(result['nuxt.config.ts']!.reports.length).toBeGreaterThan(0)
    }
  })

  it('places colors after imports on one line, and skips files that don\'t parse', () => {
    const result = files({
      'app/assets/css/main.css': '  @import "tailwindcss"; @import "@nuxt/ui";\n',
      'app/app.config.ts': `export default defineAppConfig({
  ui: { colors: { primary: 'indigo' } }
})
`,
      'app/broken/app.config.ts': 'export default {\n'
    })
    expect(result['app/assets/css/main.css']!.code).toBe(`  @import "tailwindcss"; @import "@nuxt/ui";

@plugin "@nuxt/ui/colors" {
  primary: indigo;
}
`)
    expect(result['app/broken/app.config.ts']!.error).toBeDefined()
  })

  it('migrates the Vite plugin options to the Vue plugin', () => {
    const result = files({
      'vite.config.ts': `import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'

export default defineConfig({
  plugins: [
    vue(),
    ui({
      inertia: true,
      ui: {
        colors: {
          primary: 'green'
        },
        icons: {
          close: 'i-lucide-circle-x'
        },
        button: {
          slots: {
            base: 'font-bold'
          }
        }
      },
      theme: {
        defaultVariants: {
          size: 'sm'
        },
        unstyled: true
      }
    })
  ]
})
`,
      'src/main.ts': `import { createApp } from 'vue'
import ui from '@nuxt/ui/vue-plugin'
import App from './App.vue'
import './assets/main.css'

const app = createApp(App)

app.use(ui)

app.mount('#app')
`,
      'src/assets/main.css': `@import "tailwindcss";
@import "@nuxt/ui";
`
    })

    expect(result['vite.config.ts']!.code).toBe(`import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import ui from '@nuxt/ui/vite'

export default defineConfig({
  plugins: [
    vue(),
    ui({
      router: 'inertia',
      icons: {
        close: 'i-lucide-circle-x'
      }
    })
  ]
})
`)
    expect(result['src/main.ts']!.code).toBe(`import { createApp } from 'vue'
import ui from '@nuxt/ui/vue-plugin'
import App from './App.vue'
import './assets/main.css'

const app = createApp(App)

app.use(ui, {
  ui: {
    button: {
      slots: {
        base: 'font-bold'
      }
    },
    defaultVariants: {
      size: 'sm'
    },
    unstyled: true
  }
})

app.mount('#app')
`)
    expect(result['src/assets/main.css']!.code).toBe(`@import "tailwindcss";
@import "@nuxt/ui";

@plugin "@nuxt/ui/colors" {
  primary: green;
}
`)
    expect(Object.values(result).flatMap(file => file.reports)).toEqual([])
  })

  it('rewrites stylesheet paths', () => {
    expect(migrate(`@import "tailwindcss";\n@import '#build/ui.css';\n@import "@nuxt/ui/runtime/keyframes.css";\n`, 'main.css')).toMatchObject({
      code: `@import "tailwindcss";\n@import '@nuxt/ui';\n@import "@nuxt/ui/runtime/keyframes.css";\n`,
      reports: [{ section: 'stylesheet-paths', line: 3 }]
    })
    expect(migrate(`import '@nuxt/ui/runtime/index.css'\n`, 'main.ts').code).toBe(`import '@nuxt/ui'\n`)
  })
})

describe('config edge cases', () => {
  it('keeps conditions, commas and the object an insertion goes in', () => {
    expect(migrate(`import ui from '@nuxt/ui/vite'
export default { plugins: [ui({ inertia: enabled ? true : false }), ui({ router: false, inertia: flag })] }
`, 'vite.config.ts').code).toBe(`import ui from '@nuxt/ui/vite'
export default { plugins: [ui({ router: (enabled ? true : false) ? 'inertia' : true }), ui({ router: false, inertia: flag })] }
`)
    expect(migrate(`export default defineNuxtConfig({
  ui: { eslint: true /* old */, fonts: false },
  modules: []
})
`, 'nuxt.config.ts').code).toBe(`export default defineNuxtConfig({
  ui: { fonts: false },
  modules: []
})
`)
    expect(migrate(`export default defineNuxtConfig({
  ui: { theme: { prefix: 'tw', unknown: true },
    fonts: false
  }
})
`, 'nuxt.config.ts').code).toBe(`export default defineNuxtConfig({
  ui: { tailwindPrefix: 'tw', theme: { unknown: true },
    fonts: false
  }
})
`)
  })

  it('leaves a value that reads a variable, and skips commented imports', () => {
    const nuxt = `const defaults = { size: 'sm' }
export default defineNuxtConfig({
  ui: { theme: { defaultVariants: defaults } }
})
`
    const result = files({
      'nuxt.config.ts': nuxt,
      'app/app.config.ts': `export default defineAppConfig({
  ui: { colors: { primary: 'indigo' } }
})
`,
      'app/assets/main.css': '@import "@nuxt/ui";\n/* @import "old.css"; */\n'
    })
    expect(result['nuxt.config.ts']!.code).toBe(nuxt)
    expect(result['nuxt.config.ts']!.reports.map(report => report.message)).toContain('Move this to `ui.defaultVariants` by hand, with `defaults` it reads')
    expect(result['app/assets/main.css']!.code).toBe('@import "@nuxt/ui";\n\n@plugin "@nuxt/ui/colors" {\n  primary: indigo;\n}\n/* @import "old.css"; */\n')
  })

  it('renames whole variable names and unquoted `url()` imports', () => {
    expect(migrate(':root { --custom--ui-container: 1px; max-width: var(--ui-container); }\n@import url(@nuxt/ui/runtime/index.css);\n', 'main.css').code)
      .toBe(':root { --custom--ui-container: 1px; max-width: var(--ui-container-width); }\n@import url(@nuxt/ui);\n')
  })

  it('reads imports outside strings and comments, `url` in any case', () => {
    const source = `a::before { content: '@import url(#build/ui.css)'; }\n/* @import "#build/ui.css"; */\n@import URL("#build/ui.css");\n`
    expect(migrate(source, 'main.css').code).toBe(source.replace('URL("#build/ui.css")', 'URL("@nuxt/ui")'))
  })

  it('reads the component prefix from the module options', () => {
    const out = files({
      'nuxt.config.ts': `export default defineNuxtConfig({ modules: ['@nuxt/ui'], ui: { prefix: 'Nui' } })\n`,
      'app/app.vue': `<template>\n  <NuiSlideover side="left" />\n</template>\n`
    })
    expect(out['app/app.vue']!.code).toContain('side="start"')
    const inline = files({
      'nuxt.config.ts': `export default defineNuxtConfig({ modules: [['@nuxt/ui', { prefix: 'N' }]], ui: { prefix: 'X' } })\n`,
      'app/app.vue': `<template>\n  <NSlideover side="left" />\n</template>\n`
    })
    expect(inline['app/app.vue']!.code).toContain('side="start"')
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `const prefix = 'Nui'\nexport default defineNuxtConfig({ ui: { prefix } })\n` }])).toBeNull()
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'N', ...shared } })\n` }])).toBeNull()
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'N', prefix: 'M' } })\n` }])).toBeNull()
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { ...shared } })\n` }])).toBeNull()
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ ui: shared })\n` }])).toBeNull()
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ modules: [['@nuxt/ui', options]] })\n` }])).toBeNull()
    expect(prefixOf([{ filename: 'vite.config.ts', code: `import ui from '@nuxt/ui/vite'\nexport default defineConfig({ plugins: [ui(options)] })\n` }])).toBeNull()
    expect(prefixOf([{ filename: 'vite.config.ts', code: `import ui from '@nuxt/ui/vite'\nexport default defineConfig({ plugins: [ui()] })\n` }])).toBeUndefined()
    // A nested app's config doesn't set the prefix of the app at the root
    expect(prefixOf([{ filename: 'examples/demo/nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'X' } })\n` }, { filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ modules: ['@nuxt/ui'] })\n` }])).toBeUndefined()
    expect(prefixOf([{ filename: 'test/vite.config.ts', code: `import ui from '@nuxt/ui/vite'\nexport default defineConfig({ plugins: [ui({ prefix: 'T' })] })\n` }, { filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'N' } })\n` }])).toBe('N')
    // Root configs that disagree need `--prefix`
    expect(prefixOf([{ filename: 'vite.config.ts', code: `import ui from '@nuxt/ui/vite'\nexport default defineConfig({ plugins: [ui({ prefix: 'V' })] })\n` }, { filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'N' } })\n` }])).toBeNull()
    // The layers the app registers set it when the root doesn't
    const root = { filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ extends: ['./base/'] })\n` }
    const base = { filename: 'base/nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'B' } })\n` }
    expect(prefixOf([root, base])).toBe('B')
    expect(prefixOf([{ ...root, code: `export default defineNuxtConfig({ extends: [['./base', { install: true }]], ui: { prefix: 'N' } })\n` }, base])).toBe('N')
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({})\n` }, { filename: 'layers/base/nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'L' } })\n` }])).toBe('L')
    expect(prefixOf([root, base, { filename: 'layers/other/nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'O' } })\n` }])).toBeNull()
    // Layers of layers are read too, and the app's `U` disagrees with a root Vite config's
    expect(prefixOf([root, { ...base, code: `export default defineNuxtConfig({ extends: ['../shared'] })\n` }, { filename: 'shared/nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'S' } })\n` }])).toBe('S')
    expect(prefixOf([root, { ...base, code: `export default defineNuxtConfig({ extends: ['../shared'] })\n` }])).toBeNull()
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ modules: ['@nuxt/ui'] })\n` }, { filename: 'vite.config.ts', code: `import ui from '@nuxt/ui/vite'\nexport default defineConfig({ plugins: [ui({ prefix: 'V' })] })\n` }])).toBeNull()
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ modules: ['@nuxt/ui'] })\n` }, { filename: 'layers/base/nuxt.config.ts', code: `export default defineNuxtConfig({ modules: ['@nuxt/ui'] })\n` }, { filename: 'layers/other/nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'O' } })\n` }])).toBe('O')
    // An explicit `U` agrees with the default, a commented-out registration doesn't count
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ modules: ['@nuxt/ui'] })\n` }, { filename: 'vite.config.ts', code: `import ui from '@nuxt/ui/vite'\nexport default defineConfig({ plugins: [ui({ prefix: 'U' })] })\n` }])).toBe('U')
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `// modules: ['@nuxt/ui']\nexport default defineNuxtConfig({})\n` }, { filename: 'vite.config.ts', code: `import ui from '@nuxt/ui/vite'\nexport default defineConfig({ plugins: [ui({ prefix: 'V' })] })\n` }])).toBe('V')
    // Modules held in a variable may register it on the default
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `const modules = ['@nuxt/ui']\nexport default defineNuxtConfig({ modules })\n` }, { filename: 'vite.config.ts', code: `import ui from '@nuxt/ui/vite'\nexport default defineConfig({ plugins: [ui({ prefix: 'V' })] })\n` }])).toBeNull()
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ modules: ['@nuxt/content', ...shared] })\n` }, { filename: 'vite.config.ts', code: `import ui from '@nuxt/ui/vite'\nexport default defineConfig({ plugins: [ui({ prefix: 'V' })] })\n` }])).toBeNull()
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ modules: ['@nuxt/content'] })\n` }, { filename: 'vite.config.ts', code: `import ui from '@nuxt/ui/vite'\nexport default defineConfig({ plugins: [ui({ prefix: 'V' })] })\n` }])).toBe('V')
    // A layer named by a variable may set it
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `const base = './base'\nexport default defineNuxtConfig({ extends: [base] })\n` }])).toBeNull()
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `const base = './base'\nexport default defineNuxtConfig({ extends: [base], ui: { prefix: 'N' } })\n` }])).toBe('N')
    // A computed key after it can set another one
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `const key = 'prefix'\nexport default defineNuxtConfig({ ui: { prefix: 'N', [key]: 'Q' } })\n` }])).toBeNull()
    // A local layer whose config isn't read may set it; a package sets its own
    expect(prefixOf([{ ...root, code: `export default defineNuxtConfig({ extends: '../shared' })\n` }])).toBeNull()
    expect(prefixOf([{ ...root, code: `export default defineNuxtConfig({ extends: ['@acme/layer', 'github:acme/layer'] })\n` }])).toBeUndefined()
    expect(prefixOf([{ filename: 'vite.config.ts', code: `import ui from '@nuxt/ui/vite'\nconst read = (ui: (value: string) => unknown, options: string) => ui(options)\nexport default defineConfig({ plugins: [ui({ prefix: 'N' })] })\n` }])).toBe('N')
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ ui: {} })\n` }])).toBeUndefined()
    // A config that doesn't parse may set it
    expect(prefixOf([{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'N' }\n` }])).toBeNull()
    // Files outside the migrated ones still set the prefix and the fonts
    const [only] = migrateFiles([{ filename: 'app/app.vue', code: `<template>\n  <NSlideover side="left" />\n  <h1 class="font-heading" />\n</template>\n` }], {
      context: [
        { filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'N' } })\n` },
        { filename: 'app/assets/main.css', code: `@theme { --font-heading: 'Outfit'; }\n` }
      ]
    })
    expect(only!.code).toContain('side="start"')
    expect(only!.code).toContain('font-display')
    // An unread prefix stops the run, unless one is given
    const dynamic = [{ filename: 'nuxt.config.ts', code: `export default defineNuxtConfig({ ui: { prefix: 'N', ...shared } })\n` }, { filename: 'app/app.vue', code: `<template>\n  <NSlideover side="left" />\n</template>\n` }]
    expect(() => migrateFiles(dynamic)).toThrow('--prefix')
    expect(migrateFiles(dynamic, { prefix: 'N' })[1]!.code).toContain('side="start"')
  })

  it('leaves `font-heading` alone once the app declares `--font-display`, and reports `--color-accent`', () => {
    const out = files({
      'app/assets/css/main.css': `@import "tailwindcss";\n@import "@nuxt/ui";\n@theme {\n  --font-display: 'Outfit';\n  --color-accent: red;\n}\n`,
      'app/New.vue': `<template>\n  <h1 class="font-heading" />\n</template>\n`
    })
    expect(out['app/New.vue']!.code).toContain('font-heading')
    expect(out['app/assets/css/main.css']!.reports.map(report => report.section)).toEqual(['accent-color'])

    // Only declarations count: a string or a comment doesn't, nor a longer name
    const v4 = files({
      'app/assets/css/main.css': `@theme {\n  --font-heading: 'Outfit';\n  /* --font-display: x; --color-accent: red; */\n  --brand--color-accent: red;\n}\n`,
      'app/notes.ts': `export const example = '--font-display: Georgia'\n`,
      'app/Old.vue': `<template>\n  <h1 class="font-heading" />\n</template>\n`
    })
    expect(v4['app/Old.vue']!.code).toContain('font-display')
    expect(v4['app/assets/css/main.css']!.reports).toEqual([])

    // Both declared: the uses are reported too
    const both = files({
      'app/assets/css/main.css': `@theme {\n  --font-heading: 'Outfit';\n  --font-display: 'Inter';\n}\n.title { font-family: var(--font-heading); }\n`,
      'app/Old.vue': `<template>\n  <h1 class="font-heading" />\n</template>\n`
    })
    expect(both['app/Old.vue']!.code).toContain('font-heading')
    expect(both['app/Old.vue']!.reports.map(report => report.section)).toEqual(['heading-font'])
    expect(both['app/assets/css/main.css']!.reports.map(report => report.section)).toEqual(['heading-font', 'heading-font'])
  })

  it('reports replacer functions that drop the accent scope class', () => {
    const { reports } = migrate(`export default defineAppConfig({
  ui: {
    button: { variants: { color: { primary: { base: () => 'bg-red-500' } } } }
  }
})
`, 'app.config.ts')
    expect(reports.map(report => report.section)).toEqual(['accent-color'])
  })
})
