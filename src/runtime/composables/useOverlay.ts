import type { App, AppContext, Component } from 'vue'
import { reactive, markRaw, shallowReactive, computed, createVNode, defineComponent, getCurrentInstance, h, mergeProps, render } from 'vue'
import type { ComponentProps, ComponentEmit } from 'vue-component-type-helpers'

type CloseEventArgTypeSimple<T> = T extends (event: 'close', arg_0: infer Arg, ...args: any[]) => void ? Arg : never
/**
 * This is a workaround for a design limitation in TypeScript.
 *
 * Conditional types only match the last function overload, not a union of all possible
 * parameter types. This workaround forces TypeScript to properly extract the 'close'
 * event argument type from component emits with multiple event signatures.
 *
 * @see https://github.com/microsoft/TypeScript/issues/32164
 */
type CloseEventArgTypeComplex<T> = T extends {
  (event: 'close', arg_0: infer Arg, ...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
  (...args: any[]): void
} ? Arg : never

type CloseEventArgType<T> = CloseEventArgTypeSimple<T> | CloseEventArgTypeComplex<T>

export type OverlayOptions<OverlayAttrs = Record<string, any>> = {
  defaultOpen?: boolean
  props?: OverlayAttrs
  destroyOnClose?: boolean
}

interface ManagedOverlayOptionsPrivate<T extends Component> {
  component?: T
  id: symbol
  isMounted: boolean
  isOpen: boolean
  originalProps?: ComponentProps<T>
  resolvers: ((value: any) => void)[]
}
export type Overlay = OverlayOptions<Component> & ManagedOverlayOptionsPrivate<Component>

type OverlayInstance<T extends Component> = Omit<ManagedOverlayOptionsPrivate<T>, 'component'> & {
  id: symbol
  open: (props?: ComponentProps<T>) => OpenedOverlay<T>
  close: (value?: any) => void
  patch: (props: Partial<ComponentProps<T>>) => void
}

type OpenedOverlay<T extends Component> = Omit<OverlayInstance<T>, 'open' | 'close' | 'patch' | 'modelValue' | 'resolvers'> & {
  result: Promise<CloseEventArgType<ComponentEmit<T>>>
} & Promise<CloseEventArgType<ComponentEmit<T>>>

// Overlays render themselves: the components they open (Dialog, Drawer...) show in the browser's top layer,
// so they only need a place in the DOM to mount from, never a portal target or a z-index. One root for the page,
// rendered with the app's context so plugins, `app.provide()` and the components registered on the app reach them.
// Returns what removes it again.
function mountRoot(overlays: Overlay[], appContext: AppContext, onClose: (id: symbol, value?: any) => void, onUnmount: (id: symbol) => void): () => void {
  const OverlayRoot = defineComponent({
    name: 'OverlayRoot',
    setup() {
      const mounted = computed(() => overlays.filter(overlay => overlay.isMounted))

      function onLeave(overlay: Overlay) {
        // A component can report its end twice, with `after:leave` and `openChangeComplete`
        if (!overlays.includes(overlay)) {
          return
        }
        onClose(overlay.id)
        onUnmount(overlay.id)
      }

      // Merged, so the listeners in the `props` of the overlay run too
      return () => mounted.value.map(overlay => h(overlay.component as Component, mergeProps(overlay.props as Record<string, any>, {
        'key': overlay.id,
        'open': overlay.isOpen,
        'onUpdate:open': (open: boolean) => {
          overlay.isOpen = open
        },
        'onClose': (value: any) => onClose(overlay.id, value),
        'onAfter:leave': () => onLeave(overlay),
        'onOpenChangeComplete': (open: boolean) => {
          if (!open) {
            onLeave(overlay)
          }
        }
      })))
    }
  })

  const container = document.createElement('div')
  container.style.display = 'contents'
  container.setAttribute('data-slot', 'overlay-root')
  document.body.appendChild(container)

  const vnode = createVNode(OverlayRoot)
  vnode.appContext = appContext
  render(vnode, container)

  return () => {
    render(null, container)
    container.remove()
  }
}

// The app overlays render in when `create()` runs outside a component setup, like in a click handler or a store:
// the one the Nuxt plugin or the Vue plugin installed on, else the app of the first component that used the composable
let knownApp: App | undefined

function rememberApp(app: App) {
  knownApp = app
  app.onUnmount(() => {
    if (knownApp === app) {
      knownApp = undefined
    }
  })
}

/**
 * Remembers the app overlays render in. The Nuxt plugin and the Vue plugin call it.
 * @internal
 */
export function installOverlay(app: App) {
  // The server renders a page per request, a module-level app would outlive it
  if (typeof document === 'undefined') {
    return
  }
  rememberApp(app)
  // An overlay opened before the app was known waits for it
  if (shared?.overlays.some(overlay => overlay.isMounted)) {
    mountShared?.()
  }
}

function createState(onMount?: (mount: () => void) => void) {
  const overlays = shallowReactive<Overlay[]>([])

  // The root mounts on the first overlay and lives as long as its app, not as long as the component that opened it
  let disposeRoot: (() => void) | undefined
  let warned = false
  function mount() {
    // Not `import.meta.client`: the Vue integration replaces it with `true`, on the server too
    if (disposeRoot || typeof document === 'undefined') {
      return
    }
    const app = getCurrentInstance()?.appContext.app ?? knownApp
    if (!app) {
      if (import.meta.dev && !warned) {
        warned = true
        console.warn('[@nuxt/ui] `useOverlay` found no app to render the overlay in. Install Nuxt UI\'s Vue plugin with `app.use(ui)`, or call `useOverlay()` in a component setup.')
      }
      return
    }
    const dispose = mountRoot(overlays, app._context, close, unmount)
    disposeRoot = dispose
    // The state goes with its app: the next app mounts a root of its own, never a second one next to this one
    app.onUnmount(() => {
      if (disposeRoot !== dispose) {
        return
      }
      dispose()
      disposeRoot = undefined
      for (const overlay of overlays.splice(0)) {
        for (const resolve of overlay.resolvers.splice(0)) {
          resolve(undefined)
        }
      }
    })
  }
  onMount?.(mount)

  const create = <T extends Component>(component: T, _options?: OverlayOptions<ComponentProps<T>>): OverlayInstance<T> => {
    const { props, defaultOpen, destroyOnClose } = _options || {}

    const options = reactive<Overlay>({
      id: Symbol(import.meta.dev ? 'useOverlay' : ''),
      isOpen: !!defaultOpen,
      component: markRaw(component!),
      isMounted: !!defaultOpen,
      destroyOnClose: !!destroyOnClose,
      originalProps: props || {},
      props: { ...props },
      resolvers: []
    })

    overlays.push(options)
    mount()

    return {
      ...options,
      open: <T extends Component>(props?: ComponentProps<T>) => open(options.id, props),
      close: value => close(options.id, value),
      patch: <T extends Component>(props: Partial<ComponentProps<T>>) => patch(options.id, props)
    }
  }

  const open = <T extends Component>(id: symbol, props?: ComponentProps<T>): OpenedOverlay<T> => {
    const overlay = getOverlay(id)

    // If props are provided, merge them with the original props, otherwise use the original props
    if (props) {
      overlay.props = { ...overlay.originalProps, ...props }
    } else {
      overlay.props = { ...overlay.originalProps }
    }

    overlay.isOpen = true
    overlay.isMounted = true
    mount()
    const result = new Promise<any>(resolve => overlay.resolvers.push(resolve))

    return Object.assign(result, {
      id,
      isMounted: overlay.isMounted,
      isOpen: overlay.isOpen,
      result
    })
  }

  const close = (id: symbol, value?: any): void => {
    const overlay = getOverlay(id)

    overlay.isOpen = false

    // Resolve every promise returned by `open` since the last close
    for (const resolve of overlay.resolvers.splice(0)) {
      resolve(value)
    }
  }

  const closeAll = (): void => {
    overlays.forEach(overlay => close(overlay.id))
  }

  const unmount = (id: symbol): void => {
    const overlay = getOverlay(id)

    overlay.isMounted = false

    if (overlay.destroyOnClose) {
      const index = overlays.findIndex(overlay => overlay.id === id)
      overlays.splice(index, 1)
    }
  }

  const patch = <T extends Component>(id: symbol, props: Partial<ComponentProps<T>>): void => {
    const overlay = getOverlay(id)

    overlay.props = { ...overlay.props, ...props }
  }

  const getOverlay = (id: symbol): Overlay => {
    const overlay = overlays.find(overlay => overlay.id === id)

    if (!overlay) {
      throw new Error('Overlay not found')
    }

    return overlay
  }

  const isOpen = (id: symbol): boolean => {
    const overlay = getOverlay(id)

    return overlay.isOpen
  }

  return {
    overlays,
    open,
    close,
    closeAll,
    create,
    patch,
    unmount,
    isOpen
  }
}

// One state for the page, shared by every caller. The server renders a page per request, so it gets a state per call
let shared: ReturnType<typeof createState> | undefined
let mountShared: (() => void) | undefined

export function useOverlay() {
  if (typeof document === 'undefined') {
    return createState()
  }
  const app = getCurrentInstance()?.appContext.app
  if (app && !knownApp) {
    rememberApp(app)
  }
  return shared ??= createState(mount => (mountShared = mount))
}
