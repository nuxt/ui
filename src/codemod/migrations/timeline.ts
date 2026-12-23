import type { Context, Node } from '../ast'
import { isObject, record, renameKeys, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, migrateComponents, walkComponents } from '../components'
import { initialArray } from './items'

const SECTION = 'timeline'

const STATUS = 'removed: each item takes a `status`, `complete`, `current` or `upcoming`'
const TIME = 'item `date` is `time` now, rename it where these items are built'

/** Item `date` is `time`: `{ date: 'Mar 1' }` gives `{ time: 'Mar 1' }`. */
function migrateItems(ctx: Context, array: Node) {
  for (const item of array.elements) {
    if (!isObject(item)) {
      if (item) report(ctx, SECTION, item.start, `a ${ctx.prefix}Timeline item: ${TIME}`)
      continue
    }
    record(ctx, SECTION, renameKeys(ctx, item, { date: 'time' }, property => report(ctx, SECTION, property.start, `\`date\` of a ${ctx.prefix}Timeline item: \`time\` is already set, merge \`date\` into it`)))
  }
}

/** Whether a type is `TimelineItem[]`. */
function isTimelineItems(type: Node): boolean {
  return type?.type === 'TSArrayType' && type.elementType.type === 'TSTypeReference' && type.elementType.typeName.type === 'Identifier' && type.elementType.typeName.name === 'TimelineItem'
}

/** Timeline slots are renamed, item `date` is `time`, the active item is an item `status`, reported. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Timeline: {
      props: { defaultValue: { report: STATUS }, modelValue: { report: STATUS }, reverse: { report: STATUS } },
      events: { select: { report: 'removed' } },
      templateSlots: { indicator: 'marker', date: 'time' },
      slots: { indicator: 'marker', separator: 'connector', date: 'time' }
    }
  })

  // The arrays declared in the script: typed `TimelineItem[]`, or bound to a Timeline below
  const declared = new Map<string, Node>()
  const done = new Set<Node>()
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'VariableDeclarator' || node.id.type !== 'Identifier') return
      const array = initialArray(node.init)
      if (!array) return
      declared.set(node.id.name, array)
      const annotation = node.id.typeAnnotation?.typeAnnotation ?? node.init?.typeParameters?.params?.[0] ?? node.init?.typeAnnotation
      if (isTimelineItems(annotation)) {
        done.add(array)
        migrateItems(ctx, array)
      }
    })
  }

  walkComponents(ctx, (element, component) => {
    if (component !== 'Timeline') return
    const items = attributesOf(element).find(attribute => attribute.name === 'items' && attribute.kind === 'bind')
    if (!items) return
    // A shorthand `:items` reads `items`
    const expression = items.expression ?? ((items.prop as { exp?: unknown }).exp ? undefined : { type: 'Identifier', name: 'items' })
    const array = expression?.type === 'ArrayExpression' ? expression : expression?.type === 'Identifier' ? declared.get(expression.name) : undefined
    if (!array) {
      report(ctx, SECTION, items.prop.loc.start.offset, `\`items\` on ${ctx.prefix}Timeline: ${TIME}`)
      return
    }
    if (done.has(array)) return
    done.add(array)
    migrateItems(ctx, array)
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
