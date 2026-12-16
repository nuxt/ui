import type { Context, Node } from '../ast'
import { configObjects, isObject, maskCss, properties, property, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'
import { texts } from '../strings'

const SECTION = 'accent-color'

const REPLACER = 'A replacer function drops the `[--ui-accent:…]` class: on the slot carrying the color, usually the root, return it'

const isFunction = (node?: Node) => node?.type === 'ArrowFunctionExpression' || node?.type === 'FunctionExpression' || node?.type === 'ObjectMethod'

/**
 * Nuxt UI sets `--color-accent` now: an app's own is reported, it overrides Nuxt UI's.
 * Replacer functions in `:ui`, `class` and `variants.color` are reported: they drop the `--ui-accent` scope class.
 */
function run(ctx: Context) {
  for (const text of texts(ctx)) {
    if (text.kind !== 'css') continue
    for (const match of maskCss(text.value).matchAll(/(?<![\w-])--color-accent(?=\s*:)/g)) {
      report(ctx, SECTION, text.start + match.index, '`--color-accent` overrides Nuxt UI\'s accent now, rename yours')
    }
  }

  walkComponents(ctx, (element) => {
    for (const attribute of attributesOf(element)) {
      if (attribute.kind !== 'bind' || !attribute.expression) continue
      if (attribute.name === 'class' && isFunction(attribute.expression)) {
        report(ctx, SECTION, attribute.expression.start, REPLACER)
      } else if (attribute.name === 'ui' && isObject(attribute.expression)) {
        for (const member of attribute.expression.properties) {
          if (member.type === 'ObjectMethod' || isFunction(member.value)) report(ctx, SECTION, member.start, REPLACER)
        }
      }
    }
  })

  for (const ui of configObjects(ctx)) {
    for (const [, component] of properties(ui)) {
      const variants = property(component.value, 'variants')
      const color = variants && property(variants, 'color')
      if (!color) continue
      walk(color, (node) => {
        if (isFunction(node)) report(ctx, SECTION, node.start, REPLACER)
      })
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
