import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UNumberInput from '../../src/runtime/components/NumberInput.vue'
import { NumberInput, NumberInputGroup, NumberInputControl, NumberInputIncrement, NumberInputDecrement, NumberInputScrubArea, NumberInputScrubAreaCursor, NumberInputLeading, NumberInputTrailing, unstyled } from '../../src/runtime/parts/number-input'

describe('NumberInput parts', () => {
  // A scrub area as the label, which `UNumberInput` doesn't render
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(NumberInput, { defaultValue: 5, ...props.root }, () => [
      h(NumberInputScrubArea, { class: 'cursor-ew-resize' }, () => [h('span', 'Width'), h(NumberInputScrubAreaCursor)]),
      h(NumberInputGroup, null, () => [
        h(NumberInputDecrement),
        h(NumberInputControl, { 'aria-label': 'Width' }),
        h(NumberInputTrailing, null, () => 'px'),
        h(NumberInputIncrement)
      ])
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="number-input"] > [data-slot="number-input-scrub-area"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="number-input-group"] > [data-slot="number-input-trailing"]').text()).toBe('px')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UNumberInput gives it', async () => {
    const parts = await mountSuspended(Composed, { props: { root: { trailing: true } } })
    const input = await mountSuspended(UNumberInput, { props: { defaultValue: 5 }, slots: { trailing: () => 'px' } })

    for (const slot of ['number-input', 'number-input-group', 'number-input-control', 'number-input-increment', 'number-input-decrement', 'number-input-trailing']) {
      expect(classes(parts, slot), slot).toEqual(classes(input, slot))
    }
    expect(parts.find('[data-slot="number-input-increment"]').attributes('aria-label')).toBe('Increment')
  })

  it('steps with the buttons', async () => {
    const wrapper = await mountSuspended(Composed, { attachTo: document.body })
    const increment = wrapper.find('[data-slot="number-input-increment"]')

    await increment.trigger('pointerdown', { button: 0, pointerType: 'mouse' })
    await increment.trigger('pointerup', { button: 0, pointerType: 'mouse' })
    await flushPromises()
    expect((wrapper.find('[data-slot="number-input-control"]').element as HTMLInputElement).value).toBe('6')

    wrapper.unmount()
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(NumberInput, { class: 'w-40', ui: { group: 'rounded-full' } }, () => h(NumberInputGroup, null, () => h(NumberInputControl, { 'class': 'font-mono', 'aria-label': 'Count' })))
    }))

    expect(wrapper.find('[data-slot="number-input"]').classes()).toContain('w-40')
    expect(wrapper.find('[data-slot="number-input-group"]').classes()).toContain('rounded-full')
    expect(wrapper.find('[data-slot="number-input-control"]').classes()).toContain('font-mono')
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, null, () => h(unstyled.Group, () => [h(unstyled.Control, { 'aria-label': 'Count' }), h(unstyled.Increment, null, () => '+')]))
    }))

    expect(wrapper.find('[data-slot="number-input-control"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[data-slot="number-input-increment"]').text()).toBe('+')
  })

  it('types the root with the options of UI SDK, and a step with its UI SDK props and the props of the Button', () => {
    type RootProps = ComponentProps<typeof NumberInput>

    expectTypeOf<RootProps>().toHaveProperty('largeStep')
    expectTypeOf<RootProps>().toHaveProperty('format')
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof NumberInputIncrement>>().toHaveProperty('icon')
  })
})
