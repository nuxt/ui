import { camelCase, pascalCase } from 'scule'
import type { Context, Node } from '../ast'
import { configObjects, isObject, keyName, properties, property, record, report } from '../ast'
import type { Migration } from '..'
import { appendProperties, objectOption, propertyNode, removeProperty, sourceAt } from '../config'
import { ROOT_COMPONENTS } from './root-slot'
import { BOX } from './fields'

const SECTION = 'theme-shape'

/** Single-element components whose top-level `base` moves under `slots`. */
const SINGLE = ['BlogPosts', 'ChatShimmer', 'Container', 'DashboardGroup', 'DashboardResizeHandle', 'DashboardSidebarCollapse', 'DashboardSidebarToggle', 'FieldGroup', 'Form', 'Kbd', 'Link', 'Main', 'PageBody', 'PageColumns', 'PageGrid', 'PageList', 'PricingPlans', 'Skeleton']
/** Components whose v4 `base` is `root` now: a plain class still styles the box. */
const BASE_TO_ROOT = ['InputTags', 'InputDate', 'InputTime', 'EditorToolbar']
/** Fields whose v4 `base`, the box, is the native element now. */
const BOX_FIELDS = ['Input', 'Textarea', 'InputNumber', 'InputMenu']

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

/** A plain class in `variants` or a `compoundVariants` `class` names its slot. `notice` is reported on each. */
function nameSlots(ctx: Context, config: Node, slot: string, notice?: string) {
  for (const [, variant] of properties(property(config, 'variants'))) {
    for (const [, value] of properties(variant.value)) {
      if (isClass(value.value)) {
        wrap(ctx, value.value, slot)
        record(ctx, SECTION)
        if (notice) report(ctx, 'fields', value.value.start, notice)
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
    if (notice) report(ctx, 'fields', name.value.start, notice)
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
      const slot = ROOT_COMPONENTS.includes(component) || BASE_TO_ROOT.includes(component) ? 'root' : 'base'
      if (SINGLE.includes(component)) moveBase(ctx, config, slot)
      nameSlots(ctx, config, slot, BOX_FIELDS.includes(component) ? `A plain class on ${ctx.prefix}${component} styled \`base\`: ${BOX}` : undefined)
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
