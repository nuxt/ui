import type { ToastData, ToastOptions } from '@ui-sdk/vue/toast'
import { shallowRef } from 'vue'
import { toast as uiToast } from '@ui-sdk/vue/toast'
import { useAppConfig } from '#imports'
import type { ToastProps } from '../components/Toast.vue'

export interface Toast extends ToastProps {
  'id': string | number
  'onClick'?: (toast: Toast) => void
  /** Runs when the toast closes. */
  'onUpdate:open'?: (open: boolean) => void
}

export type ToastPromiseState = string | Omit<Partial<Toast>, 'id'>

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

// The fields UI SDK's queue knows, the rest of a toast rides in its `data` for `UToast` to render
function toOptions(toast: Partial<Toast>): ToastOptions<any> {
  const { id, title, description, duration, type, 'onUpdate:open': onUpdateOpen, ...data } = toast
  return {
    ...(id !== undefined && { id: String(id) }),
    ...(title !== undefined && { title: typeof title === 'function' ? title() : title }),
    ...(description !== undefined && { description: typeof description === 'function' ? description() : description }),
    ...(duration !== undefined && { duration: duration === 0 ? Infinity : duration }),
    ...(type !== undefined && { priority: type === 'foreground' ? 'assertive' : 'polite' }),
    ...(onUpdateOpen && { onDismiss: () => onUpdateOpen(false) }),
    data
  }
}

const toasts = shallowRef<ToastData[]>([])
let subscribed = false

/**
 * Shows toasts through UI SDK's `toast()`, which `<UToaster>` renders.
 */
export function useToast() {
  const appConfig = useAppConfig()

  if (import.meta.client && !subscribed) {
    subscribed = true
    uiToast.subscribe(() => {
      toasts.value = [...uiToast.toasts()]
    })
  }

  function add(toast: Partial<Toast>): Toast {
    const id = uiToast(toOptions(toast))
    return { ...toast, id } as Toast
  }

  function update(id: string | number, toast: Omit<Partial<Toast>, 'id'>) {
    const current = uiToast.toasts().find(item => item.id === String(id))
    const options = toOptions(toast)
    uiToast.update(String(id), { ...options, data: { ...(current?.data as object), ...(options.data as object) } })
  }

  function remove(id: string | number) {
    uiToast.dismiss(String(id))
  }

  function clear() {
    uiToast.dismiss()
  }

  function promise<T>(promise: Promise<T>, options: ToastPromiseOptions<T>): Promise<T> {
    const loading = resolveState(options.loading)
    const { id } = add({ icon: appConfig.ui.icons.loading, duration: 0, ...loading, ui: { ...loading.ui, icon: ['animate-spin', loading.ui?.icon] as any } })

    function settle(state: ToastPromiseOptions<T>['success' | 'error'], value: any) {
      if (state === undefined) {
        remove(id)
        return
      }
      const resolved = resolveState(typeof state === 'function' ? state(value) : state)
      update(id, { icon: undefined, ui: loading.ui, duration: undefined, ...resolved, ...(resolved.duration === undefined && { duration: 5000 }) })
    }

    promise.then(value => settle(options.success, value), (error) => {
      settle(options.error, error)
    })

    return promise
  }

  return {
    toasts,
    add,
    update,
    remove,
    clear,
    promise
  }
}

function resolveState(state?: ToastPromiseState): Partial<Toast> {
  return typeof state === 'string' ? { title: state } : { ...state }
}
