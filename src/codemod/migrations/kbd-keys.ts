import type { Context } from '../ast'
import { mapValue, record } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'

const SECTION = 'kbd-keys'

/** `meta` is `mod`, Command on Apple platforms and Control elsewhere, as it was. */
function run(ctx: Context) {
  walkComponents(ctx, (element, component) => {
    const name = component === 'Kbd' ? 'value' : ['DashboardSearchButton', 'ContentSearchButton'].includes(component) ? 'kbds' : undefined
    if (!name) return
    for (const attribute of attributesOf(element)) {
      if (attribute.name !== name || attribute.kind === 'on') continue
      if (attribute.kind === 'static' && attribute.value?.value === 'meta') {
        ctx.s.overwrite(attribute.value.start, attribute.value.end, 'mod')
        record(ctx, SECTION)
      } else if (attribute.expression) {
        record(ctx, SECTION, mapValue(ctx, attribute.expression, { meta: 'mod' }).count)
      }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
