import type { Context, Node } from '../ast'
import { componentName, configObjects, expressions, isString, properties, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, walkComponents } from '../components'
import { importedName, localNames, namespaceNames } from '../imports'

const SECTION = 'chat-palette'

const ADVICE = 'wrap ChatMessages and ChatPrompt in your own `div`s and set `compact` on ChatMessages'

/**
 * `ChatPalette` is removed. Its wrappers and the classes it put on the prompt become the app's
 * own markup, so each use is reported.
 */
function run(ctx: Context) {
  const themeKeys = (object: Node | undefined) => {
    for (const [key, property] of properties(object)) {
      if (key === 'chatPalette') report(ctx, SECTION, property.start, '`chatPalette` is removed with its component, put these classes on the markup that replaces it')
    }
  }

  walkComponents(ctx, (element, component) => {
    if (component === 'Theme') {
      for (const attribute of attributesOf(element)) {
        if (attribute.kind === 'bind' && ['ui', 'props'].includes(attribute.name)) themeKeys(attribute.expression)
      }
    } else if (component === 'ChatPalette') {
      report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}ChatPalette is removed, ${ADVICE}`)
    }
  })

  for (const object of configObjects(ctx)) themeKeys(object)

  // The component from `#components` and its types from `@nuxt/ui`, imported or re-exported, aliases included
  const prefix = ctx.prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const source = /^(?:@nuxt\/ui|#components)$/
  const exported = new RegExp(`^(?:(?:Lazy)?${prefix}ChatPalette|ChatPalette(?:Props|Slots))$`)
  const statements = ctx.scripts.flatMap(script => script.body.filter((statement: Node) => ['ImportDeclaration', 'ExportNamedDeclaration'].includes(statement.type) && source.test(statement.source?.value)))
  for (const statement of statements) {
    for (const specifier of statement.specifiers) {
      const name = statement.type === 'ImportDeclaration' ? importedName(specifier) : specifier.type === 'ExportSpecifier' ? specifier.local.name ?? specifier.local.value : undefined
      if (name && exported.test(name)) report(ctx, SECTION, specifier.start, `\`${name}\` is removed with its component, ${ADVICE}`)
    }
  }
  // `import type * as UI from '@nuxt/ui'` then `UI.ChatPaletteProps`, or `:is="UI.UChatPalette"` in the template
  const { namespaces } = localNames(ctx, source, [])
  if (namespaces.size) {
    for (const expression of expressions(ctx)) {
      walk(expression, (node: Node) => {
        for (const [name, target] of namespaceNames(node, namespaces)) {
          if (exported.test(name)) report(ctx, SECTION, target.start, `\`${name}\` is removed with its component, ${ADVICE}`)
        }
      })
    }
  }

  // Selectors that target the removed parts, in templates, scripts and styles
  for (const match of ctx.code.matchAll(/(?:data-slot\s*[$*^|~]?=\s*|data-\[slot[$*^|~]?=)\\?["']?(chat-palette(?:-[\w-]*)?)(?![\w-])/g)) {
    report(ctx, SECTION, match.index, `\`data-slot="${match[1]}"\` is removed with its component, target the markup that replaces it`)
  }

  // A name of the library, not one of the app's own components
  const file = /(?:@nuxt\/ui|#ui)\/.*\/ChatPalette\.vue$/
  for (const expression of expressions(ctx)) {
    walk(expression, (node: Node) => {
      if (isString(node) && (componentName(node.value, ctx.prefix) === 'ChatPalette' || file.test(node.value))) {
        report(ctx, SECTION, node.start, `\`${node.value}\` is removed, ${ADVICE}`)
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
