import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UOtpInput from '../../src/runtime/components/OtpInput.vue'
import { OTPInput, OTPInputGroup, OTPInputSlot, OTPInputSeparator, unstyled } from '../../src/runtime/parts/otp-input'

describe('OtpInput parts', () => {
  // Two groups of two, with a dash between them
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(OTPInput, { 'maxLength': 4, 'defaultValue': '12', 'aria-label': 'Code', ...props.root }, () => [
      h(OTPInputGroup, null, () => [h(OTPInputSlot, { index: 0 }), h(OTPInputSlot, { index: 1 })]),
      h(OTPInputSeparator, null, () => '-'),
      h(OTPInputGroup, null, () => [h(OTPInputSlot, { index: 2 }), h(OTPInputSlot, { index: 3 })])
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.findAll('[data-slot="otp-input"] > [data-slot="otp-input-group"]')).toHaveLength(2)
    expect(wrapper.findAll('[data-slot="otp-input-slot"]').map(slot => slot.text())).toEqual(['1', '2', '', ''])
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UOtpInput gives it', async () => {
    const parts = await mountSuspended(Composed)
    const input = await mountSuspended(UOtpInput, { props: { maxLength: 4, defaultValue: '12', separator: 2 } })

    for (const slot of ['otp-input', 'otp-input-group', 'otp-input-slot', 'otp-input-separator']) {
      expect(classes(parts, slot), slot).toEqual(classes(input, slot))
    }
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(OTPInput, { 'class': 'gap-3', 'ui': { slot: 'rounded-full' }, 'maxLength': 2, 'aria-label': 'Code' }, () => h(OTPInputGroup, { class: 'gap-0' }, () => [h(OTPInputSlot, { index: 0 }), h(OTPInputSlot, { index: 1 })]))
    }))

    expect(wrapper.find('[data-slot="otp-input"]').classes()).toContain('gap-3')
    expect(wrapper.find('[data-slot="otp-input-group"]').classes()).toContain('gap-0')
    expect(wrapper.find('[data-slot="otp-input-slot"]').classes()).toContain('rounded-full')
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, { 'maxLength': 1, 'aria-label': 'Code' }, () => h(unstyled.Group, null, () => h(unstyled.Slot, { index: 0 })))
    }))

    expect(wrapper.find('[data-slot="otp-input-slot"]').attributes('class')).toBeUndefined()
  })

  it('types the root with the options of UI SDK', () => {
    type RootProps = ComponentProps<typeof OTPInput>

    expectTypeOf<RootProps>().toHaveProperty('maxLength')
    expectTypeOf<RootProps>().toHaveProperty('pattern')
    expectTypeOf<RootProps>().toHaveProperty('ui')
  })
})
