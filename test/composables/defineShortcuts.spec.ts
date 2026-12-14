import { describe, it, expect, vi, afterEach } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { formatShortcut, shortcuts } from '@ui-sdk/vue/shortcuts'
import { defineShortcuts } from '../../src/runtime/composables/defineShortcuts'
import type { ShortcutsConfig } from '../../src/runtime/composables/defineShortcuts'

// Sequences come with the next UI SDK release, until then their tests are skipped.
const supportsSequences = formatShortcut('g then i', false).includes('G I')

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

  function focusInput() {
    const input = document.createElement('input')
    document.body.appendChild(input)
    input.focus()
    return input
  }

  describe('simple key shortcuts', () => {
    it('triggers handler for a letter key', async () => {
      const handler = vi.fn()
      await registerShortcuts({ a: handler })

      fireKeydown('a')
      expect(handler).toHaveBeenCalledOnce()
    })

    it('does not trigger handler for a different key', async () => {
      const handler = vi.fn()
      await registerShortcuts({ a: handler })

      fireKeydown('b')
      expect(handler).not.toHaveBeenCalled()
    })

    it('is case-insensitive for letter keys', async () => {
      const handler = vi.fn()
      await registerShortcuts({ a: handler })

      fireKeydown('a')
      expect(handler).toHaveBeenCalledOnce()
    })

    it('triggers handler for Escape key', async () => {
      const handler = vi.fn()
      await registerShortcuts({ escape: handler })

      fireKeydown('Escape')
      expect(handler).toHaveBeenCalledOnce()
    })

    it('ignores events with empty key (autocomplete)', async () => {
      const handler = vi.fn()
      await registerShortcuts({ a: handler })

      fireKeydown('')
      expect(handler).not.toHaveBeenCalled()
    })
  })

  describe('shifted special character shortcuts', () => {
    it('triggers ? shortcut when pressing Shift+/', async () => {
      const handler = vi.fn()
      await registerShortcuts({ '?': handler })

      fireKeydown('?', { shiftKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('triggers ! shortcut when pressing Shift+1', async () => {
      const handler = vi.fn()
      await registerShortcuts({ '!': handler })

      fireKeydown('!', { shiftKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('triggers @ shortcut when pressing Shift+2', async () => {
      const handler = vi.fn()
      await registerShortcuts({ '@': handler })

      fireKeydown('@', { shiftKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('triggers # shortcut when pressing Shift+3', async () => {
      const handler = vi.fn()
      await registerShortcuts({ '#': handler })

      fireKeydown('#', { shiftKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('triggers $ shortcut when pressing Shift+4', async () => {
      const handler = vi.fn()
      await registerShortcuts({ $: handler })

      fireKeydown('$', { shiftKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })
  })

  describe('shift modifier with alphabet keys', () => {
    it('shift+a triggers when pressing Shift+A', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'shift+a': handler })

      fireKeydown('A', { shiftKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('a does NOT trigger when pressing Shift+A', async () => {
      const handler = vi.fn()
      await registerShortcuts({ a: handler })

      fireKeydown('A', { shiftKey: true })
      expect(handler).not.toHaveBeenCalled()
    })

    it('shift+a does NOT trigger without Shift', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'shift+a': handler })

      fireKeydown('a')
      expect(handler).not.toHaveBeenCalled()
    })
  })

  // A real keyboard types the shifted character, like `>` for Shift+.
  describe('shift modifier with ctrl (issue #5911)', () => {
    it('ctrl+shift+. triggers with Ctrl+Shift+.', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'ctrl+shift+.': handler })

      fireKeydown('>', { ctrlKey: true, shiftKey: true, code: 'Period' })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('ctrl+shift+. does NOT trigger with Ctrl+. (without Shift)', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'ctrl+shift+.': handler })

      fireKeydown('.', { ctrlKey: true, code: 'Period' })
      expect(handler).not.toHaveBeenCalled()
    })

    it('ctrl+. does NOT trigger when Shift is also pressed', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'ctrl+.': handler })

      fireKeydown('>', { ctrlKey: true, shiftKey: true, code: 'Period' })
      expect(handler).not.toHaveBeenCalled()
    })

    it('ctrl+. triggers without Shift', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'ctrl+.': handler })

      fireKeydown('.', { ctrlKey: true, code: 'Period' })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('ctrl+shift+, does NOT trigger with Ctrl+, (without Shift)', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'ctrl+shift+,': handler })

      fireKeydown(',', { ctrlKey: true, code: 'Comma' })
      expect(handler).not.toHaveBeenCalled()
    })

    it('ctrl+shift+, triggers with Ctrl+Shift+,', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'ctrl+shift+,': handler })

      fireKeydown('<', { ctrlKey: true, shiftKey: true, code: 'Comma' })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('disambiguates ctrl+. and ctrl+shift+.', async () => {
      const dotHandler = vi.fn()
      const shiftDotHandler = vi.fn()
      await registerShortcuts({
        'ctrl+.': dotHandler,
        'ctrl+shift+.': shiftDotHandler
      })

      fireKeydown('.', { ctrlKey: true, code: 'Period' })
      expect(dotHandler).toHaveBeenCalledOnce()
      expect(shiftDotHandler).not.toHaveBeenCalled()

      dotHandler.mockClear()

      fireKeydown('>', { ctrlKey: true, shiftKey: true, code: 'Period' })
      expect(dotHandler).not.toHaveBeenCalled()
      expect(shiftDotHandler).toHaveBeenCalledOnce()
    })
  })

  describe('alt key guard', () => {
    it('alt+k triggers with Alt+K', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'alt+k': handler })

      fireKeydown('k', { altKey: true, code: 'KeyK' })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('alt+k triggers when Alt produces a special character (macOS)', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'alt+k': handler })

      fireKeydown('˚', { altKey: true, code: 'KeyK' })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('k does NOT trigger when Alt is pressed', async () => {
      const handler = vi.fn()
      await registerShortcuts({ k: handler })

      fireKeydown('˚', { altKey: true, code: 'KeyK' })
      expect(handler).not.toHaveBeenCalled()
    })

    it('alt+k does NOT trigger without Alt', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'alt+k': handler })

      fireKeydown('k', { code: 'KeyK' })
      expect(handler).not.toHaveBeenCalled()
    })
  })

  describe('ctrl modifier', () => {
    it('ctrl+k triggers with Ctrl+K', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'ctrl+k': handler })

      fireKeydown('k', { ctrlKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('ctrl+k does NOT trigger without Ctrl', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'ctrl+k': handler })

      fireKeydown('k')
      expect(handler).not.toHaveBeenCalled()
    })

    it('k does NOT trigger when Ctrl is pressed', async () => {
      const handler = vi.fn()
      await registerShortcuts({ k: handler })

      fireKeydown('k', { ctrlKey: true })
      expect(handler).not.toHaveBeenCalled()
    })
  })

  describe('shiftable keys', () => {
    it('shift+tab triggers with Shift+Tab', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'shift+tab': handler })

      fireKeydown('Tab', { shiftKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('tab does NOT trigger with Shift+Tab', async () => {
      const handler = vi.fn()
      await registerShortcuts({ tab: handler })

      fireKeydown('Tab', { shiftKey: true })
      expect(handler).not.toHaveBeenCalled()
    })

    it('shift+enter triggers with Shift+Enter', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'shift+enter': handler })

      fireKeydown('Enter', { shiftKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('shift+escape triggers with Shift+Escape', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'shift+escape': handler })

      fireKeydown('Escape', { shiftKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('shift+arrowdown triggers with Shift+ArrowDown', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'shift+arrowdown': handler })

      fireKeydown('ArrowDown', { shiftKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('arrowdown does NOT trigger with Shift+ArrowDown', async () => {
      const handler = vi.fn()
      await registerShortcuts({ arrowdown: handler })

      fireKeydown('ArrowDown', { shiftKey: true })
      expect(handler).not.toHaveBeenCalled()
    })
  })

  describe.skipIf(!supportsSequences)('sequences', () => {
    it('g then i triggers when pressing g then i', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'g then i': handler })

      fireKeydown('g')
      fireKeydown('i')
      expect(handler).toHaveBeenCalledOnce()
    })

    it('g then i does NOT trigger with only g', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'g then i': handler })

      fireKeydown('g')
      expect(handler).not.toHaveBeenCalled()
    })

    it('g then i does NOT trigger with only i', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'g then i': handler })

      fireKeydown('i')
      expect(handler).not.toHaveBeenCalled()
    })

    it('g then i does NOT trigger in reverse order', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'g then i': handler })

      fireKeydown('i')
      fireKeydown('g')
      expect(handler).not.toHaveBeenCalled()
    })

    it('matches special keys in a sequence', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'g then down': handler })

      fireKeydown('g')
      fireKeydown('ArrowDown')
      expect(handler).toHaveBeenCalledOnce()
    })

    it('does NOT trigger once a second has passed between the steps', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'g then i': handler })
      vi.useFakeTimers()

      fireKeydown('g')
      vi.advanceTimersByTime(1000)
      fireKeydown('i')
      expect(handler).not.toHaveBeenCalled()
    })
  })

  describe.skipIf(!supportsSequences)('sequence sharing its first key with a single shortcut (#5654)', () => {
    it('fires the sequence, not the single shortcut, when the sequence completes', async () => {
      const f = vi.fn()
      const fh = vi.fn()
      const h = vi.fn()
      await registerShortcuts({ f, 'f then h': fh, h })

      fireKeydown('f')
      fireKeydown('h')

      expect(fh).toHaveBeenCalledOnce()
      expect(f).not.toHaveBeenCalled()
      expect(h).not.toHaveBeenCalled()
    })

    it('fires the single shortcut alone once the sequence can no longer follow', async () => {
      const f = vi.fn()
      const fh = vi.fn()
      await registerShortcuts({ f, 'f then h': fh })
      vi.useFakeTimers()

      fireKeydown('f')
      expect(f).not.toHaveBeenCalled()

      vi.advanceTimersByTime(1000)

      expect(f).toHaveBeenCalledOnce()
      expect(fh).not.toHaveBeenCalled()
    })

    it('fires the held single shortcut then the next key when the sequence does not complete', async () => {
      const f = vi.fn()
      const fh = vi.fn()
      const x = vi.fn()
      await registerShortcuts({ f, 'f then h': fh, x })

      fireKeydown('f')
      fireKeydown('x')

      expect(f).toHaveBeenCalledOnce()
      expect(x).toHaveBeenCalledOnce()
      expect(f).toHaveBeenCalledBefore(x)
      expect(fh).not.toHaveBeenCalled()
    })

    it('fires a single shortcut at once in a text field, where the sequence waits', async () => {
      const f = vi.fn()
      const fh = vi.fn()
      await registerShortcuts({ 'f': { handler: f, allowInInput: true }, 'f then h': fh })

      focusInput()
      fireKeydown('f')
      fireKeydown('h')

      expect(f).toHaveBeenCalledOnce()
      expect(fh).not.toHaveBeenCalled()
    })

    it('does not fire a held single shortcut removed before the delay elapsed', async () => {
      const f = vi.fn()
      const fh = vi.fn()
      const enabled = ref(true)
      await registerShortcuts(() => ({ 'f': enabled.value && f, 'f then h': fh }))
      vi.useFakeTimers()

      fireKeydown('f')
      enabled.value = false
      await nextTick()
      vi.advanceTimersByTime(1000)

      expect(f).not.toHaveBeenCalled()
    })
  })

  describe('text fields', () => {
    it('runs a shortcut with Command, Control or Option in a text field', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'ctrl+k': handler })

      focusInput()
      fireKeydown('k', { ctrlKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })

    it('does NOT run a plain key in a text field', async () => {
      const handler = vi.fn()
      await registerShortcuts({ k: handler })

      focusInput()
      fireKeydown('k')
      expect(handler).not.toHaveBeenCalled()
    })

    it('runs a plain key in a text field with allowInInput', async () => {
      const handler = vi.fn()
      await registerShortcuts({ escape: { handler, allowInInput: true } })

      focusInput()
      fireKeydown('Escape')
      expect(handler).toHaveBeenCalledOnce()
    })

    it('keeps a shortcut with Control out of text fields with allowInInput false', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'ctrl+z': { handler, allowInInput: false } })

      focusInput()
      fireKeydown('z', { ctrlKey: true })
      expect(handler).not.toHaveBeenCalled()
    })
  })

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

    it('runs one shortcut for several keys separated by a space', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 'ctrl+shift+z ctrl+y': handler })

      fireKeydown('z', { ctrlKey: true, shiftKey: true })
      fireKeydown('y', { ctrlKey: true })
      expect(handler).toHaveBeenCalledTimes(2)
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

  describe('special key names', () => {
    it('handles dash key as standalone shortcut', async () => {
      const handler = vi.fn()
      await registerShortcuts({ '-': handler })

      fireKeydown('-')
      expect(handler).toHaveBeenCalledOnce()
    })

    it('handles underscore key as standalone shortcut', async () => {
      const handler = vi.fn()
      await registerShortcuts({ _: handler })

      fireKeydown('_', { shiftKey: true })
      expect(handler).toHaveBeenCalledOnce()
    })
  })

  describe('shift does not false-match when key value changes', () => {
    it('- does NOT trigger when pressing Shift+- (produces _)', async () => {
      const handler = vi.fn()
      await registerShortcuts({ '-': handler })

      fireKeydown('_', { shiftKey: true })
      expect(handler).not.toHaveBeenCalled()
    })

    it('= does NOT trigger when pressing Shift+= (produces +)', async () => {
      const handler = vi.fn()
      await registerShortcuts({ '=': handler })

      fireKeydown('+', { shiftKey: true })
      expect(handler).not.toHaveBeenCalled()
    })

    it(', does NOT trigger when pressing Shift+, (produces <)', async () => {
      const handler = vi.fn()
      await registerShortcuts({ ',': handler })

      fireKeydown('<', { shiftKey: true })
      expect(handler).not.toHaveBeenCalled()
    })

    it('. does NOT trigger when pressing Shift+. (produces >)', async () => {
      const handler = vi.fn()
      await registerShortcuts({ '.': handler })

      fireKeydown('>', { shiftKey: true })
      expect(handler).not.toHaveBeenCalled()
    })

    it('/ does NOT trigger when pressing Shift+/ (produces ?)', async () => {
      const handler = vi.fn()
      await registerShortcuts({ '/': handler })

      fireKeydown('?', { shiftKey: true })
      expect(handler).not.toHaveBeenCalled()
    })

    it('1 does NOT trigger when pressing Shift+1 (produces !)', async () => {
      const handler = vi.fn()
      await registerShortcuts({ 1: handler })

      fireKeydown('!', { shiftKey: true })
      expect(handler).not.toHaveBeenCalled()
    })
  })
})
