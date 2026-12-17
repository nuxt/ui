import type { Context } from '../ast'
import { report } from '../ast'
import type { Migration } from '..'
import { migrateComponents, walkComponents } from '../components'

const SECTION = 'input-and-textarea'

/** `readonly` is `read-only`, Textarea `autoresize` is `auto-resize`, `.lazy` is reported. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Input: { props: { readonly: { to: 'readOnly' } } },
    Textarea: { props: { readonly: { to: 'readOnly' }, autoresize: { to: 'autoResize' }, autoresizeDelay: { remove: true } } }
  })
  walkComponents(ctx, (element, component) => {
    if (component !== 'Input' && component !== 'Textarea') return
    for (const prop of element.props) {
      if (prop.type === 7 && prop.name === 'model' && prop.modifiers.some(modifier => (typeof modifier === 'string' ? modifier : modifier.content) === 'lazy')) {
        report(ctx, SECTION, prop.loc.start.offset, `\`v-model.lazy\` on ${ctx.prefix}${component}: the value follows each keystroke, use \`@change\` for the committed value`)
      }
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
