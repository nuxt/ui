import type { Context } from '../ast'
import { report } from '../ast'
import type { Migration } from '..'
import { importedName, importsFrom } from '../imports'

const SECTION = 'theme-context'

const NAMES = ['ThemeContext', 'injectThemeContext', 'provideThemeContext', 'defaultThemeContext']

/** The `<UTheme>` context is internal: its imports are reported, `<UTheme :props>` replaces them. */
function run(ctx: Context) {
  for (const statement of importsFrom(ctx, /^@nuxt\/ui\/composables(?:\/|$)/)) {
    for (const specifier of statement.specifiers) {
      const name = importedName(specifier)
      if (name && NAMES.includes(name)) report(ctx, SECTION, specifier.start, `\`${name}\` is no longer exported, wrap the content in \`<UTheme :props>\` instead`)
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
