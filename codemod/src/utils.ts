import { camelCase, pascalCase } from 'scule'
import type { AST } from 'vue-metamorph'

/**
 * Template expressions come from `vue-eslint-parser` (ESTree: `Property`, `Literal`),
 * scripts from Babel (`ObjectProperty`, `StringLiteral`). The helpers below take both.
 */
export type Node = any

export type ValueMap = Record<string, string>

/** The component a template element renders, without its prefix: `UHeader`, `u-header` and `LazyUHeader` give `Header`. */
export function componentName(element: AST.VElement, prefix: string): string | undefined {
  // Nuxt's lazy variants: `LazyUSlideover`, `lazy-u-slideover`
  const name = element.rawName.replace(/^Lazy(?=[A-Z])|^lazy-/, '')
  if (name.startsWith(prefix) && /^[A-Z]/.test(name.slice(prefix.length))) {
    return name.slice(prefix.length)
  }
  const kebab = `${prefix.toLowerCase()}-`
  if (name.startsWith(kebab)) {
    return pascalCase(name.slice(kebab.length))
  }
}

/** The prop an attribute sets, camelCased: `toggle-side` and `:toggleSide` give `toggleSide`. */
export function propName(attribute: AST.VAttribute | AST.VDirective): string | undefined {
  if (!attribute.directive) {
    return camelCase(attribute.key.rawName)
  }
  if (attribute.key.name.name === 'bind' && attribute.key.argument?.type === 'VIdentifier') {
    return camelCase(attribute.key.argument.rawName)
  }
}

/** Renames an attribute, keeping the kebab or camel case it was written in. */
export function renameProp(attribute: AST.VAttribute | AST.VDirective, to: string) {
  const key = attribute.directive ? attribute.key.argument as AST.VIdentifier : attribute.key
  key.name = to
  key.rawName = to
}

export function isString(node: Node): boolean {
  return (node?.type === 'Literal' || node?.type === 'StringLiteral') && typeof node.value === 'string'
}

/** Sets a string literal, keeping its quotes. */
export function setString(node: Node, value: string) {
  const raw: string | undefined = node.extra?.raw ?? node.raw
  const quote = raw?.[0] === '"' ? '"' : '\''
  node.value = value
  if (node.type === 'StringLiteral') {
    node.extra = { ...node.extra, rawValue: value, raw: `${quote}${value}${quote}` }
  } else {
    node.raw = `${quote}${value}${quote}`
  }
}

/**
 * Maps the string literals an expression can evaluate to: a literal, the branches
 * of a ternary, the right side of `||` / `??`, or the items of an array.
 *
 * @returns the number of literals changed, and whether part of the value can't be read.
 */
export function mapValue(node: Node, map: ValueMap): { count: number, dynamic: boolean } {
  if (isString(node)) {
    const to = map[node.value]
    if (to) {
      setString(node, to)
      return { count: 1, dynamic: false }
    }
    return { count: 0, dynamic: false }
  }
  if (node?.type === 'ConditionalExpression') {
    return merge(mapValue(node.consequent, map), mapValue(node.alternate, map))
  }
  if (node?.type === 'LogicalExpression') {
    return merge(mapValue(node.left, map), mapValue(node.right, map))
  }
  if (node?.type === 'ArrayExpression') {
    return node.elements.map((element: Node) => mapValue(element, map)).reduce(merge, { count: 0, dynamic: false })
  }
  if (node?.type === 'TemplateLiteral' && !node.expressions.length) {
    return { count: 0, dynamic: Object.keys(map).includes(node.quasis[0].value.cooked) }
  }
  return { count: 0, dynamic: true }
}

function merge(a: { count: number, dynamic: boolean }, b: { count: number, dynamic: boolean }) {
  return { count: a.count + b.count, dynamic: a.dynamic || b.dynamic }
}

export function isObject(node: Node): boolean {
  return node?.type === 'ObjectExpression'
}

export function isProperty(node: Node): boolean {
  return (node?.type === 'Property' || node?.type === 'ObjectProperty') && !node.computed
}

/** The key of an object property, `left` for both `left:` and `'left':`. */
export function keyName(property: Node): string | undefined {
  if (!isProperty(property)) return
  if (property.key.type === 'Identifier') return property.key.name
  if (isString(property.key)) return property.key.value
}

/** The properties of an object literal, by key. Spreads and computed keys are left out. */
export function properties(object: Node): [string, Node][] {
  if (!isObject(object)) return []
  return object.properties
    .map((property: Node) => [keyName(property), property])
    .filter(([key]: [string | undefined]) => key !== undefined)
}

/** The value of a property of an object literal. */
export function property(object: Node, key: string): Node | undefined {
  return properties(object).find(([name]) => name === key)?.[1]?.value
}

/** Renames the keys of an object literal. Identifier keys stay identifiers where the new name allows it. */
export function renameKeys(object: Node, map: ValueMap): number {
  let count = 0
  for (const [key, prop] of properties(object)) {
    const to = map[key]
    if (!to) continue
    if (prop.key.type === 'Identifier' && /^[A-Z_$][\w$]*$/i.test(to)) {
      prop.key.name = to
    } else if (isString(prop.key)) {
      setString(prop.key, to)
    } else {
      continue
    }
    if (prop.shorthand) {
      // `{ left }` reads a variable named `left`, keep it: `{ start: left }`
      prop.shorthand = false
    }
    count++
  }
  return count
}

const SKIP = new Set(['parent', 'loc', 'range', 'tokens', 'comments', 'leadingComments', 'trailingComments', 'extra', 'original'])

/** Every string an expression holds, however deep: literals and the static parts of template literals. */
export function stringsIn(node: Node, out: string[] = []): string[] {
  if (!node || typeof node !== 'object') return out
  if (Array.isArray(node)) {
    for (const item of node) stringsIn(item, out)
    return out
  }
  if (isString(node)) {
    out.push(node.value)
    return out
  }
  if (node.type === 'TemplateElement') {
    out.push(node.value.cooked ?? node.value.raw)
    return out
  }
  for (const key of Object.keys(node)) {
    if (!SKIP.has(key)) stringsIn(node[key], out)
  }
  return out
}
