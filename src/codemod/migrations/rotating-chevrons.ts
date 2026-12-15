import type { Context, Node } from '../ast'
import { configObjects, isObject, properties, property, record, report } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'

const SECTION = 'rotating-chevrons'

const COMPONENTS = ['Select', 'SelectMenu', 'InputMenu']
const ROTATE = /(^|\s)group-data-\[state=open\]:rotate-180(?=\s|$)/g

/** Drops `group-data-[state=open]:rotate-180` from `trailingIcon`: the chevron turns by itself. */
function strip(ctx: Context, ui: Node) {
  const icon = property(ui, 'trailingIcon')
  // A value the codemod can't read may give the rotation too
  const fixed = icon?.type === 'TemplateLiteral' && !icon.expressions.length && !/rotate/.test(ctx.code.slice(icon.start, icon.end))
  if (icon && icon.type !== 'StringLiteral' && !fixed) {
    report(ctx, SECTION, icon.start, 'The chevron turns by itself while open: drop the rotation bound to the open state')
  }
  if (icon?.type !== 'StringLiteral') return
  // Only the class is removed, so other migrations' edits in the string stay
  const raw = ctx.code.slice(icon.start + 1, icon.end - 1)
  for (const match of raw.matchAll(ROTATE)) {
    let end = match.index + match[0].length
    // The first class takes the space after it
    if (!match[1]) end += /^\s*/.exec(raw.slice(end))![0].length
    ctx.s.remove(icon.start + 1 + match.index, icon.start + 1 + end)
    record(ctx, SECTION)
  }
}

function run(ctx: Context) {
  walkComponents(ctx, (element, component) => {
    if (COMPONENTS.includes(component)) {
      const ui = attributesOf(element).find(attribute => attribute.name === 'ui' && attribute.kind === 'bind')
      if (isObject(ui?.expression)) strip(ctx, ui!.expression)
      else if (ui) report(ctx, SECTION, ui.prop.loc.start.offset, `The ${ctx.prefix}${component} chevron turns by itself while open: drop a \`rotate-180\` this \`ui\` gives \`trailingIcon\``)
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
