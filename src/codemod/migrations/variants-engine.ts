import type { Context } from '../ast'
import { configObjects, keyName, properties, record, renameKeys, report, walk } from '../ast'
import type { Migration } from '..'
import { insertBefore, objectOption, removeProperty, sourceAt } from '../config'
import { importedName, importsFrom, moveSpecifiers } from '../imports'

const SECTION = 'variants-engine'

const TYPES = ['ClassValue', 'ClassProp', 'TVVariants', 'TVCompoundVariants', 'TVDefaultVariants', 'TVProps', 'TVReturnType', 'TVSlots', 'VariantProps', 'TVConfig']
const GENERICS = ['TVVariants', 'TVCompoundVariants', 'TVDefaultVariants', 'TVProps', 'TVReturnType']

/**
 * Types from `tailwind-variants` come from `@nuxt/ui`, `TVConfig` as `TVMergeConfig`.
 * `app.config.ui.tv` keys are renamed. `compoundSlots` and `extend` are reported.
 */
function run(ctx: Context) {
  for (const statement of importsFrom(ctx, 'tailwind-variants')) {
    const isType = (specifier: any) => statement.importKind === 'type' || specifier.importKind === 'type'
    const moved = statement.specifiers.filter((specifier: any) => isType(specifier) && TYPES.includes(importedName(specifier) ?? ''))
    if (moveSpecifiers(ctx, statement, specifier => moved.includes(specifier), '@nuxt/ui', { TVConfig: 'TVMergeConfig' })) {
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
    if (entries.length === merge.object.properties.length && entries.every(([key]) => key === 'prefix' || key === 'cacheSize')) {
      insertBefore(ctx, tv.object, merge.property, entries.map(([key, property]) => `${key}: ${sourceAt(ctx, property.value, '')}`))
      removeProperty(ctx, tv.object, merge.property)
      record(ctx, SECTION)
    } else {
      report(ctx, SECTION, merge.property.start, '`twMergeConfig` is removed: `prefix` and `cacheSize` move to `tv`, the rest has no equivalent')
    }
  }

  for (const script of ctx.scripts) {
    walk(script, (node) => {
      const key = keyName(node)
      if (key === 'compoundSlots') {
        report(ctx, SECTION, node.start, '`compoundSlots` is dropped: move its entries to per-slot `class` objects in `compoundVariants`')
      } else if (key === 'extend' && /\btv\s*\(\s*\{/.test(ctx.code.slice(Math.max(0, node.start - 200), node.start))) {
        report(ctx, SECTION, node.start, '`tv` takes the theme and the overrides as two arguments: `tv(theme, overrides)`')
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
