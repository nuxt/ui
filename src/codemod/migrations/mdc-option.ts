import type { Context } from '../ast'
import { record, report } from '../ast'
import type { Migration } from '..'
import { booleanOf, moduleOptions, propertyNode, removeProperty } from '../config'

const SECTION = 'mdc-option'

/** `mdc` becomes `prose`. With Nuxt, `mdc: true` no longer adds `@nuxtjs/mdc`. */
function run(ctx: Context) {
  for (const { object: options, vite } of moduleOptions(ctx)) {
    const mdc = propertyNode(options, 'mdc')
    if (!mdc || ctx.removed.has(mdc)) continue
    if (propertyNode(options, 'prose')) {
      removeProperty(ctx, options, mdc)
    } else if (mdc.shorthand) {
      ctx.s.appendLeft(mdc.key.start, 'prose: ')
    } else {
      ctx.s.overwrite(mdc.key.start, mdc.key.end, 'prose')
    }
    if (!vite && booleanOf(mdc.value) !== false) {
      report(ctx, SECTION, mdc.start, 'Add `@nuxtjs/mdc` to `modules` if you render Markdown with it and don\'t use `@nuxt/content`')
    }
    record(ctx, SECTION)
  }
}

export default {
  section: SECTION,
  moves: true,
  run
} satisfies Migration
