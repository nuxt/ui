import type { Context } from '../ast'
import { report } from '../ast'
import type { Migration } from '..'
import { templateSlots, walkComponents } from '../components'

const SECTION = 'error'

/** The `default` slot of Error never rendered and is removed: content in it is reported. */
function run(ctx: Context) {
  walkComponents(ctx, (element, component) => {
    if (component !== 'Error') return
    const named = templateSlots(element)
    const content = element.children.filter(child => !(child.type === 2 && !child.content.trim()) && child.type !== 3 && !named.some(slot => slot.template === child))
    const fallback = named.find(slot => slot.name === 'default')
    if (content.length || fallback) {
      report(ctx, SECTION, (fallback?.prop ?? content[0]!).loc.start.offset, `${ctx.prefix}Error has no \`default\` slot, it never rendered: use \`message\` or the \`#links\` slot`)
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
