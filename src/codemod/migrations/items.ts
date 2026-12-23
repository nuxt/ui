import type { Context, ElementNode, Node } from '../ast'
import { isObject, isString, keyName, record, report, setString, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, dedented, walkComponents } from '../components'
import { propertyNode, removeProperty } from '../config'
import { isAutocomplete } from './renamed-components'

const SECTION = 'items'

type Kind = 'list' | 'navigation' | 'toolbar' | 'menu' | 'command'

/** The components whose `items` changed shape, and the props that hold them. */
const LISTS: Record<string, { prop: string, kind: Kind }> = {
  Select: { prop: 'items', kind: 'list' },
  SelectMenu: { prop: 'items', kind: 'list' },
  InputMenu: { prop: 'items', kind: 'list' },
  Listbox: { prop: 'items', kind: 'list' },
  NavigationMenu: { prop: 'items', kind: 'navigation' },
  EditorToolbar: { prop: 'items', kind: 'toolbar' },
  EditorSuggestionMenu: { prop: 'items', kind: 'list' },
  EditorMentionMenu: { prop: 'items', kind: 'list' },
  DropdownMenu: { prop: 'items', kind: 'menu' },
  ContextMenu: { prop: 'items', kind: 'menu' },
  CommandPalette: { prop: 'groups', kind: 'command' }
}

/** The v4 item types, by the shape their arrays take. */
const TYPES: Record<string, Kind> = {
  SelectItem: 'list',
  SelectMenuItem: 'list',
  InputMenuItem: 'list',
  ListboxItem: 'list',
  NavigationMenuItem: 'navigation',
  EditorToolbarItem: 'toolbar',
  EditorSuggestionMenuItem: 'list',
  EditorMentionMenuItem: 'list',
  DropdownMenuItem: 'menu',
  ContextMenuItem: 'menu',
  CommandPaletteGroup: 'command'
}

/** `['meta', 'c']` gives `'mod+c'`, undefined when a key isn't written. */
function shortcut(node: Node): string | undefined {
  if (node?.type !== 'ArrayExpression' || !node.elements.length || !node.elements.every(isString)) return
  return node.elements.map((element: Node) => element.value === 'meta' ? 'mod' : element.value).join('+')
}

/** Menu and Command items: `kbds` is `shortcut`, `children` a submenu or a page. */
function migrateItem(ctx: Context, item: Node, kind: Kind) {
  if (!isObject(item) || kind === 'list') return
  if (kind === 'toolbar') {
    // A dropdown: its rows take the Menu shape, its Menu props go under `menu`
    const rows = propertyNode(item, 'items')?.value
    if (rows?.type !== 'ArrayExpression') return
    migrateArray(ctx, rows, 'menu')
    const props = MENU_PROPS.map(key => propertyNode(item, key)).filter(Boolean).sort((a: Node, b: Node) => a.start - b.start)
    if (props.length && !propertyNode(item, 'menu')) {
      ctx.s.prependRight(props[0].start, 'menu: { ')
      ctx.s.appendLeft(props[0].end, ' }')
      record(ctx, SECTION)
      for (const extra of props.slice(1)) report(ctx, SECTION, extra.start, `\`${keyName(extra)}\` of a dropdown item goes under \`menu\` now, with the other Menu props`)
    }
    return
  }
  if (kind === 'navigation') {
    // Item `defaultOpen` and `open` go, `type: 'trigger'` is reported: with `to`, the item is a link and a trigger beside it
    for (const key of ['defaultOpen', 'open']) {
      const property = propertyNode(item, key)
      if (property && !property.shorthand) {
        removeProperty(ctx, item, property)
        record(ctx, SECTION)
      }
    }
    const type = propertyNode(item, 'type')
    if (isString(type?.value) && type.value.value === 'trigger') report(ctx, SECTION, type.start, '`type: \'trigger\'` is removed: an item with `children` opens them, with `to` it is a link and a trigger beside it')
    const children = propertyNode(item, 'children')?.value
    if (children?.type === 'ArrayExpression') migrateArray(ctx, children, kind)
    return
  }
  const kbds = propertyNode(item, 'kbds')
  if (kbds) {
    const value = shortcut(kbds.value)
    if (value) {
      ctx.s.overwrite(kbds.start, kbds.end, `shortcut: '${value}'`)
      record(ctx, SECTION)
      // `kbds` only showed the keys
      if (kind === 'menu') report(ctx, SECTION, kbds.start, '`kbds` is `shortcut` now, which also runs the item while the menu is closed: in a repeated menu, like one per table row, the last one rendered runs, set `:item-shortcuts="false"` there')
    } else {
      report(ctx, SECTION, kbds.start, '`kbds` is `shortcut` now, a string like `\'mod+k\'`, which also runs the item')
    }
  }
  const checked = kind === 'menu' && propertyNode(item, 'onUpdateChecked')
  if (checked && !checked.computed) {
    ctx.s.overwrite(checked.key.start, checked.key.end, 'onCheckedChange')
    record(ctx, SECTION)
  }
  const type = propertyNode(item, 'type')?.value
  if (kind === 'menu' && isString(type) && type.value === 'checkbox') {
    const link = ['to', 'href'].map(key => propertyNode(item, key)).find(Boolean)
    if (link) report(ctx, SECTION, link.start, 'a checkbox item can\'t be a link: drop `type: \'checkbox\'` and `checked`, or the link')
    else if (!propertyNode(item, 'value')) report(ctx, SECTION, item.start, 'a checkbox item needs a `value`, and `onSelect` is `onCheckedChange`')
  }
  const children = propertyNode(item, 'children')
  if (children && !children.computed && !children.shorthand) {
    const lineStart = ctx.code.lastIndexOf('\n', children.start - 1) + 1
    const indent = ctx.code.slice(lineStart, children.start)
    const between = /^[ \t]+$/.test(indent) ? `,\n${dedented(ctx, children.start, indent)}` : ', '
    ctx.s.overwrite(children.key.start, children.key.end, kind === 'menu' ? `type: 'submenu'${between}items` : 'items')
    record(ctx, SECTION)
    if (children.value.type === 'ArrayExpression') migrateArray(ctx, children.value, kind)
  }
}

/** A Command group: `{ type: 'group', label, items }`, its `id` gone. */
function migrateGroup(ctx: Context, group: Node) {
  if (!isObject(group)) return
  const id = propertyNode(group, 'id')
  if (!propertyNode(group, 'type')) {
    // `id: 'links'` gives `type: 'group'`, in place
    if (id) ctx.s.overwrite(id.start, id.end, 'type: \'group\'')
    else if (group.properties[0]) ctx.s.appendLeft(group.properties[0].start, 'type: \'group\', ')
    record(ctx, SECTION)
  } else if (id) {
    removeProperty(ctx, group, id)
  }
  const items = propertyNode(group, 'items')?.value
  if (items?.type === 'ArrayExpression') {
    for (const item of items.elements) migrateItem(ctx, item, 'command')
  }
}

/** A `{ type: 'label' }` item: its label, the rest of its group taken in. */
function isLabel(node: Node) {
  let type = propertyNode(node, 'type')?.value
  if (type?.type === 'TSAsExpression') type = type.expression
  return isObject(node) && isString(type) && type.value === 'label'
}

/** The `type: 'label'` items a list migrated or reported, so the others are reported once. */
const seenLabels = new WeakMap<Context, Set<Node>>()
function seeLabel(ctx: Context, node: Node) {
  if (!seenLabels.has(ctx)) seenLabels.set(ctx, new Set())
  seenLabels.get(ctx)!.add(node)
}

/** One flat array: nested arrays are separated by `{ type: 'separator' }`, a leading `type: 'label'` becomes a group. */
function migrateArray(ctx: Context, array: Node, kind: Kind) {
  if (kind === 'command') {
    for (const group of array.elements) migrateGroup(ctx, group)
    return
  }
  const nested = array.elements.length && array.elements.every((element: Node) => element?.type === 'ArrayExpression')
  const groups: Node[][] = nested ? array.elements.map((element: Node) => element.elements) : [array.elements]

  if (nested) {
    if (groups.some(group => !group.length || group.some(item => !item))) {
      report(ctx, SECTION, array.start, 'lists take one flat array now: separate the groups with `{ type: \'separator\' }`')
      return
    }
    for (let index = 0; index < array.elements.length; index++) {
      const inner = array.elements[index]
      const first = inner.elements[0]
      const last = inner.elements[inner.elements.length - 1]
      ctx.s.remove(inner.start, first.start)
      ctx.s.remove(last.end, inner.end)
      const next = array.elements[index + 1]
      if (next) {
        const between = ctx.code.slice(inner.end, next.start)
        const space = between.slice(between.indexOf(',') + 1)
        ctx.s.overwrite(inner.end, next.start, `,${space}{ type: 'separator' },${space}`)
      }
    }
    record(ctx, SECTION)
  }

  for (const group of groups) {
    for (const item of group) migrateItem(ctx, item, kind)
    const label = group.findIndex(isLabel)
    if (label === -1) continue
    group.filter(isLabel).forEach(node => seeLabel(ctx, node))
    if (label !== 0 || group.length < 2 || !nested) {
      report(ctx, SECTION, group[label].start, '`type: \'label\'` is a group now: `{ type: \'group\', label, items }` holding the items it labels')
      continue
    }
    // `{ type: 'label', label }, a, b` gives `{ type: 'group', label, items: [a, b] }`
    const head = group[0]
    const typeValue = propertyNode(head, 'type').value
    setString(ctx, typeValue.type === 'TSAsExpression' ? typeValue.expression : typeValue, 'group')
    const lastProperty = head.properties[head.properties.length - 1]
    ctx.s.overwrite(lastProperty.end, group[1].start, ', items: [')
    ctx.s.appendLeft(group[group.length - 1].end, '] }')
    record(ctx, SECTION)
  }
}

/** The values a function body returns, nested functions left out. */
function returnsOf(body: Node): Node[] {
  const out: Node[] = []
  const visit = (node: Node) => {
    if (!node || typeof node.type !== 'string' || /Function/.test(node.type)) return
    if (node.type === 'ReturnStatement') {
      out.push(node.argument)
      return
    }
    for (const key of Object.keys(node)) {
      const value = node[key]
      if (Array.isArray(value)) value.forEach(visit)
      else if (value && typeof value.type === 'string') visit(value)
    }
  }
  body.body.forEach(visit)
  return out
}

function isNested(array: Node) {
  return array.elements.length > 0 && array.elements.every((element: Node) => element?.type === 'ArrayExpression')
}

/** Whether a variable is read by member, `links[0]` or `links.flat()`, anywhere in the file. */
function accessed(ctx: Context, name: string) {
  return new RegExp(`(?<![\\w$.])${name.replace(/\$/g, '\\$')}\\s*(?:\\?\\.|[[.])`).test(ctx.code)
}

/** The Menu props a v4 EditorToolbar dropdown item took beside its button props. */
const MENU_PROPS = ['content', 'arrow', 'modal', 'checkedIcon', 'loadingIcon', 'externalIcon', 'portal']

/** The array a declaration starts with: `[...]`, `ref([...])`, `computed(() => [...])`. */
export function initialArray(init: Node): Node | undefined {
  if (init?.type === 'ArrayExpression') return init
  if (init?.type === 'TSAsExpression' || init?.type === 'TSSatisfiesExpression') return initialArray(init.expression)
  // `mapEditorItems(editor, [...], handlers)`
  if (init?.type === 'CallExpression' && init.callee.type === 'Identifier' && init.callee.name === 'mapEditorItems') return init.arguments[1]?.type === 'ArrayExpression' ? init.arguments[1] : undefined
  if (init?.type === 'CallExpression' && init.callee.type === 'Identifier' && ['ref', 'shallowRef', 'reactive', 'computed'].includes(init.callee.name)) {
    const argument = init.arguments[0]
    if (argument?.type === 'ArrowFunctionExpression') return initialArray(argument.body)
    return initialArray(argument)
  }
}

/** The item kind a type annotation names: `DropdownMenuItem[][]`, `ref<DropdownMenuItem[]>`. */
function annotatedKind(type: Node): { kind: Kind, nested: Node | undefined } | undefined {
  let node = type
  let depth = 0
  const arrays: Node[] = []
  while (node?.type === 'TSArrayType') {
    arrays.push(node)
    node = node.elementType
    depth++
  }
  const name = node?.type === 'TSTypeReference' && node.typeName.type === 'Identifier' ? node.typeName.name : undefined
  const kind = name && TYPES[name]
  if (!kind) return
  return { kind, nested: depth > 1 ? arrays[0] : undefined }
}

/** Removes the outer `[]` of `DropdownMenuItem[][]`. */
function flattenType(ctx: Context, type: Node | undefined) {
  if (type && ctx.code.slice(type.end - 2, type.end) === '[]') ctx.s.remove(type.end - 2, type.end)
}

/** The v4 components whose value was the whole item without `value-key`. */
const OBJECTS = ['SelectMenu', 'InputMenu', 'Listbox']

/** Whether every item is written as a string, a number or a boolean, which is its own value. */
function isPlain(node: Node): boolean {
  if (node?.type === 'ArrayExpression') return node.elements.length > 0 && node.elements.every(isPlain)
  return ['StringLiteral', 'NumericLiteral', 'BooleanLiteral'].includes(node?.type)
}

/** The value of a list bound without `value-key` was the whole item: it's the item's `value` now, `null` without one. */
function reportObjects(ctx: Context, element: ElementNode, component: string, declared: Map<string, Node>) {
  if (component === 'InputMenu' && isAutocomplete(element)) return
  const attributes = attributesOf(element)
  // `by` is reported with the same advice
  if (attributes.some(attribute => attribute.kind !== 'on' && ['valueKey', 'by'].includes(attribute.name))) return
  const model = attributes.find(attribute => attribute.kind === 'on' ? attribute.name === 'update:modelValue' : ['modelValue', 'defaultValue'].includes(attribute.name))
  if (!model) return
  const items = attributes.find(attribute => attribute.name === 'items' && attribute.kind === 'bind')?.expression
  const array = items?.type === 'Identifier' ? declared.get(items.name) : initialArray(items)
  if (array && isPlain(array)) return
  report(ctx, SECTION, model.prop.loc.start.offset, `the value of ${ctx.prefix}${component} was the whole item without \`value-key\`. With items that are objects, it is the item's \`value\` now, and \`null\` without one: to keep the object, pass it as the \`value\`, \`{ label: user.name, value: user }\``)
}

/**
 * Lists take one flat array: nested arrays and `type: 'label'` are rewritten in the `items` written in a template
 * or declared in the script, typed with a v4 item type or bound to a component. `value-key` and `label-key` are reported.
 */
function run(ctx: Context) {
  const declared = new Map<string, Node>()
  const done = new Set<Node>()
  // Nested arrays read by index, whose groups stay lists of their own
  const split = new Set<Node>()
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'VariableDeclarator' || node.id.type !== 'Identifier') return
      const array = initialArray(node.init)
      const annotation = node.id.typeAnnotation?.typeAnnotation ?? node.init?.typeParameters?.params?.[0] ?? node.init?.typeAnnotation
      const typed = annotation && annotatedKind(annotation)
      if (!array) {
        // `computed<DropdownMenuItem[][]>(() => { return ... })`: built at runtime
        if (typed?.nested) report(ctx, SECTION, typed.nested.start, 'lists take one flat array now: separate the groups with `{ type: \'separator\' }`')
        return
      }
      declared.set(node.id.name, array)
      if (!typed) return
      done.add(array)
      if (isNested(array) && accessed(ctx, node.id.name)) {
        // `links[0]`, `links.flat()`: each group stays a list of its own
        split.add(array)
        for (const group of array.elements) migrateArray(ctx, group, typed.kind)
        return
      }
      migrateArray(ctx, array, typed.kind)
      flattenType(ctx, typed.nested)
    })
  }

  // `(): DropdownMenuItem[] => [...]`, `function items(): DropdownMenuItem[][] { return [...] }`
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (!/Function/.test(node.type) || !node.returnType) return
      const typed = annotatedKind(node.returnType.typeAnnotation)
      if (!typed) return
      const returned = node.body.type === 'BlockStatement' ? returnsOf(node.body) : [node.body]
      const arrays = returned.map(initialArray)
      for (const array of arrays) {
        if (!array || done.has(array)) continue
        done.add(array)
        migrateArray(ctx, array, typed.kind)
      }
      if (!typed.nested) return
      if (arrays.every(array => array && (!array.elements.length || isNested(array)))) flattenType(ctx, typed.nested)
      else report(ctx, SECTION, typed.nested.start, 'lists take one flat array now: separate the groups with `{ type: \'separator\' }`')
    })
  }

  // `[...] satisfies DropdownMenuItem[][]`, `mapEditorItems(editor, [...]) as DropdownMenuItem[][]`
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'TSAsExpression' && node.type !== 'TSSatisfiesExpression') return
      const typed = annotatedKind(node.typeAnnotation)
      const array = typed && initialArray(node.expression)
      if (!array) return
      const flat = (!array.elements.length || isNested(array)) && !split.has(array)
      if (!done.has(array)) {
        done.add(array)
        migrateArray(ctx, array, typed.kind)
      }
      if (typed.nested && flat) flattenType(ctx, typed.nested)
    })
  }

  // `mapEditorItems(editor, [[...], [...]])` takes Menu rows
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      const array = node.type === 'CallExpression' && node.callee.type === 'Identifier' && node.callee.name === 'mapEditorItems' && initialArray(node)
      if (!array || done.has(array)) return
      done.add(array)
      migrateArray(ctx, array, 'menu')
    })
  }

  // A `type: 'label'` item built at runtime, like in a `flatMap`
  const usesItems = new RegExp(`\\b(?:${Object.keys(TYPES).join('|')})\\b|<${ctx.prefix}(?:${Object.keys(LISTS).join('|')})\\b`).test(ctx.code)
  const labels: Node[] = []
  if (usesItems) {
    for (const script of ctx.scripts) walk(script, node => isLabel(node) && labels.push(node))
  }

  walkComponents(ctx, (element, component) => {
    const attributes = attributesOf(element)
    for (const attribute of attributes) {
      if (['valueKey', 'labelKey', 'descriptionKey'].includes(attribute.name) && attribute.kind !== 'on') {
        report(ctx, SECTION, attribute.prop.loc.start.offset, `\`${attribute.name}\` on ${ctx.prefix}${component} is removed: items use \`value\`, \`label\` and \`description\`, map your data to them`)
      }
    }
    if (OBJECTS.includes(component)) reportObjects(ctx, element, component, declared)
    const list = LISTS[component]
    if (!list) return
    const bound = attributes.find(attribute => attribute.name === list.prop && attribute.kind === 'bind')
    const array = bound?.expression?.type === 'ArrayExpression' ? bound.expression : bound?.expression?.type === 'Identifier' ? declared.get(bound.expression.name) : undefined
    if (!array || done.has(array)) return
    done.add(array)
    if (bound?.expression?.type === 'Identifier' && isNested(array) && accessed(ctx, bound.expression.name)) {
      split.add(array)
      for (const group of array.elements) migrateArray(ctx, group, list.kind)
      return
    }
    migrateArray(ctx, array, list.kind)
  })

  for (const node of labels) {
    if (!seenLabels.get(ctx)?.has(node)) report(ctx, SECTION, node.start, '`type: \'label\'` is a group now: `{ type: \'group\', label, items }` holding the items it labels')
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
