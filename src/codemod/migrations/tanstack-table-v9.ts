import type { Context, DirectiveNode, ElementNode, Node } from '../ast'
import { componentName, expressionOf, expressions, keyName, propName, record, report, walk, walkElements } from '../ast'
import { importedName, importsFrom } from '../imports'
import type { Migration } from '..'
import { inAttribute, migrateComponents } from '../components'

const SECTION = 'tanstack-table-v9'

const OPTIONS = ['globalFilterOptions', 'columnFiltersOptions', 'columnPinningOptions', 'columnSizingOptions', 'visibilityOptions', 'sortingOptions', 'groupingOptions', 'expandedOptions', 'rowSelectionOptions', 'rowPinningOptions', 'paginationOptions', 'facetedOptions']

/** The row model getters of the options props and what registers them in `features`. Those of the default features go. */
const GETTERS: Record<string, string[]> = {
  getPaginationRowModel: ['rowPaginationFeature', 'paginatedRowModel: createPaginatedRowModel()'],
  getGroupedRowModel: ['columnGroupingFeature', 'rowAggregationFeature', 'groupedRowModel: createGroupedRowModel()'],
  getFacetedRowModel: ['columnFacetingFeature', 'facetedRowModel: createFacetedRowModel()'],
  getFacetedUniqueValues: ['columnFacetingFeature', 'facetedUniqueValues: createFacetedUniqueValues()'],
  getFacetedMinMaxValues: ['columnFacetingFeature', 'facetedMinMaxValues: createFacetedMinMaxValues()'],
  getCoreRowModel: [],
  getSortedRowModel: [],
  getFilteredRowModel: [],
  getExpandedRowModel: []
}

const TANSTACK = /^@tanstack\/(?:vue-table|table-core)$/

const PINNED = /data-\[pinned=(left|right)\]|\[data-pinned=["']?(left|right)["']?\]/g

/**
 * The options props of a Table merged into `options`, their row model getters into `features`:
 * `:pagination-options="{ getPaginationRowModel: getPaginationRowModel() }"` gives
 * `:features="{ rowPaginationFeature, paginatedRowModel: createPaginatedRowModel() }"`. Returns the getters it moved.
 */
function mergeOptions(ctx: Context, element: ElementNode): string[] {
  const props = element.props.filter((prop): prop is DirectiveNode => prop.type === 7 && OPTIONS.includes(propName(prop) ?? ''))
  if (!props.length) return []
  const fail = (message: string) => {
    for (const prop of props) report(ctx, SECTION, prop.loc.start.offset, `\`${prop.rawName ?? prop.loc.source.split('=')[0]}\` ${message}`)
    return []
  }
  const general = 'is merged into `options`, and its row model getters move to `features`.'
  if (element.props.some(prop => ['options', 'features'].includes(propName(prop) ?? ''))) return fail(general)
  const features: string[] = []
  const options: string[] = []
  const getters: string[] = []
  for (const prop of props) {
    const object = expressionOf(prop)
    if (object?.type !== 'ObjectExpression') return fail(general)
    for (const member of object.properties) {
      const key = keyName(member)
      if (!key) return fail(general)
      const entry = GETTERS[key]
      if (!entry && !/RowModel|Faceted/.test(key)) {
        // Written in a `"` attribute, whatever quote the old one used
        options.push(inAttribute(ctx.code.slice(member.start, member.end), '"'))
        continue
      }
      // Only the getter called as is: `getPaginationRowModel: getPaginationRowModel()`
      const value = member.value
      if (!entry || value?.type !== 'CallExpression' || value.arguments.length || value.callee.type !== 'Identifier' || value.callee.name !== key) return fail(general)
      for (const feature of entry) if (!features.includes(feature)) features.push(feature)
      getters.push(key)
    }
  }
  const out = [
    ...(features.length ? [`:features="{ ${features.join(', ')} }"`] : []),
    ...(options.length ? [`:options="{ ${options.join(', ')} }"`] : [])
  ].join(' ')
  const [first, ...rest] = props
  ctx.s.overwrite(first!.loc.start.offset, first!.loc.end.offset, out)
  for (const prop of rest) {
    // With the whitespace before it
    let start = prop.loc.start.offset
    while (/\s/.test(ctx.code[start - 1]!)) start--
    ctx.s.remove(start, prop.loc.end.offset)
  }
  // An empty result removes the attribute, and the whitespace before it
  if (!out) {
    let start = first!.loc.start.offset
    while (/\s/.test(ctx.code[start - 1]!)) start--
    ctx.s.remove(start, first!.loc.start.offset)
  }
  record(ctx, SECTION, props.length)
  return getters
}

/** Specifiers to drop from, and names to add to, import declarations, written once per declaration. */
type ImportEdits = Map<Node, { remove: Set<Node>, add: string[] }>

function editOf(edits: ImportEdits, statement: Node) {
  if (!edits.has(statement)) edits.set(statement, { remove: new Set(), add: [] })
  return edits.get(statement)!
}

function applyImports(ctx: Context, edits: ImportEdits) {
  for (const [statement, { remove, add }] of edits) {
    const kept = statement.specifiers.filter((specifier: Node) => !remove.has(specifier))
    const names = [...kept.map((specifier: Node) => ctx.code.slice(specifier.start, specifier.end)), ...add]
    if (!names.length) {
      ctx.s.remove(statement.start, ctx.code[statement.end] === '\n' ? statement.end + 1 : statement.end)
    } else {
      ctx.s.overwrite(statement.specifiers[0].start, statement.specifiers.at(-1).end, names.join(', '))
    }
  }
}

/** The imports of the getters moved to `features` swapped for what registers them, where nothing else reads them. */
function swapImports(ctx: Context, moved: string[], edits: ImportEdits) {
  if (!moved.length) return
  const statements = importsFrom(ctx, TANSTACK).filter((statement: Node) => statement.importKind !== 'type')
  const imported = new Map<string, { statement: Node, specifier: Node }>()
  for (const statement of statements) {
    for (const specifier of statement.specifiers) {
      const name = importedName(specifier)
      if (name && specifier.importKind !== 'type') imported.set(name, { statement, specifier })
    }
  }
  const needed = [...new Set(moved.flatMap(getter => GETTERS[getter]!.map(feature => feature.match(/(?:: )?(\w+)(?:\(\))?$/)![1]!)))]
  const unused = [...new Set(moved)].filter((getter) => {
    const local = imported.get(getter)?.specifier.local.name
    // Every other read of the getter was one of the moved calls: `getX: getX()` holds it twice
    return local === getter && [...ctx.code.matchAll(new RegExp(`(?<![\\w$.])${getter}(?![\\w$])`, 'g'))].length === 1 + 2 * moved.filter(name => name === getter).length
  })
  const missing = needed.filter(name => !imported.has(name))
  const statement = (unused[0] && imported.get(unused[0])!.statement) ?? statements[0]
  if (!statement || statement.specifiers.some((specifier: Node) => specifier.type !== 'ImportSpecifier')) {
    if (missing.length) report(ctx, SECTION, (statement ?? ctx.scripts[0])?.start ?? 0, `Import ${missing.map(name => `\`${name}\``).join(', ')} from \`@tanstack/vue-table\`.`)
    return
  }
  const edit = editOf(edits, statement)
  for (const specifier of statement.specifiers) {
    const name = importedName(specifier)!
    if (unused.includes(name) && imported.get(name)?.statement === statement) edit.remove.add(specifier)
  }
  edit.add.push(...missing)
  for (const getter of unused) {
    const other = imported.get(getter)!
    if (other.statement !== statement) report(ctx, SECTION, other.specifier.start, `\`${getter}\` isn't read anymore, remove its import.`)
  }
}

/** `"@tanstack/vue-table": "^8.21.3"` in a `package.json` becomes `"^9.0.0"`. */
function bumpVersions(ctx: Context) {
  for (const match of ctx.code.matchAll(/"(@tanstack\/(?:vue-table|table-core))"\s*:\s*"([^"]*)"/g)) {
    const [, name, version] = match
    const start = match.index + match[0].lastIndexOf(`"${version}"`) + 1
    if (/^[~^]?8(?:\.[\dx*]+){0,2}$/.test(version!)) {
      ctx.s.overwrite(start, start + version!.length, '^9.0.0')
      record(ctx, SECTION)
      report(ctx, SECTION, start, `\`${name}\` is now \`^9.0.0\`: install again.`)
    } else if (!/^[~^]?9(?:\.|$)/.test(version!)) {
      report(ctx, SECTION, start, `Upgrade \`${name}\` to \`^9\`${version!.startsWith('catalog:') ? ' in your pnpm catalog' : ''}.`)
    }
  }
}

/** The TanStack types that take the features first. `Row<T>` becomes `TableRow<T>`, the others get `TableFeatures`. */
const FEATURED = ['Row', 'Column', 'Cell', 'Header', 'TableMeta']

/** `Row<Payment>` becomes `TableRow<Payment>` and `Column<Payment>` becomes `Column<TableFeatures, Payment>`, imported from `@nuxt/ui`. */
function migrateTypes(ctx: Context, edits: ImportEdits) {
  const locals = new Map<string, { name: string, statement: Node, specifier: Node }>()
  for (const statement of importsFrom(ctx, TANSTACK)) {
    for (const specifier of statement.specifiers) {
      const name = importedName(specifier)
      if (name && FEATURED.includes(name)) locals.set(specifier.local.name, { name, statement, specifier })
    }
  }
  if (!locals.size) return
  const references = new Map<string, Node[]>()
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type === 'TSTypeReference' && node.typeName.type === 'Identifier' && locals.has(node.typeName.name)) {
        references.set(node.typeName.name, [...references.get(node.typeName.name) ?? [], node])
      }
    })
  }
  const imports = importsFrom(ctx, '@nuxt/ui')
  // A `@nuxt/ui` binding holding the name it needs: `TableRow` reused, `{ TableColumn as TableRow }` or `* as TableRow` blocking it
  const bound = new Map<string, string | undefined>()
  for (const statement of imports) {
    for (const specifier of statement.specifiers) bound.set(specifier.local.name, specifier.type === 'ImportSpecifier' ? importedName(specifier) : undefined)
  }
  const taken = (type: string) => bound.has(type) && bound.get(type) !== type
  const needed = new Set<string>()
  const dropped: Node[] = []
  for (const [local, { name, specifier }] of locals) {
    const nodes = references.get(local) ?? []
    if (taken(name === 'Row' ? 'TableRow' : 'TableFeatures')) {
      if (nodes.length) report(ctx, SECTION, specifier.start, `\`${name}\` takes the features first: \`${name === 'Row' ? 'TableRow<T>' : `${name}<TableFeatures, T>`}\`, from \`@nuxt/ui\`. Its name is already taken in this file.`)
      continue
    }
    // Every read is a type with one argument: `Row<User>`, not `Row<TableFeatures, User>` or `typeof Row`
    const all = [...ctx.code.matchAll(new RegExp(`(?<![\\w$.])${local}(?![\\w$])`, 'g'))].length
    if (!nodes.length || all !== nodes.length + (specifier.local.start === specifier.imported?.start ? 1 : 2) || nodes.some(node => (node.typeParameters ?? node.typeArguments)?.params.length !== 1)) {
      if (nodes.some(node => (node.typeParameters ?? node.typeArguments)?.params.length === 1)) {
        report(ctx, SECTION, specifier.start, `\`${name}\` takes the features first: \`${name === 'Row' ? 'TableRow<T>' : `${name}<TableFeatures, T>`}\`, from \`@nuxt/ui\`.`)
      }
      continue
    }
    for (const node of nodes) {
      const params = (node.typeParameters ?? node.typeArguments).params
      if (name === 'Row') {
        ctx.s.overwrite(node.typeName.start, node.typeName.end, 'TableRow')
        needed.add('TableRow')
      } else {
        ctx.s.appendLeft(params[0].start, 'TableFeatures, ')
        needed.add('TableFeatures')
      }
      record(ctx, SECTION)
    }
    if (name === 'Row') dropped.push(specifier)
  }
  if (!needed.size) return

  for (const specifier of dropped) editOf(edits, [...locals.values()].find(entry => entry.specifier === specifier)!.statement).remove.add(specifier)

  const ui = imports.find((statement: Node) => statement.importKind === 'type' && statement.specifiers.length && statement.specifiers.every((specifier: Node) => specifier.type === 'ImportSpecifier'))
  // Every `@nuxt/ui` import, `import { type TableRow }` included
  const missing = [...needed].filter(name => !bound.has(name))
  if (!missing.length) return
  if (ui) {
    ctx.s.appendLeft(ui.specifiers.at(-1).end, `, ${missing.join(', ')}`)
  } else {
    const first = [...locals.values()][0]!.statement
    ctx.s.appendLeft(first.start, `import type { ${missing.join(', ')} } from '@nuxt/ui'\n`)
  }
}

/** `column-sizing-info` becomes `column-resizing`, the options props merge into `options` and `features`. The rest of the Table changes are reported. */
function run(ctx: Context) {
  if (/(?:^|[/\\])package\.json$/.test(ctx.filename)) return bumpVersions(ctx)
  const edits: ImportEdits = new Map()
  if (ctx.template) {
    const moved: string[] = []
    walkElements(ctx.template, (element) => {
      if (componentName(element.tag, ctx.prefix) === 'Table') moved.push(...mergeOptions(ctx, element))
    })
    swapImports(ctx, moved, edits)
  }
  migrateTypes(ctx, edits)
  applyImports(ctx, edits)

  migrateComponents(ctx, SECTION, {
    Table: {
      props: {
        columnSizingInfo: { to: 'columnResizing' },
        onStateChange: { report: 'removed, use `v-model`.' },
        columnPinning: { report: 'pinning uses `start` and `end`, not `left` and `right`.' }
      },
      events: { stateChange: { report: 'removed, use `v-model`.' } }
    }
  })

  for (const script of expressions(ctx)) {
    walk(script, (node, parent) => {
      if (!/^(?:Optional)?CallExpression$/.test(node.type) || !/^(?:Optional)?MemberExpression$/.test(node.callee.type) || node.callee.computed) return
      const name = node.callee.property.name
      const first = node.arguments[0]
      if (name === 'getState' && !node.arguments.length && ctx.code.slice(node.callee.object.start, node.callee.object.end).replace(/[?!]$/, '').endsWith('tableApi')) {
        // `tableApi.getState().pagination` reads the atom, `tableApi.getState()` the whole store
        const member = /^(?:Optional)?MemberExpression$/.test(parent?.type) && parent.object === node && !parent.computed && parent.property.type === 'Identifier'
        // `columnSizingInfo` is the `columnResizing` state now
        const key = member && parent.property.name === 'columnSizingInfo' ? 'columnResizing' : member && parent.property.name
        // `(tableApi.getState()).pagination` keeps its parentheses around the store
        if (member && !parent.optional && !node.extra?.parenthesized) {
          ctx.s.overwrite(node.callee.property.start, parent.property.end, `atoms.${key}.get()`)
        } else {
          ctx.s.overwrite(node.callee.property.start, node.end, 'store.state')
          if (key && key !== parent.property.name) ctx.s.overwrite(parent.property.start, parent.property.end, key)
        }
        record(ctx, SECTION)
      } else if (name === 'getIsSomeRowsSelected' || name === 'getIsSomePageRowsSelected') {
        report(ctx, SECTION, node.start, `\`${name}()\` is also true when all rows are selected now. Test \`getIsAll…\` first`)
      } else if (name === 'pin' && first?.type === 'StringLiteral' && ['left', 'right'].includes(first.value)) {
        report(ctx, SECTION, node.start, `Pinning uses \`start\` and \`end\`: \`pin('${first.value === 'left' ? 'start' : 'end'}')\``)
      }
    })
    walk(script, (node) => {
      if (node.type !== 'ObjectProperty' || (node.key.name ?? node.key.value) !== 'meta' || node.value.type !== 'ObjectExpression') return
      for (const entry of node.value.properties) {
        const key = entry.key?.name ?? entry.key?.value
        if (key === 'rowspan' || key === 'colspan') {
          report(ctx, SECTION, entry.start, `\`meta.${key}\` is removed: register \`cellSpanningFeature\` and use \`spanRows\` and \`spanColumns\``)
        }
      }
    })
  }

  // `data-[pinned=left]:shadow-md` in classes, `[data-pinned=left]` in CSS
  for (const match of ctx.code.matchAll(PINNED)) {
    report(ctx, SECTION, match.index, `Pinning uses \`start\` and \`end\`: \`data-pinned=${(match[1] ?? match[2]) === 'left' ? 'start' : 'end'}\``)
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
