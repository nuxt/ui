import type { Context } from '../ast'
import { isObject, keyName, opaqueMembers, record, report } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'
import { removeProperty } from '../config'
import { migrateEstimate } from '../virtualize'

const SECTION = 'table'

/** The `virtualize` options UI SDK's virtualizer takes, `estimateSize` as `estimate`. */
const KEPT = new Set(['overscan', 'estimate', 'estimateSize', 'getScrollElement', 'scrollMargin'])

/** `virtualize` keeps `overscan`, `getScrollElement` and `scrollMargin`, `estimateSize` becomes `estimate`, the other TanStack Virtual options go. */
function run(ctx: Context) {
  walkComponents(ctx, (element, component) => {
    if (component !== 'Table') return
    const label = `${ctx.prefix}Table`
    for (const attribute of attributesOf(element)) {
      if (attribute.name !== 'virtualize' || attribute.kind !== 'bind' || !attribute.expression) continue
      const value = attribute.expression
      if (!isObject(value)) {
        if (value.type !== 'BooleanLiteral') report(ctx, SECTION, attribute.prop.loc.start.offset, `\`virtualize\` on ${label} takes \`overscan\`, \`estimate\`, \`getScrollElement\` and \`scrollMargin\` only, remove the other options`)
        continue
      }
      if (opaqueMembers(value).length) report(ctx, SECTION, opaqueMembers(value)[0].start, `\`virtualize\` on ${label} takes \`overscan\`, \`estimate\`, \`getScrollElement\` and \`scrollMargin\` only, remove the other options`)
      for (const property of value.properties) {
        const key = keyName(property)
        if (key === undefined || KEPT.has(key)) continue
        if (key === 'measureElement') report(ctx, SECTION, property.start, `\`virtualize.measureElement\` on ${label} has no replacement: rows are measured by their own height`)
        removeProperty(ctx, value, property)
        record(ctx, SECTION)
      }
      migrateEstimate(ctx, SECTION, label, value)
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
