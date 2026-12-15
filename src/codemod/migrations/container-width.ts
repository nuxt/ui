import type { Context } from '../ast'
import { record } from '../ast'
import type { Migration } from '..'
import { texts, variables } from '../strings'

const SECTION = 'container-width'

/** `--ui-container` becomes `--ui-container-width`, in stylesheets and in classes like `max-w-(--ui-container)`. */
function run(ctx: Context) {
  for (const text of texts(ctx)) {
    for (const { name, start } of variables(text, /--ui-container(?![\w-])/g)) {
      ctx.s.overwrite(start, start + name.length, '--ui-container-width')
      record(ctx, SECTION)
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
