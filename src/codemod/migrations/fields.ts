import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'fields'

const BOX = 'the box is now `root` and `base` the native element. Move ring, background, radius, border and shadow to `class` or `root`, keep padding, text and `placeholder:` here.'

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
}

export default {
  section: SECTION,
  run
} satisfies Migration
