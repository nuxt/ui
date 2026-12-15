import type { Context } from '../ast'
import { report, walk } from '../ast'
import type { Migration } from '..'
import type { PropRule } from '../components'
import { localeMessages, migrateComponents } from '../components'
import { propertyNode } from '../config'

const SECTION = 'carousel-built-on-reka-ui'

const REMOVED = ['active', 'breakpoints', 'dragThreshold', 'duration', 'watchResize', 'watchSlides', 'watchFocus']

/** Carousel props and events that changed with Reka UI, and the Embla API it no longer exposes. */
function run(ctx: Context) {
  migrateComponents(ctx, SECTION, {
    Carousel: {
      props: {
        startIndex: { to: 'defaultValue' },
        watchDrag: { to: 'draggable' },
        classNames: { remove: true, report: 'slides get `data-active` and `data-in-view` instead of `is-snapped` and `is-in-view`. Update the selectors.' },
        autoScroll: { report: '`speed` is now in pixels per second, `2` is about `120`.' },
        ...Object.fromEntries(REMOVED.map(name => [name, { remove: true } satisfies PropRule]))
      },
      events: { select: { to: 'update:modelValue' } }
    }
  })

  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if ((node.type === 'MemberExpression' || node.type === 'OptionalMemberExpression') && !node.computed && ['emblaApi', 'emblaRef'].includes(node.property.name)) {
        report(ctx, SECTION, node.property.start, `\`${node.property.name}\` is removed, use the Carousel's \`scrollPrev\`, \`scrollNext\`, \`scrollTo\`, \`play\` or \`stop\``)
      }
    })
  }
  for (const messages of localeMessages(ctx)) {
    const goto = propertyNode(propertyNode(messages, 'carousel')?.value, 'goto')
    if (goto) {
      report(ctx, SECTION, goto.start, '`carousel.goto` is removed, add `carousel.slideLabel`, like `\'{slide} of {total}\'`')
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
