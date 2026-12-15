import type { Context, Node } from '../ast'
import { configObjects, isObject, keyName, property, report, walk, walkElements } from '../ast'
import type { Migration } from '..'
import { attributesOf } from '../components'
import { mdcComponents } from './prose-attributes'

const SECTION = 'prose-callouts-and-code-blocks'

const CALLOUTS = /^(?:Lazy)?Prose(?:Callout|Note|Tip|Warning|Caution)$|^(?:lazy-)?prose-(?:callout|note|tip|warning|caution)$/

const MESSAGE = 'A callout\'s surface stays neutral, `color` only tints the icon: check the classes on `base` that expect its color'

/** The first `base` key in a theme or `ui` object, at any depth. */
function baseKey(object: Node): Node | undefined {
  let found: Node | undefined
  walk(object, (node) => {
    if (!found && keyName(node) === 'base') found = node
  })
  return found
}

/** A colored callout keeps a neutral surface: classes given to its `base` slot are reported. */
function run(ctx: Context) {
  if (ctx.template) {
    walkElements(ctx.template, (element) => {
      if (!CALLOUTS.test(element.tag)) return
      const ui = attributesOf(element).find(attribute => attribute.name === 'ui')
      if (!ui) return
      // A literal `ui` without `base` doesn't touch the surface
      if (ui.kind === 'bind' && isObject(ui.expression) && !ui.expression.properties.some((member: Node) => member.type === 'SpreadElement' || member.computed) && !baseKey(ui.expression)) return
      report(ctx, SECTION, ui.prop.loc.start.offset, MESSAGE)
    })
  }
  if (/\.md$/.test(ctx.filename)) {
    // `::warning{:ui='{"base":"bg-warning/10"}'}`, and a `ui` read from the front matter
    for (const { attributes } of mdcComponents(ctx.code, /callout|note|tip|warning|caution/)) {
      const ui = attributes.find(attribute => attribute.name === 'ui' || attribute.name === ':ui')
      if (ui && (/\bbase\b/.test(ui.value) || !ui.value.includes('{'))) report(ctx, SECTION, ui.start, MESSAGE)
    }
  }
  for (const ui of configObjects(ctx)) {
    const prose = property(ui, 'prose')
    const callout = prose && property(prose, 'callout')
    const base = callout && baseKey(callout)
    if (base) report(ctx, SECTION, base.start, MESSAGE)
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
