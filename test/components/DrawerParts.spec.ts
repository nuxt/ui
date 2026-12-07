import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import UDrawer from '../../src/runtime/components/Drawer.vue'
import { Drawer, DrawerTrigger, DrawerBackdrop, DrawerContent, DrawerHandle, DrawerTitle, DrawerDescription, DrawerClose, DrawerHeader, DrawerWrapper, DrawerActions, DrawerBody, DrawerFooter } from '../../src/runtime/parts/drawer'

describe('Drawer parts', () => {
  // The close sits in the footer: UDrawer keeps it in its header
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Drawer, props.root, () => [
      h(DrawerTrigger, () => 'Open'),
      h(DrawerBackdrop),
      h(DrawerContent, () => [
        h(DrawerHandle, { 'aria-label': 'Resize' }),
        h(DrawerHeader, () => [
          h(DrawerWrapper, () => [h(DrawerTitle, () => 'Title'), h(DrawerDescription, () => 'Description')]),
          h(DrawerActions)
        ]),
        h(DrawerBody, () => 'Body'),
        h(DrawerFooter, () => h(DrawerClose, { id: 'close', label: 'Done' }))
      ])
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, selector: string) => wrapper.find(selector).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { open: true, snapPoints: [0.5, 1] } } })

    expect(wrapper.find('[data-slot="drawer-footer"] > #close').text()).toBe('Done')
    expect(wrapper.find('[data-slot="drawer-handle"]').element.tagName).toBe('BUTTON')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a side', { side: 'end' }],
    ['no inset', { side: 'left', inset: false }],
    ['a size', { side: 'right', size: 'xl' }],
    ['snap points', { snapPoints: [0.5, 1] }]
  ])('gives each part the classes UDrawer gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: { open: true, ...variants } } })
    const drawer = await mountSuspended(UDrawer, { props: { open: true, handle: true, close: true, title: 'Title', description: 'Description', ...variants } as any, slots: { body: () => 'Body', footer: () => 'Footer' } })

    for (const slot of ['drawer-backdrop', 'drawer-content', 'drawer-handle', 'drawer-header', 'drawer-wrapper', 'drawer-title', 'drawer-description', 'drawer-actions', 'drawer-body', 'drawer-footer']) {
      expect(classes(parts, `[data-slot="${slot}"]`), slot).toEqual(classes(drawer, `[data-slot="${slot}"]`))
    }
  })

  it('opens from the trigger as a dialog named by its title, from its side', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { side: 'start' } } })

    await wrapper.find('[aria-haspopup="dialog"]').trigger('click')
    await flushPromises()

    const content = wrapper.find('[data-slot="drawer-content"]')
    expect(content.attributes('role')).toBe('dialog')
    expect(content.attributes('data-side')).toBe('left')
    expect(content.attributes('aria-labelledby')).toBe(wrapper.find('[data-slot="drawer-title"]').attributes('id'))
  })

  it('closes from the close button', async () => {
    const changes: boolean[] = []
    const wrapper = await mountSuspended(Composed, { props: { root: { defaultOpen: true, onOpenChange: (open: boolean) => changes.push(open) } } })

    await wrapper.find('#close').trigger('click')
    await flushPromises()

    expect(changes).toEqual([false])
  })
})
