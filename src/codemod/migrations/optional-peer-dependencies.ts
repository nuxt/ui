import type { Context } from '../ast'
import { record } from '../ast'
import type { Migration } from '..'
import { importedName, importsFrom, moveSpecifiers } from '../imports'

const SECTION = 'optional-peer-dependencies'

/** `useEditorMenu` has its own entry: `@nuxt/ui/composables/useEditorMenu`. */
function run(ctx: Context) {
  for (const statement of importsFrom(ctx, '@nuxt/ui/composables')) {
    record(ctx, SECTION, moveSpecifiers(ctx, statement, specifier => importedName(specifier) === 'useEditorMenu', '@nuxt/ui/composables/useEditorMenu'))
  }
}

export default {
  section: SECTION,
  run,
  note: 'Editor and Table dependencies are optional peers now: install TipTap for Editor, `@tanstack/vue-table` and `@tanstack/table-core` for Table.'
} satisfies Migration
