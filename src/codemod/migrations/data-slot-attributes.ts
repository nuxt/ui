import type { Context } from '../ast'
import { report } from '../ast'
import type { Migration } from '..'
import { texts } from '../strings'

const SECTION = 'data-slot-attributes'

/** `leadingIcon` → `leading-icon`: `data-slot` values are kebab case. */
const kebab = (name: string) => name.replace(/[A-Z]/g, char => `-${char.toLowerCase()}`)

/** `[data-slot="header"]`, `data-[slot=header]`: a bare slot name, which now carries the component name. */
const SELECTOR = /(?:\[\s*data-slot\s*|data-\[slot)=\s*\\?["']?([a-zA-Z]+)\\?["']?\s*\]/g

/** One-word slots of the removed AuthForm theme: a v4 `[data-slot="input"]` targeted AuthForm, not the Input root. */
export const REMOVED_SLOTS = ['checkbox', 'form', 'input', 'select']

/** One-word component names that no theme has as a slot: `[data-slot="card"]` is already v5. */
export const COMPONENT_ONLY = new Set(['accordion', 'alert', 'app', 'banner', 'breadcrumb', 'calendar', 'card', 'carousel', 'chart', 'chip', 'collapsible', 'drawer', 'editor', 'kbd', 'listbox', 'main', 'marquee', 'modal', 'navbar', 'page', 'pagination', 'popover', 'sidebar', 'skeleton', 'slideover', 'slider', 'splitter', 'stepper', 'switch', 'tabs', 'textarea', 'theme', 'timeline', 'toast', 'toaster', 'tree', 'user'])

/** `data-slot` values carry the component name. Selectors on a bare slot name are reported. */
function run(ctx: Context) {
  for (const text of texts(ctx)) {
    if (text.kind === 'attribute') continue
    for (const match of text.value.matchAll(SELECTOR)) {
      if (COMPONENT_ONLY.has(match[1]!)) continue
      report(ctx, SECTION, text.start + match.index, `\`data-slot="${match[1]}"\` is now \`<component>-${kebab(match[1]!)}\`, or the component name on its outermost element`)
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
