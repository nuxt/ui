import type { Context } from '../ast'
import { report, walk } from '../ast'
import type { Migration } from '..'
import { localNames, namespaceMember } from '../imports'

const SECTION = 'usefilter-composable'

const NAMES = ['useFilter']
const SOURCE = /^@nuxt\/ui\/composables(?:\/|$)/
const MESSAGE: Record<string, string> = { useFilter: '`useFilter` is removed: Select, Combobox, Autocomplete and Command filter their items themselves' }

/** `useFilter` is removed: each use is reported. */
function run(ctx: Context) {
  // Auto-imported, imported under another name, or read from a namespace
  const { named, namespaces } = localNames(ctx, SOURCE, NAMES)
  const names = new Map<string, string>([...NAMES.map(name => [name, name] as [string, string]), ...named])
  for (const script of ctx.scripts) {
    walk(script, (node, parent) => {
      const name = node.type === 'Identifier' && parent?.type !== 'ImportSpecifier' && !(parent?.type?.endsWith('MemberExpression') && parent.property === node) ? names.get(node.name) : namespaceMember(node, namespaces)
      if (name && NAMES.includes(name)) report(ctx, SECTION, node.start, MESSAGE[name]!)
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
