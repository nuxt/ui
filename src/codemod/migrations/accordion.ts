import type { Context } from '../ast'
import type { Migration } from '..'
import type { ComponentRule } from '../components'
import { migrateComponents } from '../components'

const SECTION = 'accordion'

const RULES: Record<string, ComponentRule> = {
  Accordion: {
    props: {
      type: { replace: { multiple: 'multiple', single: '' }, otherwise: 'where it gives `multiple`, set `multiple`. The value is always an array.' },
      unmountOnHide: { to: 'keepMounted', negate: true }
    },
    slots: { content: 'panel' },
    templateSlots: { content: 'panel' }
  }
}

/** Accordion: `type="multiple"` is `multiple`, `unmount-on-hide` is `keep-mounted`, `content` is `panel`. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, RULES)
}

export default {
  section: SECTION,
  run
} satisfies Migration
