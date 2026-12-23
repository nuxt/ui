import type { Context, Node } from './ast'

/** The import declarations of a file from `source`. */
export function importsFrom(ctx: Context, source: string | RegExp): Node[] {
  const out: Node[] = []
  for (const script of ctx.scripts) {
    for (const statement of script.body) {
      if (statement.type !== 'ImportDeclaration') continue
      const from = statement.source.value
      if (typeof source === 'string' ? from === source : source.test(from)) out.push(statement)
    }
  }
  return out
}

/** The name a specifier imports: `a` in `{ a as b }`. */
export function importedName(specifier: Node): string | undefined {
  if (specifier.type === 'ImportSpecifier') return specifier.imported.name ?? specifier.imported.value
}

/** The local names `names` are imported as from `source`, and the namespaces imported from it. */
export function localNames(ctx: Context, source: RegExp, names: string[]): { named: Map<string, string>, namespaces: Set<string> } {
  const named = new Map<string, string>()
  const namespaces = new Set<string>()
  for (const statement of importsFrom(ctx, source)) {
    for (const specifier of statement.specifiers) {
      const name = importedName(specifier)
      if (name && names.includes(name)) named.set(specifier.local.name, name)
      else if (specifier.type === 'ImportNamespaceSpecifier') namespaces.add(specifier.local.name)
    }
  }
  return { named, namespaces }
}

/**
 * The export `node` reads from a namespace: `provideThemeContext` in
 * `UI.provideThemeContext` and `UI['provideThemeContext']`, `ThemeContext` in the type `UI.ThemeContext`.
 */
export function namespaceMember(node: Node, namespaces: Set<string>): string | undefined {
  if (node.type === 'TSQualifiedName') {
    return node.left.type === 'Identifier' && namespaces.has(node.left.name) ? node.right.name : undefined
  }
  if (!node.type.endsWith('MemberExpression') || node.object.type !== 'Identifier' || !namespaces.has(node.object.name)) return
  if (!node.computed) return node.property.name
  if (node.property.type === 'StringLiteral') return node.property.value
}

/** The keys `node` takes from a namespace, by name: `provideThemeContext` in `const { provideThemeContext } = UI`. */
export function namespaceKeys(node: Node, namespaces: Set<string>): [string, Node][] {
  if (node.type !== 'VariableDeclarator' || node.id.type !== 'ObjectPattern' || node.init?.type !== 'Identifier' || !namespaces.has(node.init.name)) return []
  return node.id.properties
    .filter((property: Node) => property.type === 'ObjectProperty' && !property.computed)
    .map((property: Node) => [property.key.name ?? property.key.value, property])
}

/** The exports `node` reads from a namespace, as a member or destructured, each with the node to report. */
export function namespaceNames(node: Node, namespaces: Set<string>): [string, Node][] {
  const name = namespaceMember(node, namespaces)
  return name ? [[name, node]] : namespaceKeys(node, namespaces)
}

function specifierText(specifier: Node, rename: Record<string, string>, type = specifier.importKind === 'type'): string {
  const imported = importedName(specifier)!
  const name = rename[imported] ?? imported
  const local = specifier.local.name
  return `${type ? 'type ' : ''}${name}${local !== name ? ` as ${local}` : ''}`
}

/**
 * Moves the named specifiers `pick` selects to an import from `to`, or drops
 * them when `to` is undefined. `rename` renames what they import, keeping
 * their local name: `TVConfig` becomes `TVMergeConfig as TVConfig`.
 */
export function moveSpecifiers(ctx: Context, statement: Node, pick: (specifier: Node) => boolean, to: string | undefined, rename: Record<string, string> = {}, types = false): number {
  const moved = statement.specifiers.filter((specifier: Node) => specifier.type === 'ImportSpecifier' && pick(specifier))
  if (!moved.length) return 0
  const kept = statement.specifiers.filter((specifier: Node) => !moved.includes(specifier))
  const source = ctx.code.slice(statement.start, statement.end)
  const quote = source.includes('"') && !source.includes('\'') ? '"' : '\''
  const semi = source.trimEnd().endsWith(';') ? ';' : ''
  const kind = statement.importKind === 'type' ? 'type ' : ''

  const lines: string[] = []
  if (kept.length) {
    const named = kept.filter((specifier: Node) => specifier.type === 'ImportSpecifier')
    const other = kept.filter((specifier: Node) => specifier.type !== 'ImportSpecifier').map((specifier: Node) => ctx.code.slice(specifier.start, specifier.end))
    const parts = [...other, ...(named.length ? [`{ ${named.map((specifier: Node) => specifierText(specifier, {})).join(', ')} }`] : [])]
    lines.push(`import ${kind}${parts.join(', ')} from ${quote}${statement.source.value}${quote}${semi}`)
  }
  if (to) {
    // `types`: what moves is only types, imported as such
    const allTypes = types && !kind
    lines.push(`import ${allTypes ? 'type ' : kind}{ ${moved.map((specifier: Node) => specifierText(specifier, rename, allTypes ? false : undefined)).join(', ')} } from ${quote}${to}${quote}${semi}`)
  }
  if (lines.length) {
    ctx.s.overwrite(statement.start, statement.end, lines.join('\n'))
  } else {
    let end = statement.end
    if (ctx.code[end] === '\n') end++
    ctx.s.remove(statement.start, end)
  }
  return moved.length
}

/**
 * Imports `name` from `source` for the template and script setup of a Vue file, or a script file:
 * after the last import, or in a new `<script setup>`. False where it can't: a Vue file with a plain `<script>` only.
 */
export function addImport(ctx: Context, name: string, source: string): boolean {
  if (importsFrom(ctx, source).some(statement => statement.specifiers.some((specifier: Node) => importedName(specifier) === name && specifier.local.name === name))) return true
  const line = `import { ${name} } from '${source}'`
  let program: Node
  if (/\.vue$/.test(ctx.filename)) {
    const open = /<script\s[^>]*\bsetup\b[^>]*>/.exec(ctx.code)
    if (!open) {
      if (/<script\b/.test(ctx.code)) return false
      ctx.s.prepend(`<script setup lang="ts">\n${line}\n</script>\n\n`)
      return true
    }
    program = ctx.scripts.find(script => script.start >= open.index + open[0].length - 1)
    if (!program) return false
  } else {
    program = ctx.scripts[0]
  }
  const imports = program.body.filter((statement: Node) => statement.type === 'ImportDeclaration')
  const last = imports[imports.length - 1]
  if (last) ctx.s.appendLeft(last.end, `\n${line}`)
  else ctx.s.appendLeft(program.body[0]?.start ?? program.end, `${line}\n${program.body.length ? '\n' : ''}`)
  return true
}
