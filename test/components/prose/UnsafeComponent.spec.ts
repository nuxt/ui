import { describe, it, expect, vi } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { useAppConfig } from '#imports'
import Button from '../../../src/runtime/components/Button.vue'
import Card from '../../../src/runtime/components/Card.vue'
import ChatReasoning from '../../../src/runtime/components/ChatReasoning.vue'
import ChatTool from '../../../src/runtime/components/ChatTool.vue'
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
import * as proseComponents from '../../../src/runtime/components/prose'
import { isUnsafeLink, omitUnsafeKeys } from '../../../src/runtime/utils'

// What a bound prop like `:as='{"template":"..."}'` in markdown is parsed into
const payload = () => ({ template: '<b>{{ 7 * 191 }}</b>' })
// A forged VNode renders its `props` as is, `innerHTML` included
const vnode = () => ({ __v_isVNode: true, type: 'i', props: { innerHTML: '1337' }, shapeFlag: 1, children: null })

describe('unsafe components from markdown', () => {
  it.each([
    ['Field `as`', Field, { props: { as: payload() } }],
    ['Icon `name`', Icon, { props: { name: payload() } }],
    ['Callout `icon`', Callout, { props: { icon: payload() } }],
    ['A `as` fallthrough', A, { attrs: { as: payload() } }],
    ['CodeGroup `as` fallthrough', CodeGroup, { attrs: { as: payload() } }],
    ['ChatTool `as` fallthrough', ChatTool, { props: { text: 'Tool' }, attrs: { as: payload() } }],
    ['ChatReasoning `as` fallthrough', ChatReasoning, { props: { text: 'Thinking' }, attrs: { as: payload() } }],
    ['Select `as` fallthrough', Select, { props: { items: ['a'] }, attrs: { as: payload() } }],
    ['SelectMenu `as` fallthrough', SelectMenu, { props: { items: ['a'] }, attrs: { as: payload() } }],
    ['Field forged VNode `as`', Field, { props: { as: vnode() } }],
    ['Icon forged VNode `name`', Icon, { props: { name: vnode() } }],
    ['Icon element-like `template`', Icon, { props: { name: { template: { nodeType: 1, innerHTML: '<b>{{ 7 * 191 }}</b>' } } } }],
    ['Popover `content.as`', Popover, { props: { open: true, portal: false, content: { as: payload() } }, slots: { content: () => 'Content' } }],
    ['CodeTree `items` component', CodeTree, { props: { defaultValue: 'a.txt', items: [{ label: 'a.txt', component: payload() }] } }],
    ['CodeTree `items` forged VNode', CodeTree, { props: { defaultValue: 'a.txt', items: [{ label: 'a.txt', component: vnode() }] } }],
    ['Accordion `items` fallthrough', ProseAccordion, { attrs: { items: [{ label: 'a', component: payload() }] }, slots: { default: () => h(ProseAccordionItem, { label: 'b' }, () => 'c') } }],
    ['Tabs `items` fallthrough', ProseTabs, { attrs: { items: [{ label: 'a', component: payload() }] }, slots: { default: () => h(ProseTabsItem, { label: 'b' }, () => 'c') } }]
  ])('does not render a template from %s', async (_, component: any, options) => {
    const wrapper = await mountSuspended(component, options)
    expect(wrapper.html()).not.toContain('1337')
  })

  it.each([
    ['Field `as`', Field, { props: { as: 'script' } }],
    ['Badge `as` fallthrough', Badge, { attrs: { as: 'iframe' } }],
    ['Select `as` fallthrough', Select, { props: { items: ['a'] }, attrs: { as: 'script' } }],
    ['Field `as` with attributes', Field, { props: { as: 'img src=x onerror=alert(1)' } }],
    ['Badge `as` fallthrough with attributes', Badge, { attrs: { as: 'img src=x onerror=alert(1)' } }],
    ['CodeTree `items` component string', CodeTree, { props: { defaultValue: 'a.txt', items: [{ label: 'a.txt', component: 'img src=x onerror=alert(1)' }] } }],
    ['Tabs `items` fallthrough component string', ProseTabs, { attrs: { items: [{ label: 'a', component: 'img src=x onerror=alert(1)' }] }, slots: { default: () => h(ProseTabsItem, { label: 'b' }, () => 'c') } }]
  ])('does not render a script or iframe from %s', async (_, component: any, options) => {
    const wrapper = await mountSuspended(component, options)
    expect(wrapper.html()).not.toMatch(/<(script|iframe)|onerror/)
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
    expect(wrapper.find('[data-slot="list"]').classes()).toContain('rounded-lg')
    expect(wrapper.text()).toContain('c')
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

// What a bound attribute like `:avatar='{"src":"a.png","onerror":"..."}'` is parsed into.
// MDC and Comark check the attribute names, not the keys of the object.
describe('unsafe attributes from markdown', () => {
  // Rendered markup, an inline handler or a script link
  const unsafe = /<b>1337|\son\w+=|href="\s*javascript:/i
  const deep = (depth: number): any => depth === 0 ? { innerHTML: '<b>1337</b>' } : { a: deep(depth - 1) }
  const slots = { default: () => 'b' }

  it.each([
    ['Badge `avatar`', Badge, { attrs: { avatar: { src: 'a.png', onerror: 'alert(1)', innerHTML: '<b>1337</b>' } }, slots }, 'img[src="a.png"]'],
    ['Badge nested `avatar.chip`', Badge, { attrs: { avatar: { src: 'a.png', chip: { onclick: 'alert(1)' } } }, slots }, 'img[src="a.png"]'],
    ['Badge prefixed keys', Badge, { attrs: { avatar: { 'src': 'a.png', '^onerror': 'alert(1)', '.innerHTML': '<b>1337</b>' } }, slots }, 'img[src="a.png"]'],
    ['Badge handler in an array', Badge, { attrs: { avatar: { 'src': 'a.png', '^onerror': ['alert(1)'] } }, slots }, 'img[src="a.png"]'],
    ['Badge deeply nested `avatar`', Badge, { attrs: { avatar: { src: 'a.png', ...deep(10) } }, slots }, 'img[src="a.png"]'],
    ['Pre `copy`', Pre, { props: { copy: { to: 'javascript:void(0)', innerHTML: '<b>1337</b>', onclick: 'alert(1)', color: 'primary' } }, slots }, 'button[aria-label]'],
    ['Pre `copy` handler in an array', Pre, { props: { copy: { '^onclick': ['alert(1)'] } }, slots }, 'button[aria-label]'],
    ['Pre `null` copy', Pre, { props: { copy: null }, slots }, 'pre'],
    ['A `to`', A, { props: { href: '/docs' }, attrs: { to: 'javascript:void(0)' }, slots }, 'a[href="/docs"]'],
    ['A `href`', A, { props: { href: 'javascript:void(0)' }, slots }, undefined],
    ['A `href` in an array', A, { props: { href: ['javascript:void(0)'] }, attrs: { external: true }, slots }, undefined],
    ['A uppercase `HREF`', A, { props: { href: '/docs' }, attrs: { HREF: 'javascript:void(0)' }, slots }, 'a[href="/docs"]'],
    ['Card `to`', ProseCard, { props: { to: 'javascript:void(0)' }, slots }, undefined],
    ['Card `to` in an array', ProseCard, { props: { to: ['javascript:void(0)'] }, attrs: { external: true }, slots }, undefined],
    ['Callout `to`', Callout, { props: { to: 'javascript:void(0)' }, slots }, undefined],
    ['Callout `to` in an array', Callout, { props: { to: ['javascript:void(0)'] }, attrs: { external: true }, slots }, undefined]
  ])('does not render script from %s', async (_, component: any, options: any, kept) => {
    const wrapper = await mountSuspended(component, options)

    expect(wrapper.text()).toContain('b')
    expect(wrapper.html()).not.toMatch(unsafe)
    expect(wrapper.find('a[href^="javascript" i]').exists()).toBe(false)
    if (kept) expect(wrapper.find(kept).exists()).toBe(true)
  })

  it.each(Object.entries(proseComponents))('drops unsafe keys from %s attributes', async (_, component: any) => {
    const wrapper = await mountSuspended(component, {
      props: { src: '/b.svg', alt: 'b', name: 'b', label: 'b', filename: 'b.ts' },
      attrs: { 'innerHTML': '<b>1337</b>', 'onclick': 'alert(1)', 'avatar': { src: 'a.png', onerror: 'alert(1)' }, 'data-kept': 'yes' },
      slots: { default: () => [h('p', { label: 'b' }, 'b')] }
    })

    expect(wrapper.html()).not.toMatch(unsafe)
  })

  it('keeps a safe `to`', async () => {
    const wrapper = await mountSuspended(Callout, { props: { to: '/docs' }, slots })
    expect(wrapper.find('a').attributes('href')).toBe('/docs')
  })

  it('only rejects links that run script', () => {
    expect(['javascript:alert(1)', ' java\nscript:alert(1)', 'VBScript:x', 'data:text/html,<b>', ['javascript:alert(1)']].map(isUnsafeLink)).toEqual([true, true, true, true, true])
    expect(['/docs', 'https://nuxt.com', 'mailto:a@b.c', 'data:text/csv;base64,YSxi', { name: 'docs' }, undefined].map(isUnsafeLink)).toEqual([false, false, false, false, false, false])
  })

  it('keeps the identity of what it has nothing to drop from', () => {
    const avatar = { src: 'a.png', chip: { color: 'primary' } }
    const attrs = { avatar, 'data-kept': 'yes' }
    // A prop named `template` is not a template to compile
    const component = { props: { template: { type: String } }, setup: () => () => null }

    expect(omitUnsafeKeys(attrs)).toBe(attrs)
    expect(omitUnsafeKeys({ avatar, onclick: 'alert(1)' }).avatar).toBe(avatar)
    expect(omitUnsafeKeys({ icon: component }).icon).toBe(component)
  })

  it('drops what is nested too deep to check', () => {
    const nest = (depth: number, value: unknown): any => depth === 0 ? value : { a: nest(depth - 1, value) }
    const safe = { avatar: nest(4, { color: 'primary' }) }

    expect(omitUnsafeKeys(safe)).toBe(safe)
    expect(JSON.stringify(omitUnsafeKeys({ avatar: nest(4, { innerHTML: '<b>1337</b>' }) }))).not.toContain('1337')
    expect(JSON.stringify(omitUnsafeKeys({ avatar: nest(12, { innerHTML: '<b>1337</b>' }) }))).not.toContain('1337')
    expect(JSON.stringify(omitUnsafeKeys({ avatar: nest(12, { color: 'primary' }) }))).not.toContain('primary')
  })

  it('does not overflow on an endless `extends` chain', () => {
    let component: Record<string, unknown> = {}
    for (let i = 0; i < 100000; i++) component = { extends: component }

    expect(omitUnsafeKeys({ icon: component })).toEqual({})
  })

  it('keeps listeners and the other attributes', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(A, { props: { href: '#' }, attrs: { onClick, 'data-kept': 'yes' }, slots })
    await wrapper.find('a').trigger('click')

    expect(onClick).toHaveBeenCalledOnce()
    expect(wrapper.find('a').attributes('data-kept')).toBe('yes')
    expect(omitUnsafeKeys({ onClick: [onClick, onClick] }).onClick).toHaveLength(2)
  })
})
