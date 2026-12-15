import { describe, it, expect, vi, afterEach } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineShortcuts, shortcuts } from '../../src/runtime/composables/defineShortcuts'
import type { ShortcutsConfig } from '../../src/runtime/composables/defineShortcuts'

function fireKeydown(key: string, options: Partial<KeyboardEventInit> = {}, target: EventTarget = document.activeElement ?? document.body) {
  target.dispatchEvent(new KeyboardEvent('keydown', {
    key,
    code: options.code ?? (/^[a-z]$/i.test(key) ? `Key${key.toUpperCase()}` : ''),
    bubbles: true,
    cancelable: true,
    composed: true,
    ...options
  }))
}

describe('defineShortcuts', () => {
  let wrapper: Awaited<ReturnType<typeof mountSuspended>>

  afterEach(() => {
    vi.useRealTimers()
    wrapper?.unmount()
    // Failure-safe teardown for tests that focus an input, so a thrown assertion can't leak focus.
    document.body.innerHTML = ''
  })

  async function registerShortcuts(config: ShortcutsConfig | (() => ShortcutsConfig)) {
    const component = defineComponent({
      setup() {
        defineShortcuts(config)
        return () => null
      }
    })
    wrapper = await mountSuspended(component)
  }

  // A real keyboard types the shifted character, like `>` for Shift+.
  describe('registry', () => {
    it('runs only while when returns true', async () => {
      const handler = vi.fn()
      const ready = ref(false)
      await registerShortcuts({ s: { handler, when: () => ready.value } })

      fireKeydown('s')
      expect(handler).not.toHaveBeenCalled()

      ready.value = true
      fireKeydown('s')
      expect(handler).toHaveBeenCalledOnce()
    })

    it('lists its shortcuts with their description', async () => {
      await registerShortcuts({ 'ctrl+k': { handler: () => {}, description: 'Search' } })

      expect(shortcuts.list()).toContainEqual(expect.objectContaining({ keys: 'ctrl+k', description: 'Search' }))
    })

    it('runs a scoped shortcut only while `shortcuts.setScope` turns its scope on', async () => {
      const handler = vi.fn()
      await registerShortcuts({ escape: { handler, scope: 'note' } })

      fireKeydown('Escape')
      expect(handler).not.toHaveBeenCalled()

      shortcuts.setScope('note', true)
      fireKeydown('Escape')
      shortcuts.setScope('note', false)
      expect(handler).toHaveBeenCalledOnce()
    })

    it('registers again when the config changes', async () => {
      const handler = vi.fn()
      const keys = ref('a')
      await registerShortcuts(() => ({ [keys.value]: handler }))

      keys.value = 'b'
      await nextTick()
      fireKeydown('a')
      fireKeydown('b')
      expect(handler).toHaveBeenCalledOnce()
    })

    it('unregisters when the component unmounts', async () => {
      const handler = vi.fn()
      await registerShortcuts({ a: handler })

      wrapper.unmount()
      fireKeydown('a')
      expect(handler).not.toHaveBeenCalled()
    })
  })

  describe('shortcut config object', () => {
    it('supports handler in config object', async () => {
      const handler = vi.fn()
      await registerShortcuts({
        a: { handler }
      })

      fireKeydown('a')
      expect(handler).toHaveBeenCalledOnce()
    })

    it('passes KeyboardEvent to handler', async () => {
      const handler = vi.fn()
      await registerShortcuts({ a: handler })

      fireKeydown('a')
      expect(handler).toHaveBeenCalledWith(expect.any(KeyboardEvent))
    })
  })

  describe('disabled shortcuts', () => {
    it('ignores false config', async () => {
      const handler = vi.fn()
      await registerShortcuts({
        a: handler,
        b: false
      })

      fireKeydown('b')
      expect(handler).not.toHaveBeenCalled()
    })

    it('ignores null config', async () => {
      await registerShortcuts({
        a: null
      })

      fireKeydown('a')
    })

    it('ignores undefined config', async () => {
      await registerShortcuts({
        a: undefined
      })

      fireKeydown('a')
    })
  })
})
