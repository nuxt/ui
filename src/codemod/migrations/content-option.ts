import type { Context } from '../ast'
import { record } from '../ast'
import type { Migration } from '..'
import { moduleOptions, propertyNode, removeProperty } from '../config'

const SECTION = 'content-option'

/** `content` is removed: PageToc, PageSurround and NavigationAccordion are always registered. */
function run(ctx: Context) {
  for (const { object: options, vite } of moduleOptions(ctx)) {
    const content = !vite && propertyNode(options, 'content')
    if (!content || ctx.removed.has(content)) continue
    removeProperty(ctx, options, content)
    record(ctx, SECTION)
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
