import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { describe, it, expect, expectTypeOf } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import type { TabsController } from '@ui-sdk/vue/tabs'
import Tabs from '../../src/runtime/components/Tabs.vue'
import LinkBase from '../../src/runtime/components/LinkBase.vue'
import type { TabsItem, TabsProps, TabsEmits } from '../../src/runtime/components/Tabs.vue'

describe('Tabs', () => {
  const items = [{
    label: 'Tab1',
    avatar: {
      src: 'https://github.com/benjamincanac.png',
      alt: 'Benjamín Canac'
    },
    content: 'This is the content shown for Tab1'
  }, {
    label: 'Tab2',
    icon: 'i-lucide-user',
    content: 'And, this is the content for Tab2'
  }, {
    label: 'Tab3',
    icon: 'i-lucide-bell',
    content: 'Finally, this is the content for Tab3',
    slot: 'custom',
    badge: 'badge'
  }]

  const props = { items }

  const selected = (wrapper: any) => wrapper.findAll('[role="tab"]').filter((tab: any) => tab.attributes('aria-selected') === 'true').map((tab: any) => tab.find('[data-slot="tabs-label"]').text())

  renderEach(Tabs, [
    // Props
    ['with items', { props }],
    ['with modelValue', { props: { ...props, modelValue: '1' } }],
    ['with modelValue null', { props: { ...props, modelValue: null } }],
    ['with defaultValue', { props: { ...props, defaultValue: '1' } }],
    ['with orientation vertical', { props: { ...props, orientation: 'vertical' } }],
    ['with square', { props: { ...props, square: true } }],
    ['without panel', { props: { ...props, panel: false } }],
    ['with keepMounted', { props: { ...props, keepMounted: true } }],
    ['with hiddenUntilFound', { props: { ...props, hiddenUntilFound: true } }],
    ['with indicator followHover', { props: { ...props, indicator: { followHover: true } } }],
    ['with links', { props: { items: [{ label: 'Overview', value: 'overview', to: '/overview' }, { label: 'Docs', value: 'docs', href: 'https://ui.nuxt.com', target: '_blank' }] } }],
    ['with mirror', { props: { items: [{ label: 'Reply', icon: 'i-lucide-reply', mirror: true }] } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'w-96' } }],
    ['with ui', { props: { ...props, ui: { panel: 'w-full ring ring-default' } } }],
    // Slots
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { props, slots: { trailing: () => 'Trailing slot' } }],
    ['with panel slot', { props, slots: { panel: () => 'Panel slot' } }],
    ['with custom slot', { props, slots: { custom: () => 'Custom slot' } }],
    ['with list-leading slot', { props, slots: { 'list-leading': () => 'List leading slot' } }],
    ['with list-trailing slot', { props, slots: { 'list-trailing': () => 'List trailing slot' } }]
  ])

  describe('data-slot', () => {
    it('follows the UI SDK parts, with our own elements in kebab case', async () => {
      const wrapper = await mountSuspended(Tabs, { props })

      expect([...new Set(wrapper.findAll('[data-slot^="tabs"]').map(el => el.attributes('data-slot')))]).toEqual([
        'tabs',
        'tabs-list',
        'tabs-indicator',
        'tabs-tab',
        'tabs-leading-avatar',
        'tabs-label',
        'tabs-tab-icon',
        'tabs-trailing-badge',
        'tabs-panel'
      ])
    })
  })

  describe('attributes', () => {
    it('names the list with aria-label and keeps the other attributes on the root', async () => {
      const wrapper = await mountSuspended(Tabs, { props, attrs: { 'aria-label': 'Settings', 'id': 'settings', 'data-agent-hidden': '' } })

      expect(wrapper.find('[role="tablist"]').attributes('aria-label')).toBe('Settings')
      expect(wrapper.attributes('aria-label')).toBeUndefined()
      expect(wrapper.attributes('id')).toBe('settings')
      expect(wrapper.attributes('data-agent-hidden')).toBe('')
    })

    it('pairs each tab with its panel', async () => {
      const wrapper = await mountSuspended(Tabs, { props: { ...props, keepMounted: true } })

      const tabs = wrapper.findAll('[role="tab"]')
      const panels = wrapper.findAll('[role="tabpanel"]')
      expect(panels).toHaveLength(3)
      tabs.forEach((tab, index) => {
        expect(tab.attributes('aria-controls')).toBe(panels[index]!.attributes('id'))
        expect(panels[index]!.attributes('aria-labelledby')).toBe(tab.attributes('id'))
      })
    })
  })

  describe('selection', () => {
    it('selects the first enabled tab by default', async () => {
      const wrapper = await mountSuspended(Tabs, { props: { items: [{ label: 'Tab1', disabled: true }, { label: 'Tab2' }] } })

      expect(selected(wrapper)).toEqual(['Tab2'])
    })

    it('only takes string values', () => {
      expectTypeOf<TabsItem['value']>().toEqualTypeOf<string | undefined>()
      expectTypeOf<TabsProps['modelValue']>().toEqualTypeOf<string | null | undefined>()
      expectTypeOf<TabsProps['defaultValue']>().toEqualTypeOf<string | null | undefined>()
      expectTypeOf<TabsEmits['update:modelValue']>().toEqualTypeOf<[value: string | null]>()
    })

    it('uses the index as a string when an item has no value', async () => {
      const wrapper = await mountSuspended(Tabs, { props: { items: [{ label: 'Tab1' }, { label: 'Tab2', value: 'two' }], defaultValue: 'two' } })

      expect(selected(wrapper)).toEqual(['Tab2'])
    })

    it('renders only the selected panel, and every panel with keepMounted', async () => {
      const wrapper = await mountSuspended(Tabs, { props })
      expect(wrapper.findAll('[role="tabpanel"]')).toHaveLength(1)

      await wrapper.setProps({ keepMounted: true })
      expect(wrapper.findAll('[role="tabpanel"]').map(panel => panel.attributes('hidden'))).toEqual([undefined, '', ''])
    })

    it('lets an item set keepMounted and hiddenUntilFound for its panel', async () => {
      const wrapper = await mountSuspended(Tabs, { props: { items: [{ label: 'Tab1' }, { label: 'Tab2', keepMounted: true }, { label: 'Tab3', hiddenUntilFound: true }] } })

      expect(wrapper.findAll('[role="tabpanel"]').map(panel => panel.attributes('hidden'))).toEqual([undefined, '', 'until-found'])
    })

    it('keeps a disabled tab focusable and never selects it', async () => {
      const wrapper = await mountSuspended(Tabs, { props: { items: [{ label: 'Tab1' }, { label: 'Tab2', disabled: true }] } })

      const tab = wrapper.findAll('[role="tab"]')[1]!
      expect(tab.attributes('aria-disabled')).toBe('true')
      expect(tab.attributes('disabled')).toBeUndefined()

      await tab.trigger('click')
      expect(selected(wrapper)).toEqual(['Tab1'])
      expect(wrapper.emitted('valueChange')).toBeUndefined()
    })
  })

  describe('as', () => {
    it('renders the root as another element, and the tabs still work', async () => {
      const wrapper = await mountSuspended(Tabs, { props: { ...props, as: 'section' } })

      expect(wrapper.find('[data-slot="tabs"]').element.tagName).toBe('SECTION')

      await wrapper.findAll('[role="tab"]')[1]!.trigger('click')

      expect(wrapper.emitted('update:modelValue')).toEqual([['1']])
      expect(selected(wrapper)).toEqual(['Tab2'])
    })

    it('renders the list and the panels as other elements', async () => {
      const wrapper = await mountSuspended(Tabs, { props: { ...props, as: { list: 'nav', panel: 'article' } } })

      expect(wrapper.find('[data-slot="tabs"]').element.tagName).toBe('DIV')
      expect(wrapper.find('[data-slot="tabs-list"]').element.tagName).toBe('NAV')
      expect(wrapper.find('[data-slot="tabs-list"]').attributes('role')).toBe('tablist')
      expect(wrapper.find('[data-slot="tabs-panel"]').element.tagName).toBe('ARTICLE')

      await wrapper.findAll('[role="tab"]')[1]!.trigger('click')

      expect(selected(wrapper)).toEqual(['Tab2'])
      expect(wrapper.find('article[role="tabpanel"]').attributes('aria-labelledby')).toBe(wrapper.findAll('[role="tab"]')[1]!.attributes('id'))
    })

    it('keeps the `div` for an element that runs or loads code', async () => {
      const wrapper = await mountSuspended(Tabs, { props: { ...props, as: 'script' as any } })

      expect(wrapper.find('[data-slot="tabs"]').element.tagName).toBe('DIV')
    })
  })

  describe('emits', () => {
    it('emits valueChange with its reason, then update:modelValue', async () => {
      const wrapper = await mountSuspended(Tabs, { props })

      await wrapper.findAll('[role="tab"]')[1]!.trigger('click')

      const [value, details] = wrapper.emitted('valueChange')![0] as [string, { reason: string }]
      expect(value).toBe('1')
      expect(details.reason).toBe('item-press')
      expect(wrapper.emitted('update:modelValue')).toEqual([['1']])
      expect(selected(wrapper)).toEqual(['Tab2'])
    })

    it('does not emit for the initial selection', async () => {
      const wrapper = await mountSuspended(Tabs, { props })

      expect(wrapper.emitted('valueChange')).toBeUndefined()
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    it('keeps the selection when valueChange is canceled', async () => {
      const wrapper = await mountSuspended(Tabs, {
        props: { ...props, onValueChange: (_value: string | null, details: { cancel: () => void }) => details.cancel() }
      })

      await wrapper.findAll('[role="tab"]')[1]!.trigger('click')

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      expect(selected(wrapper)).toEqual(['Tab1'])
    })

    it('follows a controlled value', async () => {
      const wrapper = await mountSuspended(Tabs, { props: { ...props, modelValue: '0' } })

      await wrapper.findAll('[role="tab"]')[1]!.trigger('click')
      expect(wrapper.emitted('update:modelValue')).toEqual([['1']])
      expect(selected(wrapper)).toEqual(['Tab1'])

      await wrapper.setProps({ modelValue: '2' })
      expect(selected(wrapper)).toEqual(['Tab3'])

      await wrapper.setProps({ modelValue: null })
      expect(selected(wrapper)).toEqual([])
    })

    it('selects with the arrow keys, or only on Enter with manual activation', async () => {
      const wrapper = await mountSuspended(Tabs, { props, attachTo: document.body })

      const tabs = wrapper.findAll('[role="tab"]')
      ;(tabs[0]!.element as HTMLElement).focus()
      await tabs[0]!.trigger('keydown', { key: 'ArrowRight' })
      expect((wrapper.emitted('valueChange')![0] as [string, { reason: string }])[1].reason).toBe('list-navigation')
      expect(selected(wrapper)).toEqual(['Tab2'])

      await wrapper.setProps({ activation: 'manual' })
      await tabs[1]!.trigger('keydown', { key: 'ArrowRight' })
      expect(document.activeElement).toBe(tabs[2]!.element)
      expect(selected(wrapper)).toEqual(['Tab2'])

      wrapper.unmount()
    })
  })

  describe('slots', () => {
    it('passes selected to the tab slots', async () => {
      const wrapper = await mountSuspended(Tabs, {
        props,
        slots: { default: ({ item, selected }: { item: { label?: string }, selected: boolean }) => `${item.label}:${selected}` }
      })

      expect(wrapper.findAll('[data-slot="tabs-label"]').map(label => label.text())).toEqual(['Tab1:true', 'Tab2:false', 'Tab3:false'])
    })

    it('passes selected to the panel slots', async () => {
      const wrapper = await mountSuspended(Tabs, {
        props: { ...props, keepMounted: true },
        slots: {
          panel: ({ selected }: { selected: boolean }) => `panel:${selected}`,
          custom: ({ selected }: { selected: boolean }) => `custom:${selected}`
        }
      })

      expect(wrapper.findAll('[role="tabpanel"]').map(panel => panel.text())).toEqual(['panel:true', 'panel:false', 'custom:false'])
    })
  })

  describe('links', () => {
    it('renders an item with to or href as a link that keeps its tab role', async () => {
      const wrapper = await mountSuspended(Tabs, {
        props: { items: [{ label: 'Overview', value: 'overview', href: '#overview' }, { label: 'Activity', value: 'activity', href: '#activity', disabled: true }, { label: 'Plain', value: 'plain' }] }
      })

      const tabs = wrapper.findAll('[role="tab"]')
      expect(tabs.map(tab => tab.element.tagName)).toEqual(['A', 'A', 'BUTTON'])
      expect(tabs[0]!.attributes('href')).toContain('#overview')
      expect(tabs[0]!.attributes('data-slot')).toBe('tabs-tab')
      expect(tabs[0]!.attributes('aria-selected')).toBe('true')
      // A disabled tab stays a focusable link, UI SDK cancels its navigation
      expect(tabs[1]!.attributes('href')).toContain('#activity')
      expect(tabs[1]!.attributes('aria-disabled')).toBe('true')
      // The router's own link: Inertia swaps LinkBase for its Link, a plain `<a>` would reload the page
      expect(wrapper.findAllComponents(LinkBase)).toHaveLength(2)
    })
  })

  describe('expose', () => {
    it('exposes its controller on the template ref', async () => {
      const wrapper = await mountSuspended(Tabs, { props: { items: [{ label: 'Tab1' }, { label: 'Tab2' }, { label: 'Tab3', disabled: true }] } })
      const api = (wrapper.vm as unknown as { controller: TabsController }).controller

      expect(api.select('1')).toBe(true)
      await nextTick()
      expect(selected(wrapper)).toEqual(['Tab2'])
      expect((wrapper.emitted('valueChange')![0] as [string, { reason: string }])[1].reason).toBe('imperative')

      expect(api.getValue()).toBe('1')

      // A disabled tab never selects
      expect(api.select('2')).toBe(false)
      expect(api.setValue('0')).toBe(true)
      await nextTick()
      expect(selected(wrapper)).toEqual(['Tab1'])
    })

    it('uses a controller passed as a prop', async () => {
      const { createTabsController } = await import('@ui-sdk/vue/tabs')
      const controller = createTabsController()
      const wrapper = await mountSuspended(Tabs, { props: { ...props, controller } })

      expect(controller.select('2')).toBe(true)
      await nextTick()
      expect(selected(wrapper)).toEqual(['Tab3'])
    })

    it('follows a controller passed after the mount', async () => {
      const { createTabsController } = await import('@ui-sdk/vue/tabs')
      const wrapper = await mountSuspended(Tabs, { props })
      const controller = createTabsController()
      await wrapper.setProps({ controller })

      expect(controller.select('2')).toBe(true)
      await nextTick()
      expect(selected(wrapper)).toEqual(['Tab3'])
    })
  })

  describe('SSR', () => {
    const render = async (tabsProps: Record<string, unknown>) => (await renderToString(createSSRApp({ render: () => h(Tabs as any, tabsProps) }))).replace(/<!--.*?-->/g, '')

    it('renders the first enabled tab selected with its panel', async () => {
      const html = await render({ items: [{ label: 'Tab1', disabled: true, content: 'One' }, { label: 'Tab2', content: 'Two' }] })

      expect(html).toMatch(/aria-selected="true"[^>]*><span[^>]*>Tab2/)
      expect(html).toContain('Two</div>')
      expect(html).not.toContain('One</div>')
    })

    it('renders one indicator, anchored to the selected tab until it is measured', async () => {
      const html = await render(props)

      expect(html.match(/data-slot="tabs-indicator"/g)).toHaveLength(1)
      expect(html).toContain('[position-anchor:--tabs-tab]')
      expect(html).not.toContain('--active-tab-left:')
    })

    it('keeps hidden panels findable', async () => {
      const html = await render({ ...props, hiddenUntilFound: true })

      expect(html.match(/hidden="until-found"/g)).toHaveLength(2)
    })
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Tabs, {
      props: {
        items,
        modelValue: '0'
      },
      attrs: { 'aria-label': 'Tabs' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('passes accessibility tests with links', async () => {
    const wrapper = await mountSuspended(Tabs, {
      props: { items: [{ label: 'Overview', value: 'overview', href: '#overview', content: 'Overview' }, { label: 'Activity', value: 'activity', href: '#activity', icon: 'i-lucide-activity' }] },
      attrs: { 'aria-label': 'Project' }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
