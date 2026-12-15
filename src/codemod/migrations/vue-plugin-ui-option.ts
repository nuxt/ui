import type { Context } from '../ast'
import { opaqueMembers, record, report } from '../ast'
import type { Migration } from '..'
import { carryOut, insertBefore, moduleOptions, objectOption, propertyNode, remaining, removeProperty, sourceAt } from '../config'

const SECTION = 'vue-plugin-ui-option'

/**
 * The Vite plugin `ui` option goes: `icons` to the plugin's `icons` option, the
 * rest to the Vue plugin, `app.use(ui, { ui })`. `colors` is left to `ui.colors`.
 */
function run(ctx: Context) {
  for (const { object: options, vite } of moduleOptions(ctx)) {
    if (!vite) continue
    const ui = objectOption(ctx, options, 'ui')
    if (!ui) continue

    for (const member of opaqueMembers(ui.object)) {
      report(ctx, SECTION, member.start, 'Move this to `ui` in the Vue plugin options, `app.use(ui, { ui })` in `main.ts`')
    }

    for (const property of remaining(ctx, ui.object)) {
      if (property.type !== 'ObjectProperty' || property.computed) continue
      const key = property.key.name ?? property.key.value
      if (key === 'colors') continue
      if (key === 'icons') {
        if (propertyNode(options, 'icons')) {
          report(ctx, SECTION, property.start, 'Merge these icons into the plugin\'s `icons` option')
          continue
        }
        insertBefore(ctx, options, ui.property, [`icons: ${sourceAt(ctx, property.value, '')}`])
      } else {
        if (!carryOut(ctx, { section: SECTION, to: 'vue-plugin', key, value: sourceAt(ctx, property.value, ''), filename: ctx.filename, offset: property.start }, property.value)) continue
      }
      removeProperty(ctx, ui.object, property)
      record(ctx, SECTION)
    }

    if (!remaining(ctx, ui.object).length) removeProperty(ctx, options, ui.property)
  }
}

export default {
  section: SECTION,
  moves: true,
  run
} satisfies Migration
