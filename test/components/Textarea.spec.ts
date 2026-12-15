import { describe, it, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { flushPromises, mount } from '@vue/test-utils'
import Textarea from '../../src/runtime/components/Textarea.vue'
import theme from '#build/ui/textarea'
import { renderForm } from '../utils/form'
import type { FormInputEvents } from '../../src/module'

describe('Textarea', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any

  renderEach(Textarea, [
    // Props
    ['with id', { props: { id: 'id' } }],
    ['with name', { props: { name: 'name' } }],
    ['with placeholder', { props: { placeholder: 'Search...' } }],
    ['with required', { props: { required: true } }],
    ['with disabled', { props: { disabled: true } }],
    ['with rows', { props: { rows: 5 } }],
    ['with autoResize', { props: { autoResize: true } }],
    ['with autoResize and maxrows', { props: { autoResize: true, rows: 2, maxrows: 5 } }],
    ['with readOnly', { props: { readOnly: true } }],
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
    ['with loadingIcon', { props: { loading: true, loadingIcon: 'i-lucide-loader' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { size } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant}`, { props: { variant } }]),
    ...variants.map((variant: string) => [`with primary variant ${variant} highlight`, { props: { variant, highlight: true } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant}`, { props: { variant, color: 'neutral' } }]),
    ...variants.map((variant: string) => [`with neutral variant ${variant} highlight`, { props: { variant, color: 'neutral', highlight: true } }]),
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'w-48' } }],
    ['with ui', { props: { ui: { root: 'rounded-full', group: 'ms-4' } } }],
    // Slots
    ['with default slot', { slots: { default: () => 'Default slot' } }],
    ['with leading slot', { slots: { leading: () => 'Leading slot' } }],
    ['with trailing slot', { slots: { trailing: () => 'Trailing slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Textarea, {
      props: {
        placeholder: 'Placeholder',
        leadingIcon: 'i-lucide-user',
        trailingIcon: 'i-lucide-check',
        rows: 5,
        required: true
      }
    })
    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  renderEach(
    Textarea,
    [
      ['with .trim modifier', { props: { modelModifiers: { trim: true } } }, { input: 'input  ', expected: 'input' }],
      ['with .number modifier', { props: { modelModifiers: { number: true } } }, { input: '42', expected: 42 }],
      ['with .nullable modifier', { props: { modelValue: 'text', modelModifiers: { nullable: true } } }, { input: '', expected: null }],
      ['with .optional modifier', { props: { modelValue: 'text', modelModifiers: { optional: true } } }, { input: '', expected: undefined }],
      ['with .number and .nullable modifiers', { props: { modelModifiers: { number: true, nullable: true } } }, { input: '0', expected: 0 }],
      ['with .number and .optional modifiers', { props: { modelModifiers: { number: true, optional: true } } }, { input: '0', expected: 0 }],
      ['with .number and .nullable modifiers on an empty value', { props: { modelValue: 'text', modelModifiers: { number: true, nullable: true } } }, { input: '', expected: null }],
      ['with .number and .optional modifiers on an empty value', { props: { modelValue: 'text', modelModifiers: { number: true, optional: true } } }, { input: '', expected: undefined }]
    ],
    '%s works',
    async (_, options, spec) => {
      const wrapper = mount(Textarea, {
        ...options
      })

      const input = wrapper.find('textarea')
      await input.setValue(spec.input)

      expect(wrapper.emitted()).toMatchObject({ 'update:modelValue': [[spec.expected]] })
    }
  )

  describe('emits', () => {
    test('update:modelValue event', async () => {
      const wrapper = mount(Textarea)

      const input = wrapper.find('textarea')
      await input.setValue('bob@dylan.com')

      expect(wrapper.emitted()).toMatchObject({ 'update:modelValue': [['bob@dylan.com']] })
    })

    test('change event', async () => {
      const wrapper = mount(Textarea)

      const input = wrapper.find('textarea')
      await input.setValue('bob@dylan.com')

      expect(wrapper.emitted()).toMatchObject({ change: [[{ type: 'change' }]] })
    })

    test('blur event', async () => {
      const wrapper = mount(Textarea)
      const input = wrapper.find('textarea')
      await input.trigger('blur')
      expect(wrapper.emitted()).toMatchObject({ blur: [[{ type: 'blur' }]] })
    })
  })

  describe('UI SDK', () => {
    test('emits valueChange with the reason', async () => {
      const wrapper = mount(Textarea)
      await wrapper.find('textarea').setValue('bob')
      const [value, details] = wrapper.emitted('valueChange')![0] as [string, { reason: string }]
      expect(value).toBe('bob')
      expect(details.reason).toBe('input-change')
    })

    test('a form reset returns to defaultValue', async () => {
      const wrapper = mount({
        components: { UTextarea: Textarea },
        data: () => ({ value: 'ada' }),
        template: '<form><UTextarea v-model="value" default-value="ada" /></form>'
      }, { attachTo: document.body })

      await wrapper.find('textarea').setValue('bob')
      expect(wrapper.vm.value).toBe('bob')

      // UI SDK answers a reset once the browser has put the defaults back
      ;(wrapper.element as HTMLFormElement).reset()
      await new Promise(resolve => setTimeout(resolve))
      await flushPromises()
      expect(wrapper.vm.value).toBe('ada')
      expect(wrapper.find('textarea').element.value).toBe('ada')
      wrapper.unmount()
    })

    test('submits on Enter with submitShortcut', async () => {
      const onSubmit = vi.fn()
      const wrapper = mount(Textarea, { props: { submitShortcut: 'enter', modelValue: 'bob', onSubmit } })
      const textarea = wrapper.find('textarea')
      await textarea.trigger('keydown', { key: 'Enter', shiftKey: true })
      expect(onSubmit).not.toHaveBeenCalled()
      await textarea.trigger('keydown', { key: 'Enter' })
      expect(onSubmit).toHaveBeenCalledWith('bob', expect.anything())
    })

    test('bounds autoResize with rows and maxrows', async () => {
      const wrapper = mount(Textarea, { props: { autoResize: true, rows: 2, maxrows: 4 } })
      const style = wrapper.find('textarea').attributes('style')
      expect(style).toContain('min-height: calc(2 * 1lh + 2 * var(--ui-control-py))')
      expect(style).toContain('max-height: calc(4 * 1lh + 2 * var(--ui-control-py))')
    })

    test('exposes its controller', async () => {
      const wrapper = mount(Textarea)
      ;(wrapper.vm as any).controller.setValue('bob')
      await flushPromises()
      expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual(['bob'])
      expect((wrapper.vm as any).textareaRef).toBe(wrapper.find('textarea').element)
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
          <UTextarea id="input" v-model="state.value" />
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

      ;(wrapper.findComponent(Textarea as any) as any).vm.controller.setValue('valid')
      await flushPromises()
      expect(wrapper.text()).not.toContain('Error message')
    })
  })
})
