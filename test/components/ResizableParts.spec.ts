import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UResizable from '../../src/runtime/components/Resizable.vue'
import { Resizable, ResizablePanel, ResizableHandle, unstyled, resizableStorageKey } from '../../src/runtime/parts/resizable'
import { createResizableController } from '../../src/runtime/composables/createResizableController'

describe('Resizable parts', () => {
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Resizable, { ...props.root }, () => [
      h(ResizablePanel, { id: 'files', defaultSize: 30, minSize: 20 }, () => 'Files'),
      h(ResizableHandle, { 'aria-label': 'Resize files' }),
      h(ResizablePanel, { id: 'editor' }, () => 'Editor')
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="resizable"] > [data-slot="resizable-handle"]').attributes('aria-label')).toBe('Resize files')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UResizable gives it', async () => {
    for (const orientation of ['horizontal', 'vertical'] as const) {
      const parts = await mountSuspended(Composed, { props: { root: { orientation } } })
      const resizable = await mountSuspended(UResizable, { props: { orientation, items: [{ defaultSize: 30, minSize: 20 }, {}] } })

      for (const slot of ['resizable', 'resizable-panel', 'resizable-handle']) {
        expect(classes(parts, slot), `${orientation} ${slot}`).toEqual(classes(resizable, slot))
      }
    }
  })

  it('resizes through a controller', async () => {
    const controller = createResizableController()
    const wrapper = await mountSuspended(Composed, { props: { root: { controller } }, attachTo: document.body })
    await flushPromises()

    expect(controller.getLayout()).toEqual([30, 70])
    expect(controller.collapse('files')).toBe(false)
    expect(controller.resize('files', 50)).toBe(true)
    await flushPromises()
    expect(wrapper.find('#files').attributes('style')).toContain('--resizable-panel-size: 50%')
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Resizable, { class: 'h-96', ui: { panel: 'p-2' } }, () => [h(ResizablePanel, { class: 'bg-elevated' }), h(ResizableHandle, { 'aria-label': 'Resize' }), h(ResizablePanel)])
    }))

    expect(wrapper.find('[data-slot="resizable"]').classes()).toContain('h-96')
    expect(wrapper.find('[data-slot="resizable-panel"]').classes()).toEqual(expect.arrayContaining(['p-2', 'bg-elevated']))
  })

  it('renders the root and panels as another element with `as`', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Resizable, { as: 'section' }, () => [h(ResizablePanel, { as: 'aside' }), h(ResizableHandle, { 'aria-label': 'Resize' }), h(ResizablePanel)])
    }))

    expect(wrapper.find('[data-slot="resizable"]').element.tagName).toBe('SECTION')
    expect(wrapper.find('[data-slot="resizable-panel"]').element.tagName).toBe('ASIDE')
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, () => [h(unstyled.Panel), h(unstyled.Handle, { 'aria-label': 'Resize' }), h(unstyled.Panel)])
    }))

    expect(wrapper.find('[data-slot="resizable"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[data-slot="resizable-handle"]').attributes('role')).toBe('separator')
  })

  it('names the key a layout is saved under', () => {
    expect(resizableStorageKey('editor')).toBe('ui-sdk-resizable:editor')
  })

  it('types the root with the options of UI SDK and the variants', () => {
    type RootProps = ComponentProps<typeof Resizable>

    expectTypeOf<RootProps>().toHaveProperty('autoSaveId')
    expectTypeOf<RootProps>().toHaveProperty('orientation')
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof ResizablePanel>>().toHaveProperty('collapsible')
    expectTypeOf<ComponentProps<typeof ResizableHandle>>().toHaveProperty('disabled')
  })
})
