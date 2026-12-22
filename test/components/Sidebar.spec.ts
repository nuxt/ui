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
    ['with resizable', { props: { resizable: true, collapsible: 'icon' as const } }],
    ['with width', { props: { resizable: true, width: 20 } }],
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

  it('resizes from the rail, toggles on click and collapses below half the minimum', async () => {
    const wrapper = await mountSuspended(Sidebar, {
      props: {
        'breakpoint': 'sm' as const,
        'collapsible': 'icon' as const,
        'resizable': true,
        'onUpdate:open': (open: boolean) => wrapper.setProps({ open }),
        'onUpdate:width': (width: number | undefined) => wrapper.setProps({ width })
      }
    })
    const rail = wrapper.find('[data-slot="rail"]')
    vi.spyOn(rail.element.parentElement!, 'getBoundingClientRect').mockReturnValue({ width: 256 } as DOMRect)

    async function drag(to: number) {
      await rail.trigger('pointerdown', { isPrimary: true, clientX: 256, button: 0, pointerId: 1 })
      rail.element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: to, pointerId: 1 }))
      rail.element.dispatchEvent(new PointerEvent('pointerup', { clientX: to, pointerId: 1 }))
      await rail.trigger('click')
      await flushPromises()
    }

    await drag(320)
    expect(wrapper.props('width')).toBe(20)
    expect(wrapper.props('open')).toBe(true)
    expect(wrapper.find('[data-slot="root"]').attributes('style')).toContain('--sidebar-width: 20rem')

    await drag(1000)
    expect(wrapper.props('width')).toBe(24)

    await drag(40)
    expect(wrapper.props('open')).toBe(false)

    // A click without a drag toggles
    await rail.trigger('pointerdown', { isPrimary: true, clientX: 10, button: 0 })
    await rail.trigger('click')
    expect(wrapper.props('open')).toBe(true)
  })

  it('grows towards the page on the right side', async () => {
    const wrapper = await mountSuspended(Sidebar, {
      props: {
        'side': 'right' as const,
        'resizable': true,
        'onUpdate:width': (width: number | undefined) => wrapper.setProps({ width })
      }
    })
    const rail = wrapper.find('[data-slot="rail"]')
    vi.spyOn(rail.element.parentElement!, 'getBoundingClientRect').mockReturnValue({ width: 256 } as DOMRect)

    await rail.trigger('pointerdown', { isPrimary: true, clientX: 256, button: 0, pointerId: 1 })
    rail.element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: 192, pointerId: 1 }))
    await flushPromises()
    expect(wrapper.props('width')).toBe(20)
  })

  it('drops a drag when the rail goes away', async () => {
    const wrapper = await mountSuspended(Sidebar, {
      props: {
        'resizable': true,
        'onUpdate:width': (width: number | undefined) => wrapper.setProps({ width })
      }
    })
    const drag = async (to: number) => {
      const rail = wrapper.find('[data-slot="rail"]')
      vi.spyOn(rail.element.parentElement!, 'getBoundingClientRect').mockReturnValue({ width: 256 } as DOMRect)
      await rail.trigger('pointerdown', { isPrimary: true, clientX: 256, button: 0, pointerId: 1 })
      rail.element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: to, pointerId: 1 }))
      await flushPromises()
    }

    // Turning `resizable` off mid drag, the next drag still starts
    await drag(300)
    await wrapper.setProps({ resizable: false })
    await wrapper.setProps({ resizable: true })
    await drag(400)
    expect(wrapper.props('width')).toBe(24)

    // A drag that goes on after the rail stops resizing does nothing
    await wrapper.setProps({ rail: true })
    await drag(300)
    await wrapper.setProps({ resizable: false, width: 16 })
    wrapper.find('[data-slot="rail"]').element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: 400, pointerId: 1 }))
    await flushPromises()
    expect(wrapper.props('width')).toBe(16)
    await wrapper.setProps({ resizable: true, rail: undefined })

    // Neither does a second finger
    await drag(300)
    const width = wrapper.props('width')
    await wrapper.find('[data-slot="rail"]').trigger('pointerdown', { isPrimary: false, clientX: 0, button: 0, pointerId: 2 })
    wrapper.find('[data-slot="rail"]').element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: false, buttons: 1, clientX: 400, pointerId: 2 }))
    await flushPromises()
    expect(wrapper.props('width')).toBe(width)

    // Same for `collapsible: 'none'`
    await drag(300)
    await wrapper.setProps({ collapsible: 'none' })
    await wrapper.setProps({ collapsible: 'offcanvas', width: undefined })
    await drag(400)
    expect(wrapper.props('width')).toBe(24)

    // A plain press after a drag without a click toggles again
    await wrapper.setProps({ resizable: false, rail: true })
    const rail = wrapper.find('[data-slot="rail"]')
    await rail.trigger('pointerdown', { isPrimary: true, button: 0, pointerId: 1 })
    await rail.trigger('click')
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])
  })

  it('keeps the default limits for undefined ones and applies a zero width', async () => {
    const wrapper = await mountSuspended(Sidebar, {
      props: {
        'collapsible': 'icon' as const,
        'resizable': { min: 0, max: undefined },
        'onUpdate:width': (width: number | undefined) => wrapper.setProps({ width })
      }
    })
    const rail = wrapper.find('[data-slot="rail"]')
    vi.spyOn(rail.element.parentElement!, 'getBoundingClientRect').mockReturnValue({ width: 256 } as DOMRect)

    for (const to of [1000, 0]) {
      await rail.trigger('pointerdown', { isPrimary: true, clientX: 256, button: 0, pointerId: 1 })
      rail.element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: to, pointerId: 1 }))
      rail.element.dispatchEvent(new PointerEvent('pointerup', { clientX: to, pointerId: 1 }))
      await flushPromises()
      expect(wrapper.props('width')).toBe(to > 0 ? 24 : 0)
    }
    expect(wrapper.find('[data-slot="root"]').attributes('style')).toContain('--sidebar-width: 0rem')

    // An unreadable saved width keeps the one of the theme
    await wrapper.setProps({ width: Number.NaN })
    expect(wrapper.find('[data-slot="root"]').attributes('style') ?? '').not.toContain('--sidebar-width')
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
