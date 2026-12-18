import { camelCase, kebabCase } from 'scule'
import type { Context, ElementNode, Node } from './ast'
import { componentName, configObjects, isObject, isString, properties, record, renameKeys, report, setString, walk } from './ast'
import { attributesOf, COMPONENT_FILE, localeMessages, renameTag, walkComponents } from './components'
import { importedName } from './imports'
import { texts } from './strings'

/** A v4 component renamed or merged into another. */
export interface ComponentRename {
  /** The v5 component. */
  to: string
  /** Exported types renamed with it, `ModalProps` to `DialogProps`. Others named after the component are reported. */
  types?: Record<string, string>
  /** Its `app.config.ts` key, `<UTheme>` key and locale namespace move to the new name: false when they merge into another. */
  keys?: boolean
  /** Its locale namespace moves with `keys`: false when the new component has none, the migration of its section reports it. */
  locale?: boolean
}

/** The identifiers of a script that read `name`: references, not object keys or member names. */
function references(script: Node, name: string): Node[] {
  const out: Node[] = []
  walk(script, (node, parent) => {
    // `<UModal>` and `</UModal>` in JSX, `<UModal.x>` too
    if (node.type === 'JSXIdentifier' && node.name === name) {
      if (((parent?.type === 'JSXOpeningElement' || parent?.type === 'JSXClosingElement') && parent.name === node) || (parent?.type === 'JSXMemberExpression' && parent.object === node)) out.push(node)
      return
    }
    if (node.type !== 'Identifier' || node.name !== name) return
    if ((parent?.type === 'MemberExpression' || parent?.type === 'OptionalMemberExpression') && parent.property === node && !parent.computed) return
    if ((parent?.type === 'ObjectProperty' || parent?.type === 'ObjectMethod' || parent?.type === 'ClassProperty') && parent.key === node && !parent.computed && !parent.shorthand) return
    if (parent?.type === 'TSPropertySignature' && parent.key === node) return
    if (parent?.type === 'ImportSpecifier' || parent?.type === 'ExportSpecifier') return
    if (parent?.type === 'TSQualifiedName' && parent.right === node) return
    out.push(node)
  })
  return out
}

/** Renames a local name across the scripts of a file. */
export function renameReferences(ctx: Context, from: string, to: string): number {
  let count = 0
  for (const script of ctx.scripts) {
    // A shorthand `{ UModal }` holds the key and the value at the same range
    const seen = new Set<number>()
    for (const node of references(script, from)) {
      if (seen.has(node.start)) continue
      seen.add(node.start)
      ctx.s.overwrite(node.start, node.end, to)
      count++
    }
  }
  return count
}

const SOURCE = /^@nuxt\/ui(?:\/|$)/
const COMPONENTS_SOURCE = /^(?:#components|#imports)$/
/** A theme the module writes: `#build/ui/modal`, `#build/ui/content/content-toc`. */
export const THEME = /^#build\/ui\/((?:content\/)?[a-z-]+)(\.[cm]?[jt]s)?$/
/** v5 themes written under `content/`. */
const CONTENT_THEMES = new Set(['PageSurround', 'PageToc'])

/**
 * Renames v4 components everywhere a file names them: tags, `#components` and file imports,
 * `resolveComponent`, exported types, and with `keys`, the `app.config.ts` key, `<UTheme>` keys and locale namespaces.
 */
export function renameComponents(ctx: Context, section: string, renames: Record<string, ComponentRename>, skip?: (element: ElementNode, component: string) => boolean) {
  const prefix = ctx.prefix

  walkComponents(ctx, (element, component) => {
    const rename = renames[component]
    if (!rename || skip?.(element, component)) return
    // A tag that reads a file import follows its import, renamed below
    if (renameTag(ctx, element, component, rename.to)) record(ctx, section)
  })

  // `<UTheme :ui="{ modal }" :props="{ modal }">`
  const keyed = Object.fromEntries(Object.entries(renames).filter(([, rename]) => rename.keys !== false).map(([from, rename]) => [camelCase(from), camelCase(rename.to)]))
  const merged = Object.entries(renames).filter(([, rename]) => rename.keys === false)
  const collide = (where: string) => (property: Node, key: string, to: string) => report(ctx, section, property.start, `\`${key}\` in ${where}: \`${to}\` is already set, merge \`${key}\` into it`)
  walkComponents(ctx, (element, component) => {
    if (component !== 'Theme') return
    for (const attribute of attributesOf(element)) {
      if (attribute.kind !== 'bind' || !['ui', 'props'].includes(attribute.name) || !isObject(attribute.expression)) continue
      record(ctx, section, renameKeys(ctx, attribute.expression, keyed, collide(`\`${attribute.name}\` on ${prefix}Theme`)))
      for (const [key, property] of properties(attribute.expression)) {
        const from = merged.find(([name]) => camelCase(name) === key)
        if (from) report(ctx, section, property.start, `\`${key}\` in \`${attribute.name}\` on ${prefix}Theme: ${prefix}${from[0]} is now ${prefix}${from[1].to}, move these to \`${camelCase(from[1].to)}\` and check them against its section`)
      }
    }
  })

  // App config and Vue plugin `ui` objects
  for (const ui of configObjects(ctx)) {
    const themed = properties(ui).filter(([, property]) => isObject(property.value))
    if (!themed.length) continue
    record(ctx, section, renameKeys(ctx, ui, keyed, collide('`ui`')))
    for (const [key, property] of themed) {
      const from = merged.find(([name]) => camelCase(name) === key)
      if (from) report(ctx, section, property.start, `\`ui.${key}\`: ${prefix}${from[0]} is now ${prefix}${from[1].to}, move this theme to \`${camelCase(from[1].to)}\` and check it against its section`)
    }
  }

  // Locale namespaces
  const namespaces = Object.fromEntries(Object.entries(renames).filter(([, rename]) => rename.keys !== false && rename.locale !== false).map(([from, rename]) => [camelCase(from), camelCase(rename.to)]))
  for (const messages of localeMessages(ctx)) {
    record(ctx, section, renameKeys(ctx, messages, namespaces, collide('the locale messages')))
    for (const [key, property] of properties(messages)) {
      const from = merged.find(([name]) => camelCase(name) === key)
      if (from) report(ctx, section, property.start, `\`${key}\` locale messages: ${prefix}${from[0]} is now ${prefix}${from[1].to}, move the keys it still reads to \`${camelCase(from[1].to)}\``)
    }
  }

  for (const script of ctx.scripts) {
    for (const statement of script.body) {
      if (statement.type !== 'ImportDeclaration') continue
      const from = statement.source.value
      // `@nuxt/ui/components/Modal.vue`
      const file = typeof from === 'string' ? COMPONENT_FILE.exec(from) : null
      if (file && renames[file[2]!]) {
        setString(ctx, statement.source, `${file[1]}${renames[file[2]!]!.to}${file[3]}`)
        record(ctx, section)
        continue
      }
      // `import theme from '#build/ui/modal'`
      const theme = typeof from === 'string' ? THEME.exec(from) : null
      const themed = theme && Object.keys(renames).find(component => [kebabCase(component), `content/${kebabCase(component)}`].includes(theme[1]!))
      if (themed) {
        const rename = renames[themed]!
        const path = `#build/ui/${CONTENT_THEMES.has(rename.to) ? 'content/' : ''}${kebabCase(rename.to)}`
        if (rename.keys === false) {
          report(ctx, section, statement.source.start, `\`${from}\`: ${prefix}${themed} is now ${prefix}${rename.to}, import \`${path}\` and check it against its section`)
        } else {
          setString(ctx, statement.source, `${path}${theme[2] ?? ''}`)
          record(ctx, section)
        }
        continue
      }
      // `import { UModal, LazyUModal } from '#components'`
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
      if (!SOURCE.test(from)) continue
      for (const specifier of statement.specifiers) {
        const name = importedName(specifier)
        if (!name) continue
        const owner = Object.keys(renames).filter(component => name.startsWith(component) && /^[A-Z]|^$/.test(name.slice(component.length)))
          .sort((a, b) => b.length - a.length)[0]
        if (!owner) continue
        const to = renames[owner]!.types?.[name]
        if (!to) {
          report(ctx, section, specifier.start, `\`${name}\`: ${prefix}${owner} is now ${prefix}${renames[owner]!.to}, use its types`)
          continue
        }
        ctx.s.overwrite(specifier.imported.start, specifier.imported.end, to)
        // `{ ModalProps }` is both the imported and the local name
        if (specifier.local.start === specifier.imported.start) renameReferences(ctx, name, to)
        record(ctx, section)
      }
    }
  }

  // `resolveComponent('UModal')`
  for (const script of ctx.scripts) {
    walk(script, (node) => {
      if (node.type !== 'CallExpression' || node.callee.type !== 'Identifier' || node.callee.name !== 'resolveComponent' || !isString(node.arguments[0])) return
      const name = node.arguments[0].value
      const component = componentName(name, prefix)
      const rename = component && renames[component]
      if (!rename) return
      setString(ctx, node.arguments[0], name.slice(0, -component.length) + rename.to)
      record(ctx, section)
    })
  }

  // `[data-slot="modal-content"]`: the slot names change with the component
  const prefixes = Object.keys(renames).map(component => kebabCase(component)).sort((a, b) => b.length - a.length)
  const selector = new RegExp(`(?:\\[\\s*data-slot\\s*|data-\\[slot)\\s*[~|^$*]?=\\s*\\\\?["']?(${prefixes.join('|')})(?:-[a-z-]+)?\\\\?["']?\\s*\\]`, 'g')
  for (const text of texts(ctx)) {
    if (text.kind === 'attribute') continue
    for (const match of text.value.matchAll(selector)) {
      const component = Object.keys(renames).find(name => kebabCase(name) === match[1])!
      report(ctx, section, text.start + match.index, `\`${match[0]}\`: ${prefix}${component} is now ${prefix}${renames[component]!.to}, its \`data-slot\` values start with \`${kebabCase(renames[component]!.to)}-\` and some slots changed, see its section`)
    }
  }
}
