import type { Context } from '../ast'
import { record } from '../ast'
import type { Migration } from '..'
import { classTokens, texts, utilityOf, variables } from '../strings'

const SECTION = 'heading-font'

/** Your `--font-heading` is now Nuxt UI's: yours becomes `--font-display`, and `font-heading` `font-display`. */
function run(ctx: Context) {
  for (const text of texts(ctx)) {
    for (const { token, start } of classTokens(text)) {
      const { utility, start: offset } = utilityOf(token)
      if (utility === 'font-heading') {
        ctx.s.overwrite(start + offset, start + offset + utility.length, 'font-display')
        record(ctx, SECTION)
      }
    }
    for (const { name, start } of variables(text, /--font-heading(?![\w-])/g)) {
      ctx.s.overwrite(start, start + name.length, '--font-display')
      record(ctx, SECTION)
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
