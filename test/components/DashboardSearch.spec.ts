import { defineComponent } from 'vue'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DashboardGroup from '../../src/runtime/components/DashboardGroup.vue'
import DashboardSearch from '../../src/runtime/components/DashboardSearch.vue'
import Dialog from '../../src/runtime/components/Dialog.vue'
import type { DialogProps } from '../../src/runtime/components/Dialog.vue'
import Command from '../../src/runtime/components/Command.vue'
import { renderEach } from '../component-render'
import theme from '#build/ui/dashboard-search'

const DashboardWrapper = defineComponent({
  components: {
    UDashboardGroup: DashboardGroup as any,
    UDashboardSearch: DashboardSearch as any
  },
  inheritAttrs: false,
  template: `<UDashboardGroup>
  <UDashboardSearch v-bind="$attrs">
    <template v-for="(_, name) in $slots" #[name]="slotData">
      <slot :name="name" v-bind="slotData" />
    </template>
  </UDashboardSearch>
</UDashboardGroup>`
})

describe('DashboardSearch', () => {
  const sizes = Object.keys(theme.variants.size) as any

  const groups = [{
    id: 'links',
    label: 'Go to',
    items: [{
      label: 'Home',
      to: '/'
    }]
  }]

  const props = { groups, open: true }

  renderEach(
    DashboardWrapper,
    [
    // Props
      ['with groups', { props }],
      ['with filter icon', { props: { ...props, filter: { icon: 'i-lucide-home' } } }],
      ['with filter placeholder', { props: { ...props, filter: { placeholder: 'Search' } } }],
      ['with loading', { props: { ...props, loading: true } }],
      ['with loadingIcon', { props: { ...props, loading: true, loadingIcon: 'i-lucide-loading' } }],
      ['without colorMode', { props: { ...props, colorMode: false } }],
      ['with fullscreen', { props: { ...props, fullscreen: true } }],
      ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size } }]),
      ['with ui', { props: { ...props, ui: { filter: '[&>input]:text-lg' } } }],
      ['with class', { props: { ...props, class: 'sm:max-w-5xl' } }]
    ],
    async (_, options) => {
      const wrapper = await mountSuspended(DashboardWrapper, options)
      await vi.dynamicImportSettled()
      expect(wrapper.html()).toMatchSnapshot()
    }
  )

  it('mounts the modal once opened', async () => {
    const wrapper = await mountSuspended(DashboardWrapper, { props: { ...props, open: false } })

    expect(wrapper.findComponent(Dialog).exists()).toBe(false)

    await wrapper.setProps({ open: true } as any)
    await vi.dynamicImportSettled()

    expect(wrapper.findComponent(Command).text()).toContain('Home')
  })

  it('mounts the modal before opening with `content: { keepMounted: true }`', async () => {
    const wrapper = await mountSuspended(DashboardWrapper, { props: { ...props, open: false, content: { keepMounted: true } } })
    await vi.dynamicImportSettled()

    expect(wrapper.findComponent(Command).text()).toContain('Home')
  })

  it('closes the modal on an `undefined` selection when an item is toggled off', async () => {
    const wrapper = await mountSuspended(DashboardWrapper, { props })
    await vi.dynamicImportSettled()

    const command = wrapper.findComponent({ name: 'Command' })
    expect(() => command.vm.$emit('update:modelValue', undefined)).not.toThrow()
    await wrapper.vm.$nextTick()

    expect((wrapper.findComponent(Dialog).props() as DialogProps).open).toBe(false)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(DashboardWrapper, {
      props
    })
    await vi.dynamicImportSettled()

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
