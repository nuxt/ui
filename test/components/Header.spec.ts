import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import Header from '../../src/runtime/components/Header.vue'
import Dialog from '../../src/runtime/components/Dialog.vue'

describe('Header', () => {
  renderEach(Header, [
    // Props
    ['with title', { props: { title: 'Documentation' } }],
    ['with to', { props: { to: '/docs' } }],
    ['with mode dialog', { props: { open: true, mode: 'dialog' } }],
    ['with mode drawer from the bottom', { props: { open: true, mode: 'drawer', menu: { side: 'bottom' } } }],
    ['with mode drawer', { props: { open: true, mode: 'drawer' } }],
    ['without toggle', { props: { toggle: false } }],
    ['with toggle', { props: { toggle: { color: 'primary', variant: 'solid' } } }],
    ['with toggleSide', { props: { toggleSide: 'start' } }],
    ['with breakpoint', { props: { breakpoint: 'md' } }],
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'border-b-0' } }],
    ['with ui', { props: { ui: { container: 'gap-1.5' } } }],
    // Slots
    ['with title slot', { slots: { title: () => 'Title slot' } }],
    ['with start slot', { slots: { start: () => 'Start slot' } }],
    ['with default slot', { slots: { default: () => 'Default slot' } }],
    ['with end slot', { slots: { end: () => 'End slot' } }],
    ['with toggle slot', { slots: { toggle: () => 'Toggle slot' } }],
    ['with top slot', { slots: { top: () => 'Top slot' } }],
    ['with bottom slot', { slots: { bottom: () => 'Bottom slot' } }],
    ['with body slot', { slots: { body: () => 'Body slot' } }],
    ['with content slot', { slots: { content: () => 'Content slot' } }]
  ], async (_, options) => {
    const wrapper = await mountSuspended(Header, options)
    await vi.dynamicImportSettled()
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('renders no title link without a title', async () => {
    const wrapper = await mountSuspended(Header)

    expect(wrapper.find('[data-slot="header-title"]').exists()).toBe(false)
    expect(wrapper.text()).not.toContain('Nuxt UI')
  })

  it('labels the menu dialog with the translated toggle label', async () => {
    const wrapper = await mountSuspended(Header, { props: { open: true } })
    await vi.dynamicImportSettled()

    const dialog = wrapper.find('[role="dialog"]')
    const title = wrapper.find(`#${dialog.attributes('aria-labelledby')}`)
    expect(title.text()).toBe('Open menu')
    expect(wrapper.html()).not.toContain('header.')

    wrapper.unmount()
  })

  it('mounts the menu once opened', async () => {
    const wrapper = await mountSuspended(Header, { props: {}, slots: { body: () => 'Body slot' } })

    expect(wrapper.findComponent(Dialog).exists()).toBe(false)

    await wrapper.find('button[aria-expanded]').trigger('click')
    await vi.dynamicImportSettled()

    expect(wrapper.find('[role="dialog"]').text()).toContain('Body slot')
  })

  it('sets `aria-expanded` on the toggle', async () => {
    const wrapper = await mountSuspended(Header, { props: {} })
    const toggle = wrapper.find('button[aria-expanded]')

    expect(toggle.attributes('aria-expanded')).toBe('false')

    await toggle.trigger('click')

    expect(toggle.attributes('aria-expanded')).toBe('true')
  })

  it('mounts the menu before opening with `unmountOnHide: false`', async () => {
    const wrapper = await mountSuspended(Header, { props: { menu: { content: { keepMounted: true } } }, slots: { body: () => 'Body slot' } })
    await vi.dynamicImportSettled()

    expect(wrapper.find('[role="dialog"]').text()).toContain('Body slot')
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Header, {
      props: {
        title: 'Documentation',
        to: '/docs'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
