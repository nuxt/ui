import { describe, it, expect, afterEach } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import Banner from '../../src/runtime/components/Banner.vue'
import { nextTick } from 'vue'

describe('Banner', () => {
  const props = { id: 'banner' }

  renderEach(Banner, [
    // Props
    ['with id', { props }],
    ['with title', { props: { ...props, title: 'Title' } }],
    ['with icon', { props: { ...props, title: 'Title', icon: 'i-lucide-rocket' } }],
    ['with close', { props: { ...props, close: true } }],
    ['with actions', { props: { ...props, title: 'Title', icon: 'i-lucide-rocket', actions: [{ label: 'Learn more', trailingIcon: 'i-lucide-arrow-right' }] } }],
    ['with to', { props: { ...props, to: '/getting-started' } }],
    ['with target', { props: { ...props, to: 'https://nuxt.com', target: '_blank' } }],
    ['with neutral color', { props: { ...props, title: 'Title', icon: 'i-lucide-rocket', color: 'neutral' } }],
    ['with closeIcon', { props: { ...props, closeIcon: 'i-lucide-trash' } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'z-10' } }],
    ['with ui', { props: { ...props, ui: { container: 'gap-6' } } }],
    // Slots
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with actions slot', { props, slots: { actions: () => 'Actions slot' } }],
    ['with close slot', { props, slots: { close: () => 'Close slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Banner, {
      props: {
        id: 'banner',
        title: 'Title',
        icon: 'i-lucide-rocket',
        actions: [{ label: 'Learn more', trailingIcon: 'i-lucide-arrow-right' }],
        close: true
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('forwards attrs to root when `to` prop is absent', async () => {
    const wrapper = await mountSuspended(Banner, {
      props: { title: 'Notice' },
      attrs: { 'aria-label': 'test-label', 'data-testid': 'test-id' }
    })
    expect(wrapper.attributes('aria-label')).toBe('test-label')
    expect(wrapper.attributes('data-testid')).toBe('test-id')
  })

  it('forwards attrs to link when `to` prop is set', async () => {
    const wrapper = await mountSuspended(Banner, {
      props: { title: 'Notice', to: 'https://github.com/benjamincanac' },
      attrs: { 'aria-label': 'test-label' }
    })
    expect(wrapper.attributes('aria-label')).toBeUndefined()
    expect(wrapper.find('a').attributes('aria-label')).toBe('test-label')
  })

  describe('dismissal', () => {
    // `v-show` hides the root with an inline `display: none`
    const hidden = (wrapper: { attributes: (name: string) => string | undefined }) => !!wrapper.attributes('style')?.includes('display: none')

    afterEach(() => {
      localStorage.clear()
      document.documentElement.style.removeProperty('--banner-dismiss-display')
    })

    it('stays hidden once closed', async () => {
      localStorage.setItem('banner-dismiss', 'true')
      const wrapper = await mountSuspended(Banner, { props: { id: 'dismiss', title: 'Title', close: true } })
      await nextTick()

      expect(hidden(wrapper)).toBe(true)

      wrapper.unmount()
    })

    it('hides every banner with the same id', async () => {
      const first = await mountSuspended(Banner, { props: { id: 'dismiss', title: 'First', close: true } })
      const second = await mountSuspended(Banner, { props: { id: 'dismiss', title: 'Second', close: true } })

      await first.find('[data-slot="banner-close"]').trigger('click')

      expect(localStorage.getItem('banner-dismiss')).toBe('true')
      expect(hidden(first)).toBe(true)
      expect(hidden(second)).toBe(true)

      first.unmount()
      second.unmount()
    })

    it('follows a dismissal from another tab', async () => {
      const wrapper = await mountSuspended(Banner, { props: { id: 'dismiss', title: 'Title', close: true } })
      expect(hidden(wrapper)).toBe(false)

      localStorage.setItem('banner-dismiss', 'true')
      window.dispatchEvent(new StorageEvent('storage', { key: 'banner-dismiss', newValue: 'true', storageArea: localStorage }))
      await nextTick()

      expect(hidden(wrapper)).toBe(true)
      expect(document.documentElement.style.getPropertyValue('--banner-dismiss-display')).toBe('none')

      localStorage.removeItem('banner-dismiss')
      window.dispatchEvent(new StorageEvent('storage', { key: 'banner-dismiss', newValue: null, storageArea: localStorage }))
      await nextTick()

      expect(hidden(wrapper)).toBe(false)
      expect(document.documentElement.style.getPropertyValue('--banner-dismiss-display')).toBe('')

      wrapper.unmount()
    })
  })
})
