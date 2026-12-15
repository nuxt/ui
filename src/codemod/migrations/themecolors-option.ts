import type { Context } from '../ast'
import { isString, record, report } from '../ast'
import type { Migration } from '..'
import { moduleOptions, objectOption, propertyNode, removeNested } from '../config'

const SECTION = 'themecolors-option'

export const DEFAULT_COLORS = ['primary', 'secondary', 'success', 'info', 'warning', 'error', 'neutral']

/**
 * `theme.colors` is removed. The aliases it adds go to `@plugin "@nuxt/ui/colors"`,
 * with the palette `ui.colors` gives them.
 */
function run(ctx: Context) {
  for (const { object: options } of moduleOptions(ctx)) {
    const theme = objectOption(ctx, options, 'theme')
    const colors = theme && propertyNode(theme.object, 'colors')
    if (!theme || !colors || ctx.removed.has(colors)) continue

    const value = colors.value
    if (value.type !== 'ArrayExpression' || !value.elements.every(isString)) {
      report(ctx, SECTION, colors.start, 'Add the colors this lists to `@plugin "@nuxt/ui/colors"` in your CSS, then remove it')
      continue
    }
    for (const element of value.elements) {
      if (!DEFAULT_COLORS.includes(element.value)) {
        // The palette comes from `ui.colors`, or the user
        ctx.carry.push({ section: SECTION, to: 'stylesheet', key: element.value, value: '', filename: ctx.filename, offset: element.start })
      }
    }
    removeNested(ctx, options, theme, colors)
    record(ctx, SECTION)
  }
}

export default {
  section: SECTION,
  moves: true,
  run
} satisfies Migration
