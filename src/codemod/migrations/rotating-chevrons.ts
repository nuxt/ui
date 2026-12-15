import type { Context, Node } from '../ast'
import { configObjects, isObject, properties, property, record } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'

const SECTION = 'rotating-chevrons'

const COMPONENTS = ['Select', 'SelectMenu', 'InputMenu']
const ROTATE = /(^|\s)group-data-\[state=open\]:rotate-180(?=\s|$)/g

/** Drops `group-data-[state=open]:rotate-180` from `trailingIcon`: the chevron turns by itself. */
function strip(ctx: Context, ui: Node) {
  const icon = property(ui, 'trailingIcon')
  if (icon?.type !== 'StringLiteral') return
  const raw = ctx.code.slice(icon.start + 1, icon.end - 1)
  const next = raw.replace(ROTATE, '').trim()
  if (next !== raw.trim()) {
    ctx.s.overwrite(icon.start + 1, icon.end - 1, next)
    record(ctx, SECTION)
  }
}

function run(ctx: Context) {
  walkComponents(ctx, (element, component) => {
    if (COMPONENTS.includes(component)) {
      const ui = attributesOf(element).find(attribute => attribute.name === 'ui' && attribute.kind === 'bind')
      if (isObject(ui?.expression)) strip(ctx, ui!.expression)
    }
  })
  for (const ui of configObjects(ctx)) {
    for (const [name, config] of properties(ui)) {
      if (['select', 'selectMenu', 'inputMenu'].includes(name)) strip(ctx, property(config.value, 'slots'))
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
