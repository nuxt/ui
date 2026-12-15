import type { Context } from '../ast'
import { record, report } from '../ast'
import type { Migration } from '..'
import { booleanOf, moduleOptions, objectOption, propertyNode, removeNested } from '../config'

const SECTION = 'themetransitions-option'

/** `theme.transitions` is removed: components always transition. `false` needs CSS. */
function run(ctx: Context) {
  for (const { object: options } of moduleOptions(ctx)) {
    const theme = objectOption(ctx, options, 'theme')
    const transitions = theme && propertyNode(theme.object, 'transitions')
    if (!theme || !transitions || ctx.removed.has(transitions)) continue
    if (booleanOf(transitions.value) !== true) {
      report(ctx, SECTION, transitions.start, 'Components always transition now, turn transitions off in your CSS to keep them off')
    }
    removeNested(ctx, options, theme, transitions)
    record(ctx, SECTION)
  }
}

export default {
  section: SECTION,
  moves: true,
  run
} satisfies Migration
