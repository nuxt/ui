import type { Context } from '../ast'
import { isObject, opaqueMembers, properties, record, report } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { attributesOf, migrateComponents, walkComponents } from '../components'

const SECTION = 'fields'

export const BOX = 'the box is now `root` and `base` the native element. Move ring, background, radius, border and shadow to `class` or `root`, keep padding, text and `placeholder:` here.'

const RULES: Record<string, ComponentRule> = {
  Input: { slotReports: { base: BOX } },
  Textarea: { slotReports: { base: BOX } },
  InputNumber: { slotReports: { base: BOX } },
  InputMenu: { slots: { tagsInput: 'base' }, slotReports: { base: BOX } },
  InputTags: { slots: { base: 'root', input: 'base' } },
  InputDate: { slots: { base: 'root' } },
  InputTime: { slots: { base: 'root' } },
  Select: { slotReports: { empty: 'Select no longer has an `empty` slot, remove it.' } }
}

/** InputTags, InputDate and InputTime boxes are `root`. The box of other fields is reported: what moves depends on the class. */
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
