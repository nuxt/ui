import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import A from '../../../src/runtime/components/prose/A.vue'
import Callout from '../../../src/runtime/components/prose/Callout.vue'
import Card from '../../../src/runtime/components/prose/Card.vue'
import Pre from '../../../src/runtime/components/prose/Pre.vue'
import { isUnsafeLink } from '../../../src/runtime/utils'

const links = ['javascript:void(0)', ' JavaScript:void(0)', 'java\tscript:void(0)', 'vbscript:x', 'data:text/html,x']

describe('unsafe links from markdown', () => {
  it.each(links)('rejects `%s`', (link) => {
    expect(isUnsafeLink(link)).toBe(true)
  })

  it.each(['/docs', 'https://nuxt.com', '#install', 'mailto:a@b.c', { path: '/docs' }, undefined])('accepts %s', (link) => {
    expect(isUnsafeLink(link)).toBe(false)
  })

  it.each([
    ['A `href`', A, { props: { href: links[0] } }],
    ['A `to` fallthrough', A, { props: { href: '/docs' }, attrs: { to: links[0] } }],
    ['Card `to`', Card, { props: { title: 'a', to: links[0] } }],
    ['Callout `to`', Callout, { props: { to: links[0] } }],
    ['Pre `copy.to`', Pre, { props: { copy: { to: links[0] } as any } }],
    ['Pre `copy.href`', Pre, { props: { copy: { href: links[0] } as any } }]
  ])('does not render it from %s', async (_, component: any, options) => {
    const wrapper = await mountSuspended(component, { ...options, slots: { default: () => 'b' } })
    expect(wrapper.html()).not.toMatch(/javascript:/i)
  })

  it('keeps only the style of the copy button', async () => {
    const wrapper = await mountSuspended(Pre, { props: { copy: { color: 'primary', innerHTML: '<b>1337</b>' } as any }, slots: { default: () => 'b' } })
    expect(wrapper.html()).not.toContain('1337')
    expect(wrapper.find('button').exists()).toBe(true)
  })

  it('keeps the copy icon when `copy` sets other options', async () => {
    const wrapper = await mountSuspended(Pre, { props: { copy: { color: 'primary' } }, slots: { default: () => 'b' } })
    expect(wrapper.find('button [data-slot="button-leading-icon"]').exists()).toBe(true)
  })

  it('keeps a safe link', async () => {
    const wrapper = await mountSuspended(Card, { props: { title: 'a', to: '/docs' } })
    expect(wrapper.find('a').attributes('href')).toBe('/docs')
  })

  it('keeps a safe `to` on ProseA', async () => {
    const wrapper = await mountSuspended(A, { attrs: { to: '/docs' }, slots: { default: () => 'b' } })
    expect(wrapper.find('a').attributes('href')).toBe('/docs')
  })
})
