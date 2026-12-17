import type { Context } from '../ast'
import type { Migration } from '..'
import { migrateComponents } from '../components'

const SECTION = 'pagetoc'

/** ContentToc is PageToc, built on Collapsible: its theme slots follow. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    ContentToc: {
      slots: { container: 'collapsible', content: 'panel', listWithChildren: 'childList' },
      slotReports: { itemWithChildren: 'removed, style `item` with `data-has-children:`' }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
