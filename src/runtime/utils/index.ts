import { defu } from 'defu'
import { withTrailingSlash, withLeadingSlash, joinURL } from 'ufo'
import { colorName, colors } from '../theme/color'

export function pick<Data extends object, Keys extends keyof Data>(data: Data, keys: Keys[]): Pick<Data, Keys> {
  const result = {} as Pick<Data, Keys>

  for (const key of keys) {
    result[key] = data[key]
  }

  return result
}

export function omit<Data extends object, Keys extends keyof Data>(data: Data, keys: Keys[]): Omit<Data, Keys> {
  const result = { ...data }

  for (const key of keys) {
    // eslint-disable-next-line @typescript-eslint/no-dynamic-delete
    delete result[key]
  }

  return result as Omit<Data, Keys>
}

export function get(object: Record<string, any> | undefined, path: (string | number)[] | string, defaultValue?: any): any {
  const keys = typeof path === 'string' ? path.split('.') : path

  let result: any = object

  for (const key of keys) {
    if (result === undefined || result === null) {
      return defaultValue
    }

    result = result[key]
  }

  return result !== undefined ? result : defaultValue
}

export function set(object: Record<string, any>, path: (string | number)[] | string, value: any): void {
  const keys: string[] = []

  for (const segment of typeof path === 'string' ? path.split('.') : path) {
    const key = String(segment)
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
      return
    }

    keys.push(key)
  }

  let current = object

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]!

    if (i === keys.length - 1) {
      current[key] = value
      return
    }

    if (current[key] === null || (typeof current[key] !== 'object' && typeof current[key] !== 'function')) {
      current[key] = /^(?:0|[1-9]\d*)$/.test(keys[i + 1]!) ? [] : {}
    }

    current = current[key]
  }
}

export function looseToNumber(val: any): any {
  const n = Number.parseFloat(val)
  return Number.isNaN(n) ? val : n
}

export function isEmpty(value: unknown): boolean {
  if (value == null) {
    return true
  }

  if (typeof value === 'boolean' || typeof value === 'number') {
    return false
  }

  if (typeof value === 'string') {
    return value.trim().length === 0
  }

  if (Array.isArray(value)) {
    return value.length === 0
  }

  if (value instanceof Map || value instanceof Set) {
    return value.size === 0
  }

  if (value instanceof Date || value instanceof RegExp || typeof value === 'function') {
    return false
  }

  if (typeof value === 'object') {
    for (const _ in value as object) {
      if (Object.prototype.hasOwnProperty.call(value, _)) {
        return false
      }
    }
    return true
  }

  return false
}

export function getSlotChildrenText(children: any) {
  return children.map((node: any) => {
    if (!node.children || typeof node.children === 'string') return node.children || ''
    else if (Array.isArray(node.children)) return getSlotChildrenText(node.children)
    else if (node.children.default) return getSlotChildrenText(node.children.default())
  }).join('')
}

export function transformUI(ui: any, uiProp?: any) {
  return Object.entries(ui).reduce((acc, [key, value]) => {
    acc[key] = typeof value === 'function' ? value({ class: uiProp?.[key] }) : value
    return acc
  }, { ...(uiProp || {}) })
}

export function resolveBaseURL(path?: string, baseURL?: string): string | undefined {
  if (path?.startsWith('/') && !path.startsWith('//')) {
    const _base = withLeadingSlash(withTrailingSlash(baseURL || '/'))
    if (_base !== '/' && !path.startsWith(_base)) {
      return joinURL(_base, path)
    }
  }
  return path
}

/**
 * Whether a value is a plain object Vue would compile from a `template` string at render time,
 * or a forged VNode, like one parsed from JSON in untrusted markdown (`:as='{"template":"..."}'`).
 * Components built by the app always carry a `render`, `ssrRender` or `setup` function.
 */
export function isUnsafeComponent(value: unknown, depth = 0): boolean {
  if (!value || typeof value !== 'object') return false
  // Nothing built by the app inherits this deep, and an endless chain would overflow the stack
  if (depth > 8) return true

  const component = value as Record<string, any>
  if (typeof component.render === 'function' || typeof component.ssrRender === 'function' || typeof component.setup === 'function') return false

  // A VNode or built-in (Teleport, Suspense, KeepAlive) marker is never valid `as` or icon data:
  // a forged one would render its `type` and `props` as is, `innerHTML` included.
  // Vue also unwraps a `__v_raw` key in development, after this check (a real reactive proxy
  // doesn't own it). The built-ins themselves carry functions (`process`), JSON never does.
  if ((component.__v_isVNode || component.__isTeleport || component.__isSuspense || component.__isKeepAlive || Object.hasOwn(component, '__v_raw')) && !Object.values(component).some(item => typeof item === 'function')) return true

  // Vue's full build also compiles an element-like `template` (`nodeType` + `innerHTML`)
  return typeof component.template === 'string'
    || (typeof component.template === 'object' && component.template !== null)
    || isUnsafeComponent(component.extends, depth + 1)
    || (Array.isArray(component.mixins) && component.mixins.some(mixin => isUnsafeComponent(mixin, depth + 1)))
}

/**
 * Whether a link runs script when followed, once the whitespace and control characters browsers
 * ignore in a URL are stripped: `javascript:`, `vbscript:` and the `data:` types MDC rejects in `href`.
 * MDC only checks `href` and `src`, so a `to` bound from markdown reaches here unchecked.
 */
export function isUnsafeLink(value: unknown): boolean {
  let link = value
  // An array ends up joined into the attribute
  if (Array.isArray(value)) {
    try {
      link = String(value)
    } catch {
      return true
    }
  }
  // eslint-disable-next-line no-control-regex
  return typeof link === 'string' && /^(?:javascript:|vbscript:|data:text\/(?:html|javascript|vbscript|css|plain|xml))/i.test(link.replace(/[\u0000-\u0020\u007F]/g, ''))
}

// Elements that run or load code from their content or attributes (`srcdoc`, `data`, …)
const UNSAFE_TAGS = new Set(['script', 'style', 'iframe', 'frame', 'frameset', 'object', 'embed', 'applet', 'base', 'link', 'meta', 'noscript'])

/**
 * Whether a value is unsafe to render as an element or component through `as`:
 * an unsafe component object, or a tag like `script` or `iframe`.
 */
export function isUnsafeAs(value: unknown): boolean {
  // A string that isn't a plain tag name (`img src=x onerror=…`) ends up as raw markup in the opening tag
  if (typeof value === 'string') return !/^[a-z][a-z0-9-]*$/i.test(value) || UNSAFE_TAGS.has(value.toLowerCase())
  return isUnsafeComponent(value)
}

/**
 * Drops attributes holding a value `isUnsafeComponent` rejects (or an `as` that `isUnsafeAs`
 * rejects), for components forwarding `$attrs` to a Reka part that renders its `as`.
 */
export function omitUnsafeAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(attrs).filter(([key, value]) => key === 'as' ? !isUnsafeAs(value) : !isUnsafeComponent(value)))
}

/**
 * Drops attributes holding an object or an array, except `class`, `style` and listeners, for prose
 * components that forward `$attrs`. Markdown binds any attribute on them (`:items='[...]'`),
 * and an undeclared one would otherwise fall through to the props of the component they wrap.
 */
export function omitObjectAttrs(attrs: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(attrs).filter(([key, value]) => key === 'class' || key === 'style' || !value || typeof value !== 'object'
    // Vue merges listeners into an array of functions, which JSON never holds
    || (Array.isArray(value) && value.length > 0 && value.every(item => typeof item === 'function'))))
}

/**
 * Resolves an `as` prop that accepts either a single element / component (applied to `root`)
 * or an object targeting multiple elements, e.g. `{ root: 'div', title: 'h3' }`.
 */
export function resolveAs<T extends { root: any }>(as: any, defaults: T): T {
  if (isUnsafeAs(as)) return defaults

  if (
    typeof as === 'string'
    || typeof as === 'function'
    || typeof as?.render === 'function'
    || typeof as?.setup === 'function'
    // Components inheriting their `render` or `setup`
    || !!as?.extends
    || !!as?.mixins
  ) {
    return { ...defaults, root: as }
  }

  return defu(Object.fromEntries(Object.entries(as ?? {}).filter(([, value]) => !isUnsafeAs(value))), defaults) as T
}

/**
 * A `color` prop that also takes any CSS color, as a CSS value. A name reads the
 * variable of the color it may be, one the app adds with the `@nuxt/ui/colors`
 * plugin, and falls back to itself as a CSS color name, like `red`.
 */
export function resolveColor(color: string): string {
  if ((colors as readonly string[]).includes(color)) {
    return `var(--ui-${color})`
  }
  return colorName.test(color) ? `var(--ui-${color}, ${color})` : color
}

export * from './content'

// Keeps the source of a change made after an `await`, like in a Button's click handler
export { withSource } from '@ui-sdk/vue/observe'
