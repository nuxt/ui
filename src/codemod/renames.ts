import { camelCase, kebabCase } from 'scule'
import type { Context, ElementNode, Node } from './ast'
import { componentName, configObjects, expressions, isObject, isString, properties, record, renameKeys, report, setString, walk } from './ast'
import { attributesOf, COMPONENT_FILE, localeMessages, renamedTag, renameTag, tagRanges, walkComponents } from './components'
import { importedName, localNames, namespaceMember } from './imports'
import { texts } from './strings'

/** A v4 component renamed or merged into another. */
export interface ComponentRename {
  /** The v5 component. */
  to: string
  /** Exported types renamed with it, `ContentTocProps` to `PageTocProps`. Others named after the component are reported. */
  types?: Record<string, string>
  /** Its `app.config.ts` key, `<UTheme>` key and locale namespace move to the new name: false when they merge into another. */
  keys?: boolean
  /** Its locale namespace moves with `keys`: false when the new component has none, the migration of its section reports it. */
  locale?: boolean
  /** Its slots keep their names, so a `data-slot` selector only changes its prefix. Otherwise the selector is reported. */
  slots?: boolean
}

/** The identifiers of a script that read `name`: references, not object keys or member names. */
function references(script: Node, name: string): { node: Node, shorthand: boolean }[] {
  const out: { node: Node, shorthand: boolean }[] = []
  walk(script, (node, parent) => {
    // `<UContentToc />` in TSX, `<UContentToc.x>` too
    if (node.type === 'JSXIdentifier' && node.name === name) {
      if (((parent?.type === 'JSXOpeningElement' || parent?.type === 'JSXClosingElement') && parent.name === node) || (parent?.type === 'JSXMemberExpression' && parent.object === node)) out.push({ node, shorthand: false })
      return
    }
    if (node.type !== 'Identifier' || node.name !== name) return
    if ((parent?.type === 'MemberExpression' || parent?.type === 'OptionalMemberExpression') && parent.property === node && !parent.computed) return
    if ((parent?.type === 'ObjectProperty' || parent?.type === 'ObjectMethod' || parent?.type === 'ClassProperty' || parent?.type === 'ClassMethod') && parent.key === node && !parent.computed && !parent.shorthand) return
    if ((parent?.type === 'TSPropertySignature' || parent?.type === 'TSMethodSignature') && parent.key === node) return
    if (parent?.type === 'ImportSpecifier' || parent?.type === 'ExportSpecifier') return
    if (parent?.type === 'TSQualifiedName' && parent.right === node) return
    out.push({ node, shorthand: parent?.type === 'ObjectProperty' && parent.shorthand })
  })
  return out
}

/** Renames a local name across the scripts and template expressions of a file: `:is="UContentToc"`. */
export function renameReferences(ctx: Context, from: string, to: string): number {
  let count = 0
  // `export { ContentTocProps }` keeps its public name: `export { PageTocProps as ContentTocProps }`
  for (const script of ctx.scripts) {
    for (const statement of script.body) {
      if (statement.type !== 'ExportNamedDeclaration' || statement.source) continue
      for (const specifier of statement.specifiers) {
        if (specifier.type !== 'ExportSpecifier' || specifier.local.name !== from) continue
        ctx.s.overwrite(specifier.local.start, specifier.local.end, specifier.exported.start === specifier.local.start ? `${to} as ${from}` : to)
        count++
      }
    }
  }
  // `<script setup generic="T extends ContentNavigationLink">`
  for (const match of ctx.code.matchAll(/<script\s[^>]*?\bgeneric\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    const value = match[1] ?? match[2]!
    const start = match.index + match[0].length - value.length - 1
    // A type reference, not a string literal type like `kind: 'ContentNavigationLink'`
    for (const name of value.matchAll(new RegExp(`(?<!['"\\w])${from}(?!['"\\w])`, 'g'))) {
      ctx.s.overwrite(start + name.index, start + name.index + from.length, to)
      count++
    }
  }
  for (const script of expressions(ctx)) {
    // A shorthand `{ UContentToc }` holds the key and the value at the same range
    const seen = new Set<number>()
    for (const { node, shorthand } of references(script, from)) {
      if (seen.has(node.start)) continue
      seen.add(node.start)
      // `{ UContentToc }` keeps its key: `{ UContentToc: UPageToc }`
      ctx.s.overwrite(node.start, node.end, shorthand ? `${from}: ${to}` : to)
      count++
    }
  }
  return count
}

const SOURCE = /^@nuxt\/ui(?:\/|$)/
const COMPONENTS_SOURCE = /^(?:#components|#imports)$/
/** A theme the module writes or ships: `#build/ui/content/content-toc`, `@nuxt/ui/runtime/theme/content/content-toc`. */
const THEME = /^(#build\/ui\/|(?:@nuxt\/ui|#ui)\/(?:runtime\/)?theme\/)((?:content\/)?[a-z-]+)(\.[cm]?[jt]s)?$/

/**
 * Renames v4 components everywhere a file names them: tags, `#components` and file imports,
 * `resolveComponent`, exported types, theme imports, `data-slot` selectors, and with `keys`,
 * the `app.config.ts` key, `<UTheme>` keys and locale namespaces.
 */
export function renameComponents(ctx: Context, section: string, renames: Record<string, ComponentRename>, skip?: (element: ElementNode, component: string) => boolean) {
  const prefix = ctx.prefix

  // Tags that read a file import follow it: `import UContentToc from '…'` is renamed below, unless one of its tags is skipped
  const fileTags = new Map<string, ElementNode[]>()
  const skipped = new Set<string>()
  walkComponents(ctx, (element, component) => {
    const rename = renames[component]
    if (!rename) return
    if (skip?.(element, component)) {
      skipped.add(component)
      return
    }
    if (renameTag(ctx, element, component, rename.to)) record(ctx, section)
    else if (componentName(element.tag, prefix) === component) fileTags.set(component, [...fileTags.get(component) ?? [], element])
  })

  // `<UTheme :ui="{ contentToc }" :props="{ contentToc }" :variants="{ contentToc }">`
  const keyed = Object.fromEntries(Object.entries(renames).filter(([, rename]) => rename.keys !== false).map(([from, rename]) => [camelCase(from), camelCase(rename.to)]))
  const merged = Object.entries(renames).filter(([, rename]) => rename.keys === false)
  const collide = (where: string) => (property: Node, key: string, to: string) => report(ctx, section, property.start, `\`${key}\` in ${where}: \`${to}\` is already set, merge \`${key}\` into it`)
  walkComponents(ctx, (element, component) => {
    if (component !== 'Theme') return
    for (const attribute of attributesOf(element)) {
      if (attribute.kind !== 'bind' || !['ui', 'props', 'variants'].includes(attribute.name) || !isObject(attribute.expression)) continue
      record(ctx, section, renameKeys(ctx, attribute.expression, keyed, collide(`\`${attribute.name}\` on ${prefix}Theme`)))
      for (const [key, property] of properties(attribute.expression)) {
        const from = merged.find(([name]) => camelCase(name) === key)
        if (from) report(ctx, section, property.start, `\`${key}\` in \`${attribute.name}\` on ${prefix}Theme: ${prefix}${from[0]} is now ${prefix}${from[1].to}, move these to \`${camelCase(from[1].to)}\` and check them against its section`)
      }
    }
  })

  // App config and Vue plugin `ui` objects
  for (const ui of configObjects(ctx)) {
    if (!properties(ui).some(([key, property]) => isObject(property.value) || (key && keyed[key]))) continue
    record(ctx, section, renameKeys(ctx, ui, keyed, collide('`ui`')))
    for (const [key, property] of properties(ui)) {
      const from = isObject(property.value) && merged.find(([name]) => camelCase(name) === key)
      if (from) report(ctx, section, property.start, `\`ui.${key}\`: ${prefix}${from[0]} is now ${prefix}${from[1].to}, move this theme to \`${camelCase(from[1].to)}\` and check it against its section`)
    }
  }

  // Locale namespaces
  const locales = Object.fromEntries(Object.entries(renames).filter(([, rename]) => rename.keys !== false && rename.locale !== false).map(([from, rename]) => [camelCase(from), camelCase(rename.to)]))
  for (const messages of localeMessages(ctx)) {
    record(ctx, section, renameKeys(ctx, messages, locales, collide('the locale messages')))
    for (const [key, property] of properties(messages)) {
      const from = merged.find(([name]) => camelCase(name) === key)
      if (from) report(ctx, section, property.start, `\`${key}\` locale messages: ${prefix}${from[0]} is now ${prefix}${from[1].to}, move the keys it still reads to \`${camelCase(from[1].to)}\``)
    }
  }
  // `t('contentToc.title')`, Nuxt UI's `useLocale()` or an app's own vue-i18n
  for (const script of expressions(ctx)) {
    walk(script, (node: Node) => {
      if (node.type !== 'CallExpression' || !isString(node.arguments[0])) return
      const callee = node.callee
      if (!['t', '$t'].includes(callee.type === 'Identifier' ? callee.name : callee.type === 'MemberExpression' && !callee.computed ? callee.property.name : '')) return
      const [key, ...path] = node.arguments[0].value.split('.')
      if (!path.length || !locales[key!]) return
      report(ctx, section, node.arguments[0].start, `If \`${node.arguments[0].value}\` reads the Nuxt UI locale, it is now \`${[locales[key!], ...path].join('.')}\``)
    })
  }

  /** Renames the types `statement` imports or re-exports, a re-export keeping its public name. */
  function renameTypes(statement: Node) {
    for (const specifier of statement.specifiers) {
      const exported = specifier.type === 'ExportSpecifier'
      const name = exported ? specifier.local.name ?? specifier.local.value : importedName(specifier)
      if (!name) continue
      const owner = Object.keys(renames).filter(component => name.startsWith(component) && /^[A-Z]|^$/.test(name.slice(component.length)))
        .sort((a, b) => b.length - a.length)[0]
      if (!owner) continue
      const to = renames[owner]!.types?.[name]
      if (to === name) continue
      if (!to) {
        report(ctx, section, specifier.start, `\`${name}\`: ${prefix}${owner} is now ${prefix}${renames[owner]!.to}, use its types`)
        continue
      }
      if (exported) {
        ctx.s.overwrite(specifier.local.start, specifier.local.end, specifier.exported.start === specifier.local.start ? `${to} as ${name}` : to)
        record(ctx, section)
        continue
      }
      ctx.s.overwrite(specifier.imported.start, specifier.imported.end, to)
      // `{ ContentTocProps }` is both the imported and the local name
      if (specifier.local.start === specifier.imported.start) renameReferences(ctx, name, to)
      record(ctx, section)
    }
  }

  for (const script of ctx.scripts) {
    for (const statement of script.body) {
      if (statement.type !== 'ImportDeclaration') continue
      const from = statement.source.value
      // `@nuxt/ui/components/content/ContentToc.vue`
      const file = typeof from === 'string' ? COMPONENT_FILE.exec(from) : null
      if (file && renames[file[2]!]) {
        const rename = renames[file[2]!]!
        setString(ctx, statement.source, `${file[1]}${rename.to}${file[3]}`)
        record(ctx, section)
        // `import UContentToc from '…'` takes the new name with its tags. Any other local name stays
        for (const specifier of statement.specifiers) {
          if (specifier.type === 'ImportDefaultSpecifier' && specifier.local.name === `${prefix}${file[2]}` && !skipped.has(file[2]!)) {
            ctx.s.overwrite(specifier.local.start, specifier.local.end, `${prefix}${rename.to}`)
            renameReferences(ctx, specifier.local.name, `${prefix}${rename.to}`)
            for (const element of fileTags.get(file[2]!) ?? []) {
              for (const [start, end] of tagRanges(element)) ctx.s.overwrite(start, end, renamedTag(element.tag, file[2]!, rename.to))
            }
          }
        }
      }
      // `import theme from '#build/ui/content/content-toc'`
      const theme = typeof from === 'string' ? THEME.exec(from) : null
      const themed = theme && Object.keys(renames).find(component => [kebabCase(component), `content/${kebabCase(component)}`].includes(theme[2]!))
      if (themed) {
        const rename = renames[themed]!
        const path = `${theme[1]}${kebabCase(rename.to)}`
        if (rename.keys === false) {
          report(ctx, section, statement.source.start, `\`${from}\`: ${prefix}${themed} is now ${prefix}${rename.to}, import \`${path}\` and check it against its section`)
        } else {
          setString(ctx, statement.source, `${path}${theme[3] ?? ''}`)
          record(ctx, section)
        }
        continue
      }
      // `import { UContentToc, LazyUContentToc } from '#components'`
      if (COMPONENTS_SOURCE.test(from)) {
        for (const specifier of statement.specifiers) {
          const name = importedName(specifier)
          const component = name && componentName(name, prefix)
          const rename = component && renames[component]
          if (!rename || !name) continue
          const to = name.slice(0, -component.length) + rename.to
          ctx.s.overwrite(specifier.imported.start, specifier.imported.end, to)
          if (specifier.local.name === name && specifier.local.start === specifier.imported.start) renameReferences(ctx, name, to)
          record(ctx, section)
          // The codemod reads props in templates only
          for (const script of ctx.scripts) {
            walk(script, (node) => {
              if (node.type === 'JSXOpeningElement' && node.name.type === 'JSXIdentifier' && node.name.name === specifier.local.name) {
                report(ctx, section, node.start, `\`<${specifier.local.name}>\` in JSX: ${prefix}${component} is now ${prefix}${rename.to}, check its props against its section`)
              }
            })
          }
        }
        continue
      }
      if (!SOURCE.test(from) && !file) continue
      renameTypes(statement)
    }
  }

  // `UI.ContentTocLink` or `C.UContentToc` through a namespace import
  const namespaces = new Set([...localNames(ctx, SOURCE, []).namespaces, ...localNames(ctx, COMPONENTS_SOURCE, []).namespaces])
  if (namespaces.size) {
    for (const expression of expressions(ctx)) {
      walk(expression, (node: Node) => {
        // `<C.UContentToc />` in TSX
        const name = node.type === 'JSXMemberExpression' && node.object.type === 'JSXIdentifier' && namespaces.has(node.object.name) ? node.property.name : namespaceMember(node, namespaces)
        if (!name) return
        const component = componentName(name, prefix)
        const owner = component && renames[component] ? component : Object.keys(renames).filter(c => name.startsWith(c) && /^[A-Z]|^$/.test(name.slice(c.length))).sort((a, b) => b.length - a.length)[0]
        if (!owner) return
        const to = component === owner ? name.slice(0, -owner.length) + renames[owner]!.to : renames[owner]!.types?.[name]
        if (to === name) return
        report(ctx, section, node.start, to ? `\`${name}\` is now \`${to}\`` : `\`${name}\`: ${prefix}${owner} is now ${prefix}${renames[owner]!.to}, use its types`)
      })
    }
  }

  // `export type { ContentTocLink } from '@nuxt/ui'` or from `#ui/…/ContentToc.vue` keeps its public name
  for (const script of ctx.scripts) {
    for (const statement of script.body) {
      if (statement.type !== 'ExportNamedDeclaration' || typeof statement.source?.value !== 'string') continue
      if (SOURCE.test(statement.source.value) || COMPONENT_FILE.test(statement.source.value)) {
        renameTypes(statement)
        continue
      }
      // `export { UContentToc as Toc } from '#components'` keeps its public name
      if (!COMPONENTS_SOURCE.test(statement.source.value)) continue
      for (const specifier of statement.specifiers) {
        if (specifier.type !== 'ExportSpecifier') continue
        const name = specifier.local.name ?? specifier.local.value
        const component = name && componentName(name, prefix)
        const rename = component && renames[component]
        if (!rename) continue
        const to = name.slice(0, -component.length) + rename.to
        ctx.s.overwrite(specifier.local.start, specifier.local.end, specifier.exported.start === specifier.local.start ? `${to} as ${name}` : to)
        record(ctx, section)
      }
    }
  }

  // `export { default } from '…/content/ContentToc.vue'`, `import('…/content/ContentToc.vue')` in scripts and templates
  for (const script of expressions(ctx)) {
    walk(script, (node) => {
      const source = ['ExportNamedDeclaration', 'ExportAllDeclaration'].includes(node.type)
        ? node.source
        : node.type === 'ImportExpression' ? node.source : node.type === 'CallExpression' && node.callee.type === 'Import' ? node.arguments[0] : undefined
      if (!isString(source)) return
      const file = COMPONENT_FILE.exec(source.value)
      const theme = THEME.exec(source.value)
      const themed = theme && Object.keys(renames).find(component => [kebabCase(component), `content/${kebabCase(component)}`].includes(theme[2]!))
      if (file && renames[file[2]!]) {
        setString(ctx, source, `${file[1]}${renames[file[2]!]!.to}${file[3]}`)
        record(ctx, section)
      } else if (themed) {
        setString(ctx, source, `${theme[1]}${kebabCase(renames[themed]!.to)}${theme[3] ?? ''}`)
        record(ctx, section)
      }
    })
  }

  // `resolveComponent('UContentToc')`, in a script or the template
  for (const script of expressions(ctx)) {
    walk(script, (node) => {
      if (node.type !== 'CallExpression' || node.callee.type !== 'Identifier' || node.callee.name !== 'resolveComponent' || !isString(node.arguments[0])) return
      const name = node.arguments[0].value
      const component = componentName(name, prefix)
      const rename = component && renames[component]
      if (!rename) return
      // `u-content-toc` keeps its kebab case
      const [length, to] = /^[a-z]/.test(name) ? [kebabCase(component).length, kebabCase(rename.to)] : [component.length, rename.to]
      setString(ctx, node.arguments[0], name.slice(0, -length) + to)
      record(ctx, section)
    })
  }

  // `[data-slot="content-surround-link"]`: the prefix follows the component. Where the slots changed too, the selector is reported
  const prefixes = Object.keys(renames).map(component => kebabCase(component)).sort((a, b) => b.length - a.length)
  const selector = new RegExp(`((?:\\[\\s*data-slot\\s*|data-\\[slot)\\s*[~|^$*]?=\\s*\\\\?["']?)(${prefixes.join('|')})(?:((?:-[a-z-]+)?\\\\?["']?\\s*\\])|(?![a-z]))`, 'g')
  for (const text of texts(ctx)) {
    if (text.kind === 'attribute') continue
    for (const match of text.value.matchAll(selector)) {
      const component = Object.keys(renames).find(name => kebabCase(name) === match[2])!
      const rename = renames[component]!
      if (rename.slots) {
        const start = text.start + match.index + match[1]!.length
        ctx.s.overwrite(start, start + match[2]!.length, kebabCase(rename.to))
        record(ctx, section)
      } else if (match[3]) {
        report(ctx, section, text.start + match.index, `\`${match[0]}\`: ${prefix}${component} is now ${prefix}${rename.to}, its \`data-slot\` values start with \`${kebabCase(rename.to)}-\` and some slots changed, see its section`)
      }
    }
  }
}
