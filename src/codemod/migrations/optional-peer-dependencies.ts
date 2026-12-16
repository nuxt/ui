import type { Context } from '../ast'
import { record } from '../ast'
import type { Migration } from '..'
import { walkComponents } from '../components'
import { importedName, importsFrom, moveSpecifiers } from '../imports'

const SECTION = 'optional-peer-dependencies'

const PEER_COMPONENTS = ['Editor', 'Table']

/** `useEditorMenu` has its own entry: `@nuxt/ui/composables/useEditorMenu`. An app that renders Editor or Table gets the install note. */
function run(ctx: Context) {
  for (const statement of importsFrom(ctx, '@nuxt/ui/composables')) {
    record(ctx, SECTION, moveSpecifiers(ctx, statement, specifier => importedName(specifier) === 'useEditorMenu', '@nuxt/ui/composables/useEditorMenu'))
  }
  walkComponents(ctx, (_, component) => {
    if (PEER_COMPONENTS.includes(component)) ctx.notes.add(SECTION)
  })
  const names = PEER_COMPONENTS.map(name => `${ctx.prefix}${name}`).join('|')
  if (new RegExp(`resolveComponent\\(\\s*['"\`](?:${names})['"\`]|from\\s*['"](?:@tanstack/(?:vue-table|table-core)|@tiptap/)`).test(ctx.code)) ctx.notes.add(SECTION)
}

export default {
  section: SECTION,
  run,
  note: 'Editor and Table dependencies are optional peers now: install TipTap for Editor, `@tanstack/vue-table` and `@tanstack/table-core` v9 for Table.'
} satisfies Migration
