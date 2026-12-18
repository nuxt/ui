import type { Context, Node } from '../ast'
import { componentName, configObjects, expressions, isString, properties, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'
import { importedName, localNames, namespaceMember } from '../imports'

const SECTION = 'page-links-and-anchors'

const COMPONENTS = ['PageLinks', 'PageAnchors']
const THEME_KEYS = ['pageLinks', 'pageAnchors']
const TYPE_ADVICE = 'type the links with `LinkProps & { label: string, icon?: IconProps[\'name\'] }`'

/**
 * `PageLinks` and `PageAnchors` are removed. The list that replaces them is the app's own
 * markup, or a vertical `NavigationMenu`, so each use is reported.
 */
function run(ctx: Context) {
  const themeKeys = (object: Node | undefined) => {
    for (const [key, property] of properties(object)) {
      if (key && THEME_KEYS.includes(key)) report(ctx, SECTION, property.start, `\`${key}\` is removed with its component, put these classes on the list that replaces it`)
    }
  }

  walkComponents(ctx, (element, component) => {
    if (component === 'Theme') {
      for (const attribute of attributesOf(element)) {
        if (attribute.kind === 'bind' && ['ui', 'props'].includes(attribute.name)) themeKeys(attribute.expression)
      }
    } else if (COMPONENTS.includes(component)) {
      report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}${component} is removed, render a list of ${ctx.prefix}Link or a vertical ${ctx.prefix}NavigationMenu`)
    }
  })

  for (const object of configObjects(ctx)) themeKeys(object)

  // The components from `#components` and their types from `@nuxt/ui`, imported or re-exported, aliases included
  const prefix = ctx.prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const exported = new RegExp(`^(?:(?:Lazy)?${prefix}(?:${COMPONENTS.join('|')})|(?:${COMPONENTS.join('|')})(?:Props|Slots)|PageLink|PageAnchor)$`)
  const statements = ctx.scripts.flatMap(script => script.body.filter((statement: Node) => ['ImportDeclaration', 'ExportNamedDeclaration'].includes(statement.type) && /^(?:@nuxt\/ui|#components)$/.test(statement.source?.value)))
  for (const statement of statements) {
    for (const specifier of statement.specifiers) {
      const name = statement.type === 'ImportDeclaration' ? importedName(specifier) : specifier.type === 'ExportSpecifier' ? specifier.local.name ?? specifier.local.value : undefined
      if (name && exported.test(name)) report(ctx, SECTION, specifier.start, `\`${name}\` is removed with its component, ${TYPE_ADVICE}`)
    }
  }
  // `import type * as UI from '@nuxt/ui'` then `UI.PageLink`, or `:is="UI.UPageLinks"` in the template
  const { namespaces } = localNames(ctx, /^(?:@nuxt\/ui|#components)$/, [])
  if (namespaces.size) {
    for (const expression of expressions(ctx)) {
      walk(expression, (node: Node) => {
        const name = namespaceMember(node, namespaces)
        if (name && exported.test(name)) report(ctx, SECTION, node.start, `\`${name}\` is removed with its component, ${TYPE_ADVICE}`)
      })
    }
  }

  // Selectors that target the removed parts, in templates, scripts and styles
  for (const match of ctx.code.matchAll(/(?:data-slot\s*[$*^|~]?=\s*|data-\[slot[$*^|~]?=)\\?["']?(page-(?:links|anchors)(?:-[\w-]*)?)(?![\w-])/g)) {
    report(ctx, SECTION, match.index, `\`data-slot="${match[1]}"\` is removed with its component, target the list that replaces it`)
  }

  // A name of the library, not one of the app's own components
  const file = new RegExp(`@nuxt/ui/.*/(?:${COMPONENTS.join('|')})\\.vue$`)
  const isComponent = (value: string) => COMPONENTS.includes(componentName(value, ctx.prefix) ?? '') || file.test(value)
  for (const expression of expressions(ctx)) {
    walk(expression, (node: Node) => {
      if (isString(node) && isComponent(node.value)) {
        report(ctx, SECTION, node.start, `\`${node.value}\` is removed, render a list of ${ctx.prefix}Link or a vertical ${ctx.prefix}NavigationMenu`)
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
