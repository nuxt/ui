import type { Context, DirectiveNode, ElementNode, Node } from '../ast'
import { componentName, configObjects, expressions, isString, properties, record, renameKeys, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, localeMessages, removeAttribute, valueSource, walkComponents } from '../components'
import { importedName, localNames, namespaceNames } from '../imports'

const SECTION = 'dashboard-components'

/** `UDashboardNavbar`, `DashboardNavbarProps` and their kebab-case forms. */
const NAVBAR = /DashboardNavbar|dashboard-navbar/

/** What replaces a DashboardSidebar prop that Sidebar doesn't have. `side`, `mode` and `menu` are the same. */
const SIDEBAR_PROPS: Record<string, string> = {
  resizable: 'Sidebar has no drag to resize, set the width with `--sidebar-width`',
  minSize: 'Sidebar has no drag to resize, set the width with `--sidebar-width`',
  maxSize: 'Sidebar has no drag to resize, set the width with `--sidebar-width`',
  defaultSize: 'Sidebar has no drag to resize, set the width with `--sidebar-width`',
  collapsedSize: 'Sidebar has no drag to resize, set the width with `--sidebar-width`',
  id: 'Sidebar keeps no state, write `open` to a cookie on desktop only to restore it',
  toggle: 'the toggle is the one of Navbar, bound to the same `v-model:open`',
  toggleSide: 'the toggle is the one of Navbar, bound to the same `v-model:open`',
  ui: 'its slots changed, move these classes to the Sidebar slots'
}

const COMPONENTS = ['DashboardGroup', 'DashboardSidebar', 'DashboardSidebarCollapse', 'DashboardSidebarToggle', 'DashboardPanel', 'DashboardResizeHandle', 'DashboardNavbar', 'DashboardToolbar', 'DashboardSearch', 'DashboardSearchButton']
const THEME_KEYS = COMPONENTS.map(component => component[0]!.toLowerCase() + component.slice(1))

// What replaces a removed component
function replacement(component: string, prefix: string) {
  if (component === 'DashboardPanel') return `rebuild it on ${prefix}SidebarInset and plain markup`
  if (component === 'DashboardSidebarToggle' || component === 'DashboardSidebarCollapse') return `use the toggle of ${prefix}Navbar`
  return `rebuild it on ${prefix}Sidebar and plain markup`
}

/** Renames a component's tag as written, opening and closing: `UDashboardNavbar`, `u-dashboard-navbar`, `LazyUDashboardNavbar`. */
function renameTag(ctx: Context, element: ElementNode, from: string, to: string) {
  // Only the component part, a prefix can hold the name too
  const tag = element.tag.replace(new RegExp(`${from}$`), to).replace(new RegExp(`${kebab(from)}$`), kebab(to))
  const start = element.loc.start.offset + 1
  ctx.s.overwrite(start, start + element.tag.length, tag)
  if (!element.isSelfClosing) {
    const end = element.loc.start.offset + element.loc.source.lastIndexOf(`</${element.tag}`) + 2
    ctx.s.overwrite(end, end + element.tag.length, tag)
  }
  record(ctx, SECTION)
}

const kebab = (name: string) => name.replace(/[A-Z]/g, (letter, index) => (index ? '-' : '') + letter.toLowerCase())

/** DashboardSidebar becomes Sidebar: `collapsible` is `collapsible="icon"`, the props Sidebar doesn't have are reported. */
function migrateSidebar(ctx: Context, element: ElementNode) {
  renameTag(ctx, element, 'DashboardSidebar', 'Sidebar')

  const attributes = attributesOf(element)
  // `v-model:open`, or `:open` with its `@update:open`, already writes back to the ref
  const boundOpen = attributes.some(attribute => attribute.name === 'open' && attribute.kind === 'model')
    || (attributes.some(attribute => attribute.name === 'open' && attribute.kind === 'bind') && attributes.some(attribute => attribute.kind === 'on' && attribute.name === 'update:open'))
  const collapsible = attributes.find(attribute => attribute.name === 'collapsible')
  if (!collapsible || valueSource(ctx, collapsible) === 'false') {
    report(ctx, SECTION, collapsible ? collapsible.prop.loc.start.offset : element.loc.start.offset, 'DashboardSidebar didn\'t collapse on desktop: keep the default `collapsible="offcanvas"` and set `open` only below the Sidebar\'s `breakpoint`, `collapsible="none"` also drops the mobile menu')
  }
  for (const attribute of attributes) {
    const name = attribute.kind === 'on' ? attribute.name.replace(/^update:/, '') : attribute.name
    if (attribute.kind === 'on' && name === 'open' && boundOpen) {
      continue
    }
    if (attribute.name === 'collapsible') {
      const value = valueSource(ctx, attribute)
      if (value === 'true' || value === '\'true\'' || value === '\'\'') {
        ctx.s.overwrite(attribute.prop.loc.start.offset, attribute.prop.loc.end.offset, 'collapsible="icon"')
      } else if (value === 'false') {
        removeAttribute(ctx, attribute)
      } else {
        report(ctx, SECTION, attribute.prop.loc.start.offset, '`collapsible` takes `offcanvas`, `icon` or `none` on Sidebar, `true` is `icon`')
      }
    } else if ((name === 'open' && attribute.kind !== 'static') || name === 'collapsed') {
      report(ctx, SECTION, attribute.prop.loc.start.offset, name === 'open'
        ? '`open` is now the desktop collapse and the mobile menu at once, close the menu only below the Sidebar\'s `breakpoint`'
        : '`collapsed` is now `!open` on `v-model:open`, which is also the mobile menu')
    } else if (SIDEBAR_PROPS[name] && attribute.kind !== 'on') {
      report(ctx, SECTION, attribute.prop.loc.start.offset, `\`${name}\` is removed, ${SIDEBAR_PROPS[name]}`)
    }
  }
  if (!boundOpen) {
    report(ctx, SECTION, element.loc.start.offset, `Bind \`v-model:open\` of ${ctx.prefix}Sidebar to a ref shared with ${ctx.prefix}Navbar, or nothing opens the mobile menu`)
  }
  const mode = attributes.find(attribute => attribute.name === 'mode')
  const modeValue = mode && valueSource(ctx, mode)
  // A bound `mode` can be `modal` at runtime. A static one is already `dialog` in the output, the AST is the original source
  if (mode && (modeValue?.replace(/['"]/g, '') === 'modal' || (mode.kind === 'bind' && !/^(['"])\w+\1$/.test(modeValue ?? '')))) {
    report(ctx, SECTION, mode.prop.loc.start.offset, '`mode="modal"` is `dialog` now and no longer fullscreen without a transition, merge `fullscreen: true` and `transition: false` into `menu` to keep it')
  }
  // `v-bind="{ collapsible: true }"` can hold any of the props above
  for (const prop of element.props) {
    if (prop.type === 7 && prop.name === 'bind' && !prop.arg) {
      report(ctx, SECTION, prop.loc.start.offset, '`v-bind` is not migrated, check its `collapsible`, `open`, `collapsed` and the removed props by hand')
    }
  }

  // `v-slot` on the Sidebar itself or on its `<template>` children
  for (const child of [element, ...element.children]) {
    const slot = child.type === 1 ? child.props.find((prop): prop is DirectiveNode => prop.type === 7 && prop.name === 'slot') : undefined
    if (!slot) continue
    // `#[slotName]` can be any of them
    if (slot.arg?.type === 4 && !slot.arg.isStatic) {
      report(ctx, SECTION, slot.loc.start.offset, 'A dynamic slot name: `#toggle` and `#resize-handle` are removed, and `#header`, `#default` and `#footer` pass `state` instead of `collapsed`')
      continue
    }
    const name = slot.arg?.type === 4 ? slot.arg.content : 'default'
    if (name === 'header') {
      report(ctx, SECTION, slot.loc.start.offset, 'With your own `#header`, add a close button for the mobile menu: the slot gives `close`')
    }
    if (['toggle', 'resize-handle', 'resizeHandle'].includes(name)) {
      report(ctx, SECTION, slot.loc.start.offset, `The \`#${name}\` slot is removed, ${name === 'toggle' ? 'the toggle is the one of Navbar' : 'Sidebar has no drag to resize'}`)
    } else if (slot.exp?.type === 4 && ['header', 'default', 'footer'].includes(name) && (/\bcollapsed?\b/.test(slot.exp.content) || /^\s*[\w$]+\s*$/.test(slot.exp.content))) {
      report(ctx, SECTION, slot.loc.start.offset, 'The slots pass `state` instead of `collapsed`: `collapsed` is `state === \'collapsed\'`, and `collapse(value)` sets `open`')
    }
  }
}

/**
 * The `Dashboard` components are removed. DashboardNavbar becomes Navbar, which has the same props and slots,
 * and DashboardSidebar becomes Sidebar for the props they share. The rest depends on the app, so every other use is reported.
 */
function run(ctx: Context) {
  const removed = (name: string) => NAVBAR.test(name)
    ? `\`${name}\` is now \`${name.replace('DashboardNavbar', 'Navbar').replace('dashboard-navbar', 'navbar')}\``
    : /(?:DashboardSidebar|dashboard-sidebar)(?:Props|Slots)?$/.test(name)
      ? `\`${name}\` is now \`${name.replace('DashboardSidebar', 'Sidebar').replace('dashboard-sidebar', 'sidebar')}\`, which keeps \`side\`, \`mode\` and \`menu\` only`
      : `\`${name}\` is removed with its component, rebuild it on ${ctx.prefix}Sidebar and plain markup`

  // A `navbar` key already set: the old one stays where it is
  const collide = (property: Node, key: string, to: string) => report(ctx, SECTION, property.start, `\`${key}\` is now \`${to}\`, which is already set: merge them`)

  const themeKeys = (object: Node | undefined) => {
    record(ctx, SECTION, renameKeys(ctx, object, { dashboardNavbar: 'navbar' }, collide))
    for (const [key, property] of properties(object)) {
      if (key && key !== 'dashboardNavbar' && THEME_KEYS.includes(key)) report(ctx, SECTION, property.start, `\`${key}\` is removed with its component, move these classes to the markup that replaces it`)
    }
  }

  walkComponents(ctx, (element, component) => {
    if (component === 'Theme') {
      for (const attribute of attributesOf(element)) {
        if (attribute.kind === 'bind' && ['ui', 'props'].includes(attribute.name)) themeKeys(attribute.expression)
      }
    } else if (component === 'DashboardSidebar') {
      migrateSidebar(ctx, element)
    } else if (component === 'DashboardNavbar') {
      renameTag(ctx, element, 'DashboardNavbar', 'Navbar')

      const toggle = attributesOf(element).find(attribute => attribute.name === 'toggle')
      const hidden = toggle && ((toggle.kind === 'bind' && ctx.code.slice(toggle.expression?.start, toggle.expression?.end) === 'false') || toggle.value?.value === 'false')
      if (!hidden) report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}Navbar shows its toggle once \`v-model:open\` is bound to the ref of ${ctx.prefix}Sidebar`)
      // `#leading="{ toggleSidebar }"`: the slots no longer pass the dashboard state, only `ui`
      for (const child of [element, ...element.children]) {
        const slot = child.type === 1 && child.props.find(prop => prop.type === 7 && prop.name === 'slot' && prop.exp?.type === 4 && !/^\{\s*ui\s*\}$/.test(prop.exp.content.trim()))
        if (slot) report(ctx, SECTION, slot.loc.start.offset, `The slots of ${ctx.prefix}Navbar don't pass the sidebar state, read the ref the app shares with ${ctx.prefix}Sidebar`)
      }
    } else if (COMPONENTS.includes(component)) {
      report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}${component} is removed, ${replacement(component, ctx.prefix)}`)
    }
  })

  for (const object of configObjects(ctx)) themeKeys(object)

  for (const messages of localeMessages(ctx)) {
    // The labels of its open and close states are the Navbar toggle's
    record(ctx, SECTION, renameKeys(ctx, messages, { dashboardSidebarToggle: 'navbar' }, collide))
    for (const [key, property] of properties(messages)) {
      if (key?.startsWith('dashboard') && key !== 'dashboardSidebarToggle') report(ctx, SECTION, property.start, `\`${key}\` is removed with its component, the labels of the markup that replaces it are the app's own`)
    }
  }

  const prefix = ctx.prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  // The components from `#components` and their types from `@nuxt/ui`, imported or re-exported, aliases included
  const exported = new RegExp(`^(?:(?:Lazy)?${prefix}(?:${COMPONENTS.join('|')})|(?:${COMPONENTS.join('|')})(?:Props|Emits|Slots))$`)
  const statements = ctx.scripts.flatMap(script => script.body.filter((statement: Node) => ['ImportDeclaration', 'ExportNamedDeclaration'].includes(statement.type) && /^(?:@nuxt\/ui|#components)$/.test(statement.source?.value)))
  for (const statement of statements) {
    for (const specifier of statement.specifiers) {
      const name = statement.type === 'ImportDeclaration' ? importedName(specifier) : specifier.type === 'ExportSpecifier' ? specifier.local.name ?? specifier.local.value : undefined
      if (name && exported.test(name)) report(ctx, SECTION, specifier.start, removed(name))
    }
  }
  // `import type * as UI from '@nuxt/ui'` then `UI.DashboardPanelProps`, or `:is="UI.UDashboardPanel"` in the template
  const { namespaces } = localNames(ctx, /^(?:@nuxt\/ui|#components)$/, [])
  if (namespaces.size) {
    for (const expression of expressions(ctx)) {
      walk(expression, (node: Node) => {
        for (const [name, target] of namespaceNames(node, namespaces)) {
          if (exported.test(name)) report(ctx, SECTION, target.start, removed(name))
        }
      })
    }
  }

  // Selectors that target the removed parts, in templates, scripts and styles
  for (const match of ctx.code.matchAll(/(?:data-slot\s*[~|^$*]?=\s*|data-\[slot[~|^$*]?=)\\?["']?(dashboard-[\w-]+)/g)) {
    // Only the parts DashboardNavbar rendered, an app's own `dashboard-navbar-*` value stays
    if (/^dashboard-navbar(?:-(?:left|right|start|end|center|title|icon|toggle))?$/.test(match[1]!)) {
      const start = match.index + match[0].length - match[1]!.length
      // The v4 `left` and `right` slots are `start` and `end`
      ctx.s.overwrite(start, start + match[1]!.length, match[1]!.slice('dashboard-'.length).replace(/-left$/, '-start').replace(/-right$/, '-end'))
      record(ctx, SECTION)
      continue
    }
    report(ctx, SECTION, match.index, `\`data-slot="${match[1]}"\` is removed with its component, target the markup that replaces it`)
  }

  // A name of the library, not one of the app's own components
  const file = new RegExp(`@nuxt/ui/.*/(?:${COMPONENTS.join('|')})\\.vue$`)
  const isComponent = (value: string) => COMPONENTS.includes(componentName(value, ctx.prefix) ?? '') || file.test(value)
  for (const expression of expressions(ctx)) {
    walk(expression, (node: Node) => {
      if (!isString(node)) return
      if (/^dashboard:(?:search|sidebar):/.test(node.value)) {
        report(ctx, SECTION, node.start, `The \`${node.value}\` hook is removed, toggle the state the app shares with its sidebar instead`)
      } else if (isComponent(node.value)) {
        report(ctx, SECTION, node.start, removed(node.value))
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
