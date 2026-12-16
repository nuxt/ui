import type { Context } from '../ast'
import { declares, record, report } from '../ast'
import type { Migration } from '..'
import { classTokens, texts, utilityOf, variables } from '../strings'

const SECTION = 'heading-font'

const USE = 'The app sets both `--font-heading` and `--font-display`: if this one reads your v4 `--font-heading`, use `font-display`'

/**
 * Your `--font-heading` is now Nuxt UI's: yours becomes `--font-display`, and `font-heading` `font-display`.
 * Only an app that declares its own `--font-heading` has one to rename: in v4 the utility did nothing without it,
 * and in v5 it's Nuxt UI's. An app that also declares `--font-display` may be migrated already: it's reported.
 */
function run(ctx: Context) {
  const all = texts(ctx)
  if (!(ctx.fontHeading || declares(ctx, '--font-heading'))) return
  if (ctx.fontDisplay || declares(ctx, '--font-display')) {
    // Already migrated, or a v4 app with both: only a person can tell
    for (const text of all) {
      for (const { start } of variables(text, /--font-heading(?=\s*:)/g)) {
        report(ctx, SECTION, start, 'The app also sets `--font-display`: if this `--font-heading` is your v4 one, merge it into `--font-display`')
      }
      for (const { token, start } of classTokens(text)) {
        const { utility, start: offset } = utilityOf(token)
        if (utility === 'font-heading') report(ctx, SECTION, start + offset, USE)
      }
      for (const { start } of variables(text, /var\(\s*--font-heading(?![\w-])/g)) report(ctx, SECTION, start, USE)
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
