import type { Context, Node } from '../ast'
import { camelCase } from 'scule'
import { properties, record, report, walk } from '../ast'
import type { Migration } from '..'
import type { Attribute, PropRule } from '../components'
import { attributesOf, localeMessages, removeAttribute, migrateComponents, migrateExposed, sameCase, walkComponents } from '../components'
import { propertyNode } from '../config'

const SECTION = 'carousel'

const REMOVED = ['fade', 'autoScroll', 'wheelGestures', 'active', 'breakpoints', 'containScroll', 'dragThreshold', 'duration', 'inViewThreshold', 'watchResize', 'watchSlides', 'watchFocus']

const PAGE = 'page'

/**
 * `@select` is `@update:page`, which gives the page from 1, not the slide index from 0:
 * `i => current = i` gives `page => current = page - 1`, `current = $event` gives `current = $event - 1`.
 */
function selectHandler(ctx: Context, attribute: Attribute, label: string) {
  ctx.s.overwrite(attribute.range[0], attribute.range[1], 'update:page')
  record(ctx, SECTION)
  const expression = attribute.expression
  const unsure = () => report(ctx, SECTION, attribute.prop.loc.start.offset, `\`@select\` on ${label} is now \`@update:page\`, which passes the page counted from 1, not the slide index from 0: subtract 1 in this handler`)
  if (expression?.type === 'ArrowFunctionExpression' || expression?.type === 'FunctionExpression') {
    if (!expression.params.length) return
    const param = expression.params[0]
    if (expression.params.length > 1 || param.type !== 'Identifier' || new RegExp(`\\b${PAGE}\\b`).test(ctx.code.slice(expression.body.start, expression.body.end))) return unsure()
    const references: { node: Node, parent: Node }[] = []
    let shadowed = false
    walk(expression.body, (node, parent) => {
      if (node.type !== 'Identifier' || node.name !== param.name) return
      if (parent?.type === 'MemberExpression' && parent.property === node && !parent.computed) return
      if (parent?.type === 'ObjectProperty' && parent.key === node && !parent.computed && !parent.shorthand) return
      if (parent?.type === 'ObjectProperty' && parent.shorthand) shadowed = true
      if (/Function/.test(parent?.type) && parent.params?.includes(node)) shadowed = true
      if (parent?.type === 'VariableDeclarator' && parent.id === node) shadowed = true
      if (parent?.type === 'AssignmentExpression' && parent.left === node) shadowed = true
      references.push({ node, parent })
    })
    if (shadowed) return unsure()
    ctx.s.overwrite(param.start, param.end, PAGE)
    for (const { node, parent } of references) {
      const bare = (parent?.type === 'AssignmentExpression' && parent.right === node) || (parent?.type === 'CallExpression' && parent.arguments.includes(node)) || parent?.type === 'ArrayExpression' || (parent?.type === 'ObjectProperty' && parent.value === node) || (parent?.type === 'ArrowFunctionExpression' && parent.body === node)
      ctx.s.overwrite(node.start, node.end, bare ? `${PAGE} - 1` : `(${PAGE} - 1)`)
    }
    return
  }
  // An inline statement: `current = $event`
  if (expression?.type === 'AssignmentExpression' && expression.right.type === 'Identifier' && expression.right.name === '$event') {
    ctx.s.overwrite(expression.right.start, expression.right.end, '$event - 1')
    return
  }
  unsure()
}

/** Carousel is built on UI SDK's: pages counted from 1, autoplay as `default-playing`, no Embla. */
function run(ctx: Context) {
  const skip = new Set<any>()
  walkComponents(ctx, (element, component) => {
    if (component !== 'Carousel') return
    const label = `${ctx.prefix}${component}`
    for (const attribute of attributesOf(element)) {
      if (attribute.kind === 'on') {
        if (attribute.name === 'select') selectHandler(ctx, attribute, label)
        continue
      }
      // Pages count from 1
      if (attribute.name === 'startIndex') {
        skip.add(attribute.prop)
        const written = ctx.code.slice(...attribute.range)
        ctx.s.overwrite(attribute.range[0], attribute.range[1], sameCase(written, 'defaultPage'))
        const expression = attribute.expression
        if (attribute.kind === 'static') {
          const value = Number(attribute.value?.value)
          if (Number.isInteger(value)) ctx.s.overwrite(attribute.prop.loc.start.offset, attribute.prop.loc.end.offset, `:${sameCase(written, 'defaultPage')}="${value + 1}"`)
          else report(ctx, SECTION, attribute.prop.loc.start.offset, `\`start-index\` on ${label} is now \`default-page\`, counted from 1`)
        } else if (expression?.type === 'NumericLiteral') {
          ctx.s.overwrite(expression.start, expression.end, String(expression.value + 1))
        } else if (expression) {
          const source = ctx.code.slice(expression.start, expression.end)
          ctx.s.overwrite(expression.start, expression.end, /^[\w$.?]+$/.test(source) ? `${source} + 1` : `(${source}) + 1`)
        } else if (!(attribute.prop as any).exp) {
          // `:start-index` reads `startIndex`
          ctx.s.appendLeft(attribute.prop.loc.end.offset, `="${camelCase(written)} + 1"`)
        } else {
          report(ctx, SECTION, attribute.prop.loc.start.offset, `\`start-index\` on ${label} is now \`default-page\`, counted from 1: add 1 to this value`)
        }
        record(ctx, SECTION)
      }
      // `autoplay` and `{ delay }` are `default-playing` and `interval`
      if (attribute.name === 'autoplay') {
        skip.add(attribute.prop)
        const playing = sameCase(ctx.code.slice(...attribute.range), 'defaultPlaying')
        const object = attribute.expression?.type === 'ObjectExpression' ? attribute.expression : undefined
        const delay = object && propertyNode(object, 'delay')
        if (attribute.kind === 'static' || attribute.expression?.type === 'BooleanLiteral' || (object && properties(object).length === object.properties.length)) {
          const enabled = attribute.expression?.type === 'BooleanLiteral' ? attribute.expression.value : true
          // `playOnInit: false` waits for `v-model:playing`
          const initial = object && propertyNode(object, 'playOnInit')
          const on = enabled && !(initial?.value.type === 'BooleanLiteral' && !initial.value.value)
          const interval = delay ? ` :${sameCase(ctx.code.slice(...attribute.range), 'interval')}="${ctx.code.slice(delay.value.start, delay.value.end)}"` : ''
          const text = enabled ? `${on ? playing : ''}${interval}`.trim() : ''
          if (text) ctx.s.overwrite(attribute.prop.loc.start.offset, attribute.prop.loc.end.offset, text)
          else removeAttribute(ctx, attribute)
          record(ctx, SECTION)
          const dropped = properties(object).filter(([key]) => key !== 'delay' && key !== 'playOnInit')
          if (dropped.length) report(ctx, SECTION, attribute.prop.loc.start.offset, `\`autoplay\` on ${label}: ${dropped.map(([key]) => `\`${key}\``).join(', ')} removed, the rotation pauses on hover and stops on focus or a page change`)
        } else {
          report(ctx, SECTION, attribute.prop.loc.start.offset, `\`autoplay\` on ${label} is now \`default-playing\`, with its delay in \`interval\``)
        }
      }
    }
  })

  migrateComponents(ctx, SECTION, {
    Carousel: {
      props: {
        slidesToScroll: { to: 'slidesPerPage' },
        watchDrag: { to: 'drag' },
        classNames: { remove: true, report: 'the default slot gets `active` and `inView` instead of the `is-snapped` and `is-in-view` classes, update the selectors' },
        ...Object.fromEntries(REMOVED.map(name => [name, { remove: true } satisfies PropRule]))
      },
      slots: { container: 'content', prev: 'previous', dots: 'indicatorGroup', dot: 'indicator' }
    }
  }, skip)

  migrateExposed(ctx, SECTION, ['Carousel'], {
    emblaApi: { report: 'Embla is removed: page the carousel with the exposed `controller`, like `controller.setPage(3)`' },
    emblaRef: { report: 'Embla is removed: page the carousel with the exposed `controller`' }
  })
  for (const messages of localeMessages(ctx)) {
    const goto = propertyNode(propertyNode(messages, 'carousel')?.value, 'goto')
    if (goto) report(ctx, SECTION, goto.start, '`carousel.goto` is removed, `carousel.slideLabel` labels slides `1 of 6`')
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
