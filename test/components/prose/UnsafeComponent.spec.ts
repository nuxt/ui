import { describe, it, expect, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { useAppConfig } from '#imports'
import Button from '../../../src/runtime/components/Button.vue'
import Card from '../../../src/runtime/components/Card.vue'
import ChatReasoning from '../../../src/runtime/components/ChatReasoning.vue'
import ChatTool from '../../../src/runtime/components/ChatTool.vue'
import ContextMenu from '../../../src/runtime/components/ContextMenu.vue'
import DropdownMenu from '../../../src/runtime/components/DropdownMenu.vue'
import Popover from '../../../src/runtime/components/Popover.vue'
import Select from '../../../src/runtime/components/Select.vue'
import SelectMenu from '../../../src/runtime/components/SelectMenu.vue'
import Theme from '../../../src/runtime/components/Theme.vue'
import A from '../../../src/runtime/components/prose/A.vue'
import Badge from '../../../src/runtime/components/prose/Badge.vue'
import Callout from '../../../src/runtime/components/prose/Callout.vue'
import CodeGroup from '../../../src/runtime/components/prose/CodeGroup.vue'
import CodeTree from '../../../src/runtime/components/prose/CodeTree.vue'
import ProseAccordion from '../../../src/runtime/components/prose/Accordion.vue'
import ProseAccordionItem from '../../../src/runtime/components/prose/AccordionItem.vue'
import ProseTabs from '../../../src/runtime/components/prose/Tabs.vue'
import ProseTabsItem from '../../../src/runtime/components/prose/TabsItem.vue'
import Field from '../../../src/runtime/components/prose/Field.vue'
import Icon from '../../../src/runtime/components/prose/Icon.vue'

// What a bound prop like `:as='{"template":"..."}'` in markdown is parsed into
const payload = () => ({ template: '<b>{{ 7 * 191 }}</b>' })
// A forged VNode renders its `props` as is, `innerHTML` included
const vnode = () => ({ __v_isVNode: true, type: 'i', props: { innerHTML: '1337' }, shapeFlag: 1, children: null })

describe('unsafe components from markdown', () => {
  it.each([
    ['Field `as` fallthrough', Field, { attrs: { as: payload() } }],
    ['Icon `name`', Icon, { props: { name: payload() } }],
    ['Callout `icon`', Callout, { props: { icon: payload() } }],
    ['A `as` fallthrough', A, { attrs: { as: payload() } }],
    ['CodeGroup `as` fallthrough', CodeGroup, { attrs: { as: payload() } }],
    ['ChatTool `as` fallthrough', ChatTool, { props: { text: 'Tool' }, attrs: { as: payload() } }],
    ['ChatReasoning `as` fallthrough', ChatReasoning, { props: { text: 'Thinking' }, attrs: { as: payload() } }],
    ['Select `as` fallthrough', Select, { props: { items: ['a'] }, attrs: { as: payload() } }],
    ['SelectMenu `as` fallthrough', SelectMenu, { props: { items: ['a'] }, attrs: { as: payload() } }],
    ['Field forged VNode `as` fallthrough', Field, { attrs: { as: vnode() } }],
    ['Icon forged VNode `name`', Icon, { props: { name: vnode() } }],
    ['Icon element-like `template`', Icon, { props: { name: { template: { nodeType: 1, innerHTML: '<b>{{ 7 * 191 }}</b>' } } } }],
    ['Popover `content.as`', Popover, { props: { open: true, portal: false, content: { as: payload() } }, slots: { content: () => 'Content' } }],
    ['CodeTree `items` fallthrough', CodeTree, { attrs: { defaultValue: 'a.txt', items: [{ label: 'a.txt', component: payload() }] } }],
    ['CodeTree `items` fallthrough forged VNode', CodeTree, { attrs: { defaultValue: 'a.txt', items: [{ label: 'a.txt', component: vnode() }] } }],
    ['Accordion `items` fallthrough', ProseAccordion, { attrs: { items: [{ label: 'a', component: payload() }] }, slots: { default: () => h(ProseAccordionItem, { label: 'b' }, () => 'c') } }],
    ['Tabs `items` fallthrough', ProseTabs, { attrs: { items: [{ label: 'a', component: payload() }] }, slots: { default: () => h(ProseTabsItem, { label: 'b' }, () => 'c') } }]
  ])('does not render a template from %s', async (_, component: any, options) => {
    const wrapper = await mountSuspended(component, options)
    expect(wrapper.html()).not.toContain('1337')
  })

  it.each([
    ['Field `as` fallthrough', Field, { attrs: { as: 'script' } }],
    ['Badge `as` fallthrough', Badge, { attrs: { as: 'iframe' } }],
    ['Select `as` fallthrough', Select, { props: { items: ['a'] }, attrs: { as: 'script' } }],
    ['Field `as` fallthrough with attributes', Field, { attrs: { as: 'img src=x onerror=alert(1)' } }],
    ['Badge `as` fallthrough with attributes', Badge, { attrs: { as: 'img src=x onerror=alert(1)' } }],
    ['CodeTree `items` fallthrough component string', CodeTree, { attrs: { defaultValue: 'a.txt', items: [{ label: 'a.txt', component: 'img src=x onerror=alert(1)' }] } }],
    ['Tabs `items` fallthrough component string', ProseTabs, { attrs: { items: [{ label: 'a', component: 'img src=x onerror=alert(1)' }] }, slots: { default: () => h(ProseTabsItem, { label: 'b' }, () => 'c') } }]
  ])('does not render a script or iframe from %s', async (_, component: any, options) => {
    const wrapper = await mountSuspended(component, options)
    // `ProseField` keeps an unknown `as` as a plain attribute, only an element carrying `onerror` runs it
    const container = document.createElement('div')
    container.innerHTML = wrapper.html()
    expect(container.querySelector('script, iframe, [onerror]')).toBeNull()
  })

  it.each([['ChatTool', ChatTool], ['ChatReasoning', ChatReasoning]])('keeps attributes added after mount on %s', async (_, component: any) => {
    const attrs = ref<Record<string, string>>({})
    const wrapper = await mountSuspended(defineComponent({ render: () => h(component, { text: 'x', ...attrs.value }) }))
    attrs.value = { 'data-late': 'yes' }
    await nextTick()
    expect(wrapper.html()).toContain('data-late="yes"')
  })

  it('keeps attributes other than `items` on Tabs', async () => {
    const wrapper = await mountSuspended(ProseTabs, { attrs: { variant: 'pill', items: [{ label: 'a', component: payload() }] }, slots: { default: () => h(ProseTabsItem, { label: 'b' }, () => 'c') } })
    expect(wrapper.find('[data-slot="tabs-list"]').classes()).toContain('rounded-lg')
    expect(wrapper.text()).toContain('c')
  })

  // A submenu's `content` comes from the items, not through a prop the proxy
  // checks. Reka UI renders a `div` for these too, so its fallback warning shows
  // whether the value got past the menu.
  it.each([
    ['DropdownMenu', DropdownMenu, { open: true }, () => h('button', 'Open'), undefined],
    ['ContextMenu', ContextMenu, {}, () => h('span', 'Right click'), 'span']
  ])('drops an unsafe %s `items[].content.as`', async (name, component: any, props, trigger, target) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    try {
      // Reka warns once per string, so each menu gets its own
      for (const as of [payload(), vnode(), 'iframe', `img src=x onerror=${name}`]) {
        const wrapper = await mountSuspended(component, { props: { ...props, portal: false, items: [{ label: 'a', open: true, content: { as }, children: [{ label: 'b' }] }] }, slots: { default: trigger } })
        if (target) await wrapper.find(target).trigger('click.right')
        expect(wrapper.text()).toContain('b')
        expect(wrapper.html()).not.toMatch(/1337|<(script|iframe)|onerror/)
      }
      expect(warn.mock.calls.filter(([message]) => String(message).startsWith('[Reka UI] Primitive'))).toEqual([])
    } finally {
      warn.mockRestore()
    }
  })

  it('falls back to the default element', async () => {
    const wrapper = await mountSuspended(Button, { props: { as: payload() } })
    expect(wrapper.element.tagName).toBe('BUTTON')
  })

  it('does not render a template from `app.config` defaults', async () => {
    const appConfig = useAppConfig() as any
    const card = appConfig.ui.card
    appConfig.ui.card = { ...card, defaultVariants: { ...card?.defaultVariants, as: payload() } }
    try {
      const wrapper = await mountSuspended(Card)
      expect(wrapper.html()).not.toContain('1337')
    } finally {
      appConfig.ui.card = card
    }
  })

  it('does not render a template from `<UTheme :props>`', async () => {
    const App = defineComponent({ render: () => h(Theme, { props: { card: { as: payload() } } }, { default: () => h(Card) }) })
    const wrapper = await mountSuspended(App)
    expect(wrapper.html()).not.toContain('1337')
  })
})
