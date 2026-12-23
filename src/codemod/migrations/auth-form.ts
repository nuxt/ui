import type { Context, Node } from '../ast'
import { componentName, configObjects, expressions, isString, properties, report, walk } from '../ast'
import type { Migration } from '..'
import { attributesOf, localeMessages, walkComponents } from '../components'
import { importedName, localNames, namespaceNames } from '../imports'

const SECTION = 'auth-form'

/**
 * `AuthForm` is now `AutoForm`. Its header, providers and their slots become the app's own markup
 * around it, so each use is reported.
 */
function run(ctx: Context) {
  const themeKeys = (object: Node | undefined) => {
    for (const [key, property] of properties(object)) {
      if (key === 'authForm') report(ctx, SECTION, property.start, '`authForm` is now `autoForm`, with only a `root` and a `control` slot')
    }
  }

  walkComponents(ctx, (element, component) => {
    if (component === 'Theme') {
      for (const attribute of attributesOf(element)) {
        if (attribute.kind === 'bind' && ['ui', 'props'].includes(attribute.name)) themeKeys(attribute.expression)
      }
    } else if (component === 'AuthForm') {
      report(ctx, SECTION, element.loc.start.offset, `${ctx.prefix}AuthForm is now ${ctx.prefix}AutoForm, move its title, description, icon, providers and their slots into markup around it`)
    }
  })

  for (const object of configObjects(ctx)) themeKeys(object)

  for (const messages of localeMessages(ctx)) {
    for (const [key, property] of properties(messages)) {
      if (key === 'authForm') report(ctx, SECTION, property.start, '`authForm` is now `autoForm`')
    }
  }

  // The component from `#components` and its types from `@nuxt/ui`, imported or re-exported, aliases included
  const prefix = ctx.prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const exported = new RegExp(`^(?:(?:Lazy)?${prefix}AuthForm|AuthForm(?:Props|Emits|Slots|Field|InputField|InputFieldType|SelectField|CheckboxField|OtpField))$`)
  const renamed = (name: string) => name.endsWith('InputFieldType') ? `\`${name}\` is removed, use \`Required<InputProps>['type']\`` : `\`${name}\` is now \`${name.replace('AuthForm', 'AutoForm')}\``
  const statements = ctx.scripts.flatMap(script => script.body.filter((statement: Node) => ['ImportDeclaration', 'ExportNamedDeclaration'].includes(statement.type) && /^(?:@nuxt\/ui|#components)$/.test(statement.source?.value)))
  for (const statement of statements) {
    for (const specifier of statement.specifiers) {
      const name = statement.type === 'ImportDeclaration' ? importedName(specifier) : specifier.type === 'ExportSpecifier' ? specifier.local.name ?? specifier.local.value : undefined
      if (name && exported.test(name)) report(ctx, SECTION, specifier.start, renamed(name))
    }
  }
  // `import type * as UI from '@nuxt/ui'` then `UI.AuthFormField`, or `:is="UI.UAuthForm"` in the template
  const { namespaces } = localNames(ctx, /^(?:@nuxt\/ui|#components)$/, [])
  if (namespaces.size) {
    for (const expression of expressions(ctx)) {
      walk(expression, (node: Node) => {
        for (const [name, target] of namespaceNames(node, namespaces)) {
          if (exported.test(name)) report(ctx, SECTION, target.start, renamed(name))
        }
      })
    }
  }

  // Selectors that target the removed parts, in templates, scripts and styles
  for (const match of ctx.code.matchAll(/(?:data-slot\s*[$*^|~]?=\s*|data-\[slot[$*^|~]?=)\\?["']?(auth-form(?:-[\w-]+)?)(?![\w-])/g)) {
    report(ctx, SECTION, match.index, `\`data-slot="${match[1]}"\` is removed, target \`data-slot="auto-form"\` or \`data-slot="auto-form-control"\``)
  }

  // A name of the library, not one of the app's own components
  const file = /@nuxt\/ui\/.*\/AuthForm\.vue$/
  const isComponent = (value: string) => componentName(value, ctx.prefix) === 'AuthForm' || file.test(value)
  for (const expression of expressions(ctx)) {
    walk(expression, (node: Node) => {
      if (isString(node) && isComponent(node.value)) {
        report(ctx, SECTION, node.start, `\`${node.value}\` is now ${ctx.prefix}AutoForm`)
      }
    })
  }
}

export default {
  section: SECTION,
  run
} satisfies Migration
