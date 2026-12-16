import type { Context } from '../ast'
import { record, report } from '../ast'
import type { Migration } from '..'
import { attributesOf, removeAttribute, walkComponents } from '../components'

const SECTION = 'fixed-prop'

const COMPONENTS = ['Input', 'Textarea', 'InputNumber', 'InputMenu', 'InputTags', 'InputDate', 'InputTime', 'Select', 'SelectMenu', 'PinInput']
const CLASS = '[--ui-control-text-step:0.125rem]'

/** `fixed` becomes `class="[--ui-control-text-step:0.125rem]"`, which keeps the v4 text size. */
function run(ctx: Context) {
  walkComponents(ctx, (element, component) => {
    if (!COMPONENTS.includes(component)) return
    const attributes = attributesOf(element)
    const fixed = attributes.find(attribute => attribute.name === 'fixed' && attribute.kind !== 'on')
    if (!fixed) return
    const value = fixed.kind === 'static' ? 'true' : fixed.expression?.type === 'BooleanLiteral' ? String(fixed.expression.value) : undefined
    if (value === undefined) {
      report(ctx, SECTION, fixed.prop.loc.start.offset, `\`fixed\` on ${ctx.prefix}${component} is removed: bind \`${CLASS}\` in \`class\` where it was true.`)
      return
    }
    if (value === 'true') {
      const classes = attributes.find(attribute => attribute.name === 'class' && attribute.kind === 'static')
      if (classes?.value) {
        ctx.s.appendLeft(classes.value.end, classes.value.value.trim() ? ` ${CLASS}` : CLASS)
      } else if (classes) {
        // A bare `class` takes the value
        ctx.s.overwrite(classes.prop.loc.start.offset, classes.prop.loc.end.offset, `class="${CLASS}"`)
      } else {
        ctx.s.overwrite(fixed.prop.loc.start.offset, fixed.prop.loc.end.offset, `class="${CLASS}"`)
        record(ctx, SECTION)
        return
      }
    }
    removeAttribute(ctx, fixed)
    record(ctx, SECTION)
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
