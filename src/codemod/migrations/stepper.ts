import type { Context } from '../ast'
import { record, report } from '../ast'
import type { Migration } from '..'
import { attributesOf, migrateComponents, migrateExposed, walkComponents } from '../components'

const SECTION = 'stepper'

const STRING = 'values are strings now, a step without a `value` is named by its index as a string, like `\'1\'`'

/** `#content` is `#panel`, `next()` and `prev()` are on the controller, a number `default-value` is a string. The rest is reported. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Stepper: {
      props: {
        disabled: { report: 'removed: disable each step with its `disabled` field, or cancel the change in `@value-change`' }
      },
      events: {
        next: { report: 'removed: `@value-change` gives the `reason`, like `next-press`' },
        prev: { report: 'removed: `@value-change` gives the `reason`, like `previous-press`' }
      },
      templateSlots: { content: 'panel' },
      slots: { content: 'panel', header: 'list' }
    }
  })

  // `:default-value="1"` gives `default-value="1"`, a bound value that may hold a number is reported
  walkComponents(ctx, (element, component) => {
    if (component !== 'Stepper') return
    for (const attribute of attributesOf(element)) {
      if (attribute.name !== 'defaultValue' && attribute.name !== 'modelValue') continue
      const expression = attribute.expression
      if (attribute.kind === 'bind' && expression?.type === 'NumericLiteral') {
        ctx.s.overwrite(attribute.prop.loc.start.offset, attribute.prop.loc.end.offset, `${ctx.code.slice(...attribute.range)}="${expression.value}"`)
        record(ctx, SECTION)
      } else if (attribute.kind === 'bind' || attribute.kind === 'model') {
        report(ctx, SECTION, attribute.prop.loc.start.offset, `\`${attribute.name}\` on ${ctx.prefix}Stepper: ${STRING}`)
      }
    }
  })

  migrateExposed(ctx, SECTION, ['Stepper'], {
    next: { to: 'controller.next' },
    prev: { to: 'controller.previous' },
    hasNext: { report: 'removed: read the position from `v-model`' },
    hasPrev: { report: 'removed: read the position from `v-model`' }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
