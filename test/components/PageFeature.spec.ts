import { ref } from 'vue'
import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import PageFeature from '../../src/runtime/components/PageFeature.vue'
import theme from '#build/ui/page-feature'
import fr from '../../src/runtime/locale/fr'

describe('PageFeature', () => {
  // First in the file and unmounted after: `useLocale` is shared on the client
  it('names the link from the locale without a title', async () => {
    const wrapper = await mountSuspended(PageFeature, {
      props: { to: '/docs', description: 'Description' },
      global: { provide: { [Symbol.for('nuxt-ui.locale-context')]: ref(fr) } }
    })

    expect(wrapper.find('a').attributes('aria-label')).toBe('Lien de la fonctionnalité')

    wrapper.unmount()
  })

  const orientations = Object.keys(theme.variants.orientation) as any

  const props = {
    title: 'Title',
    description: 'Description',
    icon: 'i-lucide-house'
  }

  renderEach(PageFeature, [
    // Props
    ['with as', { props: { as: 'section' } }],
    ['with as object', { props: { title: 'Title', as: { root: 'section', title: 'h3' } } }],
    ['with icon', { props: { icon: 'i-lucide-house' } }],
    ['with title', { props: { title: 'Title' } }],
    ['with description', { props: { description: 'Description' } }],
    ['with to', { props: { to: 'https://github.com/benjamincanac' } }],
    ...orientations.map((orientation: string) => [`with orientation ${orientation}`, { props: { ...props, orientation } }]),
    ['with class', { props: { ...props, class: 'rounded-xl' } }],
    ['with ui', { props: { ...props, ui: { title: 'font-bold' } } }],
    // Slots
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with default slot', { props, slots: { default: () => 'Default slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(PageFeature, {
      props: {
        title: 'Title',
        description: 'Description',
        icon: 'i-lucide-star',
        to: 'https://github.com/benjamincanac'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('forwards attrs to root when `to` prop is absent', async () => {
    const wrapper = await mountSuspended(PageFeature, {
      props: { title: 'Title' },
      attrs: { 'aria-label': 'test-label', 'data-testid': 'test-id' }
    })
    expect(wrapper.attributes('aria-label')).toBe('test-label')
    expect(wrapper.attributes('data-testid')).toBe('test-id')
  })

  it('forwards attrs to link when `to` prop is set', async () => {
    const wrapper = await mountSuspended(PageFeature, {
      props: { title: 'Title', to: 'https://github.com/benjamincanac' },
      attrs: { 'aria-label': 'test-label' }
    })
    expect(wrapper.attributes('aria-label')).toBeUndefined()
    expect(wrapper.find('a').attributes('aria-label')).toBe('test-label')
  })

  it('renders a button over the feature when `onClick` is set without `to`', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(PageFeature, {
      props: { title: 'Title', description: 'Description', onClick },
      attrs: { 'aria-describedby': 'hint' }
    })

    const buttons = wrapper.findAll('button[type="button"]')
    expect(buttons.length).toBeGreaterThan(0)
    expect(buttons[0]!.attributes('aria-label')).toBe('Title')
    expect(buttons[0]!.attributes('aria-describedby')).toBe('hint')
    expect(wrapper.attributes('aria-describedby')).toBeUndefined()

    await buttons[0]!.trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
