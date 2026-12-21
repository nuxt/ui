import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises, mount } from '@vue/test-utils'
import { createColorPickerController } from '@ui-sdk/vue/color-picker'
import { renderEach } from '../component-render'
import ColorPicker from '../../src/runtime/components/ColorPicker.vue'
import { provideLocale } from '../../src/runtime/composables/useLocale'
import { UForm, UField, UColorPicker } from '#components'
import { defineComponent, h, reactive } from 'vue'
import en from '../../src/runtime/locale/en'
import fr from '../../src/runtime/locale/fr'

describe('ColorPicker', () => {
  const formats = [
    ['hex', '#00c16a'],
    ['srgb', 'rgb(0 193 106)'],
    ['hsl', 'hsl(153 100% 37.8%)'],
    ['lab', 'lab(68.88 -60.41 32.55)'],
    ['oklch', 'oklch(0.7 0.18 152)']
  ] as const

  // First: `useLocale` is shared on the client, so a picker still mounted by another test would keep English
  it('names the thumbs from the locale', async () => {
    const colorPicker = { alpha: 'Opacité', blue: 'Bleu', chromaLightness: 'Chroma et luminosité', hue: 'Teinte', redGreen: 'Rouge et vert', saturationBrightness: 'Saturation et valeur', saturationLightness: 'Saturation et luminosité' }
    const locale = { ...en, messages: { ...en.messages, colorPicker } } as any
    const labels = async (space?: string) => {
      const wrapper = await mountSuspended(defineComponent({
        setup() {
          provideLocale(locale)
        },
        render: () => h(ColorPicker, { space, alpha: true } as any)
      }))
      const names = [wrapper.find('[data-slot="color-picker-area-thumb"]'), ...wrapper.findAll('[data-slot="color-picker-slider-thumb"]')].map(thumb => thumb.attributes('aria-label'))
      wrapper.unmount()
      return names
    }

    expect(await labels()).toEqual(['Saturation et valeur', 'Teinte', 'Opacité'])
    expect(await labels('hsl')).toEqual(['Saturation et luminosité', 'Teinte', 'Opacité'])
    expect(await labels('srgb')).toEqual(['Rouge et vert', 'Bleu', 'Opacité'])
    expect(await labels('oklch')).toEqual(['Chroma et luminosité', 'Teinte', 'Opacité'])
  })

  it('reads the values of the thumbs in the locale', async () => {
    const percent = (value: number) => new Intl.NumberFormat('fr', { style: 'unit', unit: 'percent' }).format(value)
    const degrees = (value: number) => new Intl.NumberFormat('fr', { style: 'unit', unit: 'degree', unitDisplay: 'long' }).format(value)
    const texts = async (space?: string) => {
      const wrapper = await mountSuspended(defineComponent({
        setup() {
          provideLocale(fr)
        },
        render: () => h(ColorPicker, { space, alpha: true, defaultValue: '#408040' } as any)
      }))
      const values = [wrapper.find('[data-slot="color-picker-area-thumb"]'), ...wrapper.findAll('[data-slot="color-picker-slider-thumb"]')].map(thumb => thumb.attributes('aria-valuetext'))
      wrapper.unmount()
      return values
    }

    expect(await texts()).toEqual([`Saturation ${percent(50)}, Luminosité ${percent(50)}`, degrees(120), percent(100)])
    expect(await texts('srgb')).toEqual(['Rouge 64, Vert 128', '64', percent(100)])
  })

  renderEach(ColorPicker, [
    // Props
    ['with defaultValue', { props: { defaultValue: '#0ea5e9' } }],
    ['with modelValue', { props: { modelValue: '#0ea5e9' } }],
    ['with disabled', { props: { disabled: true } }],
    ['with readOnly', { props: { readOnly: true } }],
    ['with name', { props: { name: 'color', defaultValue: '#0ea5e9' } }],
    ['with alpha', { props: { alpha: true, defaultValue: '#0ea5e980' } }],
    ['with space hsl', { props: { space: 'hsl', defaultValue: '#0ea5e9' } }],
    ['with space oklch', { props: { space: 'oklch', defaultValue: '#0ea5e9' } }],
    ['with space srgb', { props: { space: 'srgb', defaultValue: '#0ea5e9' } }],
    ...formats.map(format => [`with format ${format[0]}`, { props: { format: format[0], defaultValue: format[1] } }] satisfies [string, object]),
    ['with ariaLabel', { attrs: { 'aria-label': 'Brand color' } }],
    ['with class', { props: { class: 'w-96' } }],
    ['with ui', { props: { ui: { root: 'gap-8' } } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(ColorPicker, { attrs: { 'aria-label': 'Brand color' } })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('renders an area and a hue slider, with keyboard thumbs', async () => {
    const wrapper = await mountSuspended(ColorPicker)

    expect(wrapper.find('[data-slot="color-picker"]').attributes('role')).toBe('group')
    expect(wrapper.find('[data-slot="color-picker-area-thumb"]').attributes('role')).toBe('slider')
    expect(wrapper.find('[data-slot="color-picker-slider"]').attributes('data-channel')).toBe('hue')
    expect(wrapper.find('[data-slot="color-picker-slider"]').attributes('data-orientation')).toBe('vertical')
    expect(wrapper.findAll('[data-slot="color-picker-slider-thumb"][role="slider"]')).toHaveLength(1)
  })

  it('renders an alpha slider with `alpha`', async () => {
    const wrapper = await mountSuspended(ColorPicker, { props: { alpha: true } })

    expect(wrapper.findAll('[data-slot="color-picker-slider"]').map(slider => slider.attributes('data-channel'))).toEqual(['hue', 'alpha'])
  })

  it('paints the area with a canvas in the spaces no gradient draws', async () => {
    for (const [space, canvas] of [['hsv', false], ['hsl', false], ['srgb', true], ['oklch', true]] as const) {
      const wrapper = await mountSuspended(ColorPicker, { props: { space } })

      expect(wrapper.find('[data-slot="color-picker-area-canvas"]').exists(), space).toBe(canvas)
    }
  })

  it('draws the hue strip from UI SDK\'s spectrum, every hue at full saturation', async () => {
    for (const [space, spectrum] of [[undefined, true], ['hsv', true], ['hsl', true], ['oklch', true], ['srgb', false]] as const) {
      const wrapper = await mountSuspended(ColorPicker, { props: { space } })
      const slider = wrapper.find('[data-slot="color-picker-slider"]')

      expect(slider.classes()).toContain('data-[channel=hue]:bg-(image:--color-slider-spectrum)')
      expect(slider.attributes('style')?.includes('--color-slider-spectrum: linear-gradient'), space).toBe(spectrum)
    }
  })

  describe('emits', () => {
    test('update:modelValue and valueChange on a key, then valueCommit and change', async () => {
      const wrapper = mount(ColorPicker, { props: { defaultValue: '#ff0000' }, attachTo: document.body })
      const thumb = wrapper.find('[data-slot="color-picker-slider-thumb"]')

      ;(thumb.element as HTMLElement).focus()
      await thumb.trigger('keydown', { key: 'ArrowUp' })

      expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
      expect(wrapper.emitted('valueChange')?.[0]?.[1]).toMatchObject({ reason: 'step-key' })
      // A held key commits once, when it comes up
      expect(wrapper.emitted('valueCommit')).toBeUndefined()
      await thumb.trigger('keyup', { key: 'ArrowUp' })
      expect(wrapper.emitted('valueCommit')?.[0]?.[1]).toMatchObject({ reason: 'step-key' })
      expect(wrapper.emitted('change')).toMatchObject([[{ type: 'change' }]])
      wrapper.unmount()
    })

    test('a canceled change keeps the value', async () => {
      const wrapper = mount(ColorPicker, {
        props: { defaultValue: '#ff0000', onValueChange: (_value: string, details: any) => details.cancel() },
        attachTo: document.body
      })
      const thumb = wrapper.find('[data-slot="color-picker-slider-thumb"]')

      ;(thumb.element as HTMLElement).focus()
      await thumb.trigger('keydown', { key: 'ArrowUp' })

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      wrapper.unmount()
    })

    test('readOnly keeps the value', async () => {
      const wrapper = mount(ColorPicker, { props: { defaultValue: '#ff0000', readOnly: true }, attachTo: document.body })
      const thumb = wrapper.find('[data-slot="color-picker-slider-thumb"]')

      ;(thumb.element as HTMLElement).focus()
      await thumb.trigger('keydown', { key: 'ArrowUp' })

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
      wrapper.unmount()
    })
  })

  describe('controller', () => {
    test('exposes its own controller', async () => {
      const wrapper = mount(ColorPicker)
      ;(wrapper.vm as any).controller.setValue('#0ea5e9')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([['#0ea5e9']])
    })

    test('uses the controller it is given', async () => {
      const controller = createColorPickerController()
      const wrapper = mount(ColorPicker, { props: { controller } })
      controller.setValue('#a855f7')
      await flushPromises()

      expect(wrapper.emitted('valueChange')?.[0]?.[1]).toMatchObject({ reason: 'imperative' })
      expect(controller.getValue()).toBe('#a855f7')
    })
  })

  describe('format', () => {
    test('writes the value in its format', async () => {
      const wrapper = mount(ColorPicker, { props: { format: 'srgb' } })
      ;(wrapper.vm as any).controller.setValue('#0ea5e9')
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')).toEqual([['rgb(14 165 233)']])
    })
  })

  describe('native form', () => {
    test('submits the value under its name', async () => {
      const wrapper = mount({
        components: { ColorPicker },
        template: `<form><ColorPicker name="brand" default-value="#f97316" /></form>`
      }, { attachTo: document.body })

      expect([...new FormData(wrapper.find('form').element).entries()]).toEqual([['brand', '#f97316']])
      wrapper.unmount()
    })
  })

  describe('form integration', async () => {
    async function createForm() {
      const state = reactive<{ value?: string }>({ value: '#ff0000' })
      const wrapper = await mountSuspended(UForm, {
        props: {
          state,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (state.value !== '#ff0000')
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slots: {
          default: {
            // @ts-expect-error - Object literal may only specify known properties, and setup does not exist in type
            setup: () => ({ state }),
            components: { UField, UColorPicker },
            template: `
              <UField name="value" label="Brand">
                <UColorPicker v-model="state.value" />
              </UField>
            `
          }
        },
        attachTo: document.body
      })

      return { wrapper }
    }

    test('validates on change', async () => {
      const { wrapper } = await createForm()
      const thumb = wrapper.find('[data-slot="color-picker-slider-thumb"]')

      ;(thumb.element as HTMLElement).focus()
      await thumb.trigger('keydown', { key: 'ArrowUp' })
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')
      wrapper.unmount()
    })

    test('the picker is named by the field label', async () => {
      const { wrapper } = await createForm()
      const fieldLabel = wrapper.findAll('label').find(label => label.text() === 'Brand')!

      expect(wrapper.find('[data-slot="color-picker"]').attributes('aria-labelledby')).toBe(fieldLabel.attributes('id'))
      wrapper.unmount()
    })
  })
})
