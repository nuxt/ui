import type { Context } from '../ast'
import { record, report } from '../ast'
import type { Migration } from '..'
import { booleanOf, moduleOptions, propertyNode, removeProperty } from '../config'

const SECTION = 'mdc-and-prose-options'

/** `mdc` and `prose` are removed: prose components are always available. */
function run(ctx: Context) {
  for (const { object: options, vite } of moduleOptions(ctx)) {
    for (const key of ['mdc', 'prose']) {
      const property = propertyNode(options, key)
      if (!property || ctx.removed.has(property)) continue
      if (key === 'mdc' && !vite && booleanOf(property.value) !== false) {
        report(ctx, SECTION, property.start, '`mdc: true` no longer adds `@nuxtjs/mdc`, which doesn\'t render Nuxt UI prose: use `@nuxt/content` v4 or Comark')
      }
      removeProperty(ctx, options, property)
      record(ctx, SECTION)
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
