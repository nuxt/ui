import type { Context, Node } from '../ast'
import { componentName, configObjects, expressions, isString, properties, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, localeMessages, walkComponents } from '../components'
import { importedName, importsFrom } from '../imports'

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

  // The components from `#components`, their types from `@nuxt/ui` and the composable, aliases included
  const prefix = ctx.prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const imported = new RegExp(`^(?:(?:Lazy)?${prefix})?ContentSearch|^useContentSearch$`)
  for (const statement of importsFrom(ctx, /^(?:@nuxt\/ui(?:\/composables(?:\/useContentSearch(?:\.js)?)?|\/runtime\/composables\/useContentSearch(?:\.js)?)?|#components|#imports)$/)) {
    for (const specifier of statement.specifiers) {
      const name = importedName(specifier)
      if (name && imported.test(name)) report(ctx, SECTION, specifier.start, `\`${name}\` is removed, build the search with ${ctx.prefix}Modal and ${ctx.prefix}CommandPalette`)
    }
  }

  // The composable, auto-imported
  for (const match of ctx.code.matchAll(/\buseContentSearch\s*\(/g)) {
    report(ctx, SECTION, match.index, '`useContentSearch` is removed, share the open state of the search with a ref of the app')
  }

  // Selectors that target the removed parts, in templates, scripts and styles
  for (const match of ctx.code.matchAll(/(?:data-slot\s*=\s*\\?["']?|data-\[slot=)(content-search[\w-]*)/g)) {
    report(ctx, SECTION, match.index, `\`data-slot="${match[1]}"\` is removed with its component, target the markup that replaces it`)
  }

  // The v4 search modal was `data-slot="modal"`, which no slot has anymore: the selector would match every Modal root
  for (const match of ctx.code.matchAll(/(?:\[\s*data-slot\s*|data-\[slot)=\s*\\?["']?modal(?![\w-])/g)) {
    report(ctx, SECTION, match.index, '`data-slot="modal"` was the ContentSearch modal, which is removed, target the Modal that replaces it')
  }

  // A name of the library, not one of the app's own components
  const file = new RegExp(`@nuxt/ui/.*/(?:${COMPONENTS.join('|')})\\.vue$`)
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
