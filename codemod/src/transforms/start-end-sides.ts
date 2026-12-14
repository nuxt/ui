import { camelCase, pascalCase } from 'scule'
import type { AST } from 'vue-metamorph'
import type { Migration, MigrationOptions } from '../types'
import type { Node, ValueMap } from '../utils'
import { componentName, isObject, mapValue, properties, property, propName, renameKeys, renameProp } from '../utils'
import { configObjects } from '../config'

const SIDE: ValueMap = { left: 'start', right: 'end' }
const POSITION: ValueMap = {
  'top-left': 'top-start',
  'top-right': 'top-end',
  'bottom-left': 'bottom-start',
  'bottom-right': 'bottom-end'
}

/** Props that name a side, by component. They are also variants of the same name in the theme. */
const PROPS: Record<string, Record<string, ValueMap>> = {
  Chip: { position: POSITION },
  Toaster: { position: POSITION },
  Slideover: { side: SIDE },
  Drawer: { side: SIDE },
  Sidebar: { side: SIDE },
  DashboardSidebar: { side: SIDE, toggleSide: SIDE },
  ChatMessage: { side: SIDE },
  DashboardSidebarToggle: { side: SIDE },
  DashboardSidebarCollapse: { side: SIDE },
  Header: { toggleSide: SIDE },
  DashboardNavbar: { toggleSide: SIDE }
}

/** Props and variants renamed before their values are mapped. */
const RENAMED: Record<string, ValueMap> = {
  Drawer: { direction: 'side' }
}

/** Props that take an object holding a side. */
const NESTED: Record<string, Record<string, Record<string, ValueMap>>> = {
  App: { toaster: { position: POSITION } },
  ChatMessages: { user: { side: SIDE }, assistant: { side: SIDE } }
}

/** Components whose `left` and `right` slots are now `start` and `end`. */
const SLOTS = ['Header', 'Footer', 'Page', 'DashboardNavbar', 'DashboardToolbar', 'FooterColumns']

/** Components whose `left` and `right` theme slots are now `start` and `end`. */
const THEME_SLOTS = [...SLOTS, 'Banner']

/** Theme variants that aren't props. */
const VARIANTS: Record<string, Record<string, ValueMap>> = {
  ContentSurround: { direction: SIDE }
}

/** Theme variants renamed with the slots they follow: Page's `left` and `right` booleans. */
const RENAMED_VARIANTS: Record<string, ValueMap> = {
  Page: SIDE
}

/** Maps the props a `<UTheme :props>` entry or an app config `defaultVariants` sets. */
function mapProps(component: string, object: Node): { count: number, dynamic: Node[] } {
  let count = renameKeys(object, RENAMED[component] ?? {})
  const dynamic: Node[] = []
  for (const [key, prop] of properties(object)) {
    const map = PROPS[component]?.[key]
    if (!map) continue
    const result = mapValue(prop.value, map)
    count += result.count
    if (result.dynamic) dynamic.push(prop.value)
  }
  return { count, dynamic }
}

/** Rewrites one component's entry of an app config `ui` object or a `<UTheme :ui>`. */
function mapTheme(component: string, config: Node): number {
  if (!isObject(config)) return 0

  // `<UTheme :ui="{ header: { left: '...' } }">` sets slots directly
  const isConfig = ['slots', 'variants', 'defaultVariants', 'compoundVariants'].some(key => property(config, key))
  if (!isConfig) {
    return THEME_SLOTS.includes(component) ? renameKeys(config, SIDE) : 0
  }

  let count = 0
  const variantMaps = { ...PROPS[component], ...VARIANTS[component] }
  const renamed = { ...RENAMED[component], ...RENAMED_VARIANTS[component] }

  if (THEME_SLOTS.includes(component)) {
    count += renameKeys(property(config, 'slots'), SIDE)
  }

  const variants = property(config, 'variants')
  count += renameKeys(variants, renamed)
  for (const [key, variant] of properties(variants)) {
    if (variantMaps[key]) count += renameKeys(variant.value, variantMaps[key])
  }

  const defaults = property(config, 'defaultVariants')
  count += renameKeys(defaults, renamed)
  for (const [key, prop] of properties(defaults)) {
    if (variantMaps[key]) count += mapValue(prop.value, variantMaps[key]).count
  }

  const compounds = property(config, 'compoundVariants')
  for (const compound of compounds?.type === 'ArrayExpression' ? compounds.elements : []) {
    count += renameKeys(compound, renamed)
    for (const [key, prop] of properties(compound)) {
      if (variantMaps[key]) count += mapValue(prop.value, variantMaps[key]).count
    }
    if (THEME_SLOTS.includes(component)) {
      count += renameKeys(property(compound, 'class'), SIDE)
    }
  }

  return count
}

/** `<UTheme :props>` and `:ui`, keyed by component in camelCase. */
function mapByComponent(object: Node, map: (component: string, value: Node) => number): number {
  let count = 0
  for (const [key, prop] of properties(object)) {
    count += map(pascalCase(key), prop.value)
  }
  return count
}

function isSideSlot(element: AST.VElement): AST.VIdentifier | undefined {
  if (element.rawName !== 'template') return
  for (const attribute of element.startTag.attributes) {
    if (attribute.directive && attribute.key.name.name === 'slot' && attribute.key.argument?.type === 'VIdentifier' && SIDE[attribute.key.argument.name]) {
      return attribute.key.argument
    }
  }
}

interface Visit {
  count: number
  report: (node: Node, message: string) => void
}

/** Walks the template once. The codemod and the manual migration share it, the manual one with a copy of the AST. */
function visitTemplate(sfcAST: AST.VDocumentFragment, traverse: (node: AST.Node, visitor: { enterNode: (node: AST.Node) => void }) => void, { prefix }: MigrationOptions, visit: Visit) {
  traverse(sfcAST, {
    enterNode(node) {
      if (node.type !== 'VElement') return
      const component = componentName(node, prefix)
      if (!component) return

      for (const attribute of node.startTag.attributes) {
        let name = propName(attribute)
        if (!name) continue

        const rename = RENAMED[component]?.[name]
        if (rename) {
          renameProp(attribute, rename)
          name = rename
          visit.count++
        }

        const expression = attribute.directive ? attribute.value?.expression : undefined

        const map = PROPS[component]?.[name]
        if (map) {
          if (!attribute.directive) {
            const to = attribute.value && map[attribute.value.value]
            if (to) {
              attribute.value!.value = to
              visit.count++
            }
          } else if (expression) {
            const result = mapValue(expression, map)
            visit.count += result.count
            if (result.dynamic) {
              visit.report(attribute, `\`${name}\` on ${prefix}${component}: values that name a side are now ${list(map)}. Check what this expression evaluates to.`)
            }
          }
          continue
        }

        const nested = NESTED[component]?.[name]
        if (nested && expression) {
          if (!isObject(expression)) {
            visit.report(attribute, `\`${name}\` on ${prefix}${component}: its ${Object.keys(nested).map(key => `\`${key}\``).join(' and ')} values are now ${list(Object.values(nested)[0]!)}. Check the object this expression holds.`)
            continue
          }
          for (const [key, valueMap] of Object.entries(nested)) {
            const value = property(expression, key)
            if (!value) continue
            const result = mapValue(value, valueMap)
            visit.count += result.count
            if (result.dynamic) {
              visit.report(attribute, `\`${name}.${key}\` on ${prefix}${component}: values that name a side are now ${list(valueMap)}. Check what this expression evaluates to.`)
            }
          }
          continue
        }

        if (name === 'ui' && THEME_SLOTS.includes(component) && expression) {
          if (isObject(expression)) {
            visit.count += renameKeys(expression, SIDE)
          } else {
            visit.report(attribute, `\`ui\` on ${prefix}${component}: the \`left\` and \`right\` keys are now \`start\` and \`end\`. Check the object this expression holds.`)
          }
          continue
        }

        if (component === 'Theme' && expression && isObject(expression)) {
          if (name === 'props') {
            visit.count += mapByComponent(expression, (key, value) => {
              const result = mapProps(key, value)
              for (const node of result.dynamic) {
                visit.report(node, `\`${camelCase(key)}\` in ${prefix}Theme \`props\`: values that name a side are now ${list(SIDE)}. Check what this expression evaluates to.`)
              }
              return result.count
            })
          } else if (name === 'ui') {
            visit.count += mapByComponent(expression, mapTheme)
          }
        }
      }

      if (SLOTS.includes(component)) {
        for (const child of node.children) {
          if (child.type !== 'VElement') continue
          const slot = isSideSlot(child)
          if (slot) {
            slot.name = SIDE[slot.name]!
            slot.rawName = slot.name
            visit.count++
          }
        }
      }
    }
  })
}

function list(map: ValueMap) {
  return Object.values(map).map(value => `\`${value}\``).join(', ')
}

/** `data-side` keeps `left` and `right` on Reka UI content, only the six side props moved. */
const SIDE_SELECTOR = /\[data-(?:side|position|direction)=["']?(?:top-|bottom-)?(?:left|right)["']?\]/
const SLOT_SELECTOR = /\[data-slot=["']?(?:left|right)["']?\]/

export default {
  section: 'start-and-end-sides',

  codemod: {
    type: 'codemod',
    name: 'start-and-end-sides',
    transform({ sfcAST, scriptASTs, utils: { traverseTemplateAST, traverseScriptAST }, opts }) {
      const visit: Visit = { count: 0, report: () => {} }
      const options = { prefix: (opts.prefix as string | undefined) ?? 'U' }

      if (sfcAST) {
        visitTemplate(sfcAST, traverseTemplateAST, options, visit)
      }

      for (const ast of scriptASTs) {
        for (const ui of configObjects(ast, traverseScriptAST)) {
          visit.count += mapByComponent(ui, mapTheme)
        }
      }

      return visit.count
    }
  },

  manual: {
    type: 'manual',
    name: 'start-and-end-sides',
    find({ sfcAST, styleASTs, report, utils: { traverseTemplateAST }, opts }) {
      const options = { prefix: (opts.prefix as string | undefined) ?? 'U' }

      if (sfcAST) {
        // Reports what the codemod leaves: it runs first, so values it could map are gone by now
        visitTemplate(sfcAST, traverseTemplateAST, options, { count: 0, report })
      }

      for (const root of styleASTs) {
        root.walkRules((rule) => {
          if (SIDE_SELECTOR.test(rule.selector)) {
            report(rule, `\`${rule.selector}\`: where this targets a Nuxt UI side, the value is now \`start\` or \`end\`. Reka UI content keeps \`left\` and \`right\`.`)
          } else if (SLOT_SELECTOR.test(rule.selector)) {
            report(rule, `\`${rule.selector}\`: the \`left\` and \`right\` slots are now \`<component>-start\` and \`<component>-end\`.`)
          }
        })
      }
    }
  }
} satisfies Migration
