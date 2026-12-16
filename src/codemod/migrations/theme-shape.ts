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

/** Whether `target` sits in a function or a block of `root`, where a name can be bound again. */
function inScope(root: Node, target: Node): boolean {
  let found = false
  const visit = (node: Node, scoped: boolean) => {
    if (found || !node || typeof node !== 'object') return
    if (Array.isArray(node)) return node.forEach(child => visit(child, scoped))
    if (typeof node.type !== 'string') return
    if (node === target) {
      found = scoped
      return
    }
    const inner = scoped || /Function|ObjectMethod|ClassMethod|BlockStatement|CatchClause|For(?:In|Of)?Statement/.test(node.type)
    for (const key of Object.keys(node)) {
      if (!['loc', 'start', 'end', 'extra', 'leadingComments', 'trailingComments', 'innerComments'].includes(key)) visit(node[key], inner)
    }
  }
  visit(root, false)
  return found
}

/** A top-level `const` of the file that holds a class string: `const ring = '...'`, used as `class: ring` outside any function or block. */
function constClass(ctx: Context, node: Node): boolean | undefined {
  if (node?.type !== 'Identifier') return
  if (ctx.scripts.some(script => inScope(script, node))) return false
  for (const script of ctx.scripts) {
    for (const statement of script.body ?? []) {
      const declaration = statement.type === 'ExportNamedDeclaration' ? statement.declaration : statement
      if (declaration?.type !== 'VariableDeclaration') continue
      for (const declarator of declaration.declarations) {
        if (declarator.id?.type === 'Identifier' && declarator.id.name === node.name) return declaration.kind === 'const' && isClass(declarator.init) && declarator.init.type !== 'ArrayExpression'
      }
    }
  }
  return false
}

/** A class to wrap: a literal, or a `const` holding one. A name it can't read is reported. */
function wrappable(ctx: Context, node: Node, slot: string): boolean {
  if (isClass(node)) return true
  if (!node || node.type === 'ObjectExpression' || node.type === 'NullLiteral') return false
  if (constClass(ctx, node)) return true
  const source = ctx.code.slice(node.start, node.end)
  report(ctx, SECTION, node.start, `If \`${source}\` holds a class string, it now names its slot: \`{ ${slot}: ${source} }\``)
  return false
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
      if (wrappable(ctx, value.value, slot)) {
        wrap(ctx, value.value, slot)
        record(ctx, SECTION)
        if (notice) report(ctx, 'fields', value.value.start, notice)
      }
    }
  }
  const compounds = property(config, 'compoundVariants')
  for (const compound of compounds?.type === 'ArrayExpression' ? compounds.elements : []) {
    const name = propertyNode(compound, 'class') ?? propertyNode(compound, 'className')
    if (!name || !wrappable(ctx, name.value, slot)) continue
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
