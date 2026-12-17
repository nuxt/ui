import type { Context, Node } from '../ast'
import { expressions, isString, keyName, opaqueMembers, properties, record, report, walk } from '../ast'
import type { Migration } from '..'
import { addColor, APP_CONFIG, carryKey, carryOut, exportedConfig, moduleOptions, objectOption, propertyNode, remaining, removeProperty } from '../config'

const SECTION = 'uicolors-option'

/**
 * `ui.colors` moves from `app.config.ts`, and the Vite plugin `ui` option, to
 * `@plugin "@nuxt/ui/colors"` in the stylesheet that imports `@nuxt/ui`.
 */
function run(ctx: Context) {
  const owners: { options: Node, ui: { property: Node, object: Node }, vite: boolean }[] = []
  if (APP_CONFIG.test(ctx.filename)) {
    const options = exportedConfig(ctx, 'defineAppConfig')
    const ui = options && objectOption(ctx, options, 'ui')
    if (ui) owners.push({ options, ui, vite: false })
  }
  for (const { object: options, vite } of moduleOptions(ctx)) {
    const ui = vite && objectOption(ctx, options, 'ui')
    if (ui) owners.push({ options, ui, vite })
  }

  for (const { options, ui } of owners) {
    const colors = propertyNode(ui.object, 'colors')
    if (!colors || ctx.removed.has(colors)) continue
    const entries = properties(colors.value)
    if (colors.value.type !== 'ObjectExpression' || opaqueMembers(colors.value).length || entries.length !== colors.value.properties.length || !entries.every(([, property]) => isString(property.value))) {
      report(ctx, SECTION, colors.start, 'Move these colors to `@plugin "@nuxt/ui/colors"` in your CSS by hand')
      continue
    }
    // They all go to the same stylesheet: when it can't take them, they all stay
    const carried = entries.map(([key, property]) => ({ section: SECTION, to: 'stylesheet' as const, key, value: property.value.value, filename: ctx.filename, offset: property.start }))
    if (carried.some(carry => ctx.stay?.has(carryKey(carry)))) {
      for (const carry of carried) report(ctx, SECTION, carry.offset, ctx.stay!.get(carryKey(carry)) ?? addColor(carry.key, carry.value))
      continue
    }
    for (const carry of carried) carryOut(ctx, carry)
    removeProperty(ctx, ui.object, colors)
    // A `ui` left empty goes, in the Vite plugin options and in `app.config.ts`
    if (!remaining(ctx, ui.object).length) removeProperty(ctx, options, ui.property)
    record(ctx, SECTION)
  }

  // Colors read or set at runtime, in scripts and templates
  for (const script of expressions(ctx)) {
    walk(script, (node) => {
      const member = (n: Node) => /^(?:Optional)?MemberExpression$/.test(n?.type) && !n.computed
      if (member(node) && node.property.name === 'colors' && member(node.object) && node.object.property.name === 'ui') {
        report(ctx, SECTION, node.start, '`appConfig.ui.colors` is `undefined`, set `--ui-color-*` variables in a `<style>` to change colors at runtime')
      } else if (node.type === 'CallExpression' && node.callee.name === 'updateAppConfig') {
        walk(node.arguments[0], (child) => {
          if (keyName(child) === 'colors') report(ctx, SECTION, child.start, '`updateAppConfig` no longer sets colors, set `--ui-color-*` variables in a `<style>` instead')
        })
      }
    })
  }
}

export default {
  section: SECTION,
  moves: true,
  run
} satisfies Migration
