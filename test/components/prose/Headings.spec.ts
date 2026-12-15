import { describe, it, expect } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import H1 from '../../../src/runtime/components/prose/H1.vue'
import H2 from '../../../src/runtime/components/prose/H2.vue'
import H3 from '../../../src/runtime/components/prose/H3.vue'
import H4 from '../../../src/runtime/components/prose/H4.vue'

// The config `@nuxtjs/mdc` and `@nuxt/content` write, which the headings no longer read
mockNuxtImport('useRuntimeConfig', original => () => {
  const config = original()
  return { ...config, public: { ...config.public, mdc: { headings: { anchorLinks: true } } } }
})

describe.each([['H1', H1], ['H2', H2], ['H3', H3], ['H4', H4]])('%s', (_, Heading) => {
  it('ignores `mdc.headings.anchorLinks`', async () => {
    const wrapper = await mountSuspended(Heading as any, { props: { id: 'section' }, slots: { default: () => 'Section' } })

    expect(wrapper.find('a').exists()).toBe(false)
  })

  it('links to itself with `anchor`', async () => {
    const wrapper = await mountSuspended(Heading as any, { props: { id: 'section', anchor: true }, slots: { default: () => 'Section' } })

    expect(wrapper.find('a').attributes('href')).toBe('#section')
  })
})
