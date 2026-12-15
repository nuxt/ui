import type { Context } from '../ast'
import { isObject, properties, record, report } from '../ast'
import type { Migration } from '..'
import { attributesOf, removeAttribute, walkComponents } from '../components'
import { removeProperty } from '../config'

const SECTION = 'motion-v-dependency'

/** ChangelogVersions: `indicator` only takes a `container`, `indicator-motion` is a boolean. */
function run(ctx: Context) {
  walkComponents(ctx, (element, component) => {
    if (component !== 'ChangelogVersions') return
    const label = `${ctx.prefix}${component}`
    for (const attribute of attributesOf(element)) {
      if (attribute.kind !== 'bind') continue
      const expression = attribute.expression
      if (attribute.name === 'indicator') {
        // `true` and `false` still turn the indicator on and off
        if (expression?.type === 'BooleanLiteral') continue
        if (!isObject(expression)) {
          report(ctx, SECTION, attribute.prop.loc.start.offset, `\`indicator\` on ${label} only takes a \`container\` now: drop \`target\`, \`axis\`, \`offset\` and motion options`)
          continue
        }
        const all = properties(expression)
        if (all.length !== expression.properties.length) {
          report(ctx, SECTION, attribute.prop.loc.start.offset, `\`indicator\` on ${label} only takes a \`container\` now: drop \`target\`, \`axis\`, \`offset\` and motion options from the spread`)
        }
        for (const [key, property] of all) {
          if (key === 'container') continue
          removeProperty(ctx, expression, property)
          record(ctx, SECTION)
        }
      } else if (attribute.name === 'indicatorMotion' && expression?.type !== 'BooleanLiteral') {
        if (isObject(expression)) {
          // Motion options are gone, the indicator moves by default
          removeAttribute(ctx, attribute)
          record(ctx, SECTION)
        } else {
          report(ctx, SECTION, attribute.prop.loc.start.offset, `\`indicator-motion\` on ${label} is a boolean now, motion options are removed`)
        }
      }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
