import { ref } from 'vue'
import { describe, it, expect, vi, afterEach } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import PageCard from '../../src/runtime/components/PageCard.vue'
import theme from '#build/ui/page-card'
import { requestIdleCallback } from '../../src/runtime/utils/prefetch'
import fr from '../../src/runtime/locale/fr'

describe('PageCard', () => {
  // First in the file and unmounted after: `useLocale` is shared on the client
  it('names the link from the locale without a title', async () => {
    const wrapper = await mountSuspended(PageCard, {
      props: { to: '/docs', description: 'Description' },
      global: { provide: { [Symbol.for('nuxt-ui.locale-context')]: ref(fr) } }
    })

    expect(wrapper.find('a').attributes('aria-label')).toBe('Lien de la carte')

    wrapper.unmount()
  })

  const variants = Object.keys(theme.variants.variant) as any
  const orientations = Object.keys(theme.variants.orientation) as any
  const highlightColors = Object.keys(theme.variants.highlightColor) as any
  const spotlightColors = Object.keys(theme.variants.spotlightColor) as any

  const props = {
    title: 'Title',
    description: 'Description',
    icon: 'i-lucide-house'
  }

  renderEach(PageCard, [
    // Props
    ['with as', { props: { as: 'section' } }],
    ['with as object', { props: { title: 'Title', as: { root: 'section', title: 'h3' } } }],
    ['with icon', { props: { icon: 'i-lucide-house' } }],
    ['with title', { props: { title: 'Title' } }],
    ['with description', { props: { description: 'Description' } }],
    ['with to', { props: { to: 'https://github.com/benjamincanac' } }],
    ...variants.map((variant: string) => [`with variant ${variant}`, { props: { ...props, variant } }]),
    ...variants.map((variant: string) => [`with variant ${variant} to`, { props: { ...props, variant, to: 'https://github.com/benjamincanac' } }]),
    ...variants.map((variant: string) => [`with variant ${variant} highlight`, { props: { ...props, variant, highlight: true } }]),
    ...orientations.map((orientation: string) => [`with orientation ${orientation}`, { props: { ...props, orientation } }]),
    ...orientations.map((orientation: string) => [`with orientation ${orientation} reverse`, { props: { ...props, orientation, reverse: true } }]),
    ['with highlight', { props: { ...props, highlight: true } }],
    ...highlightColors.map((highlightColor: string) => [`with highlight color ${highlightColor}`, { props: { ...props, highlight: true, highlightColor } }]),
    ['with highlight color neutral', { props: { ...props, highlight: true, highlightColor: 'neutral' } }],
    ['with spotlight', { props: { ...props, spotlight: true } }],
    ...spotlightColors.map((spotlightColor: string) => [`with spotlight color ${spotlightColor}`, { props: { ...props, spotlight: true, spotlightColor } }]),
    ['with spotlight color neutral', { props: { ...props, spotlight: true, spotlightColor: 'neutral' } }],
    ['with class', { props: { ...props, class: 'rounded-xl' } }],
    ['with ui', { props: { ...props, ui: { title: 'font-bold' } } }],
    // Slots
    ['with header slot', { props, slots: { header: () => 'Header slot' } }],
    ['with body slot', { props, slots: { body: () => 'Body slot' } }],
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with footer slot', { props, slots: { footer: () => 'Footer slot' } }],
    ['with default slot', { props, slots: { default: () => 'Default slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(PageCard, {
      props: {
        title: 'Title',
        description: 'Description',
        icon: 'i-lucide-card',
        to: 'https://github.com/benjamincanac'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('forwards attrs to root when `to` prop is absent', async () => {
    const wrapper = await mountSuspended(PageCard, {
      props: { title: 'Title' },
      attrs: { 'aria-label': 'test-label', 'data-testid': 'test-id' }
    })
    expect(wrapper.attributes('aria-label')).toBe('test-label')
    expect(wrapper.attributes('data-testid')).toBe('test-id')
  })

  describe('spotlight', () => {
    const idle = () => new Promise<void>(resolve => requestIdleCallback(resolve))

    afterEach(() => {
      vi.restoreAllMocks()
    })

    it('does not track the card without `spotlight`', async () => {
      const observe = vi.spyOn(IntersectionObserver.prototype, 'observe')
      const wrapper = await mountSuspended(PageCard, { props, attachTo: document.body })
      await idle()

      expect(observe).not.toHaveBeenCalledWith(wrapper.element)
      wrapper.unmount()
    })

    it('stops tracking the card once `spotlight` is disabled or the card unmounts', async () => {
      const unobserve = vi.spyOn(IntersectionObserver.prototype, 'unobserve')
      const wrapper = await mountSuspended(PageCard, { props: { ...props, spotlight: true }, attachTo: document.body })
      await idle()

      await wrapper.setProps({ spotlight: false })
      expect(unobserve).toHaveBeenCalledWith(wrapper.element)

      await wrapper.setProps({ spotlight: true })
      unobserve.mockClear()
      wrapper.unmount()
      expect(unobserve).toHaveBeenCalledWith(wrapper.element)
    })

    it('tracks the card with `spotlight` once idle', async () => {
      const observe = vi.spyOn(IntersectionObserver.prototype, 'observe')
      const wrapper = await mountSuspended(PageCard, { props: { ...props, spotlight: true }, attachTo: document.body })
      expect(observe).not.toHaveBeenCalledWith(wrapper.element)

      await idle()

      expect(observe).toHaveBeenCalledWith(wrapper.element)
      wrapper.unmount()
    })

    it('tracks the new root element when `as` changes', async () => {
      const observe = vi.spyOn(IntersectionObserver.prototype, 'observe')
      const unobserve = vi.spyOn(IntersectionObserver.prototype, 'unobserve')
      const wrapper = await mountSuspended(PageCard, { props: { ...props, spotlight: true }, attachTo: document.body })
      await idle()
      const root = wrapper.element

      await wrapper.setProps({ as: 'section' })

      expect(wrapper.element).not.toBe(root)
      expect(unobserve).toHaveBeenCalledWith(root)
      expect(observe).toHaveBeenCalledWith(wrapper.element)
      wrapper.unmount()
    })
  })

  it('forwards attrs to link when `to` prop is set', async () => {
    const wrapper = await mountSuspended(PageCard, {
      props: { title: 'Title', to: 'https://github.com/benjamincanac' },
      attrs: { 'aria-label': 'test-label' }
    })
    expect(wrapper.attributes('aria-label')).toBeUndefined()
    expect(wrapper.find('a').attributes('aria-label')).toBe('test-label')
  })

  it('renders a button over the card when `onClick` is set without `to`', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(PageCard, {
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
