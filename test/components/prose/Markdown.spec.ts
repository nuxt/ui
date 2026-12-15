import { describe, it, expect, vi } from 'vitest'
import { defineComponent, h } from 'vue'
import { kebabCase } from 'scule'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { parseMarkdown as parseComark } from '@comark/vue/parse'
import { MarkdownDocument } from '@comark/vue'
import { parseMarkdown as parseMDC } from '@nuxtjs/mdc/runtime'
import MDCRenderer from '@nuxtjs/mdc/runtime/components/MDCRenderer.vue'
import * as proseComponents from '../../../src/runtime/components/prose'
import { omitUnsafeKeys } from '../../../src/runtime/utils'

// `ProseBadge` answers to `:badge` in both renderers, like the module registers it
const components: Record<string, any> = Object.fromEntries(Object.entries(proseComponents).flatMap(([name, component]) => [[name, component], [kebabCase(name.replace(/^Prose/, ''))!, component]]))

const renderers = {
  async MDC(markdown: string) {
    const { body, data } = await parseMDC(markdown)
    return mountSuspended(defineComponent({ render: () => h(MDCRenderer, { body, data, components }) }))
  },
  async Comark(markdown: string) {
    const value = await parseComark(markdown)
    return mountSuspended(defineComponent({ render: () => h(MarkdownDocument, { value, components }) }))
  }
}

// Rendered markup, a handler or a script link, not the payload left as text by a renderer that ignores it
const unsafe = /<b>1337|\bonclick=|\bonerror=|href="\s*javascript:/i

describe.each(Object.entries(renderers))('markdown through %s', (_, render) => {
  it.each([
    ['Badge `avatar`', `:badge[b]{:avatar='{"src":"a.png","onerror":"alert(1)","innerHTML":"<b>1337</b>"}'}`],
    ['Badge nested `avatar.chip`', `:badge[b]{:avatar='{"src":"a.png","chip":{"onclick":"alert(1)"}}'}`],
    ['Pre `copy`', `::pre{:copy='{"to":"javascript:void(0)","innerHTML":"<b>1337</b>","onclick":"alert(1)","color":"primary"}'}\nb\n::`],
    ['A `to`', '[b](/docs){to="javascript:void(0)"}'],
    ['A `href`', '[b](javascript:void(0))'],
    ['A uppercase `HREF`', '[b](/docs){HREF="javascript:void(0)"}'],
    ['Badge prefixed keys', `:badge[b]{:avatar='{"src":"a.png","^onerror":"alert(1)",".innerHTML":"<b>1337</b>"}'}`],
    ['Badge deeply nested `avatar`', `:badge[b]{:avatar='{"src":"a.png","a":{"a":{"a":{"a":{"a":{"a":{"a":{"a":{"a":{"innerHTML":"<b>1337</b>"}}}}}}}}}}'}`],
    ['Pre `null` copy', `::pre{:copy='null'}\nb\n::`],
    ['Card `to`', '::card{title="b" to="javascript:void(0)"}\n::'],
    ['Card bound `to`', `::card{title="b" :to='"javascript:void(0)"'}\n::`],
    ['Callout `to`', '::callout{to="javascript:void(0)"}\nb\n::'],
    ['Callout bound `to`', `::callout{:to='"javascript:void(0)"'}\nb\n::`]
  ])('does not render script from %s', async (_, markdown) => {
    const wrapper = await render(markdown)
    const html = wrapper.html()

    expect(html).toContain('b')
    expect(html).not.toMatch(unsafe)
  })

  it('keeps the safe keys of a bound object', async () => {
    const wrapper = await render(`:badge[b]{:avatar='{"src":"a.png","onerror":"alert(1)"}'}`)
    expect(wrapper.find('img').attributes('src')).toBe('a.png')
  })

  it('keeps a safe `to`', async () => {
    const wrapper = await render('::callout{to="/docs"}\nb\n::')
    expect(wrapper.find('a').attributes('href')).toBe('/docs')
  })
})

describe.each(Object.entries(proseComponents))('%s', (_, component: any) => {
  it('drops unsafe keys from its attributes', async () => {
    const wrapper = await mountSuspended(component, {
      props: { src: '/b.svg', alt: 'b', name: 'b', label: 'b', filename: 'b.ts' },
      attrs: { 'innerHTML': '<b>1337</b>', 'onclick': 'alert(1)', 'avatar': { src: 'a.png', onerror: 'alert(1)' }, 'data-kept': 'yes' },
      slots: { default: () => [h('p', { label: 'b' }, 'b')] }
    })

    expect(wrapper.html()).not.toMatch(unsafe)
  })
})

it('keeps the identity of an object it has nothing to drop', () => {
  const avatar = { src: 'a.png', chip: { color: 'primary' } }
  const attrs = { avatar, 'data-kept': 'yes' }

  expect(omitUnsafeKeys(attrs)).toBe(attrs)
  expect(omitUnsafeKeys({ avatar, onclick: 'alert(1)' }).avatar).toBe(avatar)
})

it('keeps listeners and the attributes it binds', async () => {
  const onClick = vi.fn()
  const wrapper = await mountSuspended(proseComponents.ProseA, { props: { href: '#' }, attrs: { onClick, 'data-kept': 'yes', 'avatar': { src: 'a.png' } }, slots: { default: () => 'a' } })
  await wrapper.find('a').trigger('click')

  expect(onClick).toHaveBeenCalledOnce()
  expect(wrapper.find('a').attributes('data-kept')).toBe('yes')
})
