import type { Context } from '../ast'
import { record } from '../ast'
import type { Migration } from '..'
import { booleanOf, moduleOptions, propertyNode, removeProperty } from '../config'

const SECTION = 'eslint-option'

/** The ESLint config is on once its packages are installed: `eslint: true` goes, `false` stays. */
function run(ctx: Context) {
  for (const { object: options, vite } of moduleOptions(ctx)) {
    const eslint = !vite && propertyNode(options, 'eslint')
    if (!eslint || ctx.removed.has(eslint) || booleanOf(eslint.value) !== true) continue
    removeProperty(ctx, options, eslint)
    record(ctx, SECTION)
  }
}

export default {
  section: SECTION,
  moves: true,
  run
} satisfies Migration
