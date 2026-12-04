import { describe, it, expect, vi, afterEach } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { enableAutoUnmount, flushPromises } from '@vue/test-utils'
import { defineComponent, h, onMounted } from 'vue'
import Toaster from '../../src/runtime/components/Toaster.vue'
import { useToast } from '../../src/runtime/composables/useToast'
import { ToasterRoot, ToastRoot, ToastWrapper, ToastTitle, ToastDescription, ToastIcon, ToastActions, ToastClose } from '../../src/runtime/parts/toast'
import { expectSameClasses } from '../utils/parts'

// Every region renders UI SDK's shared queue, so one left mounted by a test slows down the next ones
enableAutoUnmount(afterEach)

describe('Toast parts', () => {
  afterEach(() => useToast().clear())

  const add = (toast: Record<string, unknown>) => {
    const { add, clear } = useToast()
    clear()
    onMounted(() => add({ id: 'toast', duration: 0, title: 'Saved', description: 'Your changes are live', icon: 'i-lucide-check', ...toast }))
  }

  // The close first and a timestamp under the description, which UToast has no slot for
  const Composed = defineComponent({
    props: { toast: { type: Object, default: () => ({}) }, root: { type: Object, default: () => ({}) } },
    setup(props) {
      add(props.toast)

      return () => h(ToasterRoot, { 'aria-label': 'Notifications' }, {
        default: ({ toast }: { toast: { title?: string, description?: string } }) => h(ToastRoot, props.root, () => [
          h(ToastActions, { orientation: 'horizontal' }, () => h(ToastClose)),
          h(ToastIcon, { name: 'i-lucide-check' }),
          h(ToastWrapper, () => [
            h(ToastTitle, () => toast.title),
            h(ToastDescription, () => toast.description),
            h('time', 'now')
          ])
        ])
      })
    }
  })

  const Assembled = defineComponent({
    props: { toast: { type: Object, default: () => ({}) } },
    setup(props) {
      add(props.toast)
      return () => h(Toaster)
    }
  })

  it.each([
    ['the defaults', {}],
    ['a color and an orientation', { color: 'error', orientation: 'horizontal' }]
  ])('gives each part the classes UToaster and UToast give it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: variants } })
    await vi.waitFor(() => expect(parts.find('[data-slot="toast"]').exists()).toBe(true))
    const html = parts.html()
    const slots = ['toast-region', 'toast', 'toast-icon', 'toast-wrapper', 'toast-title', 'toast-description', 'toast-actions']
    const classes = Object.fromEntries(slots.map(slot => [slot, parts.find(`[data-slot="${slot}"]`).classes().sort()]))
    parts.unmount()

    const toaster = await mountSuspended(Assembled, { props: { toast: variants } })
    await vi.waitFor(() => expect(toaster.find('[data-slot="toast"]').exists()).toBe(true))
    await flushPromises()

    expect(html).toContain('<time>now</time>')
    expectSameClasses({ find: selector => ({ exists: () => true, classes: () => classes[selector.slice(12, -2)]! }) }, toaster, slots)
  })

  it('closes the toast from its close part', async () => {
    const wrapper = await mountSuspended(Composed)
    await vi.waitFor(() => expect(wrapper.find('[aria-label="Close"]').exists()).toBe(true))

    await wrapper.find('[aria-label="Close"]').trigger('click')

    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast"]').exists()).toBe(false))
  })
})
