import type { Context } from '../ast'
import { report } from '../ast'
import type { Migration } from '..'
import { texts, variables } from '../strings'

const SECTION = 'accent-color'

/** Nuxt UI sets `--color-accent` now: an app's own is reported, it overrides Nuxt UI's. */
function run(ctx: Context) {
  for (const text of texts(ctx)) {
    if (text.kind !== 'css') continue
    for (const { start } of variables(text, /--color-accent(?=\s*:)/g)) {
      report(ctx, SECTION, start, '`--color-accent` overrides Nuxt UI\'s accent now, rename yours')
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
