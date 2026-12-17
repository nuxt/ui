import type { Context, Node } from '../ast'
import { configObjects, expressions, isString, properties, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, localeMessages, walkComponents } from '../components'
import { importedName } from '../imports'

const SECTION = 'auth-form'

/**
 * `AuthForm` is removed. Its fields, providers and slots become the app's own `Form`, so each
 * use is reported.
 */
function run(ctx: Context) {
  const themeKeys = (object: Node | undefined) => {
    for (const [key, property] of properties(object)) {
      if (key === 'authForm') report(ctx, SECTION, property.start, '`authForm` is removed with its component, put these classes on the form that replaces it')
    }
  }

  walkComponents(ctx, (element, component) => {
    if (component === 'Theme') {
      for (const attribute of attributesOf(element)) {
        if (attribute.kind === 'bind' && ['ui', 'props'].includes(attribute.name)) themeKeys(attribute.expression)
      }
    } else if (component === 'AuthForm') {
      report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}AuthForm is removed, build the form with ${ctx.prefix}Form, ${ctx.prefix}FormField and its inputs`)
    }
  })

  for (const object of configObjects(ctx)) themeKeys(object)

  for (const messages of localeMessages(ctx)) {
    for (const [key, property] of properties(messages)) {
      if (key === 'authForm') report(ctx, SECTION, property.start, '`authForm` is removed with its component, the labels of the form that replaces it are the app\'s own')
    }
  }

  // The component from `#components` and its types from `@nuxt/ui`, imported or re-exported, aliases included
  const exported = new RegExp(`^(?:(?:Lazy)?${ctx.prefix}AuthForm|AuthForm(?:Props|Emits|Slots|Field|InputField|InputFieldType|SelectField|CheckboxField|OtpField))$`)
  const statements = ctx.scripts.flatMap(script => script.body.filter((statement: Node) => ['ImportDeclaration', 'ExportNamedDeclaration'].includes(statement.type) && /^(?:@nuxt\/ui|#components)$/.test(statement.source?.value)))
  for (const statement of statements) {
    for (const specifier of statement.specifiers) {
      const name = statement.type === 'ImportDeclaration' ? importedName(specifier) : specifier.type === 'ExportSpecifier' ? specifier.local.name ?? specifier.local.value : undefined
      if (name && exported.test(name)) report(ctx, SECTION, specifier.start, `\`${name}\` is removed with its component, build the form with ${ctx.prefix}Form`)
    }
  }

  // Selectors that target the removed parts, in templates, scripts and styles
  for (const match of ctx.code.matchAll(/(?:data-slot\s*[$*^|~]?=\s*|data-\[slot[$*^|~]?=)\\?["']?(auth-form(?:-[\w-]+)?)(?![\w-])/g)) {
    report(ctx, SECTION, match.index, `\`data-slot="${match[1]}"\` is removed with its component, target the form that replaces it`)
  }

  // A name of the library, not one of the app's own components
  const component = new RegExp(`^(?:Lazy)?${ctx.prefix}AuthForm$|@nuxt/ui/.*/AuthForm\\.vue$`)
  for (const expression of expressions(ctx)) {
    walk(expression, (node: Node) => {
      if (isString(node) && component.test(node.value)) {
        report(ctx, SECTION, node.start, `\`${node.value}\` is removed, build the form with ${ctx.prefix}Form`)
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
