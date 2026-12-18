import type { Context, Node } from '../ast'
import { componentName, configObjects, expressions, isString, properties, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, localeMessages, walkComponents } from '../components'
import { importedName, localNames, namespaceMember } from '../imports'

const SECTION = 'dashboard-components'

const COMPONENTS = ['DashboardGroup', 'DashboardSidebar', 'DashboardSidebarCollapse', 'DashboardSidebarToggle', 'DashboardPanel', 'DashboardResizeHandle', 'DashboardNavbar', 'DashboardToolbar', 'DashboardSearch', 'DashboardSearchButton']
const THEME_KEYS = COMPONENTS.map(component => component[0]!.toLowerCase() + component.slice(1))

/**
 * The `Dashboard` components are removed. A rewrite to `Sidebar` wouldn't run without the
 * open state the app now shares with its navbars, so each use is reported.
 */
function run(ctx: Context) {
  const themeKeys = (object: Node | undefined) => {
    for (const [key, property] of properties(object)) {
      if (key && THEME_KEYS.includes(key)) report(ctx, SECTION, property.start, `\`${key}\` is removed with its component, move these classes to the markup that replaces it`)
    }
  }

  walkComponents(ctx, (element, component) => {
    if (component === 'Theme') {
      for (const attribute of attributesOf(element)) {
        if (attribute.kind === 'bind' && ['ui', 'props'].includes(attribute.name)) themeKeys(attribute.expression)
      }
    } else if (COMPONENTS.includes(component)) {
      report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}${component} is removed, rebuild it on ${ctx.prefix}Sidebar and plain markup`)
    }
  })

  for (const object of configObjects(ctx)) themeKeys(object)

  for (const messages of localeMessages(ctx)) {
    for (const [key, property] of properties(messages)) {
      if (key?.startsWith('dashboard')) report(ctx, SECTION, property.start, `\`${key}\` is removed with its component, the labels of the markup that replaces it are the app's own`)
    }
  }

  const prefix = ctx.prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

  // The components from `#components` and their types from `@nuxt/ui`, imported or re-exported, aliases included
  const exported = new RegExp(`^(?:(?:Lazy)?${prefix}(?:${COMPONENTS.join('|')})|(?:${COMPONENTS.join('|')})(?:Props|Emits|Slots))$`)
  const statements = ctx.scripts.flatMap(script => script.body.filter((statement: Node) => ['ImportDeclaration', 'ExportNamedDeclaration'].includes(statement.type) && /^(?:@nuxt\/ui|#components)$/.test(statement.source?.value)))
  for (const statement of statements) {
    for (const specifier of statement.specifiers) {
      const name = statement.type === 'ImportDeclaration' ? importedName(specifier) : specifier.type === 'ExportSpecifier' ? specifier.local.name ?? specifier.local.value : undefined
      if (name && exported.test(name)) report(ctx, SECTION, specifier.start, `\`${name}\` is removed with its component, rebuild it on ${ctx.prefix}Sidebar and plain markup`)
    }
  }
  // `import type * as UI from '@nuxt/ui'` then `UI.DashboardPanelProps`, or `:is="UI.UDashboardPanel"` in the template
  const { namespaces } = localNames(ctx, /^(?:@nuxt\/ui|#components)$/, [])
  if (namespaces.size) {
    for (const expression of expressions(ctx)) {
      walk(expression, (node: Node) => {
        const name = namespaceMember(node, namespaces)
        if (name && exported.test(name)) report(ctx, SECTION, node.start, `\`${name}\` is removed with its component, rebuild it on ${ctx.prefix}Sidebar and plain markup`)
      })
    }
  }

  // Selectors that target the removed parts, in templates, scripts and styles
  for (const match of ctx.code.matchAll(/data-slot\s*=\s*["']?(dashboard-[\w-]+)/g)) {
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
        report(ctx, SECTION, node.start, `\`${node.value}\` is removed, rebuild it on ${ctx.prefix}Sidebar and plain markup`)
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
