import type { Context } from '../ast'
import { report } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'editor-menus'

const MENU: ComponentRule = {
  props: {
    pluginKey: { remove: true },
    appendTo: { report: 'it is `container` now, which takes an element, not a function' },
    options: { report: 'it is `content` now, with `side`, `align` and `sideOffset`: `{ placement: \'top-start\', offset: 4 }` gives `{ side: \'top\', align: \'start\', sideOffset: 4 }`' },
    suggestion: { report: 'it is `boundary` now, `allowSpaces` is `spaces` on EditorMentionMenu' },
    filterFields: { remove: true, report: 'removed, match more words with `keywords` on an item' },
    limit: { remove: true, report: 'removed, pass fewer `items`' }
  },
  slots: { viewport: 'list', label: 'groupLabel', itemLeadingIcon: 'itemIcon' }
}

const RULES: Record<string, ComponentRule> = {
  EditorSuggestionMenu: MENU,
  EditorEmojiMenu: MENU,
  EditorMentionMenu: {
    ...MENU,
    props: {
      ...MENU.props,
      ignoreFilter: { replace: { '': ':filter="false"', ':true': ':filter="false"', ':false': '' }, otherwise: 'it is `:filter="false"` now' },
      searchTerm: { report: 'it is `@query-change` now, set `loading` while you fetch' }
    }
  }
}

/** The editor menus are built on TriggerMenu: `plugin-key` and `limit` go, `ignore-filter` is `:filter="false"`, the others are reported. */
function run(ctx: Context) {
  // Their app config keys go: `triggerMenu` styles them, reported by `merged-and-removed-components`
  migrateComponents(ctx, SECTION, RULES, undefined, { config: false })
  // Their themes go too
  for (const script of ctx.scripts) {
    for (const statement of script.body) {
      if (statement.type === 'ImportDeclaration' && /^#build\/ui\/editor-(?:emoji|mention|suggestion)-menu(?:\.[cm]?[jt]s)?$/.test(statement.source.value)) {
        report(ctx, SECTION, statement.source.start, `\`${statement.source.value}\` is removed, the editor menus use \`#build/ui/trigger-menu\``)
      }
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
