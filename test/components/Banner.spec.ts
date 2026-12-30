import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { h } from 'vue'
import { useAppConfig } from '#imports'
import Theme from '../../src/runtime/components/Theme.vue'
import Banner from '../../src/runtime/components/Banner.vue'

describe('Banner', () => {
  const props = { id: 'banner' }

  renderEach(Banner, [
    // Props
    ['with id', { props }],
    ['with title', { props: { ...props, title: 'Title' } }],
    ['with icon', { props: { ...props, title: 'Title', icon: 'i-lucide-rocket' } }],
    ['with close', { props: { ...props, close: true } }],
    ['with actions', { props: { ...props, title: 'Title', icon: 'i-lucide-rocket', actions: [{ label: 'Learn more', trailingIcon: 'i-lucide-arrow-right' }] } }],
    ['with to', { props: { ...props, to: '/getting-started' } }],
    ['with target', { props: { ...props, to: 'https://nuxt.com', target: '_blank' } }],
    ['with neutral color', { props: { ...props, title: 'Title', icon: 'i-lucide-rocket', color: 'neutral' } }],
    ['with closeIcon', { props: { ...props, closeIcon: 'i-lucide-trash' } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'z-10' } }],
    ['with ui', { props: { ...props, ui: { container: 'gap-6' } } }],
    // Slots
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with actions slot', { props, slots: { actions: () => 'Actions slot' } }],
    ['with close slot', { props, slots: { close: () => 'Close slot' } }]
  ])

  it.each(['soft', 'subtle', 'outline'] as const)('keeps neutral %s close button colors', async (variant) => {
    const wrapper = await mountSuspended(Banner, {
      props: { ...props, close: { variant } }
    })

    const classes = wrapper.get('[data-slot="close"]').classes()
    expect(classes).toContain('text-default')
    expect(classes).toContain(variant === 'outline' ? 'hover:bg-elevated' : 'hover:bg-accented/75')
    expect(classes).not.toContain('text-inverted')
    expect(classes).not.toContain('focus-visible:bg-default/10')
  })

  it('keeps the inverted close icon when color is explicitly undefined', async () => {
    const wrapper = await mountSuspended(Banner, {
      props: { ...props, color: 'neutral', close: { variant: 'outline', color: undefined } }
    })

    expect(wrapper.get('[data-slot="close"]').classes()).toContain('text-inverted')
  })

  it.each([
    { button: { color: 'neutral' }, close: { variant: 'outline', color: undefined }, background: 'bg-default', text: 'text-default' },
    { button: { active: true }, close: { variant: 'soft', activeVariant: 'solid' }, background: 'bg-elevated', text: 'text-default' }
  ] as const)('matches the close icon to the themed $background background', async ({ button, close, background, text }) => {
    const wrapper = await mountSuspended(Theme, {
      props: { props: { button } },
      slots: { default: () => [h(Banner, { ...props, close })] }
    })

    const classes = wrapper.get('[data-slot="close"]').classes()
    expect(classes).toContain(background)
    expect(classes).toContain(text)
  })

  it('keeps the close button inactive when buttons are active by default', async () => {
    const { ui } = useAppConfig()
    const button = ui.button
    try {
      const defaultVariants = { ...button?.defaultVariants, active: true }
      ui.button = { ...button, defaultVariants }
      const wrapper = await mountSuspended(Banner, {
        props: { ...props, close: { variant: 'soft', activeVariant: 'solid' } }
      })

      const classes = wrapper.get('[data-slot="close"]').classes()
      expect(classes).toContain('bg-elevated')
      expect(classes).toContain('text-default')
    } finally {
      ui.button = button
    }
  })

  it('allows overriding the close button color', async () => {
    const wrapper = await mountSuspended(Banner, {
      props: { ...props, close: { variant: 'soft' }, ui: { close: 'text-error' } }
    })

    expect(wrapper.get('[data-slot="close"]').classes()).toContain('text-error')
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Banner, {
      props: {
        id: 'banner',
        title: 'Title',
        icon: 'i-lucide-rocket',
        actions: [{ label: 'Learn more', trailingIcon: 'i-lucide-arrow-right' }],
        close: true
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('forwards attrs to root when `to` prop is absent', async () => {
    const wrapper = await mountSuspended(Banner, {
      props: { title: 'Notice' },
      attrs: { 'aria-label': 'test-label', 'data-testid': 'test-id' }
    })
    expect(wrapper.attributes('aria-label')).toBe('test-label')
    expect(wrapper.attributes('data-testid')).toBe('test-id')
  })

  it('forwards attrs to link when `to` prop is set', async () => {
    const wrapper = await mountSuspended(Banner, {
      props: { title: 'Notice', to: 'https://github.com/benjamincanac' },
      attrs: { 'aria-label': 'test-label' }
    })
    expect(wrapper.attributes('aria-label')).toBeUndefined()
    expect(wrapper.find('a').attributes('aria-label')).toBe('test-label')
  })
})
