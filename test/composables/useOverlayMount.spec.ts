import { describe, it, expect } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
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
})
