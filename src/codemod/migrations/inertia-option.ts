import type { Context } from '../ast'
import { record, report } from '../ast'
import type { Migration } from '..'
import { booleanOf, moduleOptions, propertyNode, removeProperty } from '../config'

const SECTION = 'inertia-option'

/** `inertia: true` becomes `router: 'inertia'`. */
function run(ctx: Context) {
  for (const { object: options, vite } of moduleOptions(ctx)) {
    const inertia = vite && propertyNode(options, 'inertia')
    if (!inertia || ctx.removed.has(inertia)) continue
    const value = booleanOf(inertia.value)
    if (value === true && !propertyNode(options, 'router')) {
      ctx.s.overwrite(inertia.start, inertia.end, `router: 'inertia'`)
    } else if (value === false || value === true) {
      removeProperty(ctx, options, inertia)
    } else if (propertyNode(options, 'router')) {
      report(ctx, SECTION, inertia.start, '`inertia` is removed: merge it into `router`, `\'inertia\'` where it was true')
      continue
    } else {
      ctx.s.overwrite(inertia.start, inertia.end, `router: (${ctx.code.slice(inertia.value.start, inertia.value.end)}) ? 'inertia' : true`)
    }
    record(ctx, SECTION)
  }
}

export default {
  section: SECTION,
  moves: true,
  run
} satisfies Migration
