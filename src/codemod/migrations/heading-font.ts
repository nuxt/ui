import type { Context } from '../ast'
import { record, report } from '../ast'
import type { Migration } from '..'
import { classTokens, texts, utilityOf, variables } from '../strings'

const SECTION = 'heading-font'

/**
 * Your `--font-heading` is now Nuxt UI's: yours becomes `--font-display`, and `font-heading` `font-display`.
 * An app that already declares `--font-display` was migrated: its `--font-heading` is the v5 one.
 */
function run(ctx: Context) {
  const all = texts(ctx)
  if (ctx.fontDisplay || all.some(text => /--font-display\s*:/.test(text.value))) {
    // Already migrated, or a v4 file with both: only a person can tell
    for (const text of all) {
      for (const { start } of variables(text, /--font-heading(?=\s*:)/g)) {
        report(ctx, SECTION, start, 'The app also sets `--font-display`: if this `--font-heading` is your v4 one, merge it into `--font-display`')
      }
    }
    return
  }
  for (const text of all) {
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
