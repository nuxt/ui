import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Navbar from '../../src/runtime/components/Navbar.vue'
import { renderEach } from '../component-render'

describe('Navbar', () => {
  renderEach(Navbar, [
    // Props
    ['with icon', { props: { icon: 'i-lucide-house' } }],
    ['with title', { props: { title: 'Dashboard' } }],
    ['with open', { props: { open: true } }],
    ['with open and toggle', { props: { open: false, toggle: { color: 'primary' as const, variant: 'solid' as const } } }],
    ['with open and toggleSide', { props: { open: true, toggleSide: 'end' as const } }],
    ['with as', { props: { as: 'section' } }],
    ['with as object', { props: { title: 'Dashboard', as: { root: 'header', title: 'h2' } } }],
    ['with class', { props: { class: 'px-8' } }],
    ['with ui', { props: { ui: { start: 'gap-3' } } }],
    // Slots
    ['with title slot', { slots: { title: () => 'Title slot' } }],
    ['with leading slot', { slots: { leading: () => 'Leading slot' } }],
    ['with trailing slot', { slots: { trailing: () => 'Trailing slot' } }],
    ['with start slot', { slots: { start: () => 'Start slot' } }],
    ['with default slot', { slots: { default: () => 'Default slot' } }],
    ['with end slot', { slots: { end: () => 'End slot' } }],
    ['with toggle slot', { slots: { toggle: () => 'Toggle slot' } }]
  ])

  it('renders the toggle only when open is bound', async () => {
    const wrapper = await mountSuspended(Navbar, { props: { title: 'Dashboard' } })
    expect(wrapper.find('[data-slot="navbar-toggle"]').exists()).toBe(false)

    await wrapper.setProps({ open: true })
    expect(wrapper.find('[data-slot="navbar-toggle"]').attributes('aria-expanded')).toBe('true')
  })

  it('toggles open', async () => {
    const wrapper = await mountSuspended(Navbar, { props: { open: true } })

    await wrapper.find('[data-slot="navbar-toggle"]').trigger('click')
    expect(wrapper.emitted('update:open')).toEqual([[false]])
  })

  it('points the toggle icon to its side', async () => {
    const start = await mountSuspended(Navbar, { props: { open: false } })
    expect(start.findComponent({ name: 'Button' }).props('icon')).toBe('i-lucide-panel-left-open')
    expect(start.find('[data-slot="button-leading-icon"]').classes()).toContain('rtl:-scale-x-100')

    // The end side mirrors the same icons
    const end = await mountSuspended(Navbar, { props: { open: true, toggleSide: 'end' } })
    expect(end.findComponent({ name: 'Button' }).props('icon')).toBe('i-lucide-panel-left-close')
    expect(end.find('[data-slot="button-leading-icon"]').classes()).toEqual(expect.arrayContaining(['-scale-x-100', 'rtl:scale-x-100']))

    // A trailing icon is mirrored too
    const trailing = await mountSuspended(Navbar, { props: { open: true, toggleSide: 'end', toggle: { trailing: true } } })
    expect(trailing.find('[data-slot="button-trailing-icon"]').classes()).toEqual(expect.arrayContaining(['-scale-x-100', 'rtl:scale-x-100']))
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Navbar, {
      props: {
        title: 'Dashboard',
        open: true
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
