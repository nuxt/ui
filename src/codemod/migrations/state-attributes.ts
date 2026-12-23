import type { Context, Node } from '../ast'
import { configObjects, record, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'
import type { Text } from '../strings'
import { texts } from '../strings'
import { droppedRotations } from './rotating-chevrons'

const SECTION = 'state-attributes'

/** `data-[state=…]` values, and what they become: one attribute per state. */
const STATES: Record<string, string> = {
  open: 'open',
  closed: 'closed',
  on: 'pressed',
  active: 'selected',
  unchecked: 'unchecked',
  indeterminate: 'indeterminate'
}

/** `checked` is `data-checked` on these, `data-selected` on options. */
const CHECKABLE = ['Checkbox', 'Switch', 'RadioGroup', 'CheckboxGroup']

/** Reka UI's CSS variables, by what they become. */
const VARIABLES: [RegExp, string][] = [
  [/--reka-[a-z-]+-trigger-width/g, '--anchor-width'],
  [/--reka-[a-z-]+-content-available-height/g, '--available-height'],
  [/--reka-[a-z-]+-transform-origin/g, '--transform-origin'],
  [/--reka-collapsible-content-height/g, '--collapsible-panel-height'],
  [/--reka-accordion-content-height/g, '--accordion-panel-height']
]

const rotations = new WeakMap<Context, Set<number>>()
function dropped(ctx: Context) {
  if (!rotations.has(ctx)) rotations.set(ctx, droppedRotations(ctx))
  return rotations.get(ctx)!
}

const CLASS_STATE = /data-\[state=([a-z]+)\]/g
const CSS_STATE = /\[\s*data-state\s*=\s*["']?([a-z]+)["']?\s*\]/g

/** Rewrites the `data-[state=…]` variants of a class string. `checked` gives `checkedAs` or is reported. */
function rewriteClasses(ctx: Context, value: string, start: number, checkedAs: string | undefined): number {
  let count = 0
  for (const match of value.matchAll(CLASS_STATE)) {
    // `rotating-chevrons` drops the chevron rotation
    if (dropped(ctx).has(start + match.index)) continue
    const state = match[1]!
    const to = state === 'checked' ? checkedAs : STATES[state]
    if (!to) {
      report(ctx, SECTION, start + match.index, `\`${match[0]}\`: components on UI SDK set one attribute per state, like \`data-checked\` or \`data-selected\`, instead of \`data-state\``)
      continue
    }
    ctx.s.overwrite(start + match.index, start + match.index + match[0].length, `data-${to}`)
    count++
  }
  return count
}

/** The string literals of an expression, with their content range. */
function strings(node: Node): { value: string, start: number }[] {
  const out: { value: string, start: number }[] = []
  walk(node, (child) => {
    if (child.type === 'StringLiteral') out.push({ value: child.value, start: child.start + 1 })
    else if (child.type === 'TemplateElement') out.push({ value: child.value.raw, start: child.start })
  })
  return out
}

/**
 * `data-[state=open]:` classes become `data-open:` on Nuxt UI components and in app config `ui` objects.
 * Reka UI's CSS variables are renamed everywhere. Other `data-state` selectors are reported: they may target your own Reka UI components.
 */
function run(ctx: Context) {
  const handled = new Set<number>()
  const rewrite = (value: string, start: number, checkedAs: string | undefined) => {
    for (const match of value.matchAll(CLASS_STATE)) handled.add(start + match.index)
    record(ctx, SECTION, rewriteClasses(ctx, value, start, checkedAs))
  }

  walkComponents(ctx, (element, component) => {
    const checkedAs = CHECKABLE.includes(component) ? 'checked' : ['Select', 'SelectMenu', 'InputMenu', 'Listbox', 'CommandPalette', 'DropdownMenu', 'ContextMenu', 'Tabs'].includes(component) ? 'selected' : undefined
    for (const attribute of attributesOf(element)) {
      if (attribute.kind === 'on') continue
      if (attribute.kind === 'static' && attribute.value && /^(?:class|ui)$|Class$/.test(attribute.name)) {
        rewrite(ctx.code.slice(attribute.value.start, attribute.value.end), attribute.value.start, checkedAs)
      } else if (attribute.expression && (attribute.name === 'ui' || attribute.name === 'class')) {
        for (const string of strings(attribute.expression)) {
          if (ctx.code.slice(string.start, string.start + string.value.length) === string.value) rewrite(string.value, string.start, checkedAs)
        }
      }
    }
  })
  for (const ui of configObjects(ctx)) {
    for (const string of strings(ui)) {
      if (ctx.code.slice(string.start, string.start + string.value.length) === string.value) rewrite(string.value, string.start, undefined)
    }
  }

  for (const text of texts(ctx) as Text[]) {
    for (const [pattern, to] of VARIABLES) {
      for (const match of text.value.matchAll(pattern)) {
        ctx.s.overwrite(text.start + match.index, text.start + match.index + match[0].length, to)
        record(ctx, SECTION)
      }
    }
    if (text.kind === 'attribute') continue
    for (const match of text.value.matchAll(text.kind === 'css' ? CSS_STATE : CLASS_STATE)) {
      if (handled.has(text.start + match.index)) continue
      report(ctx, SECTION, text.start + match.index, `\`${match[0]}\`: components on UI SDK set \`data-${STATES[match[1]!] ?? match[1]}\` instead of \`data-state\`. Leave it where it targets your own Reka UI components.`)
    }
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
