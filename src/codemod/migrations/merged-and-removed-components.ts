import type { Context, ElementNode, Node } from '../ast'
import { componentName, isObject, isString, opaqueMembers, properties, property, record, report, walk } from '../ast'
import type { Migration } from '..'
import type { Attribute } from '../components'
import { addAttributes, attributesOf, dedented, fileComponents, removeAttribute, renameTag, templateSlots, walkComponents } from '../components'
import { appendProperties } from '../config'
import { importedName, importsFrom } from '../imports'
import type { ComponentRename } from '../renames'
import { renameComponents } from '../renames'
import { isAutocomplete } from './renamed-components'

const SECTION = 'merged-and-removed-components'

const PES = ['Props', 'Emits', 'Slots']
const types = (from: string, to: string, suffixes: string[]) => Object.fromEntries(suffixes.map(suffix => [`${from}${suffix}`, `${to}${suffix}`]))

/** The v4 components merged into others. Their theme keys and locale namespaces are reported. */
export const MERGED: Record<string, ComponentRename> = {
  SelectMenu: { to: 'Select', keys: false, types: types('SelectMenu', 'Select', [...PES, 'Item']) },
  InputTags: { to: 'Combobox', keys: false, types: types('InputTags', 'Combobox', PES) },
  DropdownMenu: { to: 'Menu', keys: false, types: types('DropdownMenu', 'Menu', [...PES, 'Item']) },
  ContextMenu: { to: 'Menu', keys: false, types: types('ContextMenu', 'Menu', [...PES, 'Item']) },
  Slideover: { to: 'Drawer', keys: false, types: types('Slideover', 'Drawer', PES) }
}

/** InputTags props Combobox has no replacement for. */
const TAGS_REMOVED = ['addOnPaste', 'addOnTab', 'addOnBlur', 'delimiter', 'duplicate', 'maxLength', 'convertValue', 'displayValue']

function has(attributes: Attribute[], name: string) {
  return attributes.some(attribute => attribute.kind !== 'on' && attribute.name === name)
}

/** Wraps the default slot of a ContextMenu in `<template #context>`, or renames its `#default`. */
function contextSlot(ctx: Context, element: ElementNode) {
  const named = templateSlots(element)
  const fallback = named.find(slot => slot.name === 'default')
  if (fallback) {
    ctx.s.overwrite(fallback.range[0], fallback.range[1], 'context')
    return true
  }
  const children = element.children.filter(child => !(child.type === 2 && !child.content.trim()) && child.type !== 3)
  const content = children.filter(child => !named.some(slot => slot.template === child))
  if (!content.length) return false
  const indices = content.map(child => children.indexOf(child))
  // Named slots between the content can't stay inside the wrapper
  if (indices[indices.length - 1]! - indices[0]! + 1 !== content.length) {
    report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}ContextMenu is now ${ctx.prefix}Menu: wrap its right click area in \`<template #context>\``)
    return false
  }
  const start = content[0]!.loc.start.offset
  const end = content[content.length - 1]!.loc.end.offset
  const lineStart = ctx.code.lastIndexOf('\n', start - 1) + 1
  // Written as text: less the indent a removed wrapper takes from these lines
  const indent = /^[ \t]*$/.test(ctx.code.slice(lineStart, start)) ? dedented(ctx, start, ctx.code.slice(lineStart, start)) : ''
  for (let index = ctx.code.indexOf('\n', start); index !== -1 && index < end; index = ctx.code.indexOf('\n', index + 1)) {
    if (ctx.code[index + 1] !== '\n') ctx.s.appendLeft(index + 1, '  ')
  }
  ctx.s.prependRight(start, indent ? `<template #context>\n${indent}  ` : '<template #context>')
  ctx.s.appendLeft(end, indent ? `\n${indent}</template>` : '</template>')
  return true
}

/** The props a Slideover becomes a Drawer with, as v4 drew it: from the side, against the edge, with a close button. */
const SLIDEOVER = [['side', '\'end\''], ['size', '\'sm\''], ['close', 'true']] as const

/** The local names a script reads a Slideover from: `#components` and file imports, `resolveComponent('USlideover')`. */
function slideoverNames(ctx: Context): Set<string> {
  const names = new Set<string>()
  for (const statement of importsFrom(ctx, /^(?:#components|#imports)$/)) {
    for (const specifier of statement.specifiers) {
      const name = importedName(specifier)
      if (name && componentName(name, ctx.prefix) === 'Slideover') names.add(specifier.local.name)
    }
  }
  for (const [local, component] of fileComponents(ctx)) {
    if (component === 'Slideover') names.add(local)
  }
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      const init = node.type === 'VariableDeclarator' && node.id.type === 'Identifier' ? node.init : undefined
      if (init?.type === 'CallExpression' && init.callee.type === 'Identifier' && init.callee.name === 'resolveComponent' && isString(init.arguments[0]) && componentName(init.arguments[0].value, ctx.prefix) === 'Slideover') names.add(node.id.name)
    })
  }
  return names
}

/** `overlay.create(USlideover, { props })` gets the props of the v4 look. Other calls that take it are reported. */
function slideoverCalls(ctx: Context) {
  const names = slideoverNames(ctx)
  if (!names.size) return
  const message = (name: string) => `\`${name}\` is now ${ctx.prefix}Drawer: pass \`side: 'end'\`, \`size: 'sm'\` and \`close: true\` for the v4 Slideover`
  const missing = (object?: Node) => SLIDEOVER.filter(([key]) => !properties(object).some(([name]) => name === key)).map(([key, value]) => `${key}: ${value}`)
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'CallExpression' && node.type !== 'OptionalCallExpression') return
      const index = node.arguments.findIndex((argument: Node) => argument.type === 'Identifier' && names.has(argument.name))
      if (index === -1) return
      const component = node.arguments[index]
      const callee = node.callee
      const create = index === 0 && (callee.type === 'MemberExpression' || callee.type === 'OptionalMemberExpression') && !callee.computed && callee.property.name === 'create'
      if (!create) {
        report(ctx, SECTION, component.start, message(component.name))
        return
      }
      const options = node.arguments[1]
      if (!options) {
        // After the name, which the rename writes over
        ctx.s.appendRight(component.end, `, { props: { ${missing().join(', ')} } }`)
        record(ctx, SECTION)
        return
      }
      const props = property(options, 'props')
      if (isObject(options) && !opaqueMembers(options).length && !props) {
        appendProperties(ctx, options, [`props: { ${missing().join(', ')} }`])
        record(ctx, SECTION)
      } else if (isObject(props) && !opaqueMembers(props).length) {
        const added = missing(props)
        if (added.length) {
          appendProperties(ctx, props, added)
          record(ctx, SECTION)
        }
      } else {
        report(ctx, SECTION, component.start, message(component.name))
      }
    })
  }
}

/**
 * SelectMenu becomes Select with `input`, InputMenu with `mode="autocomplete"` Autocomplete, InputTags a `multiple`
 * Combobox, DropdownMenu and ContextMenu Menu, Slideover a Drawer from the side.
 */
function run(ctx: Context) {
  renameComponents(ctx, SECTION, MERGED)

  walkComponents(ctx, (element, component) => {
    const attributes = attributesOf(element)
    const label = `${ctx.prefix}${component}`
    if (component === 'SelectMenu') {
      // The search field is `input` now, `search-input` is renamed by `search-field`
      if (!has(attributes, 'searchInput')) {
        addAttributes(ctx, element, ['input'])
        record(ctx, SECTION)
      }
    } else if (component === 'InputMenu') {
      const mode = attributes.find(attribute => attribute.name === 'mode' && attribute.kind !== 'on')
      if (mode && isAutocomplete(element)) {
        if (!renameTag(ctx, element, component, 'Autocomplete')) {
          report(ctx, SECTION, element.loc.start.offset, `${label} with \`mode="autocomplete"\` is now ${ctx.prefix}Autocomplete: import \`@nuxt/ui/components/Autocomplete.vue\` for this one`)
          return
        }
        removeAttribute(ctx, mode)
        record(ctx, SECTION)
      } else if (mode && mode.kind !== 'static') {
        report(ctx, SECTION, mode.prop.loc.start.offset, `\`mode\` on ${label}: where it gives \`autocomplete\`, use ${ctx.prefix}Autocomplete, otherwise drop it`)
      }
    } else if (component === 'InputTags') {
      const added = ['multiple', 'allowCustomValue'].filter(name => !has(attributes, name))
      for (const attribute of attributes) {
        if (attribute.kind === 'on' && attribute.name === 'addTag') {
          report(ctx, SECTION, attribute.prop.loc.start.offset, `\`@add-tag\` on ${label}: use \`@update:model-value\` on the Combobox`)
        } else if (attribute.kind !== 'on' && TAGS_REMOVED.includes(attribute.name)) {
          report(ctx, SECTION, attribute.prop.loc.start.offset, `\`${attribute.name}\` on ${label}: removed, the Combobox has no replacement for it`)
          removeAttribute(ctx, attribute)
          record(ctx, SECTION)
        } else if (attribute.kind !== 'on' && attribute.name === 'max') {
          const written = ctx.code.slice(...attribute.range)
          ctx.s.overwrite(attribute.range[0], attribute.range[1], written.includes('-') || written === written.toLowerCase() ? 'max-selected' : 'maxSelected')
          record(ctx, SECTION)
        }
      }
      for (const slot of templateSlots(element)) {
        const to = { 'item-text': 'chip-text', 'item-delete': 'chip-remove', 'itemText': 'chip-text', 'itemDelete': 'chip-remove' }[slot.name]
        if (to) {
          ctx.s.overwrite(slot.range[0], slot.range[1], to)
          record(ctx, SECTION)
        }
      }
      if (added.length) {
        addAttributes(ctx, element, added.map(name => name === 'allowCustomValue' ? 'allow-custom-value' : name))
        record(ctx, SECTION)
      }
    } else if (component === 'ContextMenu') {
      if (contextSlot(ctx, element)) record(ctx, SECTION)
    } else if (component === 'Slideover') {
      // A Drawer from the side, against the edge, with a close button, as the v4 Slideover
      const added = [
        !has(attributes, 'side') && 'side="end"',
        !has(attributes, 'size') && 'size="sm"',
        !has(attributes, 'close') && 'close'
      ].filter((attribute): attribute is string => Boolean(attribute))
      for (const attribute of attributes) {
        if (attribute.kind !== 'on' && attribute.name === 'transition') {
          removeAttribute(ctx, attribute)
          record(ctx, SECTION)
        }
      }
      if (added.length) {
        addAttributes(ctx, element, added)
        record(ctx, SECTION)
      }
    }
  })

  slideoverCalls(ctx)
}

export default {
  section: SECTION,
  run
} satisfies Migration
