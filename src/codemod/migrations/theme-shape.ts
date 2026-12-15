import { camelCase, pascalCase } from 'scule'
import type { Context, Node } from '../ast'
import { configObjects, isObject, keyName, properties, property, record } from '../ast'
import type { Migration } from '..'
import { appendProperties, objectOption, propertyNode, removeProperty, sourceAt } from '../config'
import { ROOT_COMPONENTS } from './root-slot'

const SECTION = 'theme-shape'

/** Single-element components whose top-level `base` moves under `slots`. */
const SINGLE = ['BlogPosts', 'ChatShimmer', 'Container', 'DashboardGroup', 'DashboardResizeHandle', 'DashboardSidebarCollapse', 'DashboardSidebarToggle', 'FieldGroup', 'Form', 'Kbd', 'Link', 'Main', 'PageBody', 'PageColumns', 'PageGrid', 'PageList', 'PricingPlans', 'Skeleton']
const PROSE = ['a', 'accordion-item', 'badge', 'blockquote', 'card-group', 'code', 'em', 'field-group', 'hr', 'icon', 'kbd', 'li', 'ol', 'p', 'steps', 'strong', 'tabs-item', 'tbody', 'td', 'th', 'thead', 'tr', 'ul'].map(name => camelCase(name))

function isClass(node: Node): boolean {
  return node?.type === 'StringLiteral' || node?.type === 'TemplateLiteral' || node?.type === 'ArrayExpression'
}

/** `{ base: '...' }` becomes `{ slots: { <slot>: '...' } }`. */
function moveBase(ctx: Context, config: Node, slot: string) {
  const base = propertyNode(config, 'base')
  if (!base || !isClass(base.value)) return
  const slots = objectOption(ctx, config, 'slots')
  const value = sourceAt(ctx, base.value, '')
  if (slots) {
    if (propertyNode(slots.object, slot)) return
    appendProperties(ctx, slots.object, [`${slot}: ${value}`])
    removeProperty(ctx, config, base)
  } else {
    // Around the value, which earlier migrations may have edited
    ctx.s.overwrite(base.key.start, base.key.end, `slots: { ${slot}`)
    ctx.s.appendLeft(base.value.end, ' }')
  }
  record(ctx, SECTION)
}

/** `'...'` becomes `{ <slot>: '...' }`, around the value, which earlier migrations may have edited. */
function wrap(ctx: Context, value: Node, slot: string) {
  ctx.s.prependRight(value.start, `{ ${slot}: `)
  ctx.s.appendLeft(value.end, ' }')
}

/** A plain class in `variants` or a `compoundVariants` `class` names its slot. */
function nameSlots(ctx: Context, config: Node, slot: string) {
  for (const [, variant] of properties(property(config, 'variants'))) {
    for (const [, value] of properties(variant.value)) {
      if (isClass(value.value)) {
        wrap(ctx, value.value, slot)
        record(ctx, SECTION)
      }
    }
  }
  const compounds = property(config, 'compoundVariants')
  for (const compound of compounds?.type === 'ArrayExpression' ? compounds.elements : []) {
    const name = propertyNode(compound, 'class') ?? propertyNode(compound, 'className')
    if (!name || !isClass(name.value)) continue
    if (keyName(name) === 'className') ctx.s.overwrite(name.key.start, name.key.end, 'class')
    wrap(ctx, name.value, slot)
    record(ctx, SECTION)
  }
}

/** Every component declares `slots`: top-level `base`, plain variant classes and `class` strings name their slot. */
function run(ctx: Context) {
  for (const ui of configObjects(ctx)) {
    for (const [key, entry] of properties(ui)) {
      const config = entry.value
      if (!isObject(config)) continue
      if (key === 'prose') {
        for (const [name, prose] of properties(config)) {
          if (!isObject(prose.value)) continue
          if (PROSE.includes(name)) moveBase(ctx, prose.value, 'base')
          nameSlots(ctx, prose.value, 'base')
        }
        continue
      }
      const component = pascalCase(key)
      const slot = ROOT_COMPONENTS.includes(component) ? 'root' : 'base'
      if (SINGLE.includes(component)) moveBase(ctx, config, slot)
      nameSlots(ctx, config, slot)
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
