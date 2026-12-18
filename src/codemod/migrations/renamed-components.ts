import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRename } from '../renames'
import { renameComponents } from '../renames'

const SECTION = 'renamed-components'

/** `{ Props: 'PageTocProps' }` for `ContentToc` gives `{ ContentTocProps: 'PageTocProps' }`. */
function types(from: string, to: string, suffixes: string[]): Record<string, string> {
  return Object.fromEntries(suffixes.map(suffix => [`${from}${suffix}`, `${to}${suffix}`]))
}

const PES = ['Props', 'Emits', 'Slots']

/** The v4 components renamed in v5, with the types that keep their shape under the new name. */
export const RENAMED: Record<string, ComponentRename> = {
  // `ContentNavigationItem` is the data it takes, it keeps its name
  ContentNavigation: { to: 'NavigationAccordion', types: { ...types('ContentNavigation', 'NavigationAccordion', [...PES, 'Link']), ContentNavigationItem: 'ContentNavigationItem' } },
  ContentSurround: { to: 'PageSurround', types: types('ContentSurround', 'PageSurround', ['Props', 'Slots', 'Link']) },
  ContentToc: { to: 'PageToc', types: types('ContentToc', 'PageToc', [...PES, 'Link']) }
}

/** Renames the components, their `app.config.ts` keys, locale namespaces, imports, types and `data-slot` selectors. */
function run(ctx: Context) {
  renameComponents(ctx, SECTION, RENAMED)
}

export default {
  section: SECTION,
  run
} satisfies Migration
