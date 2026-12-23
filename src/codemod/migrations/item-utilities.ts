import type { Context } from '../ast'
import { report, walk } from '../ast'
import type { Migration } from '..'
import { localNames, namespaceMember } from '../imports'

const SECTION = 'item-utilities'

const NAMES = ['compare', 'findItem', 'getSelectedItem', 'getDisplayValue', 'isArrayOfArray']
const SOURCE = /^@nuxt\/ui\/utils(?:\/|$)/
const MESSAGE: Record<string, string> = Object.fromEntries(['compare', 'findItem', 'getSelectedItem', 'getDisplayValue', 'isArrayOfArray'].map(name => [name, `\`${name}\` is removed from \`@nuxt/ui/utils\`: lists take one flat array of items with a \`value\``]))

/** The item utilities are removed from `@nuxt/ui/utils`: each import is reported. */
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
