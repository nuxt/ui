import { defineComponent } from 'vue'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import DashboardGroup from '../../src/runtime/components/DashboardGroup.vue'
import DashboardSidebar from '../../src/runtime/components/DashboardSidebar.vue'
import Drawer from '../../src/runtime/components/Drawer.vue'
import { renderEach } from '../component-render'

const DashboardWrapper = defineComponent({
  components: {
    UDashboardGroup: DashboardGroup as any,
    UDashboardSidebar: DashboardSidebar as any
  },
  inheritAttrs: false,
  template: `<UDashboardGroup>
  <UDashboardSidebar v-bind="$attrs">
    <template v-for="(_, name) in $slots" #[name]="slotData">
      <slot :name="name" v-bind="slotData" />
    </template>
  </UDashboardSidebar>
</UDashboardGroup>`
})

describe('DashboardSidebar', () => {
  renderEach(
    DashboardWrapper,
    [
    // Props
      ['with id', { props: { id: 'test' } }],
      ['with side right', { props: { side: 'right' as const } }],
      ['with minSize', { props: { minSize: 10 } }],
      ['with maxSize', { props: { maxSize: 100 } }],
      ['with defaultSize', { props: { defaultSize: 50 } }],
      ['with resizable', { props: { resizable: true } }],
      ['with collapsedSize', { props: { collapsed: true, collapsedSize: 10 } }],
      ['with collapsible', { props: { collapsible: true } }],
      ['with mode modal', { props: { open: true, mode: 'modal' as const } }],
      ['with mode drawer from the bottom', { props: { open: true, mode: 'drawer' as const, menu: { side: 'bottom' as const } } }],
      ['with mode drawer', { props: { open: true, mode: 'drawer' as const } }],
      ['without toggle', { props: { toggle: false } }],
      ['with toggle', { props: { toggle: { color: 'primary' as const, variant: 'solid' as const } } }],
      ['with toggleSide', { props: { open: true, toggleSide: 'right' as const } }],
      ['with class', { props: { class: 'border-none' } }],
      ['with ui', { props: { ui: { body: 'py-4' } } }],
      // Slots
      ['with header slot', { slots: { header: () => 'Header slot' } }],
      ['with default slot', { slots: { default: () => 'Default slot' } }],
      ['with footer slot', { slots: { footer: () => 'Footer slot' } }],
      ['with toggle slot', { slots: { toggle: () => 'Toggle slot' } }],
      ['with content slot', { slots: { content: () => 'Content slot' } }],
      ['with resize-handle slot', { slots: { 'resize-handle': () => 'Resize handle slot' } }]
    ],
    async (_: string, options) => {
      const wrapper = await mountSuspended(DashboardWrapper, options)
      await vi.dynamicImportSettled()
      expect(wrapper.html()).toMatchSnapshot()
    }
  )

  it('labels the menu dialog with the translated toggle label', async () => {
    const wrapper = await mountSuspended(DashboardWrapper, { props: { open: true } })
    await vi.dynamicImportSettled()

    const dialog = wrapper.find('[role="dialog"]')
    const title = wrapper.find(`#${dialog.attributes('aria-labelledby')}`)
    expect(title.text()).toBe('Open sidebar')
    expect(wrapper.html()).not.toContain('dashboardSidebar.')

    wrapper.unmount()
  })

  it('mounts the menu once opened', async () => {
    const wrapper = await mountSuspended(DashboardWrapper, { props: {}, slots: { default: () => 'Default slot' } })

    expect(wrapper.findComponent(Drawer).exists()).toBe(false)

    await wrapper.setProps({ open: true } as any)
    await vi.dynamicImportSettled()

    expect(wrapper.find('[role="dialog"]').text()).toContain('Default slot')
  })

  it('mounts the menu before opening with `content.keepMounted`', async () => {
    const wrapper = await mountSuspended(DashboardWrapper, { props: { menu: { content: { keepMounted: true } } }, slots: { default: () => 'Default slot' } })
    await vi.dynamicImportSettled()

    expect(wrapper.find('[role="dialog"]').text()).toContain('Default slot')
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(DashboardWrapper, {
      props: {
        id: 'test',
        resizable: true,
        collapsible: true
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
