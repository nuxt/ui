import type { Context, Node } from '../ast'
import { configObjects, isObject, opaqueMembers, properties, property, report, walk, walkElements } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'

const SECTION = 'prose-registration'

const COMARK = /^(?:Lazy)?Markdown(?:Document)?$|^(?:lazy-)?markdown(?:-document)?$/
const DEFINE = /^define(?:Markdown|MarkdownDocument)Component$/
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

  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'CallExpression' || node.callee?.type !== 'Identifier' || !DEFINE.test(node.callee.name)) return
      const options = node.arguments[0]
      if (options && (!isObject(options) || property(options, 'components') || opaqueMembers(options).length)) return
      report(ctx, SECTION, node.start, 'Prose components aren\'t global anymore: pass `@nuxt/ui/components/prose` to `components`')
    })
  }

  const themeKeys = (ui: Node | undefined) => {
    const prose = ui && property(ui, 'prose')
    if (!prose) return
    for (const [key, node] of properties(prose) as [string, Node][]) {
      if (REMOVED.includes(key)) report(ctx, SECTION, node.start, `\`prose.${key}\` is removed: markdown renders \`U${key[0]!.toUpperCase()}${key.slice(1)}\`, set it on \`${key}\``)
    }
  }
  walkComponents(ctx, (element, component) => {
    if (component !== 'Theme') return
    for (const attribute of attributesOf(element)) {
      if (attribute.kind === 'bind' && ['ui', 'props'].includes(attribute.name)) themeKeys(attribute.expression)
    }
  })
  for (const ui of configObjects(ctx)) themeKeys(ui)
}

export default {
  section: SECTION,
  run
} satisfies Migration
