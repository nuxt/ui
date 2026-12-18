import type { Context, Node } from './ast'
import { properties, record, report } from './ast'
import type { PropRule } from './components'

const FUNCTIONS = new Set(['ArrowFunctionExpression', 'FunctionExpression'])

/**
 * `estimateSize` in a `virtualize` object becomes UI SDK's `estimate`, always a function of the row index:
 * `{ estimateSize: 32 }` gives `{ estimate: () => 32 }`, a function stays as it is, any other value is reported.
 */
export function migrateEstimate(ctx: Context, section: string, label: string, object: Node) {
  const entries = properties(object)
  const property = entries.find(([key]) => key === 'estimateSize')?.[1]
  if (!property) return
  if (entries.some(([key]) => key === 'estimate')) {
    report(ctx, section, property.start, `\`virtualize\` on ${label} has both \`estimateSize\` and \`estimate\`: keep \`estimate\`, a function of the row index`)
    return
  }
  const value = property.value
  if (property.shorthand) {
    // `{ estimateSize }` reads a variable named `estimateSize`
    ctx.s.appendLeft(property.key.start, 'estimate: ')
  } else {
    ctx.s.overwrite(property.key.start, property.key.end, 'estimate')
  }
  if (value.type === 'NumericLiteral') {
    ctx.s.appendLeft(value.start, '() => ')
  } else if (!FUNCTIONS.has(value.type)) {
    report(ctx, section, value.start, `\`virtualize.estimate\` on ${label} takes a function of the row index: wrap the value in \`() =>\` where it's a number`)
  }
  record(ctx, section)
}

/** `virtualize` on the lists: `estimateSize` in an object literal is migrated, a bound value is reported. */
export const VIRTUALIZE: PropRule = {
  object: migrateEstimate,
  bound: 'where it holds `estimateSize`, rename it `estimate`, a function of the row index: `{ estimate: () => 32 }`'
}
