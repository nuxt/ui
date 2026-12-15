import { describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import User from '../../src/runtime/components/User.vue'
import theme from '#build/ui/user'

describe('User', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const orientations = Object.keys(theme.variants.orientation) as any

  const props = {
    name: 'Benjamin Canac',
    description: 'Software Engineer',
    avatar: { src: 'https://github.com/benjamincanac.png', alt: 'User avatar' }
  }

  renderEach(User, [
    // Props
    ['with name', { props: { name: props.name } }],
    ['with description', { props: { name: props.name, description: props.description } }],
    ['with to', { props: { ...props, to: 'https://github.com/benjamincanac' } }],
    ['with avatar', { props }],
    ['with chip', { props: { ...props, chip: { color: 'success' } } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size } }]),
    ...orientations.map((orientation: string) => [`with orientation ${orientation}`, { props: { ...props, orientation } }]),
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'absolute' } }],
    ['with ui', { props: { ...props, ui: { name: 'font-bold' } } }],
    // Slots
    ['with avatar slot', { props, slots: { avatar: () => 'Avatar slot' } }],
    ['with name slot', { props, slots: { name: () => 'Name slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with default slot', { props, slots: { default: () => 'Default slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(User, {
      props: {
        ...props,
        to: 'https://github.com/benjamincanac',
        chip: { color: 'info' }
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('forwards attrs to root when `to` prop is absent', async () => {
    const wrapper = await mountSuspended(User, {
      props: { name: 'John Doe' },
      attrs: { 'aria-label': 'test-label', 'data-testid': 'test-id' }
    })
    expect(wrapper.attributes('aria-label')).toBe('test-label')
    expect(wrapper.attributes('data-testid')).toBe('test-id')
  })

  it('forwards attrs to link when `to` prop is set', async () => {
    const wrapper = await mountSuspended(User, {
      props: { name: 'John Doe', to: 'https://github.com/benjamincanac' },
      attrs: { 'aria-label': 'test-label' }
    })
    expect(wrapper.attributes('aria-label')).toBeUndefined()
    expect(wrapper.find('a').attributes('aria-label')).toBe('test-label')
  })

  it('renders a button over the user when `onClick` is set without `to`', async () => {
    const onClick = vi.fn()
    const wrapper = await mountSuspended(User, {
      props: { name: 'John Doe', description: 'Software Engineer', onClick },
      attrs: { 'aria-describedby': 'hint' }
    })

    const buttons = wrapper.findAll('button[type="button"]')
    expect(buttons.length).toBeGreaterThan(0)
    expect(buttons[0]!.attributes('aria-label')).toBe('John Doe')
    expect(buttons[0]!.attributes('aria-describedby')).toBe('hint')
    expect(wrapper.attributes('aria-describedby')).toBeUndefined()

    await buttons[0]!.trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
