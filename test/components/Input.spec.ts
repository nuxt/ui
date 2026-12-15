import { describe, it, expect, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { mount, flushPromises } from '@vue/test-utils'
import Input from '../../src/runtime/components/Input.vue'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import theme from '#build/ui/input'

describe('Input', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any

  renderEach(Input, [
    // Props
    ['with id', { props: { id: 'id' } }],
    ['with name', { props: { name: 'name' } }],
    ['with type', { props: { type: 'password' } }],
    ['with placeholder', { props: { placeholder: 'Search...' } }],
    ['with disabled', { props: { disabled: true } }],
    ['with required', { props: { required: true } }],
    ['with file type', { props: { type: 'file' } }],
    ['with search type', { props: { type: 'search' } }],
    ['with icon', { props: { icon: 'i-lucide-search' } }],
    ['with leading and icon', { props: { leading: true, icon: 'i-lucide-arrow-left' } }],
    ['with leadingIcon', { props: { leadingIcon: 'i-lucide-arrow-left' } }],
    ['with trailing and icon', { props: { trailing: true, icon: 'i-lucide-arrow-right' } }],
    ['with trailingIcon', { props: { trailingIcon: 'i-lucide-arrow-right' } }],
    ['with avatar', { props: { avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with avatar and leadingIcon', { props: { avatar: { src: 'https://github.com/benjamincanac.png' }, leadingIcon: 'i-lucide-arrow-left' } }],
    ['with avatar and trailingIcon', { props: { avatar: { src: 'https://github.com/benjamincanac.png' }, trailingIcon: 'i-lucide-arrow-right' } }],
    ['with loading', { props: { loading: true } }],
    ['with loading and avatar', { props: { loading: true, avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with loading trailing', { props: { loading: true, trailing: true } }],
    ['with loading trailing and avatar', { props: { loading: true, trailing: true, avatar: { src: 'https://github.com/benjamincanac.png' } } }],
    ['with loading trailing and leadingIcon', { props: { loading: true, trailing: true, leadingIcon: 'i-lucide-arrow-left' } }],
    ['with loadingIcon', { props: { loading: true, loadingIcon: 'i-lucide-loader' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { variant } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { variant, highlight: true } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { variant, color: 'neutral' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { variant, color: 'neutral', highlight: true } }]),
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'absolute' } }],
    ['with ui', { props: { ui: { root: 'rounded-full', group: 'ms-4' } } }],
    ['with readOnly', { props: { readOnly: true } }],
    ['with clear', { props: { clear: true, modelValue: 'text' } }],
    // Slots
    ['with default slot', { slots: { default: () => 'Default slot' } }],
    ['with leading slot', { slots: { leading: () => 'Leading slot' } }],
    ['with loading trailing and leading slot', { props: { loading: true, trailing: true }, slots: { leading: () => 'Leading slot' } }],
    ['with trailing slot', { slots: { trailing: () => 'Trailing slot' } }]
  ])

  renderEach(
    Input,
    [
      ['with .trim modifier', { props: { modelModifiers: { trim: true } } }, { input: 'input  ', expected: 'input' }],
      ['with .number modifier', { props: { modelModifiers: { number: true } } }, { input: '42', expected: 42 }],
      ['with .nullable modifier', { props: { modelValue: 'text', modelModifiers: { nullable: true } } }, { input: '', expected: null }],
      ['with .optional modifier', { props: { modelValue: 'text', modelModifiers: { optional: true } } }, { input: '', expected: undefined }],
      ['with .number and .nullable modifiers', { props: { modelModifiers: { number: true, nullable: true } } }, { input: '0', expected: 0 }],
      ['with .number and .optional modifiers', { props: { modelModifiers: { number: true, optional: true } } }, { input: '0', expected: 0 }],
      ['with .number and .nullable modifiers on an empty value', { props: { modelValue: 'text', modelModifiers: { number: true, nullable: true } } }, { input: '', expected: null }],
      ['with .number and .optional modifiers on an empty value', { props: { modelValue: 'text', modelModifiers: { number: true, optional: true } } }, { input: '', expected: undefined }],
      ['with number type and .nullable modifier', { props: { type: 'number', modelModifiers: { nullable: true } } }, { input: '0', expected: 0 }]
    ],
    '%s works',
    async (_nameOrHtml, options, spec) => {
      const wrapper = mount(Input, {
        ...options
      })

      const input = wrapper.find('input')
      await input.setValue(spec.input)

      expect(wrapper.emitted()).toMatchObject({ 'update:modelValue': [[spec.expected]] })
    }
  )

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Input, {
      props: {
        placeholder: 'Enter text...'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  describe('emits', () => {
    test('update:modelValue event', async () => {
      const wrapper = mount(Input)
      const input = wrapper.find('input')
      await input.setValue('bob@dylan.com')
      expect(wrapper.emitted()).toMatchObject({ 'update:modelValue': [['bob@dylan.com']] })
    })

    test('change event', async () => {
      const wrapper = mount(Input)
      const input = wrapper.find('input')
      await input.setValue('bob@dylan.com')
      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
    })

    test('blur event', async () => {
      const wrapper = mount(Input)
      const input = wrapper.find('input')
      await input.trigger('blur')
      expect(wrapper.emitted()).toMatchObject({ blur: [[{ type: 'blur' }]] })
    })
  })

  describe('UI SDK', () => {
    test('emits valueChange with the reason', async () => {
      const wrapper = mount(Input)
      await wrapper.find('input').setValue('bob')
      const [value, details] = wrapper.emitted('valueChange')![0] as [string, { reason: string }]
      expect(value).toBe('bob')
      expect(details.reason).toBe('input-change')
    })

    test('a form reset returns to defaultValue', async () => {
      const wrapper = mount({
        components: { UInput: Input },
        data: () => ({ value: 'ada' }),
        template: '<form><UInput v-model="value" default-value="ada" /></form>'
      }, { attachTo: document.body })

      await wrapper.find('input').setValue('bob')
      expect(wrapper.vm.value).toBe('bob')

      // UI SDK answers a reset once the browser has put the defaults back
      ;(wrapper.element as HTMLFormElement).reset()
      await new Promise(resolve => setTimeout(resolve))
      await flushPromises()
      expect(wrapper.vm.value).toBe('ada')
      expect(wrapper.find('input').element.value).toBe('ada')
      wrapper.unmount()
    })

    test('keeps the text as typed with .number', async () => {
      const wrapper = mount(Input, { props: { modelModifiers: { number: true } } })
      const input = wrapper.find('input')
      await input.setValue('1.50')
      expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([1.5])
      await wrapper.setProps({ modelValue: 1.5 })
      expect((input.element as HTMLInputElement).value).toBe('1.50')
    })

    test('follows the model when it changes', async () => {
      const wrapper = mount(Input, { props: { modelValue: 'a' } })
      await wrapper.setProps({ modelValue: 'b' })
      expect((wrapper.find('input').element as HTMLInputElement).value).toBe('b')
    })

    test('trims the text on change with .trim', async () => {
      const wrapper = mount(Input, { props: { modelModifiers: { trim: true } } })
      const input = wrapper.find('input')
      await input.setValue('  bob  ')
      expect((input.element as HTMLInputElement).value).toBe('bob')
      expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual(['bob'])
    })

    test('clears with the clear button', async () => {
      const wrapper = mount(Input, { props: { 'clear': true, 'modelValue': 'bob', 'onUpdate:modelValue': (value: any) => wrapper.setProps({ modelValue: value }) }, attachTo: document.body })
      await flushPromises()
      const clear = wrapper.find('[data-slot="input-clear"]')
      expect(clear.exists()).toBe(true)
      expect(clear.attributes('aria-label')).toBe('Clear')
      await clear.trigger('click')
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([''])
      expect(document.activeElement).toBe(wrapper.find('input').element)
      expect(wrapper.find('[data-slot="input-clear"]').exists()).toBe(false)
      wrapper.unmount()
    })

    test('clears on Escape with the clear button', async () => {
      const wrapper = mount(Input, { props: { clear: true, modelValue: 'bob' }, attachTo: document.body })
      await flushPromises()
      expect(wrapper.find('[data-slot="input-clear"]').exists()).toBe(true)
      await wrapper.find('input').trigger('keydown', { key: 'Escape' })
      expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([''])
      wrapper.unmount()
    })

    test('exposes its controller', async () => {
      const wrapper = mount(Input)
      ;(wrapper.vm as any).controller.setValue('bob')
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual(['bob'])
      expect((wrapper.vm as any).inputRef).toBe(wrapper.find('input').element)
    })
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[], eagerValidation?: boolean) {
      const wrapper = await renderForm({
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            if (state.value !== 'valid')
              return [{ name: 'value', message: 'Error message' }]
            return []
          }
        },
        slotTemplate: `
        <UField name="value" :eager-validation="eagerValidation">
          <UInput id="input" v-model="state.value" />
        </UField>
        `,
        slotVars: {
          eagerValidation
        }
      })
      const input = wrapper.find('#input')
      return {
        wrapper,
        input
      }
    }

    test('validate on blur works', async () => {
      const { input, wrapper } = await createForm(['blur'])
      await input.trigger('blur')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await input.setValue('valid')
      await input.trigger('blur')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on change works', async () => {
      const { input, wrapper } = await createForm(['change'])
      await input.trigger('change')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      input.setValue('valid')
      await input.trigger('change')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on input works', async () => {
      const { input, wrapper } = await createForm(['input'], true)
      await input.setValue('value')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await input.setValue('valid')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on input without eager validation works', async () => {
      const { input, wrapper } = await createForm(['input'])

      await input.setValue('value')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')

      await input.trigger('blur')

      await input.setValue('values')
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      await input.setValue('valid')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validates a value set from the controller', async () => {
      const { wrapper } = await createForm()
      await (wrapper.vm as any).submit()
      await flushPromises()
      expect(wrapper.text()).toContain('Error message')

      ;(wrapper.findComponent(Input as any) as any).vm.controller.setValue('valid')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })
  })
})
