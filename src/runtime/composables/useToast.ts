import type { App, ShallowRef } from 'vue'
import type { Toaster, ToastData, ToastDismissDetails, ToastOptions } from '@ui-sdk/vue/toast'
import { getCurrentInstance, hasInjectionContext, inject, shallowReactive, shallowRef, ssrContextKey } from 'vue'
import { createOverlays } from '@ui-sdk/vue/overlays'
import { createToaster } from '@ui-sdk/vue/toast'
import type { ToastProps } from '../components/Toast.vue'

export type ToastPosition = 'top-start' | 'top-center' | 'top-end' | 'bottom-start' | 'bottom-center' | 'bottom-end'

export interface Toast extends ToastProps {
  'id': string | number
  /**
   * Where the toast shows. Defaults to the `position` given to `useToast`, then to the one of `<UToaster>`.
   */
  'position'?: ToastPosition
  /**
   * Whether the user can dismiss the toast by swiping it or with the escape key. Its close button, its actions, the timer and `remove()` still close it.
   * @defaultValue true
   */
  'dismissible'?: boolean
  /** Anything else the toast needs, for your own rendering. `UToaster` leaves it alone. */
  'data'?: unknown
  'onClick'?: (toast: Toast) => void
  /** Runs when the toast closes, with why. `details.cancel()` keeps it open. */
  'onDismiss'?: (details: ToastDismissDetails) => void
  /** Runs when the toast closes. */
  'onUpdate:open'?: (open: boolean) => void
}

/** What `update()` changes on a toast. It stays where it shows: another `position` is another toaster's queue. */
export type ToastUpdate = Omit<Partial<Toast>, 'id' | 'position'>

export type ToastPromiseState = string | ToastUpdate

export interface ToastPromiseOptions<T> {
  /**
   * The toast displayed while the promise is pending. It shows `appConfig.ui.icons.loading` and stays open until the promise settles.
   */
  loading?: string | Partial<Toast>
  /**
   * The toast displayed when the promise resolves. The toast closes when omitted.
   */
  success?: ToastPromiseState | ((data: T) => ToastPromiseState)
  /**
   * The toast displayed when the promise rejects. The toast closes when omitted.
   */
  error?: ToastPromiseState | ((error: unknown) => ToastPromiseState)
}

export interface UseToastOptions {
  /** Where the toasts of this composable show, unless a toast sets its own `position`. */
  position?: ToastPosition
}

/**
 * The toasts of a page: a UI SDK toaster per position, each shown by its own region in `<UToaster>`.
 * Toasts without a position go to the `default` toaster, shown at the position of `<UToaster>`.
 * @internal
 */
export interface ToastStore {
  toasters: Map<ToastPosition | 'default', Toaster<any>>
  toasts: ShallowRef<ToastData[]>
  /** The defaults `<UToaster>` sets for every toast, and its position, where the `default` toaster shows. */
  defaults: { duration?: number, position?: ToastPosition }
  /** The toaster each toast went to, to update or remove it later. */
  owners: Map<string, Toaster<any>>
  toaster: (position?: ToastPosition) => Toaster<any>
}

function createStore(): ToastStore {
  // A registry of our own: a toast added before `<UToaster>` mounts its region waits there, never in UI SDK's shared one
  const overlays = createOverlays()
  const toasters = shallowReactive(new Map<ToastPosition | 'default', Toaster<any>>())
  const toasts = shallowRef<ToastData[]>([])
  const defaults = shallowReactive<ToastStore['defaults']>({})
  const owners = new Map<string, Toaster<any>>()

  function sync() {
    toasts.value = [...toasters.values()].flatMap(toaster => toaster.toasts())
    // A toast that left its queue, dismissed or timed out, has no owner to update any more
    const ids = new Set(toasts.value.map(toast => toast.id))
    for (const id of owners.keys()) {
      if (!ids.has(id)) {
        owners.delete(id)
      }
    }
  }

  function toaster(position?: ToastPosition) {
    // The position of `<UToaster>` is the `default` toaster's: a second toaster there would stack over it
    const key = !position || position === defaults.position ? 'default' : position
    let toaster = toasters.get(key)
    if (!toaster) {
      toaster = createToaster({ overlays })
      toasters.set(key, toaster)
      toaster.subscribe(sync)
    }
    return toaster
  }

  toaster()

  return { toasters, toasts, defaults, owners, toaster }
}

// The client shows one page, with its own toasts. The server renders a page per request, each with its own app
let clientStore: ToastStore | undefined
const serverStores = new WeakMap<App, ToastStore>()

function onServer() {
  return import.meta.server || import.meta.env?.SSR || (hasInjectionContext() && !!inject(ssrContextKey, null))
}

/**
 * The toasts of the page. On the server, those of the app the caller renders in, so a request never sees another's,
 * and outside of a component one that nothing renders, since there's no telling which request it is.
 * @internal
 */
export function useToastStore(): ToastStore {
  if (!onServer()) {
    return clientStore ??= createStore()
  }

  const app = getCurrentInstance()?.appContext.app
  if (!app) {
    return createStore()
  }
  let store = serverStores.get(app)
  if (!store) {
    store = createStore()
    serverStores.set(app, store)
  }
  return store
}

// The fields UI SDK's queue knows, the rest of a toast rides in its `data` for `UToast` to render
function toOptions(toast: Partial<Toast>, defaults: ToastStore['defaults'], current?: ToastData<any>): ToastOptions<any> {
  const { id, title, description, duration, type, priority, dismissible, position: _position, 'onUpdate:open': onUpdateOpen, onDismiss, ...data } = toast
  // The `duration` of `<UToaster>` goes to a new toast, or to one whose type changes, like a loading toast that settles.
  // A loading toast keeps UI SDK's, so it stays until it's updated, and an update without one keeps the toast's.
  const fresh = !current || (type !== undefined && type !== current.type)
  const time = duration ?? (fresh && (type ?? current?.type) !== 'loading' ? defaults.duration : undefined)
  return {
    ...(id !== undefined && { id: String(id) }),
    // A render function stays one: `UToast` calls it when it renders, so it reacts like a template.
    // A key passed as `undefined` clears what the toast had
    ...('title' in toast && { title }),
    ...('description' in toast && { description }),
    ...(time !== undefined && { duration: time === 0 ? Infinity : time }),
    ...(type !== undefined && { type }),
    ...(priority !== undefined && { priority }),
    ...(dismissible !== undefined && { dismissible }),
    // Passing either key, even `undefined`, replaces the callback the toast had
    ...(('onUpdate:open' in toast || 'onDismiss' in toast) && {
      onDismiss: onUpdateOpen || onDismiss
        ? (details: ToastDismissDetails) => {
            onDismiss?.(details)
            if (!details.canceled) {
              onUpdateOpen?.(false)
            }
          }
        : undefined
    }),
    // An update without a `type` keeps the one the toast has
    data: { ...data, ...(type !== undefined && { type }) }
  }
}

/**
 * Shows toasts through the UI SDK toast queues of the page, which `<UToaster>` renders.
 */
export function useToast(options: UseToastOptions = {}) {
  const { toasters, toasts, defaults, owners, toaster: toasterFor } = useToastStore()

  function ownerOf(id: string | number) {
    return owners.get(String(id)) ?? [...toasters.values()].find(toaster => toaster.toasts().some(item => item.id === String(id)))
  }

  function add(toast: Partial<Toast>): Toast {
    const toaster = toasterFor(toast.position ?? options.position)
    const id = toaster(toOptions(toast, defaults))
    owners.set(id, toaster)
    return { ...toast, id } as Toast
  }

  /** Returns whether the toast was still showing. */
  function update(id: string | number, toast: ToastUpdate): boolean {
    const toaster = ownerOf(id)
    const current = toaster?.toasts().find(item => item.id === String(id))
    const options = toOptions(toast, defaults, current)
    return toaster?.update(String(id), { ...options, data: { ...(current?.data as object), ...(options.data as object) } }) ?? false
  }

  function remove(id: string | number) {
    ownerOf(id)?.dismiss(String(id))
    owners.delete(String(id))
  }

  function clear() {
    for (const toaster of toasters.values()) {
      toaster.dismiss()
    }
    owners.clear()
  }

  function promise<T>(source: Promise<T> | (() => Promise<T>), options: ToastPromiseOptions<T>): Promise<T> {
    const promise = typeof source === 'function' ? source() : source
    const loading = resolveState(options.loading)
    const { id } = add({ type: 'loading', duration: 0, ...loading })

    // Every key the loading state set, so the settled toast doesn't keep its description, actions or color. Its `ui` stays, like on v5
    const reset = Object.fromEntries(Object.keys(loading).filter(key => !['id', 'position', 'ui'].includes(key)).map(key => [key, undefined]))

    // The type comes from how the promise settled: `success` and `error` can be the same function
    function settle(state: ToastPromiseOptions<T>['success' | 'error'], value: any, type: 'success' | 'error') {
      if (state === undefined) {
        remove(id)
        return
      }
      let resolved: Partial<Toast>
      try {
        resolved = resolveState(typeof state === 'function' ? state(value) : state)
      } catch (error) {
        // Don't leave the loading toast open forever, the error still surfaces as an unhandled rejection
        remove(id)
        throw error
      }
      update(id, { ...reset, icon: undefined, ...resolved, type: resolved.type ?? type })
    }

    promise.then(value => settle(options.success, value, 'success'), (error) => {
      settle(options.error, error, 'error')
    })

    return promise
  }

  // UI SDK's shortcuts, which set the type
  const typed = (type: NonNullable<Toast['type']>) => (title: string, toast: Omit<Partial<Toast>, 'title' | 'type'> = {}) => add({ ...toast, title, type })

  return {
    toasts,
    add,
    success: typed('success'),
    info: typed('info'),
    warning: typed('warning'),
    error: typed('error'),
    loading: typed('loading'),
    update,
    remove,
    clear,
    promise
  }
}

function resolveState(state?: ToastPromiseState): Partial<Toast> {
  return typeof state === 'string' ? { title: state } : { ...state }
}
