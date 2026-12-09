import { defineComponent, h, nextTick, reactive, ref } from 'vue'
import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { renderEach } from '../component-render'
import Slider from '../../src/runtime/components/Slider.vue'
import Field from '../../src/runtime/components/Field.vue'
import { createSliderController } from '../../src/runtime/composables/createSliderController'
import theme from '#build/ui/slider'
import { renderForm } from '../utils/form'
import type { FormInputEvents } from '../../src/module'

describe('Slider', () => {
  const sizes = Object.keys(theme.variants.size) as any

  renderEach(Slider, [
    // Props
    ['with modelValue', { props: { modelValue: 10 } }],
    ['with defaultValue', { props: { defaultValue: 10 } }],
    ['with multiple thumbs', { props: { defaultValue: [0, 10] } }],
    ['with name', { props: { name: 'custom-name' } }],
    ['with disabled', { props: { disabled: true } }],
    ['with readOnly', { props: { readOnly: true, defaultValue: 10 } }],
    ['with orientation vertical', { props: { orientation: 'vertical' } }],
    ['with min max step', { props: { min: 4, max: 12, step: 2 } }],
    ['with min steps between thumbs', { props: { defaultValue: [0, 30], minStepsBetweenThumbs: 30 } }],
    ['with thumbAlignment edge', { props: { defaultValue: 10, thumbAlignment: 'edge' } }],
    ['with format', { props: { defaultValue: 0.25, min: 0, max: 1, step: 0.01, format: { style: 'percent' } } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ['with color neutral', { props: { color: 'neutral', defaultValue: 10 } }],
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with ariaLabel and multiple thumbs', { props: { defaultValue: [0, 10] }, attrs: { 'aria-label': 'Aria label' } }],
    ['with class', { props: { class: 'w-48' } }],
    ['with ui', { props: { ui: { control: 'h-8', track: 'bg-soft', indicator: 'bg-inverted' } } }],
    // Slots
    ['with thumb slot', { props: { defaultValue: [10, 20] }, slots: { thumb: ({ thumbValue }: { thumbValue: number }) => `${thumbValue}%` } }]
  ])

  const thumbInput = (wrapper: { find: (selector: string) => any }) => wrapper.find('[data-slot="slider-thumb-input"]')

  it('renders the parts of UI SDK', async () => {
    const wrapper = await mountSuspended(Slider, { props: { defaultValue: [10, 90] } })

    expect(wrapper.get('[data-slot="slider"]').attributes('role')).toBe('group')
    expect(wrapper.findAll('[data-slot="slider-control"]')).toHaveLength(1)
    expect(wrapper.findAll('[data-slot="slider-track"]')).toHaveLength(1)
    expect(wrapper.findAll('[data-slot="slider-indicator"]')).toHaveLength(1)
    expect(wrapper.findAll('[data-slot="slider-thumb"]')).toHaveLength(2)
    expect(wrapper.findAll('input[type="range"]')).toHaveLength(2)
  })

  it('steps with the keyboard, by largeStep with Shift', async () => {
    const wrapper = await mountSuspended(Slider, { props: { defaultValue: 50 } })

    await thumbInput(wrapper).trigger('keydown', { key: 'ArrowRight' })
    await thumbInput(wrapper).trigger('keydown', { key: 'ArrowUp', shiftKey: true })
    await thumbInput(wrapper).trigger('keydown', { key: 'ArrowLeft' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[51], [61], [60]])
    expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: 'step-key', thumb: 0 })
  })

  it('keeps the shape of the value', async () => {
    const wrapper = await mountSuspended(Slider, { props: { defaultValue: [10, 90] } })

    await wrapper.findAll('[data-slot="slider-thumb-input"]')[1]!.trigger('keydown', { key: 'ArrowLeft' })
    expect(wrapper.emitted('update:modelValue')).toEqual([[[10, 89]]])
    expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ thumb: 1 })
  })

  it('stays within its bounds', async () => {
    const wrapper = await mountSuspended(Slider, { props: { defaultValue: 100 } })

    await thumbInput(wrapper).trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('formats the value for screen readers with format and locale', async () => {
    const wrapper = await mountSuspended(Slider, { props: { defaultValue: 1234.5, max: 2000, step: 0.5, locale: 'de-DE' } })

    expect(thumbInput(wrapper).attributes('aria-valuetext')).toBe('1.234,5')
  })

  it('keeps its value when the change is canceled', async () => {
    const wrapper = await mountSuspended(Slider, {
      props: { defaultValue: 50, onValueChange: (_value: unknown, details: { cancel: () => void }) => details.cancel() }
    })

    await thumbInput(wrapper).trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    expect((thumbInput(wrapper).element as HTMLInputElement).value).toBe('50')
  })

  it('follows its modelValue', async () => {
    const wrapper = await mountSuspended(Slider, { props: { modelValue: 10 } })

    await wrapper.setProps({ modelValue: 40 })
    expect((thumbInput(wrapper).element as HTMLInputElement).value).toBe('40')
  })

  it('is moved from a controller', async () => {
    const controller = createSliderController()
    const wrapper = await mountSuspended(Slider, { props: { defaultValue: 10, controller } })

    controller.setValue(42)
    await flushPromises()
    expect(controller.getValue()).toBe(42)
    expect(wrapper.emitted('update:modelValue')).toEqual([[42]])
    expect(wrapper.emitted('valueChange')![0]![1]).toMatchObject({ reason: 'imperative' })
    expect(wrapper.vm.controller).toBe(controller)
  })

  it('submits its value under its name', async () => {
    const wrapper = await mountSuspended(Slider, { props: { defaultValue: [20, 80], name: 'price' } })

    const input = wrapper.get('[data-slot="slider-input"]')
    expect(input.attributes('value')).toBe('20/80')
  })

  it('passes the state of each thumb to the thumb slot', async () => {
    const wrapper = await mountSuspended(Slider, {
      props: { defaultValue: [25, 75] },
      slots: { thumb: ({ index, thumbValue, percent }: { index: number, thumbValue: number, percent: number }) => `${index}:${thumbValue}:${percent}` }
    })

    expect(wrapper.findAll('[data-slot="slider-thumb"]').map(thumb => thumb.text())).toEqual(['0:25:25', '1:75:75'])
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Slider, {
      props: {
        modelValue: 10
      }
    })
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('aria', () => {
    async function renderThumbs(options: { props?: any, attrs?: any } = {}) {
      const wrapper = await mountSuspended(Slider, options)
      return { wrapper, thumbs: wrapper.findAll('[role="slider"]') }
    }

    test('names a single thumb from aria-label', async () => {
      const { wrapper, thumbs } = await renderThumbs({ props: { modelValue: 10 }, attrs: { 'aria-label': 'Volume' } })

      expect(thumbs).toHaveLength(1)
      expect(thumbs[0]!.attributes('aria-label')).toBe('Volume')
      expect(wrapper.get('[data-slot="slider"]').attributes('aria-label')).toBeUndefined()
    })

    test('names a single thumb from aria-labelledby', async () => {
      const { thumbs } = await renderThumbs({ props: { modelValue: 10 }, attrs: { 'aria-labelledby': 'volume-label' } })

      expect(thumbs[0]!.attributes('aria-labelledby')).toBe('volume-label')
      expect(thumbs[0]!.attributes('aria-label')).toBeUndefined()
    })

    test('falls back to a default label when a single thumb is unnamed', async () => {
      const { thumbs } = await renderThumbs({ props: { modelValue: 10 } })

      expect(thumbs[0]!.attributes('aria-label')).toBe('Thumb')
    })

    test('labels two thumbs as the minimum and the maximum', async () => {
      const { thumbs } = await renderThumbs({ props: { modelValue: [0, 10] } })

      expect(thumbs.map(thumb => thumb.attributes('aria-label'))).toStrictEqual(['Minimum', 'Maximum'])
    })

    test('labels three or more thumbs by position', async () => {
      const { thumbs } = await renderThumbs({ props: { modelValue: [0, 10, 20] } })

      expect(thumbs.map(thumb => thumb.attributes('aria-label'))).toStrictEqual(['Value 1 of 3', 'Value 2 of 3', 'Value 3 of 3'])
    })

    test('names the group of a range from aria-label instead of naming each thumb with it', async () => {
      const { wrapper, thumbs } = await renderThumbs({ props: { modelValue: [10, 90] }, attrs: { 'aria-label': 'Price range' } })

      expect(thumbs.map(thumb => thumb.attributes('aria-label'))).toStrictEqual(['Minimum', 'Maximum'])

      const root = wrapper.get('[data-slot="slider"]')
      expect(root.attributes('aria-label')).toBe('Price range')
      expect(root.attributes('role')).toBe('group')
    })

    test('keeps other attributes on the root', async () => {
      const { wrapper, thumbs } = await renderThumbs({ props: { modelValue: 10 }, attrs: { 'data-testid': 'slider' } })

      expect(wrapper.get('[data-slot="slider"]').attributes('data-testid')).toBe('slider')
      expect(thumbs[0]!.attributes('data-testid')).toBeUndefined()
    })

    // Pin that attributes changed by a parent re-render still reach the thumb.
    test('tracks aria attributes changed after mount', async () => {
      const label = ref<string | undefined>('Volume')
      const Parent = defineComponent({
        setup: () => () => h(Slider, { 'modelValue': 10, 'aria-label': label.value })
      })

      const wrapper = await mountSuspended(Parent)
      expect(wrapper.get('[role="slider"]').attributes('aria-label')).toBe('Volume')

      label.value = undefined
      await nextTick()
      await nextTick()

      expect(wrapper.get('[role="slider"]').attributes('aria-label')).toBe('Thumb')
    })

    test('is named by the label of a Field', async () => {
      const wrapper = await mountSuspended(Field, {
        props: { label: 'Volume', error: 'Error' },
        slots: { default: () => h(Slider, { modelValue: 10 }) }
      })

      const thumb = wrapper.get('[role="slider"]')
      const label = wrapper.get('label')
      expect(label.attributes('for')).toBe(thumb.attributes('id'))
      expect(thumb.attributes('aria-label')).toBeUndefined()
      expect(thumb.attributes('aria-invalid')).toBe('true')
    })
  })

  describe('emits', () => {
    test('update:modelValue event', async () => {
      const wrapper = await mountSuspended(Slider, { props: { modelValue: 25 } })

      await thumbInput(wrapper).trigger('keydown', { key: 'End' })
      expect(wrapper.emitted('update:modelValue')).toEqual([[100]])
    })

    test('change event on commit', async () => {
      const wrapper = await mountSuspended(Slider, { props: { defaultValue: 25 } })

      await thumbInput(wrapper).trigger('keydown', { key: 'ArrowRight' })
      expect(wrapper.emitted('change')).toBeUndefined()

      await thumbInput(wrapper).trigger('keyup', { key: 'ArrowRight' })
      expect(wrapper.emitted('valueCommit')).toEqual([[26, expect.objectContaining({ reason: 'step-key' })]])
      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
    })
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[]) {
      const wrapper = await renderForm({
        state: reactive({ value: 20 }),
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (state.value < 20)
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slotTemplate: `
        <UField name="value">
          <USlider v-model="state.value" />
        </UField>
        `
      })
      return {
        wrapper,
        input: wrapper.find('[data-slot="slider-thumb-input"]')
      }
    }

    test('validate on change works', async () => {
      const { input, wrapper } = await createForm(['change'])

      await input.trigger('keydown', { key: 'ArrowLeft' })
      await input.trigger('keyup', { key: 'ArrowLeft' })
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await input.trigger('keydown', { key: 'ArrowRight' })
      await input.trigger('keyup', { key: 'ArrowRight' })
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on input works', async () => {
      const { input, wrapper } = await createForm(['input'])

      await input.trigger('keydown', { key: 'ArrowLeft' })
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await input.trigger('keydown', { key: 'ArrowRight' })
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })
  })
})
