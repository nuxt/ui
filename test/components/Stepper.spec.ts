import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import Stepper from '../../src/runtime/components/Stepper.vue'

describe('Stepper', () => {
  const items = [
    {
      title: 'Address',
      description: 'Add your address here',
      icon: 'i-lucide-house',
      content: 'Address content'
    }, {
      title: 'Shipping',
      description: 'Set your preferred shipping method',
      icon: 'i-lucide-truck',
      content: 'Shipping content'
    }, {
      slot: 'custom',
      title: 'Checkout',
      description: 'Confirm your order'
    }
  ]

  const props = { items }

  renderEach(Stepper, [
    // Props
    ['with items', { props }],
    ['with defaultValue', { props: { ...props, defaultValue: '1' } }],
    ['with modelValue', { props: { ...props, modelValue: '1' } }],
    ['with values', { props: { items: items.map(item => ({ ...item, value: item.title.toLowerCase() })), defaultValue: 'shipping' } }],
    ['with completed and disabled items', { props: { items: [{ ...items[0] }, { ...items[1], completed: true }, { ...items[2], disabled: true }] } }],
    ['with neutral color', { props: { ...props, color: 'neutral' } }],
    ['with size xl', { props: { ...props, size: 'xl' } }],
    ['with vertical orientation', { props: { ...props, orientation: 'vertical' } }],
    ['without linear', { props: { ...props, linear: false } }],
    ['without panel', { props: { ...props, panel: false } }],
    ['with keepMounted', { props: { ...props, keepMounted: true } }],
    ['with as', { props: { ...props, as: 'section' } }],
    ['with class', { props: { ...props, class: 'gap-8' } }],
    ['with ui', { props: { ...props, ui: { title: 'font-bold' } } }],
    // Slots
    ['with indicator slot', { props, slots: { indicator: () => 'Indicator slot' } }],
    ['with wrapper slot', { props, slots: { wrapper: () => 'Wrapper slot' } }],
    ['with title slot', { props, slots: { title: () => 'Title slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with panel slot', { props, slots: { panel: () => 'Panel slot' } }],
    ['with custom slot', { props: { ...props, defaultValue: '2' }, slots: { custom: () => 'Custom slot' } }],
    ['with custom-wrapper slot', { props, slots: { 'custom-wrapper': () => 'Custom wrapper slot' } }]
  ])

  it('marks the current step and its status on every part', async () => {
    const wrapper = await mountSuspended(Stepper, { props: { items, modelValue: '1' } })
    await flushPromises()

    const steps = wrapper.findAll('[data-slot="stepper-item"]')
    expect(steps[0]!.attributes()).toHaveProperty('data-complete')
    expect(steps[1]!.attributes()).toHaveProperty('data-current')
    expect(steps[2]!.attributes()).toHaveProperty('data-upcoming')
    expect(wrapper.findAll('[data-slot="stepper-trigger"]')[1]!.attributes('aria-current')).toBe('step')
    expect(wrapper.get('[data-slot="stepper-panel"]').text()).toBe('Shipping content')
  })

  it('emits the value of the step pressed, the index as a string by default', async () => {
    const wrapper = await mountSuspended(Stepper, { props: { items } })
    await flushPromises()

    await wrapper.findAll('[data-slot="stepper-trigger"]')[1]!.trigger('click')

    expect(wrapper.emitted('update:modelValue')).toEqual([['1']])
    expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: 'item-press' })
  })

  it('keeps a linear stepper from jumping past the next step', async () => {
    const wrapper = await mountSuspended(Stepper, { props: { items } })
    await flushPromises()

    const last = wrapper.findAll('[data-slot="stepper-trigger"]')[2]!
    expect(last.attributes('aria-disabled')).toBe('true')

    await last.trigger('click')

    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('moves between steps through the exposed controller', async () => {
    const wrapper = await mountSuspended(Stepper, { props: { items } })
    await flushPromises()

    const { controller } = wrapper.vm as unknown as { controller: { next: () => boolean, previous: () => boolean } }
    expect(controller.next()).toBe(true)
    expect(wrapper.emitted('update:modelValue')).toEqual([['1']])
    expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: 'imperative' })
  })

  it('names the stepper', async () => {
    const wrapper = await mountSuspended(Stepper, { props })

    expect(wrapper.get('[data-slot="stepper"]').attributes('aria-label')).toBe('progress')
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Stepper, {
      props: {
        items,
        modelValue: '1'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
