import { kebabCase } from 'scule'
import type { Context, ElementNode } from '../ast'
import { isObject, properties, record, report } from '../ast'
import type { Migration } from '..'
import { attributesOf, markDedent, valueSource, walkComponents } from '../components'

const SECTION = 'app-component'

const POSITION: Record<string, string> = { 'top-left': 'top-start', 'top-right': 'top-end', 'bottom-left': 'bottom-start', 'bottom-right': 'bottom-end' }

/** What becomes of the other `<UApp>` props. */
const MESSAGES: Record<string, (value: string) => string> = {
  locale: value => `call \`provideLocale(${value})\` in the script of this file`,
  dir: value => `call \`provideLocale(undefined, { dir: ${value} })\` in the script of this file`,
  tooltip: () => 'tooltips need no provider, set their defaults with `<UTheme :props="{ tooltip: { … } }">`',
  nonce: () => 'pass the nonce in a `<meta property="csp-nonce">` tag, see the guide'
}

/** The `<UToaster>` that replaces a `toaster` prop, `''` for `:toaster="null"`. */
function toaster(ctx: Context, element: ElementNode): string {
  const attribute = attributesOf(element).find(attribute => attribute.name === 'toaster' && attribute.kind !== 'on')
  const expression = attribute?.expression
  if (!attribute) return `<${ctx.prefix}Toaster />`
  if (expression?.type === 'NullLiteral') return ''
  if (!isObject(expression) || expression.properties.length !== properties(expression).length) {
    const value = attribute.kind === 'bind' ? valueSource(ctx, attribute) : undefined
    return value ? `<${ctx.prefix}Toaster v-bind="${value}" />` : `<${ctx.prefix}Toaster />`
  }
  const props = properties(expression).map(([key, property]) => {
    const value = property.value
    const name = kebabCase(key)
    if (value.type === 'StringLiteral') return `${name}="${POSITION[value.value] ?? value.value}"`
    if (value.type === 'BooleanLiteral' && value.value) return name
    return `:${name}="${ctx.code.slice(value.start, value.end)}"`
  })
  return `<${ctx.prefix}Toaster${props.map(prop => ` ${prop}`).join('')} />`
}

/** Removes a wrapper, keeping its children one level up, and writes `after` in place of its closing tag. */
function unwrap(ctx: Context, element: ElementNode, after: string) {
  const { start, end } = element.loc
  const lineStart = ctx.code.lastIndexOf('\n', start.offset - 1) + 1
  const indent = /^[ \t]*$/.test(ctx.code.slice(lineStart, start.offset)) ? ctx.code.slice(lineStart, start.offset) : ''
  const children = element.children.filter(child => !(child.type === 2 && !child.content.trim()))
  if (!children.length) {
    ctx.s.overwrite(start.offset, end.offset, after)
    return
  }
  const first = children[0]!.loc.start.offset
  const last = children[children.length - 1]!.loc.end.offset
  ctx.s.remove(start.offset, first)
  // One level up: the indent of the children, less the wrapper's
  const childStart = ctx.code.lastIndexOf('\n', first - 1) + 1
  const step = Math.max(0, first - childStart - indent.length)
  markDedent(ctx, first, last, step)
  for (let index = ctx.code.indexOf('\n', first); index !== -1 && index < last; index = ctx.code.indexOf('\n', index + 1)) {
    const line = ctx.code.slice(index + 1, index + 1 + step)
    if (step && /^[ \t]+$/.test(line)) ctx.s.remove(index + 1, index + 1 + step)
  }
  ctx.s.overwrite(last, end.offset, after ? `\n${indent}${after}` : '')
}

/** `<UApp>` and `<UOverlayProvider>` are removed: their children move up, `toaster` becomes a `<UToaster>`, the other props are reported. */
function run(ctx: Context) {
  walkComponents(ctx, (element, component) => {
    if (component === 'OverlayProvider') {
      unwrap(ctx, element, '')
      record(ctx, SECTION)
      return
    }
    if (component !== 'App') return
    for (const attribute of attributesOf(element)) {
      if (['toaster', 'portal', 'scrollBody'].includes(attribute.name) && attribute.kind !== 'on') continue
      const message = MESSAGES[attribute.name]
      const value = valueSource(ctx, attribute) ?? attribute.name
      report(ctx, SECTION, attribute.prop.loc.start.offset, `\`${attribute.name}\` on ${ctx.prefix}App: ${ctx.prefix}App is removed, ${message ? message(value) : 'move this attribute to an element of your own'}`)
    }
    unwrap(ctx, element, toaster(ctx, element))
    record(ctx, SECTION)
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
