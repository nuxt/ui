import type { Context } from '../ast'
import type { Migration } from '..'
import type { PropRule } from '../components'
import { migrateComponents, walkComponents } from '../components'
import { migrateEstimate } from '../virtualize'

const SECTION = 'tree'

const CHECKABLE = 'it is `checkable` with `v-model:checked` now'

/** Tree items are keyed by `value`: `get-key` is reported, `multiple` is `mode="multiple"`, the slots follow the parts. */
function run(ctx: Context) {
  walkComponents(ctx, (_, component) => {
    if (component === 'Tree') ctx.notes.add(SECTION)
  })
  migrateComponents(ctx, SECTION, {
    Tree: {
      props: {
        getKey: { report: 'removed: every item needs a `value`, unique in the whole tree. Map your data: `files.map(file => ({ ...file, value: file.path }))`' },
        multiple: { replace: { '': 'mode="multiple"', ':true': 'mode="multiple"', ':false': '' }, otherwise: 'it is `mode="multiple"` now' },
        propagateSelect: { report: CHECKABLE },
        bubbleSelect: { report: CHECKABLE },
        virtualize: { object: migrateEstimate },
        ...Object.fromEntries(['selectionBehavior', 'loop', 'as'].map(name => [name, { remove: true } satisfies PropRule]))
      },
      templateSlotReports: { 'item-wrapper': 'removed' },
      slots: { link: 'label', linkLeadingIcon: 'itemIcon', linkLabel: 'itemText', linkTrailing: 'itemTrailing', linkTrailingIcon: 'indicator', listWithChildren: 'group' },
      slotReports: { linkTrailingIcon: 'it is `indicator` on a branch, `itemTrailingIcon` on a leaf', itemWithChildren: 'removed' }
    }
  })
}

export default {
  section: SECTION,
  run,
  note: 'Tree items are keyed by their `value`: every item needs one, unique in the whole tree, and `v-model:expanded` holds these values.'
} satisfies Migration
