import { describe, it, expect, vi } from 'vitest'
import { createSSRApp, defineComponent, h, nextTick } from 'vue'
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

    wrapper.unmount()
  })

  it('removes its root once nothing uses it', async () => {
    for (let index = 0; index < 3; index++) {
      const wrapper = await mountSuspended(defineComponent({
        setup() {
          useOverlay().create(MockModal, { defaultOpen: true, props: { title: `Mount ${index}` } })
          return () => h('div')
        }
      }))
      await nextTick()
      expect(document.body.querySelectorAll('[data-slot="overlay-root"]')).toHaveLength(1)

      wrapper.unmount()
    }

    expect(document.body.querySelectorAll('[data-slot="overlay-root"]')).toHaveLength(0)
    expect(document.body.querySelector('.mock-modal')).toBeNull()
  })

  it('renders on the server without a document', async () => {
    // A module of its own: the state the other tests share has its root already
    vi.resetModules()
    const { useOverlay } = await import('../../src/runtime/composables/useOverlay')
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
