import { describe, it, expect, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { kebabCase } from 'scule'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { parseMarkdown as parseComark } from '@comark/vue/parse'
import { MarkdownDocument } from '@comark/vue'
import * as proseComponents from '../../../src/runtime/components/prose'
import Badge from '../../../src/runtime/components/Badge.vue'
import Icon from '../../../src/runtime/components/Icon.vue'
import Kbd from '../../../src/runtime/components/Kbd.vue'

// `ProseTabs` answers to `::tabs`, like the renderers resolve it
const components: Record<string, any> = Object.fromEntries(Object.entries(proseComponents).flatMap(([name, component]) => [[name, component], [kebabCase(name.replace(/^Prose/, ''))!, component]]))

const renderers = {
  async Comark(markdown: string) {
    const value = await parseComark(markdown)
    return mountSuspended(defineComponent({ render: () => h(MarkdownDocument, { value, components }) }))
  }
}

// A template object, a forged VNode and a plain string, each where markdown can bind a component
const payloads = {
  'template object': '{"template":"<b>{{ 7 * 191 }}</b>"}',
  'forged VNode': '{"__v_isVNode":true,"type":"i","props":{"innerHTML":"1337"},"shapeFlag":1,"children":null}',
  'plain string component': '"img src=x onerror=alert(1)"'
}

// A string component renders as an element, `<img src=x onerror=…>`
const unsafe = /1337|<(script|iframe|img)\b/

const documents = (payload: string) => ({
  'Tabs `items`': `::tabs{:items='[{"label":"a","component":${payload}}]'}\n:::tabs-item{label="b"}\nc\n:::\n::`,
  'Accordion `items`': `::accordion{:items='[{"label":"a","component":${payload}}]'}\n:::accordion-item{label="b"}\nc\n:::\n::`,
  'CodeGroup `items`': `::code-group{:items='[{"label":"a","component":${payload}}]'}\n\`\`\`ts [b.ts]\nc\n\`\`\`\n::`,
  'CodeTree `items`': `::code-tree{default-value="b.ts" :items='[{"label":"a.ts","component":${payload}}]'}\n\`\`\`ts [b.ts]\nc\n\`\`\`\n::`,
  'Field `as`': `::field{name="b" :as='${payload}'}\nc\n::`,
  'FieldGroup `as`': `::field-group{:as='${payload}'}\n:::field{name="b"}\nc\n:::\n::`,
  'Badge `avatar`': `:badge[b]{:avatar='{"text":"a","as":${payload}}'}`,
  'Callout `items`': `::callout{:items='[{"component":${payload}}]'}\nb\n::`
})

describe.each(Object.entries(renderers))('markdown through %s', (_, render) => {
  describe.each(Object.entries(payloads))('with a %s', (_, payload) => {
    it.each(Object.entries(documents(payload)))('does not render it from %s', async (_, markdown) => {
      const wrapper = await render(markdown)
      const html = wrapper.html()

      expect(html).toContain('b')
      expect(html).not.toMatch(unsafe)
      expect(html).not.toContain('a.png')
    })
  })

  it.each([
    ['A `to`', '[b](/docs){to="javascript:void(0)"}'],
    ['Card `to`', '::card{title="b" to="javascript:void(0)"}\n::'],
    ['Callout `to`', '::callout{to="javascript:void(0)"}\nb\n::'],
    ['Pre `copy`', `::pre{:copy='{"to":"javascript:void(0)","innerHTML":"<b>1337</b>"}'}\nb\n::`]
  ])('does not render a script link from %s', async (_, markdown) => {
    const wrapper = await render(markdown)
    expect(wrapper.html()).toContain('b')
    expect(wrapper.html()).not.toMatch(/javascript:|1337/)
  })

  it('keeps the open items of an accordion', async () => {
    const wrapper = await render(`::accordion\n---\ndefaultValue:\n  - '1'\n---\n:::accordion-item{label="a"}\nb\n:::\n:::accordion-item{label="c"}\nd\n:::\n::`)
    expect(wrapper.findAll('[data-slot="accordion-item"]').map(item => item.attributes('data-state'))).toEqual(['closed', 'open'])
  })

  it('keeps the items built from the slot over a string `items`', async () => {
    const wrapper = await render(`::tabs{items="x"}\n:::tabs-item{label="b"}\nc\n:::\n::`)
    expect(wrapper.text()).toContain('c')
  })

  it('keeps string attributes', async () => {
    const wrapper = await render(`::tabs{variant="pill"}\n:::tabs-item{label="b"}\nc\n:::\n::`)
    expect(wrapper.find('[data-slot="tabs-list"]').classes()).toContain('rounded-lg')
  })
})

// `ProseBadge`, `ProseIcon` and `ProseKbd` are the components themselves, covered above
const wrappers = Object.entries(proseComponents).filter(([name]) => !['ProseBadge', 'ProseIcon', 'ProseKbd'].includes(name))

describe.each(wrappers)('%s', (_, component: any) => {
  it('drops object and array attributes', async () => {
    const wrapper = await mountSuspended(component, {
      props: { src: '/b.svg', alt: 'b', name: 'b', label: 'b', filename: 'b.ts' },
      attrs: { 'data-probe': { a: 1 }, 'avatar': { src: 'a.png' }, 'items': [{ label: 'a', component: 'img src=x onerror=alert(1)' }], 'data-kept': 'yes' },
      slots: { default: () => [h('p', { label: 'b' }, 'b')] }
    })
    const html = wrapper.html()

    expect(html).not.toMatch(/data-probe|a\.png|\[object Object\]|<img src="?x/)
  })
})

// Markdown binds objects as attributes, a badge `avatar` would reach the avatar's element
// `:badge`, `:kbd` and `:icon` render these components as they are, with the objects markdown binds
describe('components markdown renders', () => {
  const markup = '<b>1337</b>'

  it.each([
    ['image', { src: 'a.png', as: { img: 'span' }, innerHTML: markup }],
    ['fallback', { text: 'a', innerHTML: markup }],
    ['image chip', { src: 'a.png', as: { img: 'span' }, chip: { innerHTML: markup } }],
    ['fallback chip', { text: 'a', chip: { textContent: markup, outerHTML: markup } }]
  ])('Badge drops the markup of an `avatar` in its %s', async (_, avatar) => {
    const html = (await mountSuspended(Badge, { props: { label: 'b', avatar } as any })).html()

    expect(html).toContain('b')
    expect(html).not.toContain('1337')
  })

  it.each(Object.entries(payloads))('Kbd does not render an `as` with a %s', async (_, payload) => {
    const html = (await mountSuspended(Kbd, { props: { value: 'b', as: JSON.parse(payload) } as any })).html()

    expect(html).toContain('b')
    expect(html).not.toMatch(unsafe)
  })

  it.each(Object.entries(payloads))('Icon does not render a `name` with a %s', async (_, payload) => {
    const html = (await mountSuspended(Icon, { props: { name: JSON.parse(payload) } as any })).html()

    expect(html).not.toMatch(unsafe)
  })
})

it('keeps listeners Vue merges into an array', async () => {
  const own = vi.fn()
  const inherited = vi.fn()
  const Wrapper = defineComponent({ render: () => h(proseComponents.ProseA, { href: '#', onClick: own }, () => 'a') })
  const wrapper = await mountSuspended(Wrapper, { attrs: { onClick: inherited } })
  await wrapper.find('a').trigger('click')

  expect(own).toHaveBeenCalledOnce()
  expect(inherited).toHaveBeenCalledOnce()
})
