import { defineComponent } from 'vue'
import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DashboardGroup from '../../src/runtime/components/DashboardGroup.vue'
import DashboardNavbar from '../../src/runtime/components/DashboardNavbar.vue'
import { renderEach } from '../component-render'

const DashboardWrapper = defineComponent({
  components: {
    UDashboardGroup: DashboardGroup as any,
    UDashboardNavbar: DashboardNavbar as any
  },
  inheritAttrs: false,
  template: `<UDashboardGroup>
  <UDashboardNavbar v-bind="$attrs">
    <template v-for="(_, name) in $slots" #[name]="slotData">
      <slot :name="name" v-bind="slotData" />
    </template>
  </UDashboardNavbar>
</UDashboardGroup>`
})

describe('DashboardNavbar', () => {
  renderEach(
    DashboardWrapper,
    [
    // Props
      ['with icon', { props: { icon: 'i-lucide-house' } }],
      ['with title', { props: { title: 'Dashboard' } }],
      ['without toggle', { props: { toggle: false } }],
      ['with toggle', { props: { toggle: { color: 'primary' as const, variant: 'solid' as const } } }],
      ['with toggleSide', { props: { toggleSide: 'end' as const } }],
      ['with as', { props: { as: 'section' } }],
      ['with as object', { props: { title: 'Dashboard', as: { root: 'section', title: 'h2' } } }],
      ['with class', { props: { class: 'px-8' } }],
      ['with ui', { props: { ui: { start: 'gap-3' } } }],
      // Slots
      ['with title slot', { slots: { title: () => 'Title slot' } }],
      ['with leading slot', { slots: { leading: () => 'Leading slot' } }],
      ['with trailing slot', { slots: { trailing: () => 'Trailing slot' } }],
      ['with start slot', { slots: { start: () => 'Start slot' } }],
      ['with default slot', { slots: { default: () => 'Default slot' } }],
      ['with end slot', { slots: { end: () => 'End slot' } }],
      ['with toggle slot', { slots: { toggle: () => 'Toggle slot' } }]
    ],
    async (_, options) => {
      const wrapper = await mountSuspended(DashboardWrapper, options)
      expect(wrapper.html()).toMatchSnapshot()
    }
  )

  it('does not render the title without title', async () => {
    const wrapper = await mountSuspended(DashboardWrapper)

    expect(wrapper.find('[data-slot="dashboard-navbar-title"]').exists()).toBe(false)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(DashboardWrapper, {
      props: {
        title: 'Dashboard'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
