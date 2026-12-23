import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'menu'

const MENU: ComponentRule = {
  templateSlotReports: { empty: 'removed with the search field' },
  slots: { label: 'groupLabel', viewport: 'list', itemLeadingIcon: 'itemIcon', itemTrailingKbds: 'shortcut' },
  slotReports: { itemTrailingIcon: 'the check of a checkbox item is `itemIndicator` now', empty: 'removed with the search field' }
}

/** DropdownMenu and ContextMenu are Menu: theme slots renamed, `press-open-delay` removed. Items follow `items`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    DropdownMenu: MENU,
    ContextMenu: { ...MENU, props: { pressOpenDelay: { remove: true } } }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
