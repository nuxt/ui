import { reactive } from 'vue'
import type { Reactive } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import type { FormProps } from '../../src/runtime/components/Form.vue'
import {
  UForm,
  UInput,
  UField,
  URadioGroup,
  UTextarea,
  UCheckbox,
  USelect,
  UDateInput,
  UDatePicker,
  UCombobox,
  UAutocomplete,
  UNumberInput,
  UTimeInput,
  USwitch,
  USlider,
  UOtpInput,
  UPasswordInput,
  UCheckboxGroup,
  UFileInput,
  URating,
  UListbox,
  UToggle,
  UToggleGroup
} from '#components'

export async function renderForm(options: {
  state?: Reactive<any>
  props?: Partial<FormProps<any>> & Record<string, any>
  slotVars?: object
  slotTemplate?: string
  fixture?: string
}) {
  const state = options.state ?? reactive({})

  if (options.fixture) {
    const fixture = await import(/* @vite-ignore */ `../components/fixtures/${options.fixture}.vue`).then(c => c.default)
    return await mountSuspended(fixture, {
      props: options.props
    })
  }

  return await mountSuspended(UForm, {
    props: {
      id: '42',
      state,
      ...options.props
    },
    slots: {
      default: {
        // @ts-expect-error - Object literal may only specify known properties, and setup does not exist in type
        setup() {
          return { state, ...options.slotVars }
        },
        components: {
          UField,
          UForm,
          UInput,
          URadioGroup,
          UTextarea,
          UCheckbox,
          USelect,
          UDateInput,
          UDatePicker,
          UCombobox,
          UAutocomplete,
          UNumberInput,
          UTimeInput,
          USwitch,
          USlider,
          UOtpInput,
          UPasswordInput,
          UCheckboxGroup,
          UFileInput,
          URating,
          UListbox,
          UToggle,
          UToggleGroup
        },
        template: options.slotTemplate
      }
    }
  })
}
