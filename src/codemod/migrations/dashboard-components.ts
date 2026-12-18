import type { Context, Node } from '../ast'
import { componentName, configObjects, expressions, isString, properties, record, renameKeys, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, localeMessages, walkComponents } from '../components'
import { importedName, localNames, namespaceMember } from '../imports'

const SECTION = 'dashboard-components'

/** `UDashboardNavbar`, `DashboardNavbarProps` and their kebab-case forms. */
const NAVBAR = /DashboardNavbar|dashboard-navbar/

const COMPONENTS = ['DashboardGroup', 'DashboardSidebar', 'DashboardSidebarCollapse', 'DashboardSidebarToggle', 'DashboardPanel', 'DashboardResizeHandle', 'DashboardNavbar', 'DashboardToolbar', 'DashboardSearch', 'DashboardSearchButton']
const THEME_KEYS = COMPONENTS.map(component => component[0]!.toLowerCase() + component.slice(1))

// What replaces a removed component
function replacement(component: string, prefix: string) {
  if (component === 'DashboardPanel') return `rebuild it on ${prefix}SidebarInset and plain markup`
  if (component === 'DashboardSidebarToggle' || component === 'DashboardSidebarCollapse') return `use the toggle of ${prefix}Navbar`
  return `rebuild it on ${prefix}Sidebar and plain markup`
}

/**
 * The `Dashboard` components are removed. DashboardNavbar becomes Navbar, which has the same props and slots.
 * A rewrite to `Sidebar` wouldn't run without the open state the app now shares with its navbars, so every other use is reported.
 */
function run(ctx: Context) {
  const removed = (name: string) => NAVBAR.test(name)
    ? `\`${name}\` is now \`${name.replace('DashboardNavbar', 'Navbar').replace('dashboard-navbar', 'navbar')}\``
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
    } else if (component === 'DashboardNavbar') {
      // The tag, opening and closing, as written: `UDashboardNavbar`, `u-dashboard-navbar`, `LazyUDashboardNavbar`
      const tag = element.tag.replace('DashboardNavbar', 'Navbar').replace('dashboard-navbar', 'navbar')
      const start = element.loc.start.offset + 1
      ctx.s.overwrite(start, start + element.tag.length, tag)
      if (!element.isSelfClosing) {
        const end = element.loc.start.offset + element.loc.source.lastIndexOf(`</${element.tag}`) + 2
        ctx.s.overwrite(end, end + element.tag.length, tag)
      }
      record(ctx, SECTION)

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
        const name = namespaceMember(node, namespaces)
        if (name && exported.test(name)) report(ctx, SECTION, node.start, removed(name))
      })
    }
  }

  // Selectors that target the removed parts, in templates, scripts and styles
  for (const match of ctx.code.matchAll(/(?:data-slot\s*[~|^$*]?=\s*|data-\[slot[~|^$*]?=)\\?["']?(dashboard-[\w-]+)/g)) {
    if (/^dashboard-navbar(?:-|$)/.test(match[1]!)) {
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
