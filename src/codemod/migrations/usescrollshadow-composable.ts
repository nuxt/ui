import type { Context } from '../ast'
import { report, walk } from '../ast'
import type { Migration } from '..'

const SECTION = 'usescrollshadow-composable'

/** `useScrollShadow` is removed for the `scroll-shadow-y` and `scroll-shadow-x` utilities: each call is reported. */
function run(ctx: Context) {
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type === 'CallExpression' && node.callee.type === 'Identifier' && node.callee.name === 'useScrollShadow') {
        report(ctx, SECTION, node.start, '`useScrollShadow` is removed: add `scroll-shadow-y` (or `scroll-shadow-x`) to the scroll container and drop its `:style`')
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
