import type { Context, Node } from '../ast'
import { configObjects, isObject, properties, property, record, report } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'

const SECTION = 'rotating-chevrons'

const COMPONENTS = ['Select', 'SelectMenu', 'InputMenu']
const ROTATE = /(^|\s)group-data-\[state=open\]:rotate-180(?=\s|$)/g

/** The `trailingIcon` objects of Select, SelectMenu and InputMenu, in templates and in the app config. */
function chevronObjects(ctx: Context, enter: (ui: Node) => void, other?: (component: string, offset: number) => void) {
  walkComponents(ctx, (element, component) => {
    if (COMPONENTS.includes(component)) {
      const ui = attributesOf(element).find(attribute => attribute.name === 'ui' && attribute.kind === 'bind')
      if (isObject(ui?.expression)) enter(ui!.expression)
      else if (ui) other?.(component, ui.prop.loc.start.offset)
    }
  })
  for (const ui of configObjects(ctx)) {
    for (const [name, config] of properties(ui)) {
      if (['select', 'selectMenu', 'inputMenu'].includes(name)) enter(property(config.value, 'slots'))
    }
  }
}

/** Where `data-[state=open]` starts in each rotation this section drops, for `state-attributes` to leave it. */
export function droppedRotations(ctx: Context): Set<number> {
  const offsets = new Set<number>()
  chevronObjects(ctx, (ui) => {
    const icon = property(ui, 'trailingIcon')
    if (icon?.type !== 'StringLiteral') return
    for (const match of ctx.code.slice(icon.start + 1, icon.end - 1).matchAll(ROTATE)) offsets.add(icon.start + 1 + match.index + match[1]!.length + 'group-'.length)
  })
  return offsets
}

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
  chevronObjects(ctx, ui => strip(ctx, ui), (component, offset) => report(ctx, SECTION, offset, `The ${ctx.prefix}${component} chevron turns by itself while open: drop a \`rotate-180\` this \`ui\` gives \`trailingIcon\``))
}

export default {
  section: SECTION,
  run
} satisfies Migration
