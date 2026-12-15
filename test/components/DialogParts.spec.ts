import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import UDialog from '../../src/runtime/components/Dialog.vue'
import { Dialog, DialogTrigger, DialogBackdrop, DialogContent, DialogTitle, DialogDescription, DialogClose, DialogHeader, DialogWrapper, DialogActions, DialogBody, DialogFooter, DialogShortcut } from '../../src/runtime/parts/dialog'

describe('Dialog parts', () => {
  // The actions sit above the title, and the description in the body: UDialog keeps both in its header
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(Dialog, props.root, () => [
      h(DialogTrigger, () => 'Open'),
      h(DialogBackdrop),
      h(DialogContent, () => [
        h(DialogHeader, () => [
          h(DialogActions, () => h(DialogClose, { id: 'close' })),
          h(DialogWrapper, () => h(DialogTitle, () => 'Title'))
        ]),
        h(DialogBody, () => h(DialogDescription, () => 'Description')),
        h(DialogFooter, () => 'Footer')
      ])
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { open: true } } })

    expect(wrapper.find('[data-slot="dialog-header"] > [data-slot="dialog-actions"] + [data-slot="dialog-wrapper"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="dialog-body"] > [data-slot="dialog-description"]').exists()).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a size', { size: 'xl' }],
    ['fullscreen and no transition', { fullscreen: true, transition: false }]
  ])('gives each part the classes UDialog gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: { open: true, ...variants } } })
    const dialog = await mountSuspended(UDialog, { props: { open: true, title: 'Title', description: 'Description', ...variants } as any, slots: { body: () => 'Body', footer: () => 'Footer' } })

    for (const slot of ['dialog-backdrop', 'dialog-content', 'dialog-header', 'dialog-wrapper', 'dialog-title', 'dialog-description', 'dialog-actions', 'dialog-body', 'dialog-footer']) {
      expect(classes(parts, slot), slot).toEqual(classes(dialog, slot))
    }
  })

  it('opens from the trigger, is named by its title and closes from the close part', async () => {
    const wrapper = await mountSuspended(Composed)

    await wrapper.find('[aria-haspopup="dialog"]').trigger('click')
    await flushPromises()

    const content = wrapper.find('[data-slot="dialog-content"]')
    expect(content.attributes('aria-labelledby')).toBe(wrapper.find('[data-slot="dialog-title"]').attributes('id'))

    await wrapper.find('#close').trigger('click')
    await flushPromises()

    expect(wrapper.find('[data-slot="dialog-content"]').exists()).toBe(false)
  })

  it('shows the trigger\'s shortcut', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(Dialog, () => h(DialogTrigger, { shortcut: 'shift+k' }, () => ['Open', h(DialogShortcut)]))
    }))

    expect(wrapper.find('[data-slot="dialog-trigger"]').attributes('aria-keyshortcuts')).toBe('Shift+K')
    expect(wrapper.find('[data-slot="dialog-shortcut"]').exists()).toBe(true)
  })

  it('closes from a close part in a slot of UDialog', async () => {
    const wrapper = await mountSuspended(UDialog, { props: { open: true, title: 'Title' }, slots: { footer: () => h(DialogClose, { id: 'footer-close', label: 'Cancel' }) } })

    await wrapper.find('#footer-close').trigger('click')
    await flushPromises()

    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])
  })
})
