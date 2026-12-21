import type { Context } from '../ast'
import { configObjects, keyName, properties, record, renameKeys, report, walk } from '../ast'
import type { Migration } from '..'
import { insertBefore, objectOption, removeProperty, sourceAt } from '../config'
import { importedName, importsFrom, localNames, moveSpecifiers, namespaceMember } from '../imports'

const SECTION = 'variants-engine'

/** The `twMergeConfig` keys `cn` takes on `tv` itself. */
const MERGE_KEYS = ['prefix', 'cacheSize', 'extend', 'override']

const TYPES = ['ClassValue', 'ClassProp', 'TVVariants', 'TVCompoundVariants', 'TVDefaultVariants', 'TVProps', 'TVReturnType', 'TVSlots', 'VariantProps', 'TVConfig']
const GENERICS = ['TVVariants', 'TVCompoundVariants', 'TVDefaultVariants', 'TVProps', 'TVReturnType']

/**
 * Types from `tailwind-variants` come from `@nuxt/ui`, `TVConfig` as `TVMergeConfig`.
 * `app.config.ui.tv` keys are renamed. `compoundSlots` and `extend` are reported.
 */
function run(ctx: Context) {
  for (const statement of importsFrom(ctx, 'tailwind-variants')) {
    // These are types, with or without `type`: they come from `@nuxt/ui` as types
    const moved = statement.specifiers.filter((specifier: any) => TYPES.includes(importedName(specifier) ?? ''))
    if (moveSpecifiers(ctx, statement, specifier => moved.includes(specifier), '@nuxt/ui', { TVConfig: 'TVMergeConfig' }, true)) {
      record(ctx, SECTION, moved.length)
      if (moved.some((specifier: any) => GENERICS.includes(importedName(specifier)!))) {
        report(ctx, SECTION, statement.start, 'These generics take one type argument now, the theme')
      }
    }
  }

  for (const ui of configObjects(ctx)) {
    const tv = objectOption(ctx, ui, 'tv')
    if (!tv) continue
    record(ctx, SECTION, renameKeys(ctx, tv.object, { twMerge: 'merge' }))
    const merge = objectOption(ctx, tv.object, 'twMergeConfig')
    if (!merge) continue
    const entries = properties(merge.object)
    if (entries.length === merge.object.properties.length && entries.every(([key]) => MERGE_KEYS.includes(key))) {
      insertBefore(ctx, tv.object, merge.property, entries.map(([key, property]) => `${key}: ${sourceAt(ctx, property.value, '')}`))
      removeProperty(ctx, tv.object, merge.property)
      record(ctx, SECTION)
    } else {
      report(ctx, SECTION, merge.property.start, '`twMergeConfig` is removed: `prefix`, `cacheSize`, `extend` and `override` move to `tv`, the rest has no equivalent')
    }
  }

  // `tv`, imported under any name or read from a namespace
  const { named, namespaces } = localNames(ctx, /^(?:tailwind-variants|@nuxt\/ui\/utils(?:\/tv)?)$/, ['tv'])
  const tvNames = new Set(['tv', ...named.keys()])
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (keyName(node) === 'compoundSlots') {
        report(ctx, SECTION, node.start, '`compoundSlots` is dropped: move its entries to per-slot `class` objects in `compoundVariants`')
      } else if (node.type === 'CallExpression' && ((node.callee.type === 'Identifier' && tvNames.has(node.callee.name)) || namespaceMember(node.callee, namespaces) === 'tv')) {
        const extend = properties(node.arguments[0]).find(([key]) => key === 'extend')?.[1]
        if (extend) report(ctx, SECTION, extend.start, '`tv` takes the theme and the overrides as two arguments: `tv(theme, overrides)`')
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
