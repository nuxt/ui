import { defineComponent, h, nextTick, ref } from 'vue'
import { describe, it, expect, vi } from 'vitest'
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
    ['with class', { props: { ...props, class: 'bg-elevated/50' } }],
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

    await vi.waitFor(() => expect(wrapper.find('[data-slot="base"]').exists()).toBe(true), { timeout: 4000 })
    await wrapper.find('[data-slot="base"]').trigger('click')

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

    await vi.waitFor(() => expect(wrapper.findAll('li[data-slot="base"]')).toHaveLength(2), { timeout: 4000 })
    const [back, front] = wrapper.findAll('li[data-slot="base"]')

    expect([back!.attributes('data-collapsed'), back!.attributes('data-front')]).toEqual(['true', 'false'])
    expect([front!.attributes('data-collapsed'), front!.attributes('data-front')]).toEqual(['true', 'true'])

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

    const [keep, close] = wrapper.findAll('[data-slot="actions"] button')
    expect(keep!.attributes('closeonclick')).toBeUndefined()

    await keep!.trigger('click')
    expect(wrapper.findComponent(Toast).emitted('update:open')).toBeUndefined()

    await close!.trigger('click')
    expect(wrapper.findComponent(Toast).emitted('update:open')).toEqual([[false]])
  })

  it('renders only the progress bar when the remaining time changes', async () => {
    const remaining = ref(1000)
    const leading = vi.fn(() => 'Leading')

    const wrapper = await mountSuspended(Toast, {
      props: { close: false },
      slots: { leading },
      global: {
        stubs: {
          ToastRoot: defineComponent({
            setup: (_, { slots }) => () => h('li', slots.default?.({
              get remaining() { return remaining.value },
              duration: 1000,
              open: true
            }))
          })
        }
      }
    })
    const progress = () => wrapper.find('[data-slot="progress"] [role="progressbar"], [role="progressbar"][data-slot="progress"]')

    expect(progress().attributes('aria-valuenow')).toBe('100')
    leading.mockClear()

    remaining.value = 500
    await nextTick()
    expect(progress().attributes('aria-valuenow')).toBe('50')

    remaining.value = 0
    await nextTick()
    expect(progress().exists()).toBe(false)
    expect(leading).not.toHaveBeenCalled()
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
