import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import Sidebar from '../../src/runtime/components/Sidebar.vue'
import Slideover from '../../src/runtime/components/Slideover.vue'
import { renderEach } from '../component-render'
import theme from '#build/ui/sidebar'

describe('Sidebar', () => {
  const variants = Object.keys(theme.variants.variant) as any
  const collapsibles = Object.keys(theme.variants.collapsible) as any
  const sides = Object.keys(theme.variants.side) as any
  const breakpoints = Object.keys(theme.variants.breakpoint) as any

  renderEach(Sidebar, [
    // Props
    ...variants.map((variant: string) => [`with variant ${variant}`, { props: { variant } }]),
    ...collapsibles.map((collapsible: string) => [`with collapsible ${collapsible}`, { props: { collapsible } }]),
    ...sides.map((side: string) => [`with side ${side}`, { props: { side } }]),
    ...breakpoints.map((breakpoint: string) => [`with breakpoint ${breakpoint}`, { props: { breakpoint } }]),
    ['with title', { props: { title: 'Sidebar Title' } }],
    ['with description', { props: { title: 'Sidebar Title', description: 'Sidebar Description' } }],
    ['with close', { props: { title: 'Sidebar Title', close: true, collapsible: 'icon' as const } }],
    ['with mode modal', { props: { mode: 'modal' as const, menu: { portal: false } } }],
    ['with mode slideover', { props: { mode: 'slideover' as const, menu: { portal: false } } }],
    ['with mode drawer', { props: { mode: 'drawer' as const, menu: { portal: false } } }],
    ...collapsibles.filter((c: string) => c !== 'none').map((collapsible: string) => [`with collapsed ${collapsible}`, { props: { open: false, collapsible } }]),
    ['with rail', { props: { rail: true, collapsible: 'icon' as const } }],
    ['with class', { props: { class: 'bg-elevated/50' } }],
    ['with ui', { props: { ui: { body: 'py-0' } } }],
    // Slots
    ['with header slot', { slots: { header: () => 'Header slot' } }],
    ['with default slot', { slots: { default: () => 'Default slot' } }],
    ['with actions slot', { slots: { actions: () => 'Actions slot' } }],
    ['with footer slot', { slots: { footer: () => 'Footer slot' } }],
    ['with content slot', { slots: { content: () => 'Content slot' } }]
  ])

  it('mounts the mobile menu once opened', async () => {
    const wrapper = await mountSuspended(Sidebar, { props: { open: false, breakpoint: '2xl', menu: { portal: false } }, slots: { default: () => 'Default slot' } })

    expect(wrapper.findComponent(Slideover).exists()).toBe(false)

    await wrapper.setProps({ open: true })
    await vi.dynamicImportSettled()

    expect(wrapper.find('[role="dialog"]').text()).toContain('Default slot')
  })

  it('mounts the mobile menu before opening with `unmountOnHide: false`', async () => {
    const wrapper = await mountSuspended(Sidebar, { props: { breakpoint: '2xl', menu: { portal: false, unmountOnHide: false } }, slots: { default: () => 'Default slot' } })
    await vi.dynamicImportSettled()

    expect(wrapper.find('[role="dialog"]').text()).toContain('Default slot')
  })

  it('closes the mobile menu left open on the other side of the breakpoint', async () => {
    const wrapper = await mountSuspended(Sidebar, {
      props: {
        'open': false,
        'breakpoint': 'sm' as const,
        'menu': { portal: false },
        'onUpdate:open': (open: boolean) => wrapper.setProps({ open })
      },
      slots: { default: () => 'Default slot' }
    })

    // Collapsed on desktop, then the menu is opened on mobile
    await wrapper.setProps({ breakpoint: '2xl' })
    await wrapper.setProps({ open: true })
    await vi.dynamicImportSettled()
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true)

    // Back to desktop, then to mobile again
    await wrapper.setProps({ breakpoint: 'sm' })
    await wrapper.setProps({ breakpoint: '2xl' })
    await flushPromises()

    expect(wrapper.props('open')).toBe(false)
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
  })

  it('closes the mobile menu when the route changes', async () => {
    const mount = (autoClose?: boolean) => mountSuspended(Sidebar, {
      props: { open: false, breakpoint: '2xl', menu: { portal: false }, autoClose },
      slots: { default: () => 'Default slot' }
    })

    const wrapper = await mount()
    await wrapper.setProps({ open: true })
    await vi.dynamicImportSettled()
    expect(wrapper.find('[role="dialog"]').exists()).toBe(true)

    await wrapper.vm.$router.push('/?page=1')
    await flushPromises()
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)

    const kept = await mount(false)
    await kept.setProps({ open: true })
    await vi.dynamicImportSettled()

    await kept.vm.$router.push('/?page=2')
    await flushPromises()
    expect(kept.find('[role="dialog"]').exists()).toBe(true)
  })

  it('names the mobile menu without a title', async () => {
    const wrapper = await mountSuspended(Sidebar, { props: { open: false, breakpoint: '2xl', menu: { portal: false } } })
    await wrapper.setProps({ open: true })
    await vi.dynamicImportSettled()

    const dialog = wrapper.find('[role="dialog"]')
    expect(wrapper.find(`#${dialog.attributes('aria-labelledby')}`).text()).toBe('Open sidebar')

    await wrapper.setProps({ title: 'Navigation' })
    expect(wrapper.find(`#${dialog.attributes('aria-labelledby')}`).text()).toBe('Navigation')
  })

  it('keeps a collapsed offcanvas sidebar out of the tab order', async () => {
    const offcanvas = await mountSuspended(Sidebar, { props: { open: false, collapsible: 'offcanvas', rail: true } })
    expect(offcanvas.find('[data-slot="inner"]').attributes('inert')).toBeDefined()
    // The rail reopens it
    expect(offcanvas.find('[data-slot="rail"]').element.closest('[inert]')).toBeNull()

    await offcanvas.setProps({ open: true })
    expect(offcanvas.find('[data-slot="inner"]').attributes('inert')).toBeUndefined()

    // The icons of a collapsed icon sidebar stay reachable
    const icon = await mountSuspended(Sidebar, { props: { open: false, collapsible: 'icon' } })
    expect(icon.find('[data-slot="inner"]').attributes('inert')).toBeUndefined()
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Sidebar, {
      props: {
        variant: 'sidebar',
        collapsible: 'icon'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
