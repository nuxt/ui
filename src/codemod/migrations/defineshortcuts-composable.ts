import type { Context, Node } from '../ast'
import { isString, keyName, record, report, setString, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'
import { propertyNode } from '../config'

const SECTION = 'defineshortcuts-composable'

/** `meta_k` gives `mod+k`, `ctrl_shift_f` gives `ctrl+shift+f`. Undefined for a key sequence like `g-d`. */
export function shortcutKey(key: string): string | undefined {
  if (/^[a-z0-9]-[a-z0-9]$/i.test(key)) return
  return key.split('_').map(part => part === 'meta' ? 'mod' : part).join('+')
}

/** Rewrites the keys and options of a `defineShortcuts` config object. */
function migrateConfig(ctx: Context, config: Node) {
  for (const property of config.properties) {
    const key = keyName(property)
    if (key === undefined) continue
    const to = shortcutKey(key)
    if (to === undefined) {
      report(ctx, SECTION, property.start, `\`${key}\`: key sequences are not supported yet, bind each key or use a Command`)
    } else if (to !== key) {
      ctx.s.overwrite(property.key.start, property.key.end, `'${to}'`)
      record(ctx, SECTION)
    }
    const usingInput = property.value?.type === 'ObjectExpression' ? propertyNode(property.value, 'usingInput') : undefined
    if (!usingInput) continue
    if (usingInput.value.type === 'BooleanLiteral') {
      ctx.s.overwrite(usingInput.key.start, usingInput.key.end, 'allowInInput')
      record(ctx, SECTION)
    } else {
      report(ctx, SECTION, usingInput.start, '`usingInput` is `allowInInput` now, a boolean: check the field in `when`, like `when: () => document.activeElement?.name === \'name\'`')
    }
  }
}

/** `defineShortcuts` keys join with `+` and `meta` is `mod`. The `shortcut` of DashboardSearch and ContentSearch follows. */
function run(ctx: Context) {
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'CallExpression' || node.callee.type !== 'Identifier' || node.callee.name !== 'defineShortcuts') return
      const [config, options] = node.arguments
      if (config?.type === 'ObjectExpression') migrateConfig(ctx, config)
      else if (config) report(ctx, SECTION, config.start, 'Keys join with `+` now and `meta` is `mod`: `\'mod+k\'`, was `meta_k`')
      if (options) report(ctx, SECTION, options.start, 'The second argument of `defineShortcuts` is removed, with `chainDelay` and `layoutIndependent`')
    })
  }
  walkComponents(ctx, (element, component) => {
    if (component !== 'DashboardSearch' && component !== 'ContentSearch') return
    const attribute = attributesOf(element).find(attribute => attribute.name === 'shortcut' && attribute.kind !== 'on')
    const node = attribute?.kind === 'bind' && isString(attribute.expression) ? attribute.expression : undefined
    const value = attribute?.kind === 'static' ? attribute.value?.value : node?.value
    const to = value === undefined ? undefined : shortcutKey(value)
    if (!attribute || value === undefined || to === value) return
    if (to === undefined) {
      report(ctx, SECTION, attribute.prop.loc.start.offset, `\`shortcut\` on ${ctx.prefix}${component}: key sequences are not supported yet`)
    } else if (node) {
      setString(ctx, node, to)
      record(ctx, SECTION)
    } else {
      ctx.s.overwrite(attribute.value!.start, attribute.value!.end, to)
      record(ctx, SECTION)
    }
  })
}

export default {
  section: SECTION,
  run,
  note: 'Shortcuts with `mod`, `ctrl`, `meta` or `alt` now run while a text field has focus: pass `allowInInput: false` to keep one out. Page shortcuts pause while a modal Dialog or Drawer is open.'
} satisfies Migration
