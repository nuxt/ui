import type { Context } from '../ast'
import { record, report } from '../ast'
import type { Migration } from '..'
import { insertBefore, moduleOptions, objectOption, propertyNode, remaining, removeNested, removeProperty, replaceProperty, sourceAt } from '../config'

const SECTION = 'themeprefix-option'

/** `theme.prefix` becomes `tailwindPrefix`, and `theme` is removed. */
function run(ctx: Context) {
  for (const { object: options } of moduleOptions(ctx)) {
    const theme = objectOption(ctx, options, 'theme')
    const prefix = theme && propertyNode(theme.object, 'prefix')
    if (theme && prefix && !ctx.removed.has(prefix)) {
      if (propertyNode(options, 'tailwindPrefix')) {
        removeNested(ctx, options, theme, prefix)
      } else if (remaining(ctx, theme.object).length === 1) {
        replaceProperty(ctx, theme.property, `tailwindPrefix: ${sourceAt(ctx, prefix.value, '')}`)
      } else {
        insertBefore(ctx, options, theme.property, [`tailwindPrefix: ${sourceAt(ctx, prefix.value, '')}`])
        removeProperty(ctx, theme.object, prefix)
      }
      record(ctx, SECTION)
    }

    // What's left of `theme` is unknown to v5
    const left = objectOption(ctx, options, 'theme')
    if (left) report(ctx, SECTION, left.property.start, '`theme` is removed, see the guide for each of its options')
  }
}

export default {
  section: SECTION,
  moves: true,
  run
} satisfies Migration
