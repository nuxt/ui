import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { renderEach } from '../component-render'
import Resizable from '../../src/runtime/components/Resizable.vue'
import type { ResizableItem } from '../../src/runtime/components/Resizable.vue'
import { createResizableController } from '../../src/runtime/composables/controllers'

describe('Resizable', () => {
  const items: ResizableItem[] = [{
    id: 'sidebar',
    minSize: 20,
    defaultSize: 30,
    collapsible: true,
    collapsedSize: 5,
    slot: 'sidebar'
  }, {
    id: 'main',
    slot: 'main'
  }]

  const slots = {
    sidebar: () => 'Sidebar',
    main: () => 'Main'
  }

  const props = { items }

  renderEach(Resizable<ResizableItem>, [
    // Props
    ['with items', { props, slots }],
    ['with orientation vertical', { props: { ...props, orientation: 'vertical' as const }, slots }],
    ['with defaultLayout', { props: { items: [{ slot: 'sidebar' }, { slot: 'main' }] as ResizableItem[], defaultLayout: [25, 75] }, slots }],
    ['with layout', { props: { ...props, layout: [40, 60] }, slots }],
    ['with autoSaveId', { props: { ...props, autoSaveId: 'test' }, slots }],
    ['with step', { props: { ...props, step: 5, largeStep: 20 }, slots }],
    ['with as', { props: { ...props, as: 'section' as const }, slots }],
    ['with as object', { props: { ...props, as: { root: 'section', panel: 'aside' } as const }, slots }],
    ['with sizes in pixels', { props: { items: [{ defaultSize: '200px', minSize: '100px', maxSize: '20rem', slot: 'sidebar' }, { slot: 'main' }] as ResizableItem[] }, slots }],
    ['with disabled', { props: { ...props, disabled: true }, slots }],
    ['with handle', { props: { items: [{ ...items[0]!, handle: { 'disabled': true, 'aria-label': 'Resize sidebar' } }, items[1]!] }, slots }],
    ['with id', { props, attrs: { id: 'layout' }, slots }],
    ['with class', { props: { ...props, class: 'h-96' }, slots }],
    ['with ui', { props: { ...props, ui: { root: 'gap-2', panel: 'p-2', handle: 'bg-primary' } }, slots }],
    ['with item class and ui', { props: { items: [{ ...items[0]!, class: 'bg-elevated', ui: { panel: 'p-4', handle: 'bg-primary' } }, items[1]!] }, slots }],
    // Slots
    ['with index fallback slots', { props: { items: [{}, {}] as ResizableItem[] }, slots: { 'panel-0': () => 'First', 'panel-1': () => 'Second' } }],
    ['with resize-handle slot', { props, slots: { ...slots, 'resize-handle': () => 'Handle' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Resizable, {
      props: { items },
      slots
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('renders a handle between each panel, named by default', async () => {
    const wrapper = await mountSuspended(Resizable, {
      props: { items: [{ slot: 'a' }, { slot: 'b', handle: { 'aria-label': 'Resize preview' } }, { slot: 'c' }] as ResizableItem[] }
    })

    const handles = wrapper.findAll('[data-slot="resizable-handle"]')
    expect(handles).toHaveLength(2)
    expect(handles.map(handle => handle.attributes('aria-label'))).toEqual(['Resize', 'Resize preview'])
    expect(handles.map(handle => handle.attributes('role'))).toEqual(['separator', 'separator'])
    expect(handles[0]!.attributes('aria-orientation')).toBe('vertical')
  })

  it('disables one handle from its item', async () => {
    const wrapper = await mountSuspended(Resizable, {
      props: { items: [{ slot: 'a', handle: { disabled: true } }, { slot: 'b' }, { slot: 'c' }] as ResizableItem[] }
    })

    const handles = wrapper.findAll('[data-slot="resizable-handle"]')
    expect(handles[0]!.attributes('aria-disabled')).toBe('true')
    expect(handles[0]!.attributes('data-disabled')).toBe('')
    expect(handles[1]!.attributes('aria-disabled')).toBeUndefined()
  })

  it('disables every handle', async () => {
    const wrapper = await mountSuspended(Resizable, { props: { items, disabled: true } })

    expect(wrapper.find('[data-slot="resizable"]').attributes('data-disabled')).toBe('')
    expect(wrapper.find('[data-slot="resizable-handle"]').attributes('aria-disabled')).toBe('true')
    expect(wrapper.find('[data-slot="resizable-handle"]').attributes('tabindex')).toBeUndefined()
  })

  it('gives each panel its id, and the controller finds it by id or index', async () => {
    const controller = createResizableController()
    const wrapper = await mountSuspended(Resizable, { props: { items, controller }, attachTo: document.body })
    await flushPromises()

    expect(wrapper.findAll('[data-slot="resizable-panel"]').map(panel => panel.attributes('id'))).toEqual(['sidebar', 'main'])
    expect(controller.getLayout()).toEqual([30, 70])

    expect(controller.resize('sidebar', 40)).toBe(true)
    await flushPromises()
    expect(controller.getLayout()).toEqual([40, 60])

    expect(controller.collapse(0)).toBe(true)
    await flushPromises()
    expect(controller.isCollapsed('sidebar')).toBe(true)
    expect(wrapper.find('#sidebar').attributes('data-collapsed')).toBe('')
  })

  it('emits the layout with its reason, and commits it once', async () => {
    const controller = createResizableController()
    const wrapper = await mountSuspended(Resizable, { props: { items, controller }, attachTo: document.body })
    await flushPromises()

    controller.setLayout([50, 50])
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')).toEqual([[[50, 50]]])
    expect(wrapper.emitted('update:layout')).toEqual([[[50, 50]]])
    expect(wrapper.emitted('layoutChange')![0]![0]).toEqual([50, 50])
    expect((wrapper.emitted('layoutChange')![0]![1] as any).reason).toBe('imperative')
    expect(wrapper.emitted('layoutCommit')).toHaveLength(1)
  })

  it('puts a handle back where the layout started on double click', async () => {
    const controller = createResizableController()
    const wrapper = await mountSuspended(Resizable, { props: { items: [{ defaultSize: 30, slot: 'sidebar' }, { slot: 'main' }] as ResizableItem[], controller }, slots, attachTo: document.body })
    await flushPromises()

    controller.setLayout([50, 50])
    await flushPromises()
    await wrapper.find('[data-slot="resizable-handle"]').trigger('dblclick')
    await flushPromises()

    expect(controller.getLayout()).toEqual([30, 70])
    const [layout, details] = wrapper.emitted('layoutChange')!.at(-1)!
    expect(layout).toEqual([30, 70])
    expect((details as any).reason).toBe('handle-reset')
    wrapper.unmount()
  })

  it('follows a controlled layout and keeps it when the change is canceled', async () => {
    const controller = createResizableController()
    const wrapper = await mountSuspended(Resizable, {
      props: { items, controller, layout: [40, 60], onLayoutChange: (_layout: number[], details: { cancel: () => void }) => details.cancel() },
      attachTo: document.body
    })
    await flushPromises()

    expect(controller.getLayout()).toEqual([40, 60])
    expect(controller.setLayout([50, 50])).toBe(false)
    await flushPromises()
    expect(controller.getLayout()).toEqual([40, 60])
    expect(wrapper.emitted('update:layout')).toBeUndefined()

    await wrapper.setProps({ layout: [25, 75], onLayoutChange: undefined })
    await flushPromises()
    expect(controller.getLayout()).toEqual([25, 75])
  })

  it('binds the layout with `v-model`', async () => {
    const controller = createResizableController()
    await mountSuspended(Resizable, { props: { items, controller, modelValue: [35, 65] }, attachTo: document.body })
    await flushPromises()

    expect(controller.getLayout()).toEqual([35, 65])
  })

  it('gives the handle slot its state', async () => {
    const wrapper = await mountSuspended(Resizable, {
      props: { items: [{ ...items[0]!, handle: { disabled: true } }, items[1]!] },
      slots: { ...slots, 'resize-handle': ({ index, dragging, hovering, disabled }: any) => `${index}:${dragging}:${hovering}:${disabled}` }
    })

    expect(wrapper.find('[data-slot="resizable-handle"]').text()).toBe('0:false:false:true')
  })

  it('gives the panel slots its state and methods', async () => {
    const wrapper = await mountSuspended(Resizable, {
      props: { items },
      slots: {
        sidebar: ({ collapsed, collapse, expand, index }: any) => h('button', { 'data-collapsed-state': String(collapsed), 'data-index': index, 'onClick': () => collapsed ? expand() : collapse() }, 'Toggle'),
        main: ({ resize }: any) => h('button', { id: 'resize', onClick: () => resize('80%') }, 'Resize')
      },
      attachTo: document.body
    })
    await flushPromises()

    const toggle = () => wrapper.find('[data-collapsed-state]')
    expect(toggle().attributes('data-collapsed-state')).toBe('false')
    expect(toggle().attributes('data-index')).toBe('0')

    await toggle().trigger('click')
    await flushPromises()
    expect(toggle().attributes('data-collapsed-state')).toBe('true')
    expect((wrapper.emitted('layoutChange')!.at(-1)![1] as any).reason).toBe('imperative')

    await toggle().trigger('click')
    await flushPromises()
    expect(toggle().attributes('data-collapsed-state')).toBe('false')

    await wrapper.find('#resize').trigger('click')
    await flushPromises()
    expect(wrapper.emitted('update:layout')!.at(-1)).toEqual([[20, 80]])
  })

  it('exposes its own controller', async () => {
    const wrapper = await mountSuspended(Resizable, { props: { items }, attachTo: document.body })
    await flushPromises()

    ;(wrapper.vm as any).controller.setLayout([60, 40])
    await flushPromises()

    expect(wrapper.emitted('update:layout')).toEqual([[[60, 40]]])
  })

  it('renders the default sizes on the server', async () => {
    const html = await renderToString(createSSRApp(() => h(Resizable as any, { items }, slots)))

    expect(html).toContain('flex:0 1 var(--resizable-panel-size, 30%)')
    expect(html).toContain('id="sidebar"')
    expect(html).toContain('aria-label="Resize"')
  })
})
