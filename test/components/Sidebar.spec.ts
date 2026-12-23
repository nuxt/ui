import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h, nextTick, ref } from 'vue'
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
    ['with peek', { props: { peek: true, open: false } }],
    ['with class', { props: { class: 'bg-tint' } }],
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
    const rail = wrapper.find('[data-slot="sidebar-rail"]')
    vi.spyOn(rail.element.parentElement!, 'getBoundingClientRect').mockReturnValue({ width: 256 } as DOMRect)

    async function drag(to: number) {
      await rail.trigger('pointerdown', { isPrimary: true, clientX: 256, button: 0, pointerId: 1 })
      rail.element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: to, pointerId: 1 }))
      rail.element.dispatchEvent(new PointerEvent('pointerup', { clientX: to, pointerId: 1 }))
      await rail.trigger('lostpointercapture', { isPrimary: true })
      await rail.trigger('click')
      await flushPromises()
    }

    await drag(320)
    expect(wrapper.props('width')).toBe(20)
    expect(wrapper.props('open')).toBe(true)
    expect(wrapper.find('[data-slot="sidebar"]').attributes('style')).toContain('--sidebar-width: 20rem')

    await drag(1000)
    expect(wrapper.props('width')).toBe(24)

    // Collapsing keeps the width from before the drag
    await drag(40)
    expect(wrapper.props('open')).toBe(false)
    expect(wrapper.props('width')).toBe(24)

    // A click without a drag toggles
    await rail.trigger('pointerdown', { isPrimary: true, clientX: 10, button: 0 })
    await rail.trigger('click')
    expect(wrapper.props('open')).toBe(true)
  })

  it('grows towards the page on the end side', async () => {
    const wrapper = await mountSuspended(Sidebar, {
      props: {
        'side': 'end' as const,
        'resizable': true,
        'onUpdate:width': (width: number | undefined) => wrapper.setProps({ width })
      }
    })
    const rail = wrapper.find('[data-slot="sidebar-rail"]')
    vi.spyOn(rail.element.parentElement!, 'getBoundingClientRect').mockReturnValue({ width: 256 } as DOMRect)

    await rail.trigger('pointerdown', { isPrimary: true, clientX: 256, button: 0, pointerId: 1 })
    rail.element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: 192, pointerId: 1 }))
    await flushPromises()
    expect(wrapper.props('width')).toBe(20)
  })

  it('resizes from its visible width while it peeks, and stays open or collapses', async () => {
    const wrapper = await mountSuspended(Sidebar, {
      props: {
        'breakpoint': 'sm' as const,
        'open': false,
        'peek': true,
        'resizable': true,
        'onUpdate:peek': (peek: boolean | undefined) => wrapper.setProps({ peek }),
        'onUpdate:open': (open: boolean) => wrapper.setProps({ open }),
        'onUpdate:width': (width: number | undefined) => wrapper.setProps({ width })
      }
    })
    const rail = wrapper.find('[data-slot="sidebar-rail"]')
    vi.spyOn(rail.element.parentElement!, 'getBoundingClientRect').mockReturnValue({ width: 256 } as DOMRect)

    // Below half the minimum
    await rail.trigger('pointerdown', { isPrimary: true, clientX: 256, button: 0, pointerId: 1 })
    rail.element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: 40, pointerId: 1 }))
    await flushPromises()
    expect(wrapper.props('open')).toBe(false)
    expect(wrapper.props('peek')).toBe(false)

    await wrapper.setProps({ peek: true })
    await rail.trigger('pointerdown', { isPrimary: true, clientX: 256, button: 0, pointerId: 1 })
    rail.element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: 320, pointerId: 1 }))
    await flushPromises()
    expect(wrapper.props('width')).toBe(20)
    expect(wrapper.props('open')).toBe(true)
  })

  it('brings the transition back after a drag that ends without a click', async () => {
    const wrapper = await mountSuspended(Sidebar, { props: { breakpoint: 'sm' as const, resizable: true } })
    const rail = wrapper.find('[data-slot="sidebar-rail"]')
    const classes = () => wrapper.find('[data-slot="sidebar-container"]').classes().join(' ')
    const before = classes()

    await rail.trigger('pointerdown', { isPrimary: true, clientX: 256, button: 0, pointerId: 1 })
    rail.element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: 320, pointerId: 1 }))
    await flushPromises()
    expect(classes()).not.toBe(before)

    await rail.trigger('lostpointercapture', { isPrimary: true })
    expect(classes()).toBe(before)
  })

  it('drops a drag when the rail goes away', async () => {
    const wrapper = await mountSuspended(Sidebar, {
      props: {
        'resizable': true,
        'onUpdate:width': (width: number | undefined) => wrapper.setProps({ width })
      }
    })
    const drag = async (to: number) => {
      const rail = wrapper.find('[data-slot="sidebar-rail"]')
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
    wrapper.find('[data-slot="sidebar-rail"]').element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: 400, pointerId: 1 }))
    await flushPromises()
    expect(wrapper.props('width')).toBe(16)
    await wrapper.setProps({ resizable: true, rail: undefined })

    // Neither does a second finger
    await drag(300)
    const width = wrapper.props('width')
    await wrapper.find('[data-slot="sidebar-rail"]').trigger('pointerdown', { isPrimary: false, clientX: 0, button: 0, pointerId: 2 })
    wrapper.find('[data-slot="sidebar-rail"]').element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: false, buttons: 1, clientX: 400, pointerId: 2 }))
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
    const rail = wrapper.find('[data-slot="sidebar-rail"]')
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
    const rail = wrapper.find('[data-slot="sidebar-rail"]')
    vi.spyOn(rail.element.parentElement!, 'getBoundingClientRect').mockReturnValue({ width: 256 } as DOMRect)

    for (const to of [1000, 0]) {
      await rail.trigger('pointerdown', { isPrimary: true, clientX: 256, button: 0, pointerId: 1 })
      rail.element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: to, pointerId: 1 }))
      rail.element.dispatchEvent(new PointerEvent('pointerup', { clientX: to, pointerId: 1 }))
      await flushPromises()
      expect(wrapper.props('width')).toBe(to > 0 ? 24 : 0)
    }
    expect(wrapper.find('[data-slot="sidebar"]').attributes('style')).toContain('--sidebar-width: 0rem')

    // A `min` above the default maximum
    await wrapper.setProps({ resizable: { min: 26 } })
    await rail.trigger('pointerdown', { isPrimary: true, clientX: 256, button: 0, pointerId: 1 })
    rail.element.dispatchEvent(new PointerEvent('pointermove', { isPrimary: true, buttons: 1, clientX: 300, pointerId: 1 }))
    await flushPromises()
    expect(wrapper.props('width')).toBe(26)

    // An unreadable saved width keeps the one of the theme
    await wrapper.setProps({ width: Number.NaN })
    expect(wrapper.find('[data-slot="sidebar"]').attributes('style') ?? '').not.toContain('--sidebar-width')
  })

  it.each(['icon', 'offcanvas'] as const)('peeks over the page with collapsible %s', async (collapsible) => {
    const open = ref(false)
    const peek = ref(false)
    const wrapper = await mountSuspended(defineComponent(() => () => h(Sidebar as any, {
      'open': open.value,
      'onUpdate:open': (value: boolean) => open.value = value,
      'peek': peek.value,
      'onUpdate:peek': (value: boolean) => peek.value = value,
      collapsible,
      'breakpoint': 'sm',
      'close': true
    }, {
      default: ({ state }: { state: string }) => [state, h('button', { 'id': 'menu', 'aria-haspopup': 'menu', 'aria-expanded': 'false' })]
    })), { attachTo: document.body })
    const container = wrapper.find('[data-slot="sidebar-container"]')
    const wait = () => new Promise(resolve => setTimeout(resolve, 150))
    const expectPeek = async (value: boolean) => {
      await wait()
      expect(container.attributes('data-state')).toBe(value ? 'expanded' : 'collapsed')
      expect(wrapper.find('[data-slot="sidebar-body"]').text()).toBe(value ? 'expanded' : 'collapsed')
      // The page doesn't move
      expect(wrapper.find('[data-slot="sidebar-gap"]').attributes('data-state')).toBe('collapsed')
    }

    // The collapsed sidebar doesn't start a peek itself
    await container.trigger('pointerenter')
    await expectPeek(false)

    // From the button to the sidebar, then out
    peek.value = true
    await expectPeek(true)
    expect(wrapper.find('[data-slot="sidebar-inner"]').attributes('inert')).toBeUndefined()
    peek.value = false
    await nextTick()
    await container.trigger('pointerenter')
    await expectPeek(true)
    await container.trigger('pointerleave')
    await expectPeek(false)

    // Tabbing into it doesn't end it
    peek.value = true
    await expectPeek(true)
    await wrapper.find('#menu').trigger('focusin')
    await expectPeek(true)

    // A menu opened from the sidebar holds it, until focus comes back from it
    wrapper.find('#menu').element.setAttribute('aria-expanded', 'true')
    await container.trigger('pointerleave')
    await expectPeek(true)
    wrapper.find('#menu').element.setAttribute('aria-expanded', 'false')
    await wrapper.find('#menu').trigger('focusin')
    await expectPeek(false)

    // Or until a click outside closes it
    peek.value = true
    await expectPeek(true)
    wrapper.find('#menu').element.setAttribute('aria-expanded', 'true')
    await container.trigger('pointerleave')
    document.body.click()
    await expectPeek(true)
    wrapper.find('#menu').element.setAttribute('aria-expanded', 'false')
    document.body.click()
    await expectPeek(false)

    // Escape and the close button end it
    peek.value = true
    await expectPeek(true)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await expectPeek(false)
    peek.value = true
    await expectPeek(true)
    await wrapper.find('[data-slot="sidebar-close"]').trigger('click')
    await expectPeek(false)
    expect(open.value).toBe(false)

    // Opening ends it, closing doesn't bring it back
    peek.value = true
    await expectPeek(true)
    open.value = true
    await wait()
    expect(peek.value).toBe(false)
    open.value = false
    await expectPeek(false)
    wrapper.unmount()
  })

  it('leaves the peek unset when the app doesn\'t bind it', async () => {
    const wrapper = await mountSuspended(Sidebar, { props: { open: false, breakpoint: 'sm' as const } })
    const container = wrapper.find('[data-slot="sidebar-container"]')
    await container.trigger('pointerenter')
    await container.trigger('pointerleave')
    await wrapper.setProps({ open: true })
    expect(wrapper.emitted('update:peek')).toBeUndefined()
    expect(container.attributes('data-peek')).toBeUndefined()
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
    expect(offcanvas.find('[data-slot="sidebar-inner"]').attributes('inert')).toBeDefined()
    // The rail reopens it
    expect(offcanvas.find('[data-slot="sidebar-rail"]').element.closest('[inert]')).toBeNull()

    await offcanvas.setProps({ open: true })
    expect(offcanvas.find('[data-slot="sidebar-inner"]').attributes('inert')).toBeUndefined()

    // The icons of a collapsed icon sidebar stay reachable
    const icon = await mountSuspended(Sidebar, { props: { open: false, collapsible: 'icon' } })
    expect(icon.find('[data-slot="sidebar-inner"]').attributes('inert')).toBeUndefined()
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
