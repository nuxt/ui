import { defineComponent } from 'vue'
import { describe, it, expect, test, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import type { FieldProps } from '../../src/runtime/components/Field.vue'
import theme from '#build/ui/field'
import { renderForm } from '../utils/form'
import {
  UInput,
  URadioGroup,
  UTextarea,
  UCheckbox,
  USelect,
  UCombobox,
  UNumberInput,
  USwitch,
  USlider,
  UOtpInput,
  UPasswordInput,
  UField,
  UFileInput,
  UForm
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

const inputComponents = [UInput, URadioGroup, UTextarea, UCheckbox, USelect, UCombobox, UNumberInput, USwitch, USlider, UOtpInput, UPasswordInput, UFileInput]

async function renderFormField(options: {
  props: Partial<FieldProps>
  inputComponent: typeof inputComponents[number]
}) {
  return await mountSuspended(UField, {
    props: options.props,
    slots: {
      default: {
        // @ts-expect-error - Object literal may only specify known properties, and setup does not exist in type
        setup: () => ({ inputComponent: options.inputComponent }),
        components: {
          UField,
          ...inputComponents
        },
        template: `
          <component :is="inputComponent" />
        `
      }
    }
  })
}

// A wrapper component is needed here because of a conflict with the error prop / expose.
// See: https://github.com/nuxt/test-utils/issues/684
const FormFieldWrapper = defineComponent({
  components: {
    UField
  },
  template: `
<UField>
  <template v-for="(_, name) in $slots" #[name]="slotData">
    <slot :name="name" v-bind="slotData" />
  </template>
</UField>`
})

describe('Field', () => {
  const orientations = Object.keys(theme.variants.orientation) as any

  renderEach(FormFieldWrapper, [
    // Props
    ['with label and description', { props: { label: 'Username', description: 'Enter your username' } }],
    ['with help', { props: { help: 'Username must be unique' } }],
    ['with error', { props: { error: 'Username is already taken' } }],
    ['with hint', { props: { hint: 'Use letters, numbers, and special characters' } }],
    ...orientations.map((orientation: string) => [`with orientation ${orientation}`, { props: { label: 'Username', description: 'Enter your username', orientation } }]),
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'relative' } }],
    ['with ui', { props: { ui: { label: 'text-strong' } } }],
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

  it('gives the default slot the `disabled` of the form, and dims with its own only', async () => {
    const wrapper = await mountSuspended({
      components: { UForm, UField },
      template: `<div><UForm disabled>
        <UField v-slot="{ state }" label="A"><i class="form">{{ state.disabled }}</i></UField>
      </UForm>
      <UField v-slot="{ state }" label="B" disabled><i class="field">{{ state.disabled }}</i></UField>
      <UField v-slot="{ state }" label="C"><i class="none">{{ state.disabled }}</i></UField></div>`
    })

    expect(['form', 'field', 'none'].map(name => wrapper.get(`.${name}`).text())).toEqual(['true', 'true', 'false'])
    expect(wrapper.findAll('[data-slot="field"]').map(field => field.attributes('data-disabled'))).toEqual([undefined, '', undefined])
  })

  // UI SDK's Field wires its control once it's mounted: the control's part does it as it renders,
  // and a control on Reka UI is found in the field and wired from there
  async function control(props: Partial<FieldProps>, inputComponent: typeof inputComponents[number]) {
    const wrapper = await renderFormField({ props, inputComponent })
    await flushPromises()
    const root = wrapper.element as HTMLElement
    const idOf = (text: string) => [...root.querySelectorAll<HTMLElement>('[id]')].find(el => el.textContent?.trim() === text)?.id
    const describing = (id: string | undefined) => id ? root.querySelector<HTMLElement>(`[aria-describedby~="${id}"]`) : null
    return { wrapper, root, idOf, describing }
  }

  describe.each(inputComponents.map(inputComponent => [(inputComponent as any).__name, inputComponent]))('%s integration', async (name: string, inputComponent: any) => {
    test('labels the control', async () => {
      const { root } = await control({ label: 'Label' }, inputComponent)
      const label = root.querySelector<HTMLLabelElement>('label[data-slot="field-label"]')!
      expect(label.id).toBeTruthy()

      // A native label points at a control it can label, the others are named by `aria-labelledby`
      const labelled = root.querySelector(`[aria-labelledby~="${label.id}"]`) ?? (label.htmlFor ? root.querySelector(`[id="${label.htmlFor}"]`) : null)
      expect(labelled).not.toBeNull()
      expect(labelled).not.toBe(label)
    })

    if (name === 'Slider') {
      test('binds aria attributes on the thumb', async () => {
        const { root, idOf } = await control({ error: 'Error' }, inputComponent)
        const invalid = root.querySelectorAll('[aria-invalid="true"]')
        expect(invalid).toHaveLength(1)
        expect(invalid[0]!.getAttribute('role')).toBe('slider')
        expect(invalid[0]!.getAttribute('aria-describedby')).toContain(idOf('Error'))
      })
    }

    test('binds hints with aria-describedby', async () => {
      const { idOf, describing } = await control({ hint: 'somehint' }, inputComponent)
      expect(describing(idOf('somehint'))).not.toBeNull()
    })

    test('binds description with aria-describedby', async () => {
      const { idOf, describing } = await control({ description: 'somedescription' }, inputComponent)
      expect(describing(idOf('somedescription'))).not.toBeNull()
    })

    test('binds help with aria-describedby', async () => {
      const { idOf, describing } = await control({ help: 'somehelp' }, inputComponent)
      expect(describing(idOf('somehelp'))).not.toBeNull()
    })

    test('binds error with aria-describedby', async () => {
      const { idOf, describing } = await control({ error: 'someerror' }, inputComponent)
      expect(describing(idOf('someerror'))).not.toBeNull()
    })

    test('binds aria-invalid on error', async () => {
      const { root } = await control({ error: 'someerror' }, inputComponent)
      expect(root.querySelector('[aria-invalid="true"]')).not.toBeNull()
    })

    test('takes no invalid prop, error marks it invalid', async () => {
      const { root } = await control({ invalid: true } as any, inputComponent)
      expect(root.querySelector('[aria-invalid="true"]')).toBeNull()
    })

    test('renders no help when no help prop is provided', async () => {
      const { root } = await control({ label: 'Username', description: 'Enter your username' }, inputComponent)
      expect(root.querySelector('[data-slot="field-help"]')).toBeNull()
      expect(root.querySelectorAll('[data-slot="field-description"]')).toHaveLength(1)
    })
  })

  test('hides an error from the form with error false', async () => {
    const wrapper = await renderForm({
      props: {
        async validate() {
          return [{ name: 'value', message: 'Form error' }, { name: 'other', message: 'Other error' }]
        }
      },
      slotTemplate: `
        <UField name="value" :error="false">
          <UInput v-model="state.value" />
        </UField>
        <UField name="other">
          <UInput v-model="state.other" />
        </UField>
      `
    })
    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(wrapper.text()).not.toContain('Form error')
    expect(wrapper.text()).toContain('Other error')
    expect(wrapper.findAll('[aria-invalid="true"]')).toHaveLength(1)
  })
})
