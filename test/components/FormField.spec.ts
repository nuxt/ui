import { defineComponent, h, nextTick, ref } from 'vue'
import { describe, it, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import type { FormFieldProps } from '../../src/runtime/components/FormField.vue'
import theme from '#build/ui/form-field'
import {
  UInput,
  URadioGroup,
  UTextarea,
  UCheckbox,
  USelect,
  USelectMenu,
  UInputMenu,
  UInputNumber,
  USwitch,
  USlider,
  UPinInput,
  UFormField,
  UFileUpload
} from '#components'

// Mock useId to force a consistent return value in Nuxt and Vue. This is required to test aria attributes.
// `vi.mock` is hoisted to the top of the module, so it must live at the top level to reflect its actual execution order.
vi.mock('vue', async () => {
  const actual = await vi.importActual('vue')
  return {
    ...actual,
    useId: () => 'v-0-0' // Static value matching Nuxt's format
  }
})

const inputComponents = [UInput, URadioGroup, UTextarea, UCheckbox, USelect, USelectMenu, UInputMenu, UInputNumber, USwitch, USlider, UPinInput, UFileUpload]

// The interactive element(s) of each control, used to assert they are actually disabled.
const controlSelectors: Record<string, string> = {
  Input: 'input',
  RadioGroup: '[role="radio"]',
  Textarea: 'textarea',
  Checkbox: '[role="checkbox"]',
  Select: '[role="combobox"]',
  SelectMenu: 'button[data-slot="base"]',
  InputMenu: 'input[role="combobox"]',
  InputNumber: 'input[role="spinbutton"], button',
  Switch: '[role="switch"]',
  Slider: '[role="slider"]',
  PinInput: 'input[data-slot="base"]',
  FileUpload: 'input[type="file"], [role="button"]'
}

// Props some controls need to render their interactive elements.
const controlProps: Record<string, Record<string, any>> = {
  RadioGroup: { items: ['A', 'B'] }
}

async function renderFormField(options: {
  props: Partial<FormFieldProps>
  inputComponent: typeof inputComponents[number]
  inputProps?: Record<string, any>
}) {
  return await mountSuspended(UFormField, {
    props: options.props,
    slots: {
      default: {
        // @ts-expect-error - Object literal may only specify known properties, and setup does not exist in type
        setup: () => ({ inputComponent: options.inputComponent, inputProps: options.inputProps }),
        components: {
          UFormField,
          ...inputComponents
        },
        template: `
          <component :is="inputComponent" v-bind="inputProps" />
        `
      }
    }
  })
}

// A wrapper component is needed here because of a conflict with the error prop / expose.
// See: https://github.com/nuxt/test-utils/issues/684
const FormFieldWrapper = defineComponent({
  components: {
    UFormField
  },
  template: `
<UFormField>
  <template v-for="(_, name) in $slots" #[name]="slotData">
    <slot :name="name" v-bind="slotData" />
  </template>
</UFormField>`
})

describe('FormField', () => {
  const sizes = Object.keys(theme.variants.size) as any
  const orientations = Object.keys(theme.variants.orientation) as any

  renderEach(FormFieldWrapper, [
    // Props
    ['with label and description', { props: { label: 'Username', description: 'Enter your username' } }],
    ['with required', { props: { label: 'Username', required: true } }],
    ['with disabled', { props: { label: 'Username', description: 'Enter your username', hint: 'Optional', help: 'Username must be unique', disabled: true } }],
    ['with disabled and error', { props: { label: 'Username', error: 'Username is already taken', disabled: true } }],
    ['with help', { props: { help: 'Username must be unique' } }],
    ['with error', { props: { error: 'Username is already taken' } }],
    ['with hint', { props: { hint: 'Use letters, numbers, and special characters' } }],
    ...sizes.map((size: string) => [`with size ${size}`, { props: { label: 'Username', description: 'Enter your username', size } }]),
    ...orientations.map((orientation: string) => [`with orientation ${orientation}`, { props: { label: 'Username', description: 'Enter your username', orientation } }]),
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'relative' } }],
    ['with ui', { props: { ui: { label: 'text-highlighted' } } }],
    // Slots
    ['with default slot', { slots: { default: () => 'Default slot' } }],
    ['with label slot', { slots: { label: () => 'Label slot' } }],
    ['with description slot', { slots: { description: () => 'Description slot' } }],
    ['with error slot', { slots: { error: () => 'Error slot' } }],
    ['with hint slot', { slots: { hint: () => 'Hint slot' } }],
    ['with help slot', { slots: { help: () => 'Help slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(FormFieldWrapper, {
      props: {
        label: 'Username',
        description: 'Enter your username',
        help: 'Username must be unique',
        hint: 'Use letters, numbers, and special characters',
        error: 'Username is already taken'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  test.each([
    ['error', { error: true }, 'v-0-0-error'],
    ['label', { hint: 'somehint' }, 'v-0-0-hint']
  ])('updates aria-describedby when a conditional %s slot is toggled', async (name, props, id) => {
    const visible = ref(false)
    const Parent = defineComponent({
      setup() {
        return () => h(UFormField, props, {
          default: () => h(UInput),
          ...(visible.value ? { [name]: () => 'Slot' } : {})
        })
      }
    })

    const wrapper = await mountSuspended(Parent)
    const input = wrapper.find('input')
    expect(input.attributes('aria-describedby')).toBeUndefined()

    visible.value = true
    await nextTick()
    expect(input.attributes('aria-describedby')).toBe(id)

    visible.value = false
    await nextTick()
    expect(input.attributes('aria-describedby')).toBeUndefined()
  })

  describe.each(inputComponents.map(inputComponent => [(inputComponent as any).__name, inputComponent]))('%s integration', async (name: string, inputComponent: any) => {
    if (name === 'RadioGroup') {
      test('unbinds label for', async () => {
        const wrapper = await renderFormField({
          props: { label: 'Label' },
          inputComponent
        })

        const label = wrapper.find('label[for=v-0-0]')
        expect(label.exists()).toBe(false)
      })
    } else {
      test('binds label for', async () => {
        const wrapper = await renderFormField({
          props: { label: 'Label' },
          inputComponent
        })
        const label = wrapper.find('label[for=v-0-0]')
        expect(label.exists()).toBe(true)

        const input = wrapper.find('[id=v-0-0]')
        expect(input.exists()).toBe(true)
      })
    }

    if (name === 'Slider') {
      test('binds aria attributes on the thumb', async () => {
        const wrapper = await renderFormField({
          props: { error: 'Error' },
          inputComponent
        })

        const invalid = wrapper.findAll('[aria-invalid="true"]')
        expect(invalid).toHaveLength(1)
        expect(invalid[0]!.attributes('role')).toBe('slider')
        expect(invalid[0]!.attributes('aria-describedby')).toBe('v-0-0-error')
      })
    }

    test('disables the control when disabled', async () => {
      const wrapper = await renderFormField({
        props: { label: 'Label', disabled: true },
        inputComponent,
        inputProps: controlProps[name]
      })

      const controls = wrapper.findAll(controlSelectors[name]!)
      expect(controls.length).toBeGreaterThan(0)
      for (const control of controls) {
        expect(control.attributes('disabled') !== undefined || control.attributes('aria-disabled') === 'true').toBe(true)
      }
    })

    test('binds hints with aria-describedby', async () => {
      const wrapper = await renderFormField({
        props: { label: 'Label', hint: 'somehint' },
        inputComponent
      })

      const attr = wrapper.find('[aria-describedby=v-0-0-hint]')
      expect(attr.exists()).toBe(true)
    })

    test('does not bind hint with aria-describedby without label', async () => {
      const wrapper = await renderFormField({
        props: { hint: 'somehint' },
        inputComponent
      })

      const attr = wrapper.find('[aria-describedby*=v-0-0-hint]')
      expect(attr.exists()).toBe(false)
    })

    test('binds description with aria-describedby', async () => {
      const wrapper = await renderFormField({
        props: { description: 'somedescription' },
        inputComponent
      })

      const attr = wrapper.find('[aria-describedby=v-0-0-description]')
      expect(attr.exists()).toBe(true)
    })

    test('binds error with aria-describedby', async () => {
      const wrapper = await renderFormField({
        props: { error: 'someerror' },
        inputComponent
      })

      const attr = wrapper.find('[aria-describedby=v-0-0-error]')
      expect(attr.exists()).toBe(true)
    })

    test('binds aria-invalid on error', async () => {
      const wrapper = await renderFormField({
        props: { error: 'someerror' },
        inputComponent
      })

      const attr = wrapper.find('[aria-invalid=true]')
      expect(attr.exists()).toBe(true)
    })

    test('binds aria-invalid without aria-describedby when error is true', async () => {
      const wrapper = await renderFormField({
        props: { error: true },
        inputComponent
      })

      const attr = wrapper.find('[aria-invalid=true]')
      expect(attr.exists()).toBe(true)
      expect(attr.attributes('aria-describedby')).toBeUndefined()
    })

    test('does not bind help with aria-describedby when error is shown', async () => {
      const wrapper = await renderFormField({
        props: { error: 'someerror', help: 'somehelp' },
        inputComponent
      })

      const attr = wrapper.find('[aria-describedby=v-0-0-error]')
      expect(attr.exists()).toBe(true)
    })

    test('renders id for aria describedby when help prop is provided', async () => {
      const wrapper = await renderFormField({
        props: { help: 'somehelp' },
        inputComponent
      })

      const attr = wrapper.find('[id=v-0-0-help]')
      expect(attr.exists()).toBe(true)
    })

    test('renders no id for aria describedby when no help prop is provided', async () => {
      const wrapper = await renderFormField({
        props: { label: 'Username', description: 'Enter your username' },
        inputComponent
      })

      const attr = wrapper.find('[id=v-0-0-help]')
      expect(attr.exists()).toBe(false)
    })
  })
})
