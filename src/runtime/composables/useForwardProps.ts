import type { ComputedRef, MaybeRef } from 'vue'
import { camelize, computed, getCurrentInstance, toHandlerKey, unref } from 'vue'

// Maps each event the component declares to an `onXxx` handler that re-emits it
function emitsAsProps(emit: (event: string, ...args: any[]) => void) {
  const events = getCurrentInstance()?.type.emits
  const names = Array.isArray(events) ? events : Object.keys(events ?? {})
  return Object.fromEntries(names.map(event => [toHandlerKey(camelize(event)), (...args: any[]) => emit(event, ...args)]))
}

/**
 * Proxy-aware replacement for reka-ui's `useForwardProps` / `useForwardPropsEmits`.
 * Forwards every enumerable key of `source` whose value is not `undefined`, and
 * — when `emits` is provided — merges the emit handlers as `onUpdate:open`-style
 * props on the resulting object.
 *
 * Unlike reka-ui's version, this does NOT filter by `vm.vnode.props` or
 * `vm.type.props.<key>.default`, so values supplied by `<UTheme :props>`
 * through `useComponentProps` flow through transparently to the underlying
 * Reka primitive.
 *
 * When `keys` is provided, only those keys of `source` are forwarded.
 */
export function useForwardProps<T extends object, K extends keyof T, E extends string = string>(
  source: T,
  keys: readonly K[],
  emits?: (event: E, ...args: any[]) => void
): ComputedRef<Partial<Pick<T, K>>>
export function useForwardProps<T extends object, E extends string = string>(
  source: MaybeRef<T> | ComputedRef<T>,
  emits?: (event: E, ...args: any[]) => void
): ComputedRef<Partial<T>>
export function useForwardProps(
  source: MaybeRef<object> | ComputedRef<object>,
  keysOrEmits?: readonly PropertyKey[] | ((event: string, ...args: any[]) => void),
  emits?: (event: string, ...args: any[]) => void
): ComputedRef<Record<PropertyKey, any>> {
  const keys = Array.isArray(keysOrEmits) ? keysOrEmits : undefined
  const emit = keys ? emits : keysOrEmits as typeof emits
  const emitAsProps = emit ? emitsAsProps(emit) : {}
  return computed(() => {
    const src = unref(source) as Record<PropertyKey, any>
    const out: Record<PropertyKey, any> = { ...emitAsProps }
    if (keys) {
      for (const key of keys) {
        const value = src[key]
        if (value !== undefined) out[key] = value
      }
    } else {
      for (const key in src) {
        const value = src[key]
        if (value !== undefined) out[key] = value
      }
    }
    return out
  })
}

/**
 * Forwards only the props the caller passed or that declare a default, adapted from
 * Reka UI's `useForwardProps` (MIT). An absent Boolean prop that Vue casts to `false`
 * stays out, so the wrapped component keeps its own default.
 */
export function useForwardAssignedProps<T extends Record<string, any>>(props: MaybeRef<T>): ComputedRef<Partial<T>> {
  const vm = getCurrentInstance()
  const declared = (vm?.type.props ?? {}) as Record<string, { default?: unknown } | undefined>
  const defaults = Object.keys(declared).filter(key => declared[key]?.default !== undefined)
  return computed(() => {
    const source = unref(props) as Record<string, any>
    const keys = new Set([...defaults, ...Object.keys(vm?.vnode.props ?? {}).map(key => camelize(key))])
    const out: Record<string, any> = {}
    for (const key of keys) {
      if (source[key] !== undefined) out[key] = source[key]
    }
    return out as Partial<T>
  })
}
