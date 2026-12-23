<script setup lang="ts">
import * as z from 'zod'
import type { FormSubmitEvent } from '@nuxt/ui'

const schema = z.object({
  input: z.string({ message: 'Please enter your email' }).min(10, 'Must be at least 10 characters'),
  numberInput: z.number({ message: 'Please enter a number' }).min(10, 'Must be at least 10'),
  combobox: z.string().nullable().refine(value => value === 'option-2', {
    message: 'Please select Option 2'
  }),
  comboboxMultiple: z.string().array().refine(values => values.includes('option-2'), {
    message: 'Option 2 must be included'
  }),
  textarea: z.string({ message: 'Please enter a message' }).min(10, 'Must be at least 10 characters'),
  select: z.string({ message: 'Please select an option' }).refine(value => value === 'option-2', {
    message: 'Please select Option 2'
  }),
  selectMultiple: z.array(z.string(), { message: 'Please select at least one option' }).refine(values => values.includes('option-2'), {
    message: 'Option 2 must be included'
  }),
  selectInput: z.string().nullable().refine(value => value === 'option-2', {
    message: 'Please select Option 2'
  }),
  selectInputMultiple: z.string().array().refine(values => values.includes('option-2'), {
    message: 'Option 2 must be included'
  }),
  switch: z.boolean().refine(value => value === true, {
    message: 'Must be enabled'
  }),
  checkbox: z.boolean().refine(value => value === true, {
    message: 'Must be checked'
  }),
  radioGroup: z.string({ message: 'Please select an option' }).refine(value => value === 'option-2', {
    message: 'Please select Option 2'
  }),
  checkboxGroup: z.any().refine(values => !!values?.find((option: any) => option === 'option-2'), {
    message: 'Option 2 must be included'
  }),
  listbox: z.string().nullable().refine(value => value === 'option-2', {
    message: 'Please select Option 2'
  }),
  listboxMultiple: z.string().array().refine(values => values.includes('option-2'), {
    message: 'Option 2 must be included'
  }),
  tags: z.array(z.string(), { message: 'Please add at least one tag' }).min(1, 'Please add at least one tag'),
  dateInput: z.any().refine(value => !!value, {
    message: 'Please select a date'
  }),
  timeInput: z.any().refine(value => !!value, {
    message: 'Please select a time'
  }),
  slider: z.number().min(1, 'Must be greater than 0').max(20, 'Must be less than 20'),
  rating: z.number().min(1, 'Please select a rating').nullable().refine(value => value !== null, 'Please select a rating'),
  pin: z.string().regex(/^\d{5}$/, 'All 5 digits are required'),
  file: z.array(z.file().min(1, 'File is required').max(1024 * 1024, 'File must be less than 1MB').mime('image/png', 'Only PNG images are allowed')).length(1, 'Please upload a file')
})

type Schema = z.input<typeof schema>

const state = reactive<Partial<Schema>>({
  switch: false,
  checkbox: false,
  slider: 0,
  rating: null,
  pin: '',
  file: []
})

const form = useTemplateRef('form')

const items = [
  { label: 'Option 1', value: 'option-1' },
  { label: 'Option 2', value: 'option-2' },
  { label: 'Option 3', value: 'option-3' }
]

const toast = useToast()
async function onSubmit(event: FormSubmitEvent<Schema>) {
  toast.add({ title: 'Success', description: 'The form has been submitted.', color: 'success' })
  console.log(event.data)
}
</script>

<template>
  <UForm ref="form" :state="state" :schema="schema" class="w-full" @submit="onSubmit">
    <div class="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
      <UField label="Input" name="input">
        <UInput v-model="state.input" placeholder="you@example.com" class="w-full" />
      </UField>

      <UField name="numberInput" label="NumberInput">
        <UNumberInput v-model="state.numberInput" placeholder="Enter a number" class="w-full" />
      </UField>

      <UField name="pin" label="OtpInput">
        <UOtpInput v-model="state.pin" :max-length="5" pattern="digits" placeholder="○" />
      </UField>

      <UField name="dateInput" label="DateInput">
        <UDateInput v-model="state.dateInput" class="w-full" />
      </UField>

      <UField name="timeInput" label="TimeInput">
        <UTimeInput v-model="state.timeInput" class="w-full" />
      </UField>

      <UField name="combobox" label="Combobox">
        <UCombobox v-model="state.combobox" :items="items" placeholder="Search an option..." class="w-full" />
      </UField>

      <UField name="comboboxMultiple" label="Combobox (Multiple)">
        <UCombobox v-model="state.comboboxMultiple" multiple :items="items" placeholder="Search options..." class="w-full" />
      </UField>

      <UField name="tags" label="Combobox (Tags)">
        <UCombobox
          v-model="state.tags"
          multiple
          allow-custom-value
          placeholder="Add a tag..."
          class="w-full"
        />
      </UField>

      <UField label="Textarea" name="textarea">
        <UTextarea v-model="state.textarea" placeholder="Write your message..." class="w-full" :rows="1" />
      </UField>

      <UField name="select" label="Select">
        <USelect v-model="state.select" :items="items" placeholder="Choose an option" class="w-full" />
      </UField>

      <UField name="selectMultiple" label="Select (Multiple)">
        <USelect v-model="state.selectMultiple" multiple :items="items" placeholder="Choose options" class="w-full" />
      </UField>

      <div class="hidden md:block" />

      <UField name="selectInput" label="Select (Search)">
        <USelect v-model="state.selectInput" :items="items" input placeholder="Search an option..." class="w-full" />
      </UField>

      <UField name="selectInputMultiple" label="Select (Search, Multiple)">
        <USelect
          v-model="state.selectInputMultiple"
          multiple
          :items="items"
          input
          placeholder="Search options..."
          class="w-full"
        />
      </UField>

      <div class="hidden md:block" />

      <UField name="listbox" label="Listbox">
        <UListbox v-model="state.listbox" :items="items" class="w-full" />
      </UField>

      <UField name="listboxMultiple" label="Listbox (Multiple)">
        <UListbox v-model="state.listboxMultiple" :items="items" multiple class="w-full" />
      </UField>

      <UField name="file" label="FileInput">
        <UFileInput
          v-model="state.file"
          label="Drop your image here"
          description="PNG (max. 1MB)"
          class="w-full"
        />
      </UField>

      <UField name="checkbox" label="Checkbox">
        <UCheckbox v-model="state.checkbox" label="Check me" />
      </UField>

      <UField name="switch" label="Switch">
        <USwitch v-model="state.switch" label="Switch me" />
      </UField>

      <UField name="slider" label="Slider">
        <USlider v-model="state.slider" class="mt-1.5" />
      </UField>

      <UField name="rating" label="Rating">
        <URating v-model="state.rating" />
      </UField>

      <UField name="checkboxGroup">
        <UCheckboxGroup v-model="state.checkboxGroup" legend="CheckboxGroup" :items="items" />
      </UField>

      <UField name="radioGroup">
        <URadioGroup v-model="state.radioGroup" legend="RadioGroup" :items="items" />
      </UField>
    </div>

    <div class="flex gap-2 mt-8">
      <UButton type="submit">
        Submit
      </UButton>

      <UButton variant="outline" @click="form?.clear()">
        Clear
      </UButton>

      <UButton type="reset" color="neutral" variant="outline">
        Reset
      </UButton>
    </div>
  </UForm>
</template>
