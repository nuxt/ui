import type { Context, Node } from '../ast'
import { configObjects, isObject, properties, property, record, renameKeys, walk } from '../ast'
import type { Migration } from '..'
import { importedName, importsFrom, localNames, namespaceMember } from '../imports'
import { renameReferences } from '../renames'

const SECTION = 'buttongroup'

const SOURCE = /^@nuxt\/ui\/composables(?:\/|$)/

/** The controls' `fieldGroup` variant is `buttonGroup`, in `variants` and `compoundVariants`. */
function renameVariant(ctx: Context, theme: Node) {
  record(ctx, SECTION, renameKeys(ctx, property(theme, 'variants'), { fieldGroup: 'buttonGroup' }))
  const defaults = property(theme, 'defaultVariants')
  if (isObject(defaults)) record(ctx, SECTION, renameKeys(ctx, defaults, { fieldGroup: 'buttonGroup' }))
  const compounds = property(theme, 'compoundVariants')
  for (const compound of compounds?.type === 'ArrayExpression' ? compounds.elements : []) {
    if (isObject(compound)) record(ctx, SECTION, renameKeys(ctx, compound, { fieldGroup: 'buttonGroup' }))
  }
}

/** FieldGroup is ButtonGroup: `useFieldGroup` is `useButtonGroup` and the `fieldGroup` variant `buttonGroup`. */
function run(ctx: Context) {
  for (const ui of configObjects(ctx)) {
    for (const [, entry] of properties(ui)) {
      if (isObject(entry.value)) renameVariant(ctx, entry.value)
    }
  }

  // Imported, auto-imported or read from a namespace
  const { namespaces } = localNames(ctx, SOURCE, ['useFieldGroup'])
  let aliased = false
  let imported = false
  for (const statement of importsFrom(ctx, SOURCE)) {
    for (const specifier of statement.specifiers) {
      if (importedName(specifier) !== 'useFieldGroup') continue
      ctx.s.overwrite(specifier.imported.start, specifier.imported.end, 'useButtonGroup')
      record(ctx, SECTION)
      imported = true
      aliased ||= specifier.local.start !== specifier.imported.start
    }
  }
  if (!aliased) {
    const count = renameReferences(ctx, 'useFieldGroup', 'useButtonGroup')
    if (!imported) record(ctx, SECTION, count)
  }
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (namespaceMember(node, namespaces) === 'useFieldGroup' && !node.computed) {
        ctx.s.overwrite(node.property.start, node.property.end, 'useButtonGroup')
        record(ctx, SECTION)
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
