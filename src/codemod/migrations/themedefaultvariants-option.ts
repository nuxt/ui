import type { Context } from '../ast'
import { record } from '../ast'
import type { Migration } from '..'
import { carryOut, moduleOptions, objectOption, propertyNode, removeNested, sourceAt } from '../config'

const SECTION = 'themedefaultvariants-option'

/** `theme.defaultVariants` moves to `ui.defaultVariants`: in `app.config.ts` with Nuxt, in the Vue plugin options with Vue. */
function run(ctx: Context) {
  for (const { object: options, vite } of moduleOptions(ctx)) {
    const theme = objectOption(ctx, options, 'theme')
    const property = theme && propertyNode(theme.object, 'defaultVariants')
    if (!theme || !property || ctx.removed.has(property)) continue
    if (!carryOut(ctx, { section: SECTION, to: vite ? 'vue-plugin' : 'app-config', key: 'defaultVariants', value: sourceAt(ctx, property.value, ''), filename: ctx.filename, offset: property.start }, property.value)) continue
    removeNested(ctx, options, theme, property)
    record(ctx, SECTION)
  }
}

export default {
  section: SECTION,
  moves: true,
  run
} satisfies Migration
