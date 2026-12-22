import type { Context, Node } from '../ast'
import { componentName, configObjects, expressions, isString, properties, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'
import { importedName, localNames, namespaceNames } from '../imports'

const SECTION = 'page-grids-and-lists'

const CLASSES: Record<string, string> = {
  PageGrid: 'relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8',
  PageColumns: 'relative columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 *:break-inside-avoid-column *:will-change-transform',
  PageList: 'relative flex flex-col'
}
const COMPONENTS = Object.keys(CLASSES)
const THEME_KEYS = COMPONENTS.map(component => component[0]!.toLowerCase() + component.slice(1))

/** What replaces the component `name` refers to: `PageList` in `UPageList` and `PageListProps`. */
function advice(name: string): string {
  const component = COMPONENTS.find(component => name.includes(component))!
  return component === 'PageList'
    ? `the list \`as\` picked, a \`ul\` by default, with \`role="list"\`, \`${CLASSES[component]}\` and each child in an \`li\`, plus the separator classes from the migration guide when \`divide\` is set`
    : `the element \`as\` picked, a \`div\` by default, with \`${CLASSES[component]}\``
}

/**
 * `PageGrid`, `PageColumns` and `PageList` are removed. Their classes would have to be merged
 * with the ones the app passes, which a rewrite can't do safely, so each use is reported.
 */
function run(ctx: Context) {
  const themeKeys = (object: Node | undefined) => {
    for (const [key, property] of properties(object)) {
      if (key && THEME_KEYS.includes(key)) report(ctx, SECTION, property.start, `\`${key}\` is removed with its component, put these classes on the element that replaces it`)
    }
  }

  walkComponents(ctx, (element, component) => {
    if (component === 'Theme') {
      for (const attribute of attributesOf(element)) {
        if (attribute.kind === 'bind' && ['ui', 'props'].includes(attribute.name)) themeKeys(attribute.expression)
      }
    } else if (COMPONENTS.includes(component)) {
      report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}${component} is removed, use ${advice(component)}`)
    }
  })

  for (const object of configObjects(ctx)) themeKeys(object)

  // The components from `#components` and their types from `@nuxt/ui`, imported or re-exported, aliases included
  const prefix = ctx.prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const exported = new RegExp(`^(?:(?:Lazy)?${prefix}(?:${COMPONENTS.join('|')})|(?:${COMPONENTS.join('|')})(?:Props|Slots))$`)
  const statements = ctx.scripts.flatMap(script => script.body.filter((statement: Node) => ['ImportDeclaration', 'ExportNamedDeclaration'].includes(statement.type) && /^(?:@nuxt\/ui|#components)$/.test(statement.source?.value)))
  for (const statement of statements) {
    for (const specifier of statement.specifiers) {
      const name = statement.type === 'ImportDeclaration' ? importedName(specifier) : specifier.type === 'ExportSpecifier' ? specifier.local.name ?? specifier.local.value : undefined
      if (name && exported.test(name)) report(ctx, SECTION, specifier.start, `\`${name}\` is removed with its component, use ${advice(name)}`)
    }
  }
  // `import type * as UI from '@nuxt/ui'` then `UI.PageGridProps`, or `:is="UI.UPageGrid"` in the template
  const { namespaces } = localNames(ctx, /^(?:@nuxt\/ui|#components)$/, [])
  if (namespaces.size) {
    for (const expression of expressions(ctx)) {
      walk(expression, (node: Node) => {
        for (const [name, target] of namespaceNames(node, namespaces)) {
          if (exported.test(name)) report(ctx, SECTION, target.start, `\`${name}\` is removed with its component, use ${advice(name)}`)
        }
      })
    }
  }

  // Selectors that target the removed roots, in templates, scripts and styles
  for (const match of ctx.code.matchAll(/(?:data-slot\s*=\s*|data-\[slot=)\\?["']?(page-(?:grid|columns|list))(?![\w-])/g)) {
    report(ctx, SECTION, match.index, `\`data-slot="${match[1]}"\` is removed with its component, target the element that replaces it`)
  }

  // A name of the library, not one of the app's own components
  const file = new RegExp(`@nuxt/ui/.*/(?:${COMPONENTS.join('|')})\\.vue$`)
  const isComponent = (value: string) => COMPONENTS.includes(componentName(value, ctx.prefix) ?? '') || file.test(value)
  for (const expression of expressions(ctx)) {
    walk(expression, (node: Node) => {
      if (isString(node) && isComponent(node.value)) {
        report(ctx, SECTION, node.start, `\`${node.value}\` is removed, use ${advice(componentName(node.value, ctx.prefix) ?? node.value)}`)
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
