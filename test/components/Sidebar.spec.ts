import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { h } from 'vue'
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
    ['with peek', { props: { peek: true, id: 'sidebar', open: false, collapsible: 'icon' as const } }],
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

  it('keeps a peeked offcanvas sidebar usable', async () => {
    // A first button that controls the sidebar too, Escape returns focus to the one that peeked
    const other = document.createElement('button')
    other.setAttribute('aria-controls', 'sidebar')
    const toggle = document.createElement('button')
    toggle.setAttribute('aria-controls', 'sidebar')
    document.body.append(other, toggle)

    const wrapper = await mountSuspended(Sidebar, {
      props: { peek: true, id: 'sidebar', open: false, collapsible: 'offcanvas', breakpoint: 'sm' },
      slots: { default: () => h('button', { id: 'inside' }, 'Inside') },
      attachTo: document.body
    })
    const inner = () => wrapper.find('[data-slot="inner"]')
    expect(inner().attributes('inert')).toBeDefined()

    toggle.focus()
    await new Promise(resolve => setTimeout(resolve, 10))
    expect(wrapper.find('[data-slot="container"]').attributes('data-peek')).toBe('true')
    expect(inner().attributes('inert')).toBeUndefined()

    // Escape from inside hands focus back to the button and ends the peek
    document.querySelector<HTMLElement>('#inside')!.focus()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await new Promise(resolve => setTimeout(resolve, 10))
    expect(document.activeElement).toBe(toggle)
    expect(wrapper.find('[data-slot="container"]').attributes('data-peek')).toBeUndefined()
    expect(inner().attributes('inert')).toBeDefined()

    wrapper.unmount()
    other.remove()
    toggle.remove()
  })

  it('peeks while a button that controls it is hovered or focused', async () => {
    const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))
    const toggle = document.createElement('button')
    toggle.setAttribute('aria-controls', 'sidebar')
    const outside = document.createElement('div')
    document.body.append(toggle, outside)
    const over = (target: Element) => target.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'mouse' }))

    const wrapper = await mountSuspended(Sidebar, {
      props: { peek: true, id: 'sidebar', open: false, collapsible: 'icon', breakpoint: 'sm', close: true },
      attachTo: document.body
    })
    const container = () => wrapper.find('[data-slot="container"]')

    // Hovering the collapsed sidebar doesn't start a peek
    over(container().element)
    await wait(200)
    expect(container().attributes('data-peek')).toBeUndefined()

    over(toggle)
    await wait(200)
    expect(container().attributes('data-peek')).toBe('true')
    expect(container().attributes('data-state')).toBe('expanded')
    expect(wrapper.emitted('update:open')).toBeUndefined()

    // Moving into the sidebar keeps it, leaving it closes it
    over(container().element)
    await wait(300)
    expect(container().attributes('data-peek')).toBe('true')
    over(outside)
    await wait(300)
    expect(container().attributes('data-peek')).toBeUndefined()
    expect(container().attributes('data-state')).toBe('collapsed')

    // Leaving the window closes it
    over(toggle)
    await wait(200)
    toggle.dispatchEvent(new PointerEvent('pointerout', { bubbles: true, pointerType: 'mouse', relatedTarget: null }))
    await wait(300)
    expect(container().attributes('data-peek')).toBeUndefined()

    // Focus peeks at once, Escape closes it
    toggle.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    await wait(10)
    expect(container().attributes('data-peek')).toBe('true')
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await wait(10)
    expect(container().attributes('data-peek')).toBeUndefined()

    // Escape during the hover delay cancels the peek
    over(toggle)
    await wait(50)
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await wait(200)
    expect(container().attributes('data-peek')).toBeUndefined()
    over(outside)

    // Focus during the hover delay shows it at once
    over(toggle)
    await wait(50)
    toggle.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    await wait(10)
    expect(container().attributes('data-peek')).toBe('true')
    over(outside)
    await wait(300)
    expect(container().attributes('data-peek')).toBeUndefined()

    // A sidebar that lost its `id` during the hover delay doesn't peek
    over(toggle)
    await wait(50)
    await wrapper.setProps({ id: undefined } as any)
    await wait(200)
    expect(container().attributes('data-peek')).toBeUndefined()
    await wrapper.setProps({ id: 'sidebar' } as any)

    // Touch doesn't peek
    toggle.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, pointerType: 'touch' }))
    await wait(200)
    expect(container().attributes('data-peek')).toBeUndefined()
    // Nor does the focus a tap leaves
    toggle.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }))
    toggle.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    await wait(10)
    expect(container().attributes('data-peek')).toBeUndefined()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }))

    // An id list in `aria-controls` peeks, and focus lost to nowhere ends it
    over(outside)
    toggle.setAttribute('aria-controls', 'sidebar details')
    toggle.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    await wait(10)
    expect(container().attributes('data-peek')).toBe('true')
    toggle.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))
    await wait(10)
    expect(container().attributes('data-peek')).toBeUndefined()
    toggle.setAttribute('aria-controls', 'sidebar')

    // A tap that moves focus elsewhere ends a keyboard peek
    toggle.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    await wait(10)
    expect(container().attributes('data-peek')).toBe('true')
    outside.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerType: 'touch' }))
    outside.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    await wait(10)
    expect(container().attributes('data-peek')).toBeUndefined()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab' }))

    // A new `id` during the hover delay drops the old controller's peek
    over(toggle)
    await wait(50)
    await wrapper.setProps({ id: 'other' } as any)
    await wait(200)
    expect(container().attributes('data-peek')).toBeUndefined()
    await wrapper.setProps({ id: 'sidebar' } as any)
    over(outside)

    // The close button ends a peek
    over(toggle)
    await wait(200)
    await wrapper.find('[data-slot="close"]').trigger('click')
    expect(container().attributes('data-peek')).toBeUndefined()

    // Opening ends a peek
    over(toggle)
    await wait(200)
    await wrapper.setProps({ open: true })
    expect(container().attributes('data-peek')).toBeUndefined()

    // A pointer hold from before collapsing doesn't keep a keyboard peek
    over(container().element)
    await wrapper.setProps({ open: false })
    toggle.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    await wait(10)
    expect(container().attributes('data-peek')).toBe('true')
    toggle.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))
    await wait(10)
    expect(container().attributes('data-peek')).toBeUndefined()

    wrapper.unmount()
    toggle.remove()
    outside.remove()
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
