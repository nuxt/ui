import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import PageSurround from '../../../src/runtime/components/content/PageSurround.vue'
import UIcon from '../../../src/runtime/components/Icon.vue'
import { renderEach } from '../../component-render'

describe('PageSurround', () => {
  const surround = [{
    path: '/getting-started',
    title: 'Introduction',
    description: 'Nuxt UI harnesses the combined strengths of Reka UI, Tailwind CSS, and Tailwind Variants to offer developers an unparalleled set of tools for creating sophisticated, accessible, and highly performant user interfaces.'
  }, {
    path: '/getting-started/theme',
    title: 'Theme',
    description: 'Learn how to customize Nuxt UI components using Tailwind CSS, CSS variables and the Tailwind Variants API for powerful and flexible theming.'
  }]

  const props = { surround }

  renderEach(PageSurround, [
    // Props
    ['with surround', { props }],
    ['with prevIcon', { props: { ...props, prevIcon: 'i-lucide-chevron-left' } }],
    ['with nextIcon', { props: { ...props, nextIcon: 'i-lucide-chevron-right' } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'gap-12' } }],
    ['with ui', { props: { ...props, ui: { linkTitle: 'text-xl' } } }],
    // Slots
    ['with link slot', { props, slots: { link: () => 'Link slot' } }],
    ['with link-leading slot', { props, slots: { 'link-leading': () => 'Link leading slot' } }],
    ['with link-title slot', { props, slots: { 'link-title': () => 'Link title slot' } }]
  ])

  it('mirrors its LTR arrows in right-to-left text, not the icon of a link', async () => {
    const wrapper = await mountSuspended(PageSurround, { props: { surround: [surround[0]!, { ...surround[1]!, icon: 'i-lucide-book' }] } })
    const [prev, next] = wrapper.findAllComponents(UIcon).filter(icon => icon.attributes('data-slot') === 'page-surround-link-leading-icon')

    expect(prev!.props('name')).toBe('i-lucide-arrow-left')
    expect(prev!.attributes('data-mirror')).toBe('')
    expect(prev!.classes()).toContain('rtl:data-mirror:-scale-x-100')
    expect(next!.props('name')).toBe('i-lucide-book')
    expect(next!.attributes('data-mirror')).toBeUndefined()
  })
})
