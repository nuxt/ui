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
import Pre from '../../../src/runtime/components/prose/Pre.vue'
import ProseCard from '../../../src/runtime/components/prose/Card.vue'
import { isAppComponent, isUnsafeComponent, isUnsafeLink } from '../../../src/runtime/utils'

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

  it('does not overflow on an endless `extends` chain', async () => {
    let name: Record<string, unknown> = {}
    for (let i = 0; i < 100000; i++) name = { extends: name }

    expect(isUnsafeComponent(name)).toBe(true)
    expect(isUnsafeComponent({ mixins: [name] })).toBe(true)
    expect(isUnsafeComponent({ extends: { extends: { render: () => null } } })).toBe(false)

    const wrapper = await mountSuspended(Icon, { props: { name: name as any } })
    expect(wrapper.html()).toBe('<!--v-if-->')
  })

  it('does not overflow on an endless VNode `type` chain', () => {
    let component: Record<string, unknown> = {}
    for (let i = 0; i < 100000; i++) component = { __v_isVNode: true, type: component }

    expect(isAppComponent(component)).toBe(false)
    expect(isAppComponent(h(Button))).toBe(true)
    expect(isAppComponent(h('div'))).toBe(false)
  })
})

// MDC only checks `href` and `src`, and `ULink` renders a `to` as is
describe('script links from markdown', () => {
  const slots = { default: () => 'b' }

  it.each([
    ['A `href`', A, { props: { href: 'javascript:void(0)' }, slots }],
    ['A `href` in an array', A, { props: { href: ['javascript:void(0)'] }, attrs: { external: true }, slots }],
    ['A `to`', A, { props: { href: '/docs' }, attrs: { to: 'javascript:void(0)' }, slots }],
    ['A `to` in an array', A, { props: { href: '/docs' }, attrs: { to: ['javascript:void(0)'], external: true }, slots }],
    ['Card `to`', ProseCard, { props: { to: 'javascript:void(0)' }, slots }],
    ['Card `to` in an array', ProseCard, { props: { to: ['javascript:void(0)'] }, attrs: { external: true }, slots }],
    ['Callout `to`', Callout, { props: { to: 'javascript:void(0)' }, slots }],
    ['Callout `to` in an array', Callout, { props: { to: ['javascript:void(0)'] }, attrs: { external: true }, slots }],
    ['Pre `copy`', Pre, { props: { copy: { to: 'javascript:void(0)', external: true } }, slots }]
  ])('does not render one from %s', async (_, component: any, options: any) => {
    const wrapper = await mountSuspended(component, options)

    expect(wrapper.text()).toContain('b')
    expect(wrapper.find('a[href^="javascript" i]').exists()).toBe(false)
  })

  it.each([
    ['A `href`', A, { props: { href: '/docs' }, slots }],
    ['A `to`', A, { attrs: { to: '/docs' }, slots }],
    ['Card `to`', ProseCard, { props: { to: '/docs' }, slots }],
    ['Callout `to`', Callout, { props: { to: '/docs' }, slots }]
  ])('keeps a safe %s', async (_, component: any, options: any) => {
    const wrapper = await mountSuspended(component, options)
    expect(wrapper.find('a').attributes('href')).toBe('/docs')
  })

  it('only rejects links that run script', () => {
    expect(['javascript:alert(1)', ' java\nscript:alert(1)', 'VBScript:x', 'data:text/html,<b>', ['javascript:alert(1)']].map(isUnsafeLink)).toEqual([true, true, true, true, true])
    expect(['/docs', 'https://nuxt.com', 'mailto:a@b.c', 'data:text/csv;base64,YSxi', { name: 'docs' }, undefined].map(isUnsafeLink)).toEqual([false, false, false, false, false, false])
  })
})

// `copy` is spread on the copy button, and markdown can bind it to any object
describe('Pre `copy` from markdown', () => {
  it('only passes the props that customize the button', async () => {
    const wrapper = await mountSuspended(Pre, { props: { copy: { 'color': 'primary', 'variant': 'solid', 'label': 'Copy', 'disabled': true, 'innerHTML': '<b>1337</b>', 'onclick': 'alert(1)', '^onclick': ['alert(1)'], 'avatar': { src: 'a.png', onerror: 'alert(1)' } } as any }, slots: { default: () => 'b' } })
    const button = wrapper.find('button[aria-label]')

    expect(button.classes()).toContain('bg-primary')
    expect(button.text()).toBe('Copy')
    expect(button.attributes('disabled')).toBeDefined()
    expect(button.attributes('onclick')).toBeUndefined()
    expect(wrapper.html()).not.toMatch(/1337|a\.png/)
  })

  it('renders with a `null` copy', async () => {
    const wrapper = await mountSuspended(Pre, { props: { copy: null as any }, slots: { default: () => 'b' } })
    expect(wrapper.find('pre').text()).toBe('b')
  })
})

// `avatar` is spread on the avatar, and the keys it doesn't know end up as attributes on the image
describe('Badge `avatar` from markdown', () => {
  it('only passes the props of the avatar', async () => {
    const wrapper = await mountSuspended(Badge, { attrs: { color: 'neutral', avatar: { 'src': 'a.png', 'alt': 'A', 'onerror': 'alert(1)', '^onerror': ['alert(1)'], 'innerHTML': '<b>1337</b>', 'chip': { onclick: 'alert(1)' } } }, slots: { default: () => 'b' } })
    const img = wrapper.find('img[src="a.png"]')

    expect(img.attributes('alt')).toBe('A')
    expect(wrapper.classes()).toContain('ring-accented')
    expect(wrapper.text()).toBe('b')
    expect(wrapper.html()).not.toMatch(/1337|\son\w+=/i)
  })

  it.each([['an array', [{ onerror: 'alert(1)' }]], ['a string', 'a.png']])('ignores %s', async (_, avatar) => {
    const wrapper = await mountSuspended(Badge, { attrs: { avatar }, slots: { default: () => 'b' } })
    expect(wrapper.html()).not.toMatch(/<img|\son\w+=/i)
    expect(wrapper.text()).toBe('b')
  })
})
