import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import AlertDialog from '../../src/runtime/components/AlertDialog.vue'
import { AlertDialogRoot, AlertDialogTrigger, AlertDialogBackdrop, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogConfirm, AlertDialogHeader, AlertDialogWrapper, AlertDialogBody, AlertDialogFooter } from '../../src/runtime/parts/alert-dialog'

describe('AlertDialog parts', () => {
  // The description sits in the body: UAlertDialog keeps it in its header
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) }, confirm: { type: Object, default: () => ({}) } },
    setup: props => () => h(AlertDialogRoot, props.root, () => [
      h(AlertDialogTrigger, () => 'Delete'),
      h(AlertDialogBackdrop),
      h(AlertDialogContent, () => [
        h(AlertDialogHeader, () => h(AlertDialogWrapper, () => h(AlertDialogTitle, () => 'Title'))),
        h(AlertDialogBody, () => h(AlertDialogDescription, () => 'Description')),
        h(AlertDialogFooter, () => [h(AlertDialogCancel, { id: 'cancel' }), h(AlertDialogConfirm, { id: 'confirm', ...props.confirm })])
      ])
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, selector: string) => wrapper.find(selector).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { open: true } } })

    expect(wrapper.find('[data-slot="alert-dialog-body"] > [data-slot="alert-dialog-description"]').exists()).toBe(true)
    expect(wrapper.findAll('[data-slot="alert-dialog-footer"] button').map(button => button.text())).toEqual(['Cancel', 'Continue'])
    expect(wrapper.html()).toMatchSnapshot()
  })

  it.each([
    ['the defaults', {}],
    ['a size', { size: 'xl' }],
    ['no transition', { transition: false }]
  ])('gives each part the classes UAlertDialog gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: { open: true, ...variants } } })
    const alertDialog = await mountSuspended(AlertDialog, { props: { open: true, title: 'Title', description: 'Description', ...variants } as any, slots: { body: () => 'Body' } })

    for (const slot of ['alert-dialog-backdrop', 'alert-dialog-content', 'alert-dialog-header', 'alert-dialog-wrapper', 'alert-dialog-title', 'alert-dialog-description', 'alert-dialog-body', 'alert-dialog-footer']) {
      expect(classes(parts, `[data-slot="${slot}"]`), slot).toEqual(classes(alertDialog, `[data-slot="${slot}"]`))
    }
    expect(classes(parts, '#cancel')).toEqual(classes(alertDialog, '[data-slot="alert-dialog-cancel"]'))
    expect(classes(parts, '#confirm')).toEqual(classes(alertDialog, '[data-slot="alert-dialog-confirm"]'))
  })

  it('opens from the trigger as an alertdialog named by its title', async () => {
    const wrapper = await mountSuspended(Composed)

    await wrapper.find('[aria-haspopup="dialog"]').trigger('click')
    await flushPromises()

    const content = wrapper.find('[data-slot="alert-dialog-content"]')
    expect(content.attributes('role')).toBe('alertdialog')
    expect(content.attributes('aria-labelledby')).toBe(wrapper.find('[data-slot="alert-dialog-title"]').attributes('id'))
  })

  it.each([['cancel', undefined], ['confirm', 'confirm']])('closes from %s with its return value', async (button, returnValue) => {
    const changes: [boolean, { returnValue?: string }][] = []
    const wrapper = await mountSuspended(Composed, { props: { root: { defaultOpen: true, onOpenChange: (open: boolean, details: { returnValue?: string }) => changes.push([open, details]) } } })

    await wrapper.find(`#${button}`).trigger('click')
    await flushPromises()

    expect(wrapper.find('[data-slot="alert-dialog-content"]').exists()).toBe(false)
    expect(changes[0]![1].returnValue).toBe(returnValue)
  })

  it('lets the confirm close with another value', async () => {
    const changes: { returnValue?: string }[] = []
    const wrapper = await mountSuspended(Composed, { props: { root: { defaultOpen: true, onOpenChange: (_open: boolean, details: { returnValue?: string }) => changes.push(details) }, confirm: { value: 'archive' } } })

    await wrapper.find('#confirm').trigger('click')
    await flushPromises()

    expect(changes[0]!.returnValue).toBe('archive')
  })
})
