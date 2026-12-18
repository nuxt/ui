import type { Context, Node } from '../ast'
import { componentName, configObjects, expressions, isString, properties, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, localeMessages, walkComponents } from '../components'
import { importedName, localNames, namespaceMember } from '../imports'

const SECTION = 'content-search'

const COMPONENTS = ['ContentSearch', 'ContentSearchButton']
const THEME_KEYS = ['contentSearch', 'contentSearchButton']

/**
 * `ContentSearch`, `ContentSearchButton` and `useContentSearch` are removed. The search the
 * app builds instead has its own data and open state, so each use is reported.
 */
function run(ctx: Context) {
  const themeKeys = (object: Node | undefined) => {
    for (const [key, property] of properties(object)) {
      if (key && THEME_KEYS.includes(key)) report(ctx, SECTION, property.start, `\`${key}\` is removed with its component, move these classes to the Modal and CommandPalette that replace it`)
    }
  }

  walkComponents(ctx, (element, component) => {
    if (component === 'Theme') {
      for (const attribute of attributesOf(element)) {
        if (attribute.kind === 'bind' && ['ui', 'props'].includes(attribute.name)) themeKeys(attribute.expression)
      }
    } else if (COMPONENTS.includes(component)) {
      report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}${component} is removed, build the search with ${ctx.prefix}Modal and ${ctx.prefix}CommandPalette`)
    }
  })

  for (const object of configObjects(ctx)) themeKeys(object)

  for (const messages of localeMessages(ctx)) {
    for (const [key, property] of properties(messages)) {
      if (key && THEME_KEYS.includes(key)) report(ctx, SECTION, property.start, `\`${key}\` is removed with its component, the labels of the search that replaces it are the app's own`)
    }
  }

  // The components from `#components`, their types from `@nuxt/ui` and the composable, imported or re-exported, aliases included
  const prefix = ctx.prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const source = /^(?:@nuxt\/ui(?:\/composables(?:\/useContentSearch(?:\.js)?)?|\/runtime\/composables\/useContentSearch(?:\.js)?)?|#ui\/composables\/useContentSearch(?:\.js)?|#components|#imports)$/
  const imported = new RegExp(`^(?:(?:(?:Lazy)?${prefix})?ContentSearch(?:Button)?|ContentSearch(?:Button)?(?:Link|File|Result|Options|Status|Fn|Item|Props|Emits|Slots)|useContentSearch)$`)
  const statements = ctx.scripts.flatMap(script => script.body.filter((statement: Node) => ['ImportDeclaration', 'ExportNamedDeclaration'].includes(statement.type) && source.test(statement.source?.value)))
  for (const statement of statements) {
    for (const specifier of statement.specifiers) {
      const name = statement.type === 'ImportDeclaration' ? importedName(specifier) : specifier.type === 'ExportSpecifier' ? specifier.local.name ?? specifier.local.value : undefined
      if (name && imported.test(name)) report(ctx, SECTION, specifier.start, `\`${name}\` is removed, build the search with ${ctx.prefix}Modal and ${ctx.prefix}CommandPalette`)
    }
  }

  // The composable, auto-imported, and `UI.ContentSearchLink` or `:is="UI.UContentSearch"` through a namespace
  const { namespaces } = localNames(ctx, source, [])
  // An app's own `useContentSearch`, declared or imported from elsewhere at the top of a script
  const own = ctx.scripts.some(script => script.body.map((statement: Node) => statement.type === 'ExportNamedDeclaration' && statement.declaration ? statement.declaration : statement).some((statement: Node) =>
    (statement.type === 'FunctionDeclaration' && statement.id?.name === 'useContentSearch')
    || (statement.type === 'VariableDeclaration' && statement.declarations.some((declarator: Node) => declarator.id.type === 'Identifier' && declarator.id.name === 'useContentSearch'))
    || (statement.type === 'ImportDeclaration' && !source.test(statement.source.value) && statement.specifiers.some((specifier: Node) => specifier.local.name === 'useContentSearch'))))
  const locale = new RegExp(`^(?:${THEME_KEYS.join('|')})\\.`)
  for (const expression of expressions(ctx)) {
    walk(expression, (node: Node, parent?: Node) => {
      if (!own && node.type === 'CallExpression' && node.callee.type === 'Identifier' && node.callee.name === 'useContentSearch') {
        report(ctx, SECTION, node.start, '`useContentSearch` is removed, share the open state of the search with a ref of the app')
      }
      // `t('contentSearchButton.label')` reads a removed locale key, `t(\`contentSearch.${key}\`)` only as a translation call
      const callee = parent?.type === 'CallExpression' ? parent.callee : undefined
      const translated = ['t', '$t'].includes(callee?.type === 'Identifier' ? callee.name : callee?.type === 'MemberExpression' && !callee.computed ? callee.property.name : '')
      const text = node.type === 'StringLiteral' ? node.value : node.type === 'TemplateLiteral' && (!node.expressions.length || translated) ? node.quasis[0].value.cooked : undefined
      if (text && locale.test(text)) {
        report(ctx, SECTION, node.start, `\`${text}\` is removed with its component, the labels of the search that replaces it are the app's own`)
      }
      const name = namespaces.size ? namespaceMember(node, namespaces) : undefined
      if (name && imported.test(name)) report(ctx, SECTION, node.start, `\`${name}\` is removed, build the search with ${ctx.prefix}Modal and ${ctx.prefix}CommandPalette`)
    })
  }

  // Selectors that target the removed parts, in templates, scripts and styles
  for (const match of ctx.code.matchAll(/(?:data-slot\s*[~|^$*]?=\s*|data-\[slot[~|^$*]?=)\\?["']?(content-search(?:-[\w-]*)?)(?![\w-])/g)) {
    report(ctx, SECTION, match.index, `\`data-slot="${match[1]}"\` is removed with its component, target the markup that replaces it`)
  }

  // The v4 search modal was `data-slot="modal"`, which no slot has anymore: the selector would match every Modal root
  for (const match of ctx.code.matchAll(/(?:\[\s*data-slot\s*|data-\[slot)=\s*\\?["']?modal(?![\w-])/g)) {
    report(ctx, SECTION, match.index, '`data-slot="modal"` was the ContentSearch and DashboardSearch modal, both removed. If it targeted them, target the Modal that replaces them')
  }

  // A name of the library, not one of the app's own components
  const file = new RegExp(`(?:@nuxt/ui|#ui)/.*/(?:${COMPONENTS.join('|')})\\.vue$`)
  const isComponent = (value: string) => COMPONENTS.includes(componentName(value, ctx.prefix) ?? '') || file.test(value)
  for (const expression of expressions(ctx)) {
    walk(expression, (node: Node) => {
      if (isString(node) && isComponent(node.value)) {
        report(ctx, SECTION, node.start, `\`${node.value}\` is removed, build the search with ${ctx.prefix}Modal and ${ctx.prefix}CommandPalette`)
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
