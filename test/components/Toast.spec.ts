import { defineComponent, h, nextTick } from 'vue'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { enableAutoUnmount } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { ToastProvider } from 'reka-ui'
import { renderEach } from '../component-render'
import Toaster from '../../src/runtime/components/Toaster.vue'
import Toast from '../../src/runtime/components/Toast.vue'
import { useToast } from '../../src/runtime/composables/useToast'
import { ClientOnly } from '#components'

// Reka UI keeps the close timer running after unmount, a 5s one fires once the test environment is gone
const duration = 2 ** 31 - 1

// Every Toaster renders the shared toasts, so one left mounted by a test slows down the next ones
enableAutoUnmount(afterEach)

const ToastWrapper = defineComponent({
  components: {
    UToaster: Toaster,
    UToast: Toast,
    ClientOnly
  },
  inheritAttrs: false,
  setup: () => ({ duration }),
  template: `<UToaster :portal="false" :duration="duration">
  <ClientOnly>
    <UToast v-bind="$attrs">
      <template v-for="(_, name) in $slots" #[name]="slotData">
        <slot :name="name" v-bind="slotData" />
      </template>
    </UToast>
  </ClientOnly>
</UToaster>`
})

const ToastProviderStub = defineComponent({
  name: 'ToastProvider',
  props: {
    disableHoverPause: Boolean,
    disableWindowBlurPause: Boolean
  },
  setup(_, { slots }) {
    return () => h('div', slots.default?.())
  }
})

describe('Toast', () => {
  const props = { title: 'Toast' }

  it('forwards pause options to ToastProvider', async () => {
    const wrapper = await mountSuspended(defineComponent({
      components: {
        UToaster: Toaster
      },
      template: '<UToaster :portal="false" :disable-hover-pause="true" :disable-window-blur-pause="true" />'
    }), {
      global: {
        stubs: {
          ToastProvider: ToastProviderStub,
          ToastPortal: true,
          ToastViewport: true
        }
      }
    })

    try {
      expect(wrapper.findComponent(ToastProviderStub).props('disableHoverPause')).toBe(true)
      expect(wrapper.findComponent(ToastProviderStub).props('disableWindowBlurPause')).toBe(true)
    } finally {
      wrapper.unmount()
    }
  })

  renderEach(ToastWrapper, [
    // Props
    ['with title', { props }],
    ['with description', { props: { ...props, description: 'This is a toast' } }],
    ['with icon', { props: { ...props, icon: 'i-lucide-rocket' } }],
    ['with avatar', { props: { ...props, avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with actions', { props: { ...props, actions: [{ label: 'Action' }] } }],
    ['with orientation vertical', { props: { ...props, icon: 'i-lucide-rocket', description: 'This is a toast', actions: [{ label: 'Action' }], orientation: 'vertical' } }],
    ['with orientation horizontal', { props: { ...props, icon: 'i-lucide-rocket', description: 'This is a toast', actions: [{ label: 'Action' }], orientation: 'horizontal' } }],
    ['without close', { props: { ...props, close: false } }],
    ['with closeIcon', { props: { ...props, closeIcon: 'i-lucide-trash' } }],
    ['with type', { props: { ...props, type: 'background' } }],
    ['with color neutral', { props: { ...props, color: 'neutral' } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'bg-tint' } }],
    ['with ui', { props: { ...props, ui: { title: 'font-bold' } } }],
    // Slots
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with close slot', { props, slots: { close: () => 'Close slot' } }]
  ])

  it('calls onClick once per click', async () => {
    const onClick = vi.fn()
    const toast = useToast()
    toast.clear()

    const wrapper = await mountSuspended(Toaster, { props: { portal: false, duration } })
    const body = toast.add({ title: 'Toast', onClick })

    await vi.waitFor(() => expect(wrapper.find('[data-slot="toaster-base"]').exists()).toBe(true), { timeout: 4000 })
    await wrapper.find('[data-slot="toaster-base"]').trigger('click')

    expect(onClick).toHaveBeenCalledTimes(1)
    expect(onClick).toHaveBeenCalledWith(expect.objectContaining({ id: body.id, title: 'Toast' }))

    toast.clear()
  })

  it('marks stacked toasts as collapsed', async () => {
    const toast = useToast()
    toast.clear()

    const wrapper = await mountSuspended(Toaster, { props: { portal: false, expand: false, duration } })
    toast.add({ title: 'Back' })
    toast.add({ title: 'Front' })

    await vi.waitFor(() => expect(wrapper.findAll('li[data-slot="toaster-base"]')).toHaveLength(2), { timeout: 4000 })
    const [back, front] = wrapper.findAll('li[data-slot="toaster-base"]')

    expect([back!.attributes('data-collapsed'), back!.attributes('data-front')]).toEqual(['true', 'false'])
    expect([front!.attributes('data-collapsed'), front!.attributes('data-front')]).toEqual(['true', 'true'])

    toast.clear()
  })

  it('moves the next toast to the front while the closing one leaves', async () => {
    const toast = useToast()
    toast.clear()

    const wrapper = await mountSuspended(Toaster, { props: { portal: false, expand: false } })
    toast.add({ title: 'Back' })
    const front = toast.add({ title: 'Front' })

    await vi.waitFor(() => expect(wrapper.findAll('li[data-slot="toaster-base"]')).toHaveLength(2), { timeout: 4000 })
    toast.remove(front.id)
    await nextTick()

    const [back, closing] = wrapper.findAll('li[data-slot="toaster-base"]')

    expect([back!.attributes('data-front'), back!.attributes('style')]).toEqual(['true', expect.stringContaining('--before: 0;')])
    expect([closing!.attributes('data-state'), closing!.attributes('data-front')]).toEqual(['closed', 'true'])

    toast.clear()
  })

  it('keeps a closing toast in place when the one in front closes after it', async () => {
    const toast = useToast()
    toast.clear()

    const wrapper = await mountSuspended(Toaster, { props: { portal: false, expand: false } })
    const back = toast.add({ title: 'Back' })
    const front = toast.add({ title: 'Front' })

    await vi.waitFor(() => expect(wrapper.findAll('li[data-slot="toaster-base"]')).toHaveLength(2), { timeout: 4000 })
    toast.remove(back.id)
    await nextTick()
    toast.remove(front.id)
    await nextTick()

    // Without an exit animation the closing toast leaves the DOM at once, read what the Toaster passes to it.
    const [closing] = wrapper.findAllComponents(Toast)
    expect([closing!.vm.$attrs['data-front'], (closing!.vm.$attrs.style as Record<string, unknown>)['--before']]).toEqual([false, 1])

    toast.clear()
  })

  it('keeps each toast in place when they close in the same tick', async () => {
    const toast = useToast()
    toast.clear()

    const wrapper = await mountSuspended(Toaster, { props: { portal: false, expand: false } })
    toast.add({ title: 'Back' })
    toast.add({ title: 'Front' })

    await vi.waitFor(() => expect(wrapper.findAll('li[data-slot="toaster-base"]')).toHaveLength(2), { timeout: 4000 })
    for (const { id } of [...toast.toasts.value]) {
      toast.remove(id)
    }
    await nextTick()

    const [back] = wrapper.findAllComponents(Toast)
    expect([back!.vm.$attrs['data-front'], (back!.vm.$attrs.style as Record<string, unknown>)['--before']]).toEqual([false, 1])

    toast.clear()
  })

  it('fades out the toasts behind the third one in the collapsed stack', async () => {
    const toast = useToast()
    toast.clear()

    const wrapper = await mountSuspended(Toaster, { props: { portal: false, expand: false } })
    for (const title of ['First', 'Second', 'Third', 'Fourth']) {
      toast.add({ title })
    }

    await vi.waitFor(() => expect(wrapper.findAll('li[data-slot="toaster-base"]')).toHaveLength(4), { timeout: 4000 })

    expect(wrapper.findAll('li[data-slot="toaster-base"]').map(li => li.attributes('data-visible'))).toEqual(['false', 'true', 'true', 'true'])

    toast.clear()
  })

  it('labels the toasts with the label prop', async () => {
    const wrapper = await mountSuspended(Toaster, { props: { portal: false, label: 'Alert' } })

    expect(wrapper.findComponent(ToastProvider).props('label')).toBe('Alert')
  })

  it('does not pass attributes down to the provider', async () => {
    const wrapper = await mountSuspended(Toaster, { props: { portal: false }, attrs: { limit: 1 } })

    expect(wrapper.findComponent(ToastProvider).props('limit')).toBeUndefined()
  })

  it.each(['vertical', 'horizontal'] as const)('keeps the toast open when an action has closeOnClick false with orientation %s', async (orientation) => {
    const wrapper = await mountSuspended(ToastWrapper, {
      props: { title: 'Toast', orientation, actions: [{ label: 'Keep', closeOnClick: false }, { label: 'Close' }] }
    })

    const [keep, close] = wrapper.findAll('[data-slot="toast-actions"] button')
    expect(keep!.attributes('closeonclick')).toBeUndefined()

    await keep!.trigger('click')
    expect(wrapper.findComponent(Toast).emitted('update:open')).toBeUndefined()

    await close!.trigger('click')
    expect(wrapper.findComponent(Toast).emitted('update:open')).toMatchObject([[false, expect.anything()]])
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
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
