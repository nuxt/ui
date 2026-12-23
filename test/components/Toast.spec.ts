import { defineComponent, h, nextTick, onMounted, ref } from 'vue'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { enableAutoUnmount, flushPromises } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import Toaster from '../../src/runtime/components/Toaster.vue'
import { useToast } from '../../src/runtime/composables/useToast'
import type { Toast } from '../../src/runtime/composables/useToast'

// Every Toaster renders the page's queue, so one left mounted by a test slows down the next ones
enableAutoUnmount(afterEach)

// Toasts render in `<UToaster>` from UI SDK's queue: the wrapper mounts one and adds its props as a toast
const ToastWrapper = defineComponent({
  inheritAttrs: false,
  setup(_, { attrs }) {
    const toast = useToast()
    toast.clear()
    onMounted(() => toast.add({ id: 'toast', duration: 0, ...(attrs as Partial<Toast>) }))
    return () => h(Toaster)
  }
})

describe('Toast', () => {
  afterEach(() => useToast().clear())

  const props = { title: 'Toast' }

  renderEach(ToastWrapper, [
    ['with title', { props }],
    ['with description', { props: { ...props, description: 'This is a toast' } }],
    ['with icon', { props: { ...props, icon: 'i-lucide-rocket' } }],
    ['with avatar', { props: { ...props, avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with actions', { props: { ...props, actions: [{ label: 'Action' }] } }],
    ['with orientation vertical', { props: { ...props, icon: 'i-lucide-rocket', description: 'This is a toast', actions: [{ label: 'Action' }], orientation: 'vertical' } }],
    ['with orientation horizontal', { props: { ...props, icon: 'i-lucide-rocket', description: 'This is a toast', actions: [{ label: 'Action' }], orientation: 'horizontal' } }],
    ['without close', { props: { ...props, close: false } }],
    ['with closeIcon', { props: { ...props, closeIcon: 'i-lucide-trash' } }],
    ['with color neutral', { props: { ...props, color: 'neutral' } }],
    ['with class', { props: { ...props, class: 'bg-tint' } }],
    ['with ui', { props: { ...props, ui: { title: 'font-bold' } } }],
    ['with progress', { props: { ...props, duration: 5000 } }]
  ], async (_, options) => {
    const wrapper = await mountSuspended(ToastWrapper, options)
    await flushPromises()
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('calls onClick once per click', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(ToastWrapper, { props: { title: 'Toast', onClick } })

    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast"]').exists()).toBe(true))
    await wrapper.find('[data-slot="toast"]').trigger('click')

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onClick).toHaveBeenCalledWith(expect.objectContaining({ id: 'toast', title: 'Toast' }))
  })

  it('keeps the `data` of a toast off the element', async () => {
    const wrapper = await mountSuspended(ToastWrapper, { props: { title: 'Toast', data: { initials: 'HG' } } })

    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast"]').exists()).toBe(true))
    expect(wrapper.find('[data-slot="toast"]').attributes('data')).toBeUndefined()
  })

  it('labels the region with the label prop', async () => {
    const wrapper = await mountSuspended(Toaster, { props: { label: 'Alerts' } })
    useToast().add({ title: 'Toast', duration: 0 })

    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast-region"]').attributes('aria-label')).toBe('Alerts'))
  })

  it('names the shortcut in the region label, and none when it is off', async () => {
    const wrapper = await mountSuspended(Toaster, { props: { shortcut: 'alt+t' } })
    useToast().add({ title: 'Toast', duration: 0 })

    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast-region"]').attributes('aria-label')).toBe('Notifications (alt+t)'))

    await wrapper.setProps({ shortcut: null })
    expect(wrapper.find('[data-slot="toast-region"]').attributes('aria-label')).toBe('Notifications')
  })

  it('calls a title render function when it renders', async () => {
    const count = ref(3)
    const wrapper = await mountSuspended(ToastWrapper, { props: { title: () => h('span', `Retrying in ${count.value}s`) } })

    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast-title"]').text()).toBe('Retrying in 3s'))
    count.value = 2
    await nextTick()
    expect(wrapper.find('[data-slot="toast-title"]').text()).toBe('Retrying in 2s')
  })

  it('updates a toast whose dismissal its `onDismiss` canceled', async () => {
    const toast = useToast()
    const wrapper = await mountSuspended(Toaster)
    const added = toast.add({
      title: 'Uploading file...',
      duration: 100,
      onDismiss: (details) => {
        if (details.reason !== 'timeout') {
          return
        }
        details.cancel()
        toast.update(added.id, { title: 'File uploaded!', duration: 0, onDismiss: undefined })
      }
    })

    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast-title"]').text()).toBe('Uploading file...'))
    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast-title"]').text()).toBe('File uploaded!'), { timeout: 2000 })
  })

  it('stacks a toast at the Toaster position with the toasts that have none', async () => {
    const wrapper = await mountSuspended(Toaster, { props: { position: 'top-start' } })
    useToast().add({ title: 'Default', duration: 0 })
    useToast().add({ title: 'Placed', duration: 0, position: 'top-start' })

    await vi.waitFor(() => expect(wrapper.findAll('[data-slot="toast"]')).toHaveLength(2))
    const filled = wrapper.findAll('[data-slot="toast-region"]').filter(region => region.find('[data-slot="toast"]').exists())
    expect(filled).toHaveLength(1)
  })

  it.each(['vertical', 'horizontal'] as const)('keeps the toast open when an action has closeOnClick false with orientation %s', async (orientation) => {
    const wrapper = await mountSuspended(ToastWrapper, {
      props: { title: 'Toast', orientation, actions: [{ label: 'Keep', closeOnClick: false }, { label: 'Close' }] }
    })
    const actions = () => wrapper.findAll('[data-slot="toast-actions"] button').filter(button => ['Keep', 'Close'].includes(button.text()))
    await vi.waitFor(() => expect(actions()).toHaveLength(2))

    const [keep, close] = actions()
    await keep!.trigger('click')
    await flushPromises()
    expect(wrapper.find('[data-slot="toast"]').attributes('data-ending-style')).toBeUndefined()

    await close!.trigger('click')
    await flushPromises()
    await vi.waitFor(() => expect(useToast().toasts.value.find(item => item.id === 'toast' && !('leaving' in item && item.leaving))).toBeUndefined())
  })

  it('keeps the toast open and the close button pending while the `close` `onClick` runs', async () => {
    let resolve!: () => void
    const onClick = vi.fn(() => new Promise<void>((done) => {
      resolve = done
    }))
    const onDismiss = vi.fn()
    const wrapper = await mountSuspended(ToastWrapper, { props: { title: 'Toast', close: { onClick }, onDismiss } })
    const close = () => wrapper.find('[data-slot="toast-close"]')
    await vi.waitFor(() => expect(close().exists()).toBe(true))

    await close().trigger('click')
    await flushPromises()

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(close().attributes('data-pending')).toBeDefined()
    expect(wrapper.find('[data-slot="toast"]').attributes('data-ending-style')).toBeUndefined()
    expect(onDismiss).not.toHaveBeenCalled()

    resolve()
    await flushPromises()

    await vi.waitFor(() => expect(onDismiss).toHaveBeenCalledTimes(1))
  })

  it('keeps the toast open when the `close` `onClick` rejects', async () => {
    const onDismiss = vi.fn()
    const wrapper = await mountSuspended(ToastWrapper, { props: { title: 'Toast', close: { onClick: () => Promise.reject(new Error('Failed')) }, onDismiss } })
    const close = () => wrapper.find('[data-slot="toast-close"]')
    await vi.waitFor(() => expect(close().exists()).toBe(true))

    await close().trigger('click')
    await flushPromises()

    expect(onDismiss).not.toHaveBeenCalled()
    expect(wrapper.find('[data-slot="toast"]').attributes('data-ending-style')).toBeUndefined()
  })

  it('runs a progress bar out over the toast duration', async () => {
    const wrapper = await mountSuspended(ToastWrapper, { props: { title: 'Toast', duration: 4000 } })

    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast-progress"]').exists()).toBe(true))
    expect(wrapper.find('[data-slot="toast-progress"]').attributes('style')).toContain('--toast-duration: 4000ms')
  })

  it('shows no progress bar on a toast that stays', async () => {
    const wrapper = await mountSuspended(ToastWrapper, { props: { title: 'Toast' } })

    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast"]').exists()).toBe(true))
    expect(wrapper.find('[data-slot="toast-progress"]').exists()).toBe(false)
  })

  it('keeps toasts open without a progress bar with a Toaster duration of `0`', async () => {
    const wrapper = await mountSuspended(Toaster, { props: { duration: 0 } })
    useToast().add({ id: 'sticky', title: 'Sticky' })

    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast"]').exists()).toBe(true))
    expect(wrapper.find('[data-slot="toast-progress"]').exists()).toBe(false)
  })

  it('stops the timer and the progress bar of an open toast updated to `duration: 0`', async () => {
    const toast = useToast()
    const wrapper = await mountSuspended(Toaster)
    const { id } = toast.add({ title: 'Timed', duration: 300 })

    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast-progress"]').exists()).toBe(true))
    toast.update(id, { duration: 0 })
    await vi.waitFor(() => expect(wrapper.find('[data-slot="toast-progress"]').exists()).toBe(false))

    await new Promise(resolve => setTimeout(resolve, 600))
    expect(wrapper.find('[data-slot="toast-title"]').text()).toBe('Timed')
  })

  it('hides the progress bar with progress false on the toast or the Toaster', async () => {
    const wrapper = await mountSuspended(Toaster, { props: { progress: false } })
    useToast().add({ id: 'quiet', title: 'Quiet', duration: 5000 })
    useToast().add({ id: 'loud', title: 'Loud', duration: 5000, progress: true })

    await vi.waitFor(() => expect(wrapper.findAll('[data-slot="toast"]')).toHaveLength(2))
    const bars = wrapper.findAll('[data-slot="toast"]').map(toast => toast.find('[data-slot="toast-progress"]').exists())
    expect(bars.sort()).toEqual([false, true])

    const toast = await mountSuspended(ToastWrapper, { props: { title: 'Toast', duration: 5000, progress: false } })
    await vi.waitFor(() => expect(toast.find('[data-slot="toast"]').exists()).toBe(true))
    expect(toast.find('[data-slot="toast-progress"]').exists()).toBe(false)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(ToastWrapper, {
      props: {
        title: 'Title',
        description: 'Description',
        avatar: { src: 'https://github.com/benjamincanac.png', alt: 'Benjamin Canac' },
        actions: [{ label: 'Action' }]
      }
    })
    await flushPromises()
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
