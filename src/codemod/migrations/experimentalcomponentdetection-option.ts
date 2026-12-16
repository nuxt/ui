import type { Context } from '../ast'
import { record, report } from '../ast'
import type { Migration } from '..'
import { insertBefore, moduleOptions, objectOption, propertyNode, remaining, removeNested, replaceProperty, sourceAt } from '../config'

const SECTION = 'experimentalcomponentdetection-option'

/** `experimental.componentDetection` becomes `componentDetection`, and `experimental` is removed. */
function run(ctx: Context) {
  for (const { object: options } of moduleOptions(ctx)) {
    const experimental = objectOption(ctx, options, 'experimental')
    const detection = experimental && propertyNode(experimental.object, 'componentDetection')
    if (!experimental || !detection || ctx.removed.has(detection)) continue
    if (propertyNode(options, 'componentDetection')) {
      removeNested(ctx, options, experimental, detection)
    } else if (remaining(ctx, experimental.object).length === 1) {
      replaceProperty(ctx, experimental.property, `componentDetection: ${sourceAt(ctx, detection.value, '')}`)
    } else {
      insertBefore(ctx, options, experimental.property, [`componentDetection: ${sourceAt(ctx, detection.value, '')}`])
      removeNested(ctx, options, experimental, detection)
      report(ctx, SECTION, experimental.property.start, '`experimental` is removed')
    }
    record(ctx, SECTION)
  }
}

export default {
  section: SECTION,
  moves: true,
  run
} satisfies Migration
