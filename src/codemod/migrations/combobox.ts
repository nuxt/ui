import type { Context } from '../ast'
import type { Migration } from '..'
import type { PropRule } from '../components'
import { migrateComponents, migrateExposed } from '../components'
import { isAutocomplete } from './renamed-components'
import { VIRTUALIZE } from '../virtualize'

const SECTION = 'combobox'

const RESET = 'removed, bind `query` to keep or clear the text yourself'

const remove = (names: string[]) => Object.fromEntries(names.map(name => [name, { remove: true } satisfies PropRule]))

/** InputMenu is a Combobox, and InputTags a `multiple` one: props, slots and theme slots. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    InputMenu: {
      props: {
        by: { report: 'the value is the item\'s `value` now: keep objects as the `value` of the items, `{ label: user.name, value: user }`, and compare them with `item-to-value`, which returns their id as a string' },
        searchTerm: { to: 'query' },
        createItem: { to: 'create' },
        deleteIcon: { to: 'removeIcon' },
        virtualize: VIRTUALIZE,
        resetSearchTermOnBlur: { remove: true, report: RESET },
        resetSearchTermOnSelect: { remove: true, report: RESET },
        ...remove(['openOnClick', 'openOnFocus', 'type', 'as', 'highlightOnHover'])
      },
      events: { clear: { report: 'removed, `@value-change` gives the reason of a clear' }, removeTag: { report: 'removed, `@value-change` gives the reason of a removal' } },
      templateSlots: { 'tags-item-text': 'chip-text', 'tags-item-delete': 'chip-remove', 'create-item-label': 'create' },
      slots: { base: 'input', tagsItem: 'chip', tagsItemText: 'chipText', tagsItemDelete: 'chipRemove', tagsItemDeleteIcon: 'chipRemoveIcon', trailing: 'trigger', trailingClear: 'clear', viewport: 'list', label: 'groupLabel', itemLabel: 'itemText', itemLeadingIcon: 'itemIcon', itemTrailingIcon: 'itemIndicator' },
      slotReports: { tagsInput: 'the chips and the input share the box now, style `input`' }
    },
    InputTags: {
      slots: { base: 'root', item: 'chip', itemText: 'chipText', itemDelete: 'chipRemove', itemDeleteIcon: 'chipRemoveIcon' }
    }
  }, undefined, { only: (element, component) => !(component === 'InputMenu' && isAutocomplete(element)) })
  migrateExposed(ctx, SECTION, ['InputMenu'], { viewportRef: { to: 'listRef' } })
}

export default {
  section: SECTION,
  run
} satisfies Migration
