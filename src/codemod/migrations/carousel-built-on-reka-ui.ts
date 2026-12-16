import type { Context } from '../ast'
import { properties, record, report, walk } from '../ast'
import type { Migration } from '..'
import type { PropRule } from '../components'
import { attributesOf, localeMessages, migrateComponents, walkComponents } from '../components'
import { propertyNode, removeProperty } from '../config'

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

  // `playOnInit: false` is `:default-playing="false"`
  walkComponents(ctx, (element, component) => {
    if (component !== 'Carousel') return
    const attributes = attributesOf(element)
    // `default-value` only sets the first snap
    const start = attributes.find(attribute => attribute.name === 'startIndex' && attribute.kind === 'bind')
    if (start && start.expression?.type !== 'NumericLiteral') {
      report(ctx, SECTION, start.prop.loc.start.offset, `\`start-index\` on ${ctx.prefix}${component} is now \`default-value\`, which only sets the first snap: use \`v-model\` or \`scrollTo\` if this value changes after mount`)
    }
    // The `auto-height` height is on `viewport` now
    const ui = attributes.find(attribute => attribute.name === 'ui' && attribute.kind === 'bind')
    const container = ui?.expression?.type === 'ObjectExpression' ? propertyNode(ui.expression, 'container') : undefined
    if (container && attributes.some(attribute => attribute.name === 'autoHeight')) {
      report(ctx, SECTION, container.start, `With \`auto-height\` on ${ctx.prefix}${component}, the height is on \`viewport\` now: move its transition classes from \`container\` to \`viewport\``)
    }
    const autoplay = attributes.find(attribute => attribute.name === 'autoplay' && attribute.kind === 'bind')
    const option = autoplay?.expression?.type === 'ObjectExpression' ? propertyNode(autoplay.expression, 'playOnInit') : undefined
    if (!autoplay || !option) return
    if (option.value.type !== 'BooleanLiteral' || attributes.some(attribute => attribute.name === 'defaultPlaying')) {
      report(ctx, SECTION, option.start, `\`playOnInit\` on ${ctx.prefix}${component} is removed, set \`default-playing\` to \`false\` where it was false`)
      return
    }
    const playing = option.value.value ? '' : ' :default-playing="false"'
    if (properties(autoplay.expression).length === 1 && autoplay.expression.properties.length === 1) {
      ctx.s.overwrite(autoplay.prop.loc.start.offset, autoplay.prop.loc.end.offset, `autoplay${playing}`)
    } else {
      removeProperty(ctx, autoplay.expression, option)
      if (playing) ctx.s.appendLeft(autoplay.prop.loc.end.offset, playing)
    }
    record(ctx, SECTION)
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
