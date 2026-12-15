import type { Context, Node } from '../ast'
import { isString, keyName, opaqueMembers, properties, record, report, walk } from '../ast'
import type { Migration } from '..'
import { APP_CONFIG, exportedConfig, moduleOptions, objectOption, propertyNode, remaining, removeProperty } from '../config'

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

  for (const { options, ui, vite } of owners) {
    const colors = propertyNode(ui.object, 'colors')
    if (!colors || ctx.removed.has(colors)) continue
    const entries = properties(colors.value)
    if (colors.value.type !== 'ObjectExpression' || opaqueMembers(colors.value).length || !entries.every(([, property]) => isString(property.value))) {
      report(ctx, SECTION, colors.start, 'Move these colors to `@plugin "@nuxt/ui/colors"` in your CSS by hand')
      continue
    }
    for (const [key, property] of entries) {
      ctx.carry.push({ section: SECTION, to: 'stylesheet', key, value: property.value.value, filename: ctx.filename, offset: property.start })
    }
    removeProperty(ctx, ui.object, colors)
    // The Vite plugin has no `ui` option left, `app.config.ts` keeps its `ui`
    if (vite && !remaining(ctx, ui.object).length) removeProperty(ctx, options, ui.property)
    record(ctx, SECTION)
  }

  // Colors set at runtime
  for (const script of ctx.scripts) {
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
