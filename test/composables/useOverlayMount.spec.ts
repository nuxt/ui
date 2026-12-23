import { describe, it, expect, vi } from 'vitest'
import type { Component, Plugin } from 'vue'
import { createApp, createSSRApp, defineComponent, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { useOverlay } from '../../src/runtime/composables/useOverlay'
import MockModal from '../mocks/MockModal.vue'

// No component to place: `useOverlay` mounts the overlays it opens itself
describe('useOverlay mount', () => {
  it('renders an opened overlay without a provider, and resolves on close', async () => {
    let overlay!: ReturnType<typeof useOverlay>
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        overlay = useOverlay()
        return () => h('div')
      }
    }))

    const modal = overlay.create(MockModal)
    const result = modal.open({ title: 'Mounted itself' })
    await nextTick()

    const rendered = document.body.querySelector('.mock-modal')
    expect(rendered?.textContent).toContain('Mounted itself')
    expect(wrapper.element.contains(rendered)).toBe(false)

    ;(rendered!.querySelector('button') as HTMLButtonElement).click()
    expect(await result).toBe('test-result')

    // The mock never plays an exit, and the root lives as long as its app
    overlay.unmount(modal.id)
    wrapper.unmount()
  })

  it('runs the listeners in the props next to its own', async () => {
    let overlay!: ReturnType<typeof useOverlay>
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        overlay = useOverlay()
        return () => h('div')
      }
    }))

    const onClose = vi.fn()
    const modal = overlay.create(MockModal, { props: { onClose } })
    const result = modal.open()
    await nextTick()
    document.body.querySelector<HTMLButtonElement>('.mock-modal button')!.click()

    expect(await result).toBe('test-result')
    expect(onClose).toHaveBeenCalledTimes(1)
    expect(onClose).toHaveBeenCalledWith('test-result')
    overlay.unmount(modal.id)
    wrapper.unmount()
  })

  it('leaves once when a component reports its end twice', async () => {
    let overlay!: ReturnType<typeof useOverlay>
    const errorHandler = vi.fn()
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        overlay = useOverlay()
        return () => h('div')
      }
    }))
    const Twice = defineComponent({
      emits: ['after:leave', 'openChangeComplete'],
      setup: (_, { emit }) => () => h('button', {
        class: 'twice',
        onClick: () => {
          try {
            emit('after:leave')
            emit('openChangeComplete', false)
          } catch (error) {
            errorHandler(error)
          }
        }
      })
    })

    const twice = overlay.create(Twice, { destroyOnClose: true })
    twice.open()
    await nextTick()
    document.body.querySelector<HTMLButtonElement>('.twice')!.click()
    await nextTick()

    expect(errorHandler).not.toHaveBeenCalled()
    expect(overlay.overlays.some(({ id }) => id === twice.id)).toBe(false)
    wrapper.unmount()
  })

  // A fresh module: no app remembered and no state yet
  async function freshUseOverlay() {
    vi.resetModules()
    return await import('../../src/runtime/composables/useOverlay')
  }

  function mountApp(component: Component, plugins: Plugin[] = []) {
    const app = createApp(component)
    plugins.forEach(plugin => app.use(plugin))
    const container = document.createElement('div')
    document.body.appendChild(container)
    app.mount(container)
    return {
      app,
      unmount: () => {
        app.unmount()
        container.remove()
      }
    }
  }

  const roots = () => document.body.querySelectorAll('[data-slot="overlay-root"]')

  it('renders an overlay created outside a component setup in the installed app', async () => {
    const { useOverlay, installOverlay } = await freshUseOverlay()
    const { unmount } = mountApp(defineComponent({ render: () => h('div') }), [{ install: installOverlay }])

    // Like a helper run from a click handler or a store action
    const result = useOverlay().create(MockModal).open({ title: 'From a handler' })
    await nextTick()
    expect(document.body.querySelector('.mock-modal')?.textContent).toContain('From a handler')

    ;(document.body.querySelector('.mock-modal button') as HTMLButtonElement).click()
    expect(await result).toBe('test-result')
    unmount()
  })

  it('renders after a first call outside a component', async () => {
    const { useOverlay } = await freshUseOverlay()
    useOverlay()
    const { app, unmount } = mountApp(defineComponent({
      setup() {
        const overlay = useOverlay()
        return () => h('button', { onClick: () => overlay.create(MockModal).open({ title: 'Setup then handler' }) })
      }
    }))

    ;(app._container!.querySelector('button') as HTMLButtonElement).click()
    await nextTick()
    expect(document.body.querySelector('.mock-modal')?.textContent).toContain('Setup then handler')
    unmount()
  })

  it('warns when it finds no app', async () => {
    const { useOverlay } = await freshUseOverlay()
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    try {
      const before = roots().length
      useOverlay().create(MockModal, { defaultOpen: true })
      // `import.meta.dev` is off in the Nuxt test build
      if (import.meta.dev !== false) {
        expect(warn).toHaveBeenCalledWith(expect.stringContaining('`useOverlay` found no app'))
      }
      expect(roots()).toHaveLength(before)
    } finally {
      warn.mockRestore()
    }
  })

  it('keeps an open overlay when the component that opened it unmounts', async () => {
    const { useOverlay } = await freshUseOverlay()
    const show = ref(true)
    let result: Promise<any> | undefined
    const Opener = defineComponent({
      setup() {
        const modal = useOverlay().create(MockModal)
        return () => h('button', { onClick: () => (result = modal.open({ title: 'Opener gone' })) })
      }
    })
    const { app, unmount } = mountApp(defineComponent({ render: () => h('div', [show.value ? h(Opener) : null]) }))

    ;(app._container!.querySelector('button') as HTMLButtonElement).click()
    await nextTick()
    show.value = false
    await nextTick()
    expect(document.body.querySelector('.mock-modal')?.textContent).toContain('Opener gone')

    ;(document.body.querySelector('.mock-modal button') as HTMLButtonElement).click()
    expect(await result).toBe('test-result')
    unmount()
  })

  it('removes its root with its app, and the next app mounts a single one', async () => {
    const { useOverlay } = await freshUseOverlay()
    // Another test's app may keep a root of its own
    const before = roots().length
    const results: Promise<any>[] = []
    for (let index = 0; index < 3; index++) {
      const { unmount } = mountApp(defineComponent({
        setup() {
          results.push(useOverlay().create(MockModal, { props: { title: `Mount ${index}` } }).open())
          return () => h('div')
        }
      }))
      await nextTick()
      expect(roots()).toHaveLength(before + 1)
      expect(document.body.querySelectorAll('.mock-modal')).toHaveLength(1)

      unmount()
      expect(roots()).toHaveLength(before)
      // An overlay of an app that's gone doesn't leave its caller waiting
      expect(await results[index]).toBeUndefined()
    }
  })

  it('renders on the server without a document', async () => {
    const { useOverlay } = await freshUseOverlay()
    const app = createSSRApp(defineComponent({
      setup() {
        useOverlay().create(MockModal)
        return () => h('p', 'Rendered')
      }
    }))

    vi.stubGlobal('document', undefined)
    try {
      expect(await renderToString(app)).toBe('<p>Rendered</p>')
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
