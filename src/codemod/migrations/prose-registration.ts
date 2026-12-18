import type { Context, Node } from '../ast'
import { configObjects, properties, property, report, walkElements } from '../ast'
import type { Migration } from '..'
import { attributesOf } from '../components'

const SECTION = 'prose-registration'

const COMARK = /^(?:Lazy)?Markdown(?:Document)?$|^(?:lazy-)?markdown(?:-document)?$/
const MDC = /^(?:Lazy)?MDC(?:Renderer)?$|^(?:lazy-)?mdc(?:-renderer)?$/

const REMOVED = ['badge', 'kbd', 'icon']

/** Prose components aren't global: renderers without `components` and the removed `prose` theme keys are reported. */
function run(ctx: Context) {
  if (ctx.template) {
    walkElements(ctx.template, (element) => {
      if (COMARK.test(element.tag)) {
        if (attributesOf(element).some(attribute => attribute.name === 'components')) return
        report(ctx, SECTION, element.loc.start.offset, 'Prose components aren\'t global anymore: pass `@nuxt/ui/components/prose` to `components`')
      } else if (MDC.test(element.tag)) {
        report(ctx, SECTION, element.loc.start.offset, '`@nuxtjs/mdc` only resolves global components and no longer renders Nuxt UI prose: use `@nuxt/content` v4 or Comark')
      }
    })
  }
  for (const ui of configObjects(ctx)) {
    const prose = property(ui, 'prose')
    if (!prose) continue
    for (const [key, node] of properties(prose) as [string, Node][]) {
      if (REMOVED.includes(key)) report(ctx, SECTION, node.start, `\`prose.${key}\` is removed: markdown renders \`U${key[0]!.toUpperCase()}${key.slice(1)}\`, set it on \`${key}\``)
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
