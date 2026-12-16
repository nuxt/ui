import type { Context } from '../ast'
import { isString, maskCss, record, report, setString, walk } from '../ast'
import type { Migration } from '..'

const SECTION = 'stylesheet-paths'

const OLD = new Set(['@nuxt/ui/runtime/index.css', '#build/ui.css'])
const OTHER = /^@nuxt\/ui\/runtime\/[^/]+\.css$/
// `url` in any case, the path as written
const IMPORT = /^@import\s+(?:[uU][rR][lL]\(\s*(["']?)([^"')\s]+)\1\s*\)|(["'])([^"']+)\3)/

/** `@nuxt/ui/runtime/index.css` and `#build/ui.css` become `@nuxt/ui`, in `@import` and in scripts. */
function run(ctx: Context) {
  const path = (value: string, start: number, set: () => void) => {
    if (OLD.has(value)) {
      set()
      record(ctx, SECTION)
    } else if (OTHER.test(value)) {
      report(ctx, SECTION, start, `\`${value}\` moved to \`dist/runtime/css/\`, import \`@nuxt/ui\` instead`)
    }
  }

  for (const { content, offset } of ctx.styles) {
    // `@import "x"`, `@import url("x")` and `@import url(x)`, outside strings and comments
    const masked = maskCss(content)
    for (const at of masked.matchAll(/@import\s/g)) {
      const match = IMPORT.exec(content.slice(at.index))
      if (!match) continue
      const value = (match[2] ?? match[4])!
      const start = offset + at.index + match[0].indexOf(value)
      path(value, start, () => ctx.s.overwrite(start, start + value.length, '@nuxt/ui'))
    }
  }

  for (const script of ctx.scripts) {
    walk(script, (node) => {
      // `import '...'` in `main.ts`, `css: ['...']` in `nuxt.config.ts`
      if (isString(node)) path(node.value, node.start, () => setString(ctx, node, '@nuxt/ui'))
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
