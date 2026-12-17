import type { Context } from '../ast'
import { properties, record, report } from '../ast'
import type { Migration } from '..'
import type { Attribute } from '../components'
import { attributesOf, moveIntoObject, removeAttribute, valueSource, walkComponents } from '../components'
import { removeProperty } from '../config'

const SECTION = 'popups'

/** The v4 components that rendered a popup, by what they take. */
const PORTAL = ['Popover', 'Tooltip', 'Modal', 'Slideover', 'Drawer', 'DropdownMenu', 'ContextMenu', 'Select', 'SelectMenu', 'InputMenu', 'Toaster']
const CONTENT = ['Popover', 'Tooltip', 'Modal', 'Slideover', 'Drawer', 'DropdownMenu', 'ContextMenu', 'Select', 'SelectMenu', 'InputMenu', 'NavigationMenu']
const MOUNTED = ['Popover', 'Modal', 'Slideover', 'Drawer', 'DropdownMenu', 'ContextMenu', 'SelectMenu', 'InputMenu', 'NavigationMenu']
const MENUS = ['Header', 'Sidebar', 'DashboardSidebar']

/** `content` options UI SDK has no equivalent for. */
const REMOVED = ['avoidCollisions', 'collisionBoundary', 'sticky', 'hideWhenDetached', 'positionStrategy', 'updatePositionStrategy', 'prioritizePosition']
const EMITS = ['onInteractOutside', 'onEscapeKeyDown', 'onOpenAutoFocus', 'onCloseAutoFocus', 'onPointerDownOutside', 'onFocusOutside']

/** `keepMounted`, the opposite of `unmount-on-hide`: undefined when it is the new default. */
function keepMounted(ctx: Context, attribute: Attribute): string | null | undefined {
  if (attribute.kind === 'static') return attribute.value ? null : undefined
  const expression = attribute.expression
  if (expression?.type === 'BooleanLiteral') return expression.value ? undefined : 'true'
  const source = valueSource(ctx, attribute)
  if (!source) return null
  return /^[\w$.?]+$/.test(source) ? `!${source}` : `!(${source})`
}

/**
 * Popups render in the top layer: `portal` goes, `reference` is `content.anchor`, `unmount-on-hide` is `content.keepMounted`,
 * and the Reka UI `content` options and emits go.
 */
function run(ctx: Context) {
  walkComponents(ctx, (element, component) => {
    const label = `${ctx.prefix}${component}`
    const attributes = attributesOf(element).filter(attribute => attribute.kind !== 'on')
    const moved: { attribute: Attribute, key: string, value: string }[] = []

    for (const attribute of attributes) {
      if (attribute.name === 'portal' && PORTAL.includes(component)) {
        const value = attribute.kind === 'static' ? attribute.value?.value : undefined
        if (attribute.kind === 'static' && value && value !== 'true' && value !== 'false') {
          report(ctx, SECTION, attribute.prop.loc.start.offset, `\`portal\` on ${label} is removed: to render it into \`${value}\`, pass that element to \`container\``)
        } else if (attribute.kind === 'bind' && attribute.expression?.type !== 'BooleanLiteral') {
          report(ctx, SECTION, attribute.prop.loc.start.offset, `\`portal\` on ${label} is removed: popups render in the top layer, pass an element to \`container\` to move one`)
        }
        removeAttribute(ctx, attribute)
        record(ctx, SECTION)
      } else if (attribute.name === 'reference' && (component === 'Popover' || component === 'Tooltip')) {
        const value = valueSource(ctx, attribute)
        if (value) moved.push({ attribute, key: 'anchor', value })
      } else if (attribute.name === 'unmountOnHide' && MOUNTED.includes(component)) {
        const value = keepMounted(ctx, attribute)
        if (value === null) {
          report(ctx, SECTION, attribute.prop.loc.start.offset, `\`unmount-on-hide\` on ${label} is now \`content.keepMounted\`, with the opposite value`)
        } else if (value === undefined) {
          removeAttribute(ctx, attribute)
          record(ctx, SECTION)
        } else {
          moved.push({ attribute, key: 'keepMounted', value })
        }
      } else if (attribute.name === 'unmountOnHide' && MENUS.includes(component)) {
        report(ctx, SECTION, attribute.prop.loc.start.offset, `\`unmount-on-hide\` on ${label} is removed: pass \`content: { keepMounted }\` through \`menu\`, with the opposite value`)
      } else if (attribute.name === 'arrow' && CONTENT.includes(component) && attribute.expression?.type === 'ObjectExpression') {
        // A boolean now: its options go
        ctx.s.overwrite(attribute.prop.loc.start.offset, attribute.prop.loc.end.offset, 'arrow')
        record(ctx, SECTION)
      } else if (attribute.name === 'content' && CONTENT.includes(component) && attribute.expression?.type === 'ObjectExpression') {
        for (const [key, property] of properties(attribute.expression)) {
          if (REMOVED.includes(key)) {
            removeProperty(ctx, attribute.expression, property)
            record(ctx, SECTION)
          } else if (EMITS.includes(key)) {
            report(ctx, SECTION, property.start, `\`content.${key}\` on ${label} is removed: use \`@open-change\`, whose \`details.reason\` says why and \`details.cancel()\` keeps it open, or \`content.initialFocus\` and \`content.finalFocus\``)
          }
        }
      }
    }

    if (!moved.length) return
    if (moveIntoObject(ctx, element, 'content', moved)) {
      record(ctx, SECTION, moved.length)
    } else {
      report(ctx, SECTION, moved[0]!.attribute.prop.loc.start.offset, `\`${moved.map(({ attribute }) => attribute.name).join('` and `')}\` on ${label} move into \`content\`: ${moved.map(({ key }) => `\`${key}\``).join(' and ')}`)
    }
  })
}

export default {
  section: SECTION,
  run
} satisfies Migration
