import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import Separator from '../../src/runtime/components/Separator.vue'
import theme from '#build/ui/separator'

describe('Separator', () => {
  const types = Object.keys(theme.variants.type) as any
  const sizes = Object.keys(theme.variants.size) as any

  const root = (wrapper: { find: (selector: string) => any }) => wrapper.find('[data-slot="separator"]')

  renderEach(Separator, [
    // Props
    ['with label', { props: { label: '+1' } }],
    ['with icon', { props: { icon: 'i-lucide-image' } }],
    ['with position start', { props: { position: 'start', icon: 'i-lucide-image' } }],
    ['with position end', { props: { position: 'end', icon: 'i-lucide-image' } }],
    ['with avatar', { props: { avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with orientation vertical', { props: { orientation: 'vertical' } }],
    ['with decorative', { props: { decorative: true } }],
    ...types.map((type: string) => [`with type ${type}`, { props: { type } }]),
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ['with color primary', { props: { color: 'primary' } }],
    ['with as', { props: { as: 'span' } }],
    ['with class', { props: { class: 'flex-row-reverse' } }],
    ['with ui', { props: { ui: { label: 'text-lg' } } }]
  ])

  it('is announced with its orientation', async () => {
    const wrapper = await mountSuspended(Separator, { props: { orientation: 'vertical' } })

    expect(root(wrapper).attributes('role')).toBe('separator')
    expect(root(wrapper).attributes('aria-orientation')).toBe('vertical')
    expect(root(wrapper).attributes('data-orientation')).toBe('vertical')
  })

  it('is skipped by screen readers when decorative, and keeps its orientation for styling', async () => {
    const wrapper = await mountSuspended(Separator, { props: { decorative: true, label: 'or' } })

    expect(root(wrapper).attributes('role')).toBe('none')
    expect(root(wrapper).attributes('aria-orientation')).toBeUndefined()
    expect(root(wrapper).attributes('data-orientation')).toBe('horizontal')
  })

  it('renders as another element and keeps its role', async () => {
    const wrapper = await mountSuspended(Separator, { props: { as: 'li' } })

    expect(root(wrapper).element.tagName).toBe('LI')
    expect(root(wrapper).attributes('role')).toBe('separator')
  })

  it('keeps the attributes of the caller on the root', async () => {
    const wrapper = await mountSuspended(Separator, { attrs: { 'id': 'divider', 'data-agent-hidden': '' } })

    expect(root(wrapper).attributes('id')).toBe('divider')
    expect(root(wrapper).attributes('data-agent-hidden')).toBe('')
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Separator, {
      props: {
        label: '+1',
        icon: 'i-lucide-image'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
