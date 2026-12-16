import type { Context } from '../ast'
import { report, walk } from '../ast'
import type { Migration } from '..'
import { localNames, namespaceMember } from '../imports'

const SECTION = 'usescrollshadow-composable'

/** `useScrollShadow` is removed for the `scroll-shadow-y` and `scroll-shadow-x` utilities: each call is reported. */
function run(ctx: Context) {
  // Auto-imported, imported under another name, or read from a namespace
  const { named, namespaces } = localNames(ctx, /^@nuxt\/ui\/composables(?:\/|$)/, ['useScrollShadow'])
  const names = new Set(['useScrollShadow', ...named.keys()])
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'CallExpression' && node.type !== 'OptionalCallExpression') return
      const callee = node.callee
      if ((callee.type === 'Identifier' && names.has(callee.name)) || namespaceMember(callee, namespaces) === 'useScrollShadow') {
        report(ctx, SECTION, node.start, '`useScrollShadow` is removed: add `scroll-shadow-y` (or `scroll-shadow-x`) to the scroll container and drop its `:style`')
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
