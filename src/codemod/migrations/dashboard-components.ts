import type { Context, Node } from '../ast'
import { configObjects, expressions, isString, properties, report, walk } from '../ast'
import type { Migration } from '..'
import { walkComponents } from '../components'

const SECTION = 'dashboard-components'

const COMPONENTS = ['DashboardGroup', 'DashboardSidebar', 'DashboardSidebarCollapse', 'DashboardSidebarToggle', 'DashboardPanel', 'DashboardResizeHandle', 'DashboardNavbar', 'DashboardToolbar', 'DashboardSearch', 'DashboardSearchButton']
const THEME_KEYS = COMPONENTS.map(component => component[0]!.toLowerCase() + component.slice(1))

/**
 * The `Dashboard` components are removed. A rewrite to `Sidebar` wouldn't run without the
 * open state the app now shares with its navbars, so each use is reported.
 */
function run(ctx: Context) {
  walkComponents(ctx, (element, component) => {
    if (COMPONENTS.includes(component)) report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}${component} is removed, rebuild it on ${ctx.prefix}Sidebar and plain markup`)
  })

  for (const object of configObjects(ctx)) {
    for (const [key, property] of properties(object)) {
      if (key && THEME_KEYS.includes(key)) report(ctx, SECTION, property.start, `\`${key}\` is removed with its component, move these classes to the markup that replaces it`)
    }
  }

  const component = new RegExp(`^(?:Lazy)?(?:${ctx.prefix})?(?:${COMPONENTS.join('|')})$|/(?:${COMPONENTS.join('|')})\\.vue$`)
  for (const expression of expressions(ctx)) {
    walk(expression, (node: Node) => {
      if (!isString(node)) return
      if (/^dashboard:(?:search|sidebar):/.test(node.value)) {
        report(ctx, SECTION, node.start, `The \`${node.value}\` hook is removed, toggle the state the app shares with its sidebar instead`)
      } else if (component.test(node.value)) {
        report(ctx, SECTION, node.start, `\`${node.value}\` is removed, rebuild it on ${ctx.prefix}Sidebar and plain markup`)
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
