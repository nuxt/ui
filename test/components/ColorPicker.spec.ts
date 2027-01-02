import { describe, it, expect, test } from 'vitest'
import { nextTick } from 'vue'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import ColorPicker from '../../src/runtime/components/ColorPicker.vue'
import theme from '#build/ui/color-picker'

describe('ColorPicker', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const formats = [
    ['hex', '#00C16A'],
    ['rgb', 'rgb(0, 193, 106)'],
    ['hsl', 'hsl(153, 100%, 37.8%)'],
    ['lab', 'lab(68.88% -60.41% 32.55%)'],
    ['cmyk', 'cmyk(100%, 0%, 45.08%, 24.31%)']
  ]

  renderEach(ColorPicker, [
    // Props
    ['with disabled', { props: { disabled: true } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...formats.map(format => [`with format ${format[0]}`, { props: { format: format[0], defaultValue: format[1] } }]),
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'w-96' } }],
    ['with ui', { props: { ui: { picker: 'gap-8' } } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(ColorPicker)

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('emits', () => {
    test('update:modelValue event', async () => {
      const wrapper = await mountSuspended(ColorPicker)
      await wrapper.setValue('#00C16A')

      expect(wrapper.emitted()).toMatchObject({ 'update:modelValue': [['#00C16A']] })
    })
  })

  describe('pointer', () => {
    async function press(slot: string, init: PointerEventInit) {
      const wrapper = await mountSuspended(ColorPicker, { props: { defaultValue: '#00C16A', throttle: 0 } })
      await nextTick()

      const area = wrapper.find(`[data-slot="${slot}"]`)
      Object.defineProperty(area.element, 'scrollWidth', { value: 100 })
      Object.defineProperty(area.element, 'scrollHeight', { value: 100 })

      await area.trigger('pointerdown', { ...init, clientX: 50, clientY: 80 })

      return wrapper
    }

    function release(wrapper: Awaited<ReturnType<typeof press>>) {
      window.dispatchEvent(new PointerEvent('pointerup'))
      wrapper.unmount()
    }

    test.each([
      ['selector', 1],
      ['selector', 2],
      ['track', 1],
      ['track', 2]
    ])('ignores a press on the %s with button %i', async (slot, button) => {
      const wrapper = await press(slot, { button, pointerType: 'mouse' })

      window.dispatchEvent(new PointerEvent('pointermove', { clientX: 20, clientY: 20 }))
      await nextTick()

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()

      release(wrapper)
    })

    test.each(['selector', 'track'])('ignores a Ctrl+click on the %s', async (slot) => {
      const wrapper = await press(slot, { button: 0, ctrlKey: true, pointerType: 'mouse' })

      window.dispatchEvent(new PointerEvent('pointermove', { clientX: 20, clientY: 20 }))
      await nextTick()

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()

      release(wrapper)
    })

    test.each([
      ['selector', 'mouse'],
      ['selector', 'touch'],
      ['selector', 'pen'],
      ['track', 'mouse'],
      ['track', 'touch'],
      ['track', 'pen']
    ])('picks a color on a press on the %s with %s', async (slot, pointerType) => {
      const wrapper = await press(slot, { button: 0, pointerType })

      expect(wrapper.emitted('update:modelValue')).toBeDefined()

      release(wrapper)
    })
  })
})
