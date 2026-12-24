import { describe, it, expect, vi, afterAll, afterEach, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import InputTime from '../../src/runtime/components/InputTime.vue'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import theme from '#build/ui/input-time'
import { Time } from '@internationalized/date'

describe('InputTime', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any
  const date = new Date('2025-01-01')

  vi.setSystemTime(date)

  afterEach(() => {
    vi.setSystemTime(date)
  })

  afterAll(() => {
    vi.useRealTimers()
  })

  renderEach(InputTime, [
    // Props
    ['with modelValue', { props: { modelValue: new Time(12, 30) } }],
    ['with default value', { props: { defaultValue: new Time(12, 30) } }],
    ['with placeholder', { props: { placeholder: new Time(12, 30) } }],
    ['with range', { props: { range: true } }],
    ['with range and modelValue', { props: { range: true, modelValue: { start: new Time(12, 30), end: new Time(14, 30) } } }],
    ['with range and defaultValue', { props: { range: true, defaultValue: { start: new Time(12, 30), end: new Time(14, 30) } } }],
    ['with disabled', { props: { disabled: true, modelValue: new Time(12, 30) } }],
    ['with required', { props: { required: true, modelValue: new Time(12, 30) } }],
    ['with readonly', { props: { readonly: true, modelValue: new Time(12, 30) } }],
    ['with hour cycle 24', { props: { hourCycle: 24 as const } }],
    ['with hour cycle 12', { props: { hourCycle: 12 as const } }],
    ['with granularity', { props: { granularity: 'minute' } }],
    ['with hide time zone', { props: { hideTimeZone: true } }],
    ['with max value', { props: { maxValue: new Time(12, 30) } }],
    ['with min value', { props: { minValue: new Time(12, 30) } }],
    ['with icon', { props: { icon: 'i-lucide-clock' } }],
    ['with leadingIcon', { props: { leadingIcon: 'i-lucide-arrow-left' } }],
    ['with trailingIcon', { props: { trailingIcon: 'i-lucide-arrow-right' } }],
    ['with separatorIcon', { props: { range: true, separatorIcon: 'i-lucide-arrow-right' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { variant, defaultValue: new Time(12, 30) } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { variant, highlight: true, defaultValue: new Time(12, 30) } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { variant, color: 'neutral', defaultValue: new Time(12, 30) } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { variant, color: 'neutral', highlight: true, defaultValue: new Time(12, 30) } }]),
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'max-w-sm' } }],
    ['with ui', { props: { ui: { base: 'rounded-full' } } }],
    // Slots
    ['with leading slot', { slots: { leading: () => 'Leading slot' } }],
    ['with default slot', { slots: { default: () => 'Default slot' } }],
    ['with trailing slot', { slots: { trailing: () => 'Trailing slot' } }],
    ['with separator slot', { slots: { separator: () => '=' } }]
  ])

  describe('emits', () => {
    test('update:modelValue event', async () => {
      const wrapper = await mountSuspended(InputTime)
      const time = new Time(12, 30)

      await wrapper.setValue(time)
      expect(wrapper.emitted()).toMatchObject({ 'update:modelValue': [[time]] })
    })

    test('update:modelValue event range', async () => {
      const wrapper = await mountSuspended(InputTime, { props: { range: true } })
      const time = { start: new Time(12, 30), end: new Time(14, 30) }

      await wrapper.setValue(time)
      expect(wrapper.emitted()).toMatchObject({ 'update:modelValue': [[time]] })
    })

    test('focus and blur events when focus enters and leaves the field, not between segments', async () => {
      const wrapper = await mountSuspended(InputTime)
      const segments = wrapper.findAll('[data-segment]').filter(segment => segment.attributes('data-segment') !== 'literal')
      const [first, second] = segments

      // Vue skips native events stamped at the exact time their listener was attached
      vi.setSystemTime(new Date(date.getTime() + 1000))

      first!.element.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: null }))
      first!.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: second!.element }))
      second!.element.dispatchEvent(new FocusEvent('focusin', { bubbles: true, relatedTarget: first!.element }))
      second!.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))

      expect(wrapper.emitted()).toMatchObject({ focus: [[{ type: 'focusin' }]], blur: [[{ type: 'focusout' }]] })
    })
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[]) {
      const wrapper = await renderForm({
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (!state.value) {
              return [{ name: 'value', message: 'Error message' }]
            }
            return []
          }
        },
        slotTemplate: `
        <UFormField name="value">
          <UInputTime id="input" v-model="state.value" />
        </UFormField>
        `
      })

      const input = wrapper.findComponent({ name: 'TimeFieldRoot' })
      const segments = wrapper.findAll('[data-segment]').filter(segment => segment.attributes('data-segment') !== 'literal')

      // Vue skips native events stamped at the exact time their listener was attached
      vi.setSystemTime(new Date(date.getTime() + 1000))

      return { wrapper, input, segments }
    }

    test('validate on blur works', async () => {
      const { wrapper, input, segments } = await createForm(['blur'])
      const last = segments[segments.length - 1]!

      last.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await input.vm.$emit('update:modelValue', new Time(12, 30))
      last.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }))
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on blur ignores focus moving between segments', async () => {
      const { wrapper, segments } = await createForm(['blur'])
      const [first, second] = segments

      first!.element.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: second!.element }))
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })
  })

  describe('form field attributes', () => {
    async function createField(fieldProps: string, inputProps = '', slotVars = {}) {
      const wrapper = await renderForm({
        slotVars,
        slotTemplate: `
        <UFormField name="value" ${fieldProps}>
          <UInputTime ${inputProps} />
        </UFormField>
        `
      })

      const segments = wrapper.findAll('[data-segment]')

      return {
        wrapper,
        editable: segments.filter(segment => segment.attributes('data-segment') !== 'literal'),
        literals: segments.filter(segment => segment.attributes('data-segment') === 'literal')
      }
    }

    test.each(['', 'range'])('sets the error on every segment %s', async (inputProps) => {
      const { wrapper, editable, literals } = await createField('error="Error message"', inputProps)

      expect(editable.length).toBeGreaterThan(1)
      for (const segment of editable) {
        expect(segment.attributes('aria-invalid')).toBe('true')
        expect(wrapper.find(`[id="${segment.attributes('aria-describedby')}"]`).text()).toBe('Error message')
      }
      for (const segment of literals) {
        expect(segment.attributes('aria-invalid')).toBeUndefined()
        expect(segment.attributes('aria-describedby')).toBeUndefined()
      }
    })

    test('keeps the invalid state of an out of range value without an error', async () => {
      const { editable } = await createField('help="Help message"', ':min-value="minValue" :model-value="modelValue"', {
        minValue: new Time(12),
        modelValue: new Time(8)
      })

      expect(editable).toHaveLength(3)
      for (const segment of editable) {
        expect(segment.attributes('aria-invalid')).toBe('true')
      }
    })

    test('describes only the first segment without an error', async () => {
      const { wrapper, editable } = await createField('help="Help message"')
      const [first, ...others] = editable

      expect(wrapper.find(`[id="${first!.attributes('aria-describedby')}"]`).text()).toBe('Help message')
      expect(first!.attributes('aria-invalid')).toBeUndefined()
      for (const segment of others) {
        expect(segment.attributes('aria-describedby')).toBeUndefined()
      }
    })

    test('describes the first segment of the start and the end of a range', async () => {
      const { wrapper, editable } = await createField('help="Help message"', 'range')

      const descriptions = editable.map((segment) => {
        const id = segment.attributes('aria-describedby')
        return id && wrapper.find(`[id="${id}"]`).text()
      })
      expect(descriptions).toEqual(['Help message', undefined, undefined, 'Help message', undefined, undefined])
    })
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(InputTime, {
      props: {
        modelValue: new Time(12, 30)
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
