import type { Context } from '../ast'
import { report, walk } from '../ast'
import type { Migration } from '..'
import { importedName, importsFrom, localNames, namespaceKeys, namespaceMember } from '../imports'

const SECTION = 'theme-context'

const NAMES = ['ThemeContext', 'injectThemeContext', 'provideThemeContext', 'defaultThemeContext']
const SOURCE = /^@nuxt\/ui\/composables(?:\/|$)/
const message = (name: string) => `\`${name}\` is no longer exported, wrap the content in \`<UTheme :props>\` instead`

/** The `<UTheme>` context is internal: its imports are reported, `<UTheme :props>` replaces them. */
function run(ctx: Context) {
  for (const statement of importsFrom(ctx, SOURCE)) {
    for (const specifier of statement.specifiers) {
      const name = importedName(specifier)
      if (name && NAMES.includes(name)) report(ctx, SECTION, specifier.start, message(name))
    }
  }
  // `import * as UI` then `UI.provideThemeContext`
  const { namespaces } = localNames(ctx, SOURCE, NAMES)
  if (!namespaces.size) return
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      const name = namespaceMember(node, namespaces)
      if (name && NAMES.includes(name)) report(ctx, SECTION, node.start, message(name))
      for (const [key, property] of namespaceKeys(node, namespaces)) {
        if (NAMES.includes(key)) report(ctx, SECTION, property.start, message(key))
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
