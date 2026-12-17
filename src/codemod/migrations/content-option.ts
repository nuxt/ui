import type { Context } from '../ast'
import { record, report } from '../ast'
import type { Migration } from '..'
import { booleanOf, moduleOptions, propertyNode, removeProperty } from '../config'

const SECTION = 'content-option'

/** `content` is removed: PageToc, PageSurround and NavigationAccordion are always registered. It still forced prose, which `prose` does now. */
function run(ctx: Context) {
  for (const { object: options, vite } of moduleOptions(ctx)) {
    const content = !vite && propertyNode(options, 'content')
    if (!content || ctx.removed.has(content)) continue
    // `prose` or the `mdc` that becomes it already decides
    const prose = propertyNode(options, 'prose') ?? propertyNode(options, 'mdc')
    if (prose || booleanOf(content.value) === false) {
      if (prose && booleanOf(prose.value) === false && booleanOf(content.value) !== false) {
        report(ctx, SECTION, content.start, '`content` is removed: it also turned prose components on, set `prose: true` if you render them')
      }
      removeProperty(ctx, options, content)
    } else if (content.shorthand) {
      ctx.s.appendLeft(content.key.start, 'prose: ')
    } else {
      ctx.s.overwrite(content.key.start, content.key.end, 'prose')
    }
    record(ctx, SECTION)
  }
}

export default {
  section: SECTION,
  moves: true,
  run
} satisfies Migration
