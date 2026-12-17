import type { Context } from '../ast'
import { isObject, opaqueMembers, properties, record, report } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { attributesOf, migrateComponents, walkComponents } from '../components'

const SECTION = 'fields'

export const BOX = 'this was the native element and its box: the box is now `group`. Keep padding, text and `placeholder:` here, move ring, background, radius, border and shadow to `class` or `group`.'
const NATIVE = (slot: string) => `this was the native element and its box: it is now \`${slot}\`, the box is \`root\`. Keep padding, text and \`placeholder:\` here, move ring, background, radius, border and shadow to \`class\` or \`root\`.`

/** The box and native element slots of the fields. Combobox, NumberInput and Select rename theirs in their sections. */
const RULES: Record<string, ComponentRule> = {
  Input: { slots: { root: 'group', base: 'root' }, slotReports: { base: BOX } },
  Textarea: { slots: { root: 'group', base: 'root' }, slotReports: { base: BOX } },
  InputNumber: { slotReports: { base: BOX.replace('`group`', '`group`, and the native element `control`') } },
  InputMenu: { slotReports: { base: NATIVE('input') } },
  InputTags: { slotReports: { base: 'this was the box, `root` on UCombobox. The native element is `input`.' } },
  InputDate: { slots: { base: 'root' }, slotReports: { separatorIcon: 'removed with the `range` mode' } },
  InputTime: { slots: { base: 'root' }, slotReports: { separatorIcon: 'removed with the `range` mode' } }
}

/** Input, Textarea, DateInput and TimeInput slots move to the box. The other boxes are reported: what moves depends on the class. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, RULES)

  // The `avatar` prop now reads `leadingAvatar`: `itemLeadingAvatar` classes go to both
  walkComponents(ctx, (element, component) => {
    if (!['Select', 'SelectMenu', 'InputMenu'].includes(component)) return
    const attributes = attributesOf(element)
    if (!attributes.some(attribute => attribute.name === 'avatar')) return
    const ui = attributes.find(attribute => attribute.name === 'ui' && attribute.kind === 'bind')
    if (ui && (!isObject(ui.expression) || opaqueMembers(ui.expression).length)) {
      report(ctx, SECTION, ui.prop.loc.start.offset, `\`:ui\` on ${ctx.prefix}${component} is bound: the \`avatar\` prop reads \`leadingAvatar\` now, copy any \`itemLeadingAvatar\` classes to it`)
    }
    const entries = properties(ui?.expression)
    const item = entries.find(([key]) => key === 'itemLeadingAvatar')?.[1]
    if (!item || entries.some(([key]) => key === 'leadingAvatar')) return
    ctx.s.appendLeft(item.start, `leadingAvatar: ${ctx.code.slice(item.value.start, item.value.end)}, `)
    record(ctx, SECTION)
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
