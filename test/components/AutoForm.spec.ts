import { describe, it, expect, test, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { reactive, ref } from 'vue'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import * as z from 'zod'
import AutoForm, { fieldsFromSchema } from '../../src/runtime/components/AutoForm.vue'
import type { FormSubmitEvent } from '../../src/runtime/types/form'
import type { AutoFormProps, AutoFormField } from '../../src/runtime/components/AutoForm.vue'
import { renderEach } from '../component-render'
import { expectEmitPayloadType } from '../utils/types'

describe('AutoForm', () => {
  const fields = [{
    name: 'email',
    label: 'Email',
    type: 'email',
    error: 'Invalid email format'
  }, {
    name: 'password',
    label: 'Password',
    type: 'password'
  }, {
    name: 'bio',
    label: 'Bio',
    type: 'textarea'
  }, {
    name: 'age',
    label: 'Age',
    type: 'number'
  }, {
    name: 'role',
    label: 'Role',
    type: 'select',
    items: ['Admin', 'Member']
  }, {
    name: 'plan',
    label: 'Plan',
    type: 'radio',
    items: ['Free', 'Pro']
  }, {
    name: 'code',
    label: 'Code',
    type: 'otp',
    length: 4
  }, {
    name: 'notifications',
    label: 'Notifications',
    type: 'switch'
  }, {
    name: 'remember',
    label: 'Remember me',
    type: 'checkbox'
  }] satisfies AutoFormProps['fields']

  const props = { fields }

  const schema = z.object({
    name: z.string().min(2).meta({ title: 'Full name' }),
    website: z.url().optional(),
    role: z.enum(['Developer', 'Designer']).meta({ description: 'Shown on your profile.' }),
    yearsOfExperience: z.number().int().min(0).max(50).default(3),
    newsletter: z.boolean().default(true)
  })

  renderEach(AutoForm, [
    // Props
    ['with fields', { props }],
    ['with schema', { props: { schema } }],
    ['with schema and fields', { props: { schema, fields: [{ name: 'name', placeholder: 'Jane Doe' }, { name: 'bio', type: 'textarea' as const }] } }],
    ['with disabled', { props: { ...props, disabled: true } }],
    ['with loading', { props: { ...props, loading: true } }],
    ['with submit', { props: { ...props, submit: { label: 'Submit' } } }],
    ['without submit', { props: { ...props, submit: false as const } }],
    ['with class', { props: { ...props, class: 'max-w-sm' } }],
    ['with ui', { props: { ...props, ui: { control: 'w-auto' } } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Default' } }],
    ['with submit slot', { props, slots: { submit: () => 'Submit' } }],
    ['with field slot', { props, slots: { 'email-field': () => 'Email field' } }],
    ['with field hint slot', { props, slots: { 'password-hint': () => 'Forgot password?' } }]
  ])

  it('derives fields from a schema with JSON Schema support', () => {
    expect(fieldsFromSchema(schema)).toEqual([
      { name: 'name', label: 'Full name', description: undefined, required: true, defaultValue: undefined, type: 'text', minlength: 2, maxlength: undefined },
      { name: 'website', label: 'Website', description: undefined, required: undefined, defaultValue: undefined, type: 'url', minlength: undefined, maxlength: undefined, modelModifiers: { optional: true } },
      { name: 'role', label: 'Role', description: 'Shown on your profile.', required: true, defaultValue: undefined, type: 'select', items: ['Developer', 'Designer'] },
      { name: 'yearsOfExperience', label: 'Years of experience', description: undefined, required: undefined, defaultValue: 3, type: 'number', min: 0, max: 50, stepSnapping: true },
      { name: 'newsletter', label: 'Newsletter', description: undefined, required: undefined, defaultValue: true, type: 'checkbox' }
    ])
  })

  it('derives what JSON Schema can describe and skips objects and arrays', () => {
    const fields = fieldsFromSchema(z.object({
      birthday: z.date(),
      size: z.union([z.literal('sm'), z.literal('lg')]),
      address: z.object({ city: z.string() }),
      tags: z.array(z.string())
    }))

    expect(fields?.map(field => [field.name, field.type, 'items' in field ? field.items : undefined])).toEqual([
      ['size', 'select', ['sm', 'lg']]
    ])
  })

  it('drops safe integer bounds, reads nested literal unions and fills the email autocomplete', () => {
    const fields = fieldsFromSchema(z.object({
      count: z.number().int(),
      size: z.union([z.literal('sm'), z.literal('lg')]).nullable(),
      email: z.email()
    }))

    expect(fields?.map(field => [field.name, field.type, 'min' in field ? field.min : undefined, 'max' in field ? field.max : undefined, 'items' in field ? field.items : undefined, 'autocomplete' in field ? field.autocomplete : undefined])).toEqual([
      ['count', 'number', undefined, undefined, undefined, undefined],
      ['size', 'select', undefined, undefined, ['sm', 'lg'], undefined],
      ['email', 'email', undefined, undefined, undefined, 'email']
    ])
  })

  it('derives fields from schemas with an id, which JSON Schema references', () => {
    const email = z.email().meta({ id: 'AutoFormEmail', title: 'Your email' })
    const size = z.enum(['sm', 'lg']).meta({ id: 'AutoFormSize' })
    const fields = fieldsFromSchema(z.object({
      email,
      backup: email.nullable(),
      size: size.default('sm')
    }).meta({ id: 'AutoFormUser' }))

    expect(fields?.map(field => [field.name, field.type, field.label, field.defaultValue])).toEqual([
      ['email', 'email', 'Your email', undefined],
      ['backup', 'email', 'Your email', undefined],
      ['size', 'select', 'Size', 'sm']
    ])
  })

  it('follows ids with a slash and ids set on top of another', () => {
    const base = z.email().meta({ id: 'auto-form/base', title: 'Base' })
    const fields = fieldsFromSchema(z.object({ base, alias: base.meta({ id: 'auto-form~alias', title: 'Alias' }) }))

    expect(fields?.map(field => [field.name, field.type, field.label])).toEqual([['base', 'email', 'Base'], ['alias', 'email', 'Alias']])
  })

  it('submits a cleared optional number', async () => {
    const onSubmit = vi.fn()
    const state = { age: 12 }
    const wrapper = await mountSuspended(AutoForm, { props: { state, schema: z.object({ age: z.number().optional() }), onSubmit } })

    await wrapper.find('input').setValue('')
    await wrapper.find('input').trigger('blur')
    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(state.age).toBeUndefined()
    expect(onSubmit).toHaveBeenCalledOnce()
  })

  it('returns no fields for a schema without JSON Schema support', () => {
    expect(fieldsFromSchema({ '~standard': { version: 1, vendor: 'custom', validate: () => ({ value: {} }) } })).toBeUndefined()
    expect(fieldsFromSchema(undefined)).toBeUndefined()
  })

  it('submits an untouched boolean as false', async () => {
    const onSubmit = vi.fn()
    const wrapper = await mountSuspended(AutoForm, { props: { schema: z.object({ agree: z.boolean() }), onSubmit } })

    await wrapper.find('form').trigger('submit')
    await flushPromises()
    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ data: { agree: false } }))
  })

  it('keeps a null boolean default', () => {
    expect(fieldsFromSchema(z.object({ agree: z.boolean().nullable().default(null) }))?.[0]?.defaultValue).toBeNull()
  })

  it('keeps a null default on a nullable format', () => {
    expect(fieldsFromSchema(z.object({ email: z.email().nullable().default(null) }))?.[0]?.defaultValue).toBeNull()
  })

  it('fills the state from default values', async () => {
    const wrapper = await mountSuspended(AutoForm, { props: { schema } })

    expect((wrapper.vm as any).state).toEqual({ yearsOfExperience: 3, newsletter: true })
  })

  it('derives nullable, optional, decimal and reactive schemas', () => {
    const fields = fieldsFromSchema(ref(z.object({
      age: z.number().nullable(),
      price: z.number(),
      note: z.string().nullable(),
      website: z.url().optional(),
      startsAt: z.iso.datetime()
    })).value)

    expect(fields?.map(field => [field.name, field.type, 'stepSnapping' in field ? field.stepSnapping : undefined, 'modelModifiers' in field ? field.modelModifiers : undefined])).toEqual([
      ['age', 'number', false, { nullable: true }],
      ['price', 'number', false, undefined],
      ['note', 'text', undefined, { nullable: true }],
      ['website', 'url', undefined, { optional: true }],
      ['startsAt', 'text', undefined, undefined]
    ])
  })

  it('waits for an async submit handler', async () => {
    let resolve!: () => void
    const wrapper = await mountSuspended(AutoForm, {
      props: { fields: [{ name: 'a' }], loadingAuto: true, onSubmit: () => new Promise<void>(r => (resolve = r)) }
    })

    await wrapper.find('form').trigger('submit')
    await flushPromises()
    expect(wrapper.find('input').attributes('disabled')).toBeDefined()

    resolve()
    await flushPromises()
    expect(wrapper.find('input').attributes('disabled')).toBeUndefined()
  })

  it('disables the submit button while an async submit runs', async () => {
    let resolve!: () => void
    const wrapper = await mountSuspended(AutoForm, {
      props: { fields: [{ name: 'a' }], onSubmit: () => new Promise<void>(r => (resolve = r)) }
    })

    await wrapper.find('form').trigger('submit')
    await flushPromises()
    expect(wrapper.find('button[type="submit"]').attributes('disabled')).toBeDefined()

    resolve()
    await flushPromises()
    expect(wrapper.find('button[type="submit"]').attributes('disabled')).toBeUndefined()
  })

  it('marks a required checkbox as required', async () => {
    const wrapper = await mountSuspended(AutoForm, {
      props: { fields: [{ name: 'terms', type: 'checkbox', label: 'Accept', required: true }] }
    })

    expect(wrapper.find('[role="checkbox"]').attributes('aria-required')).toBe('true')
  })

  it('fills the default value of a field pushed in place', async () => {
    const fields = reactive([{ name: 'name' }]) as AutoFormField[]
    const wrapper = await mountSuspended(AutoForm, { props: { fields } })

    fields.push({ name: 'city', defaultValue: 'London' })
    await flushPromises()
    expect((wrapper.vm as any).state).toEqual({ city: 'London' })
  })

  it('keeps a cleared field empty when the fields change', async () => {
    const schema = z.object({ note: z.string().optional() })
    const wrapper = await mountSuspended(AutoForm, { props: { schema, fields: [{ name: 'note', defaultValue: 'Hello' }] } })
    const input = wrapper.find('input')
    expect(input.element.value).toBe('Hello')

    await input.setValue('')
    // What an inline `:fields` array does each time the parent renders
    await wrapper.setProps({ fields: [{ name: 'note', defaultValue: 'Hello' }] })

    expect(input.element.value).toBe('')
  })

  it('follows a replaced state', async () => {
    const wrapper = await mountSuspended(AutoForm, { props: { fields: [{ name: 'a' }], state: { a: 'one' } } })
    expect(wrapper.find('input').element.value).toBe('one')

    await wrapper.setProps({ state: { a: 'two' } })
    expect(wrapper.find('input').element.value).toBe('two')
  })

  it('leaves validation to the schema', async () => {
    const wrapper = await mountSuspended(AutoForm, { props: { schema } })

    expect(wrapper.find('form').attributes('novalidate')).toBeDefined()
  })

  it('toggles password fields visibility independently', async () => {
    const wrapper = await mountSuspended(AutoForm, {
      props: {
        fields: [{
          name: 'password',
          label: 'Password',
          type: 'password'
        }, {
          name: 'password_confirmation',
          label: 'Password confirmation',
          type: 'password'
        }]
      }
    })

    const inputs = () => wrapper.findAll('input')
    const toggles = wrapper.findAll('button[aria-label="Show password"]')
    expect(toggles).toHaveLength(2)

    // `aria-controls` points to its own input, not a shared one
    expect(toggles[0]!.attributes('aria-controls')).toBe(inputs()[0]!.attributes('id'))
    expect(toggles[1]!.attributes('aria-controls')).toBe(inputs()[1]!.attributes('id'))

    // Revealing the first field does not reveal the second
    await toggles[0]!.trigger('click')
    expect(inputs()[0]!.attributes('type')).toBe('text')
    expect(inputs()[1]!.attributes('type')).toBe('password')
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(AutoForm, {
      props: {
        fields: fields.filter(field => field.type !== 'otp'),
        submit: { label: 'Submit' }
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  test('should have the correct types', () => {
    const schema = z.object({
      email: z.string(),
      rememberMe: z.boolean().default(false)
    })

    expectEmitPayloadType('submit', () => AutoForm({
      schema,
      fields: [{ name: 'email', type: 'email' }]
    })).toEqualTypeOf<[FormSubmitEvent<{ email: string, rememberMe: boolean }>]>()
  })
})
