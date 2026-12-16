import type { Context } from '../ast'
import { record, report } from '../ast'
import type { Migration } from '..'
import { texts, variables } from '../strings'

const SECTION = 'container-width'

/** `--ui-container` becomes `--ui-container-width`, in stylesheets and in classes like `max-w-(--ui-container)`. */
function run(ctx: Context) {
  const all = texts(ctx)
  // Both declared: the renamed one would override the other
  const declares = (name: string) => all.some(text => new RegExp(`(?<![\\w-])${name}\\s*:`).test(text.value))
  if (declares('--ui-container') && declares('--ui-container-width')) {
    for (const text of all) {
      for (const { start } of variables(text, /(?<![\w-])--ui-container(?![\w-])/g)) report(ctx, SECTION, start, '`--ui-container` is now `--ui-container-width`, which this file also sets: keep one')
    }
    return
  }
  for (const text of all) {
    for (const { name, start } of variables(text, /(?<![\w-])--ui-container(?![\w-])/g)) {
      ctx.s.overwrite(start, start + name.length, '--ui-container-width')
      record(ctx, SECTION)
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
