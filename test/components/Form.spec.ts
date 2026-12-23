import { nextTick, reactive, ref, watch } from 'vue'
import { describe, expect, it, beforeEach, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { flushPromises } from '@vue/test-utils'
import * as z from 'zod'
import * as yup from 'yup'
import Joi from 'joi'
import * as valibot from 'valibot'
import { object, string, nonempty, refine } from 'superstruct'
import { renderEach } from '../component-render'
import { renderForm } from '../utils/form'
import UForm from '../../src/runtime/components/Form.vue'
import type { FormProps } from '../../src/runtime/components/Form.vue'

describe('Form', () => {
  const props = { state: {} }

  renderEach(UForm, [
    // Props
    ['with state', { props }],
    ['with name', { props: { ...props, name: 'contact' } }],
    ['with method', { props: { ...props, method: 'get' } }],
    ['with id', { props: { ...props, id: 'id' } }],
    ['with class', { props: { ...props, class: 'gap-4' } }],
    ['with ui', { props: { ...props, ui: { root: 'rounded-lg' } } }],
    // Attrs
    ['with aria-label', { props, attrs: { 'aria-label': 'Contact form' } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Form slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await renderForm({
      fixture: 'FormA11y'
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  renderEach(
    UForm,
    [
      ['zod', {
        schema: z.object({
          email: z.string(),
          password: z.string().min(8, 'Must be at least 8 characters')
        })
      }
      ],
      ['yup', {
        schema: yup.object({
          email: yup.string(),
          password: yup.string().min(8, 'Must be at least 8 characters')
        })
      }
      ],
      ['joi', {
        schema: Joi.object({
          email: Joi.string(),
          password: Joi.string().min(8).messages({
            'string.min': 'Must be at least {#limit} characters'
          })
        })
      }
      ],
      ['valibot', {
        schema: valibot.object({
          email: valibot.string(),
          password: valibot.pipe(valibot.string(), valibot.minLength(8, 'Must be at least 8 characters'))
        })
      }
      ],
      ['superstruct', {
        schema: object({
          email: nonempty(string()),
          password: refine(string(), 'Password', (value) => {
            if (value.length >= 8) return true
            return 'Must be at least 8 characters'
          })
        })
      }],
      ['custom', {
        async validate(state: any) {
          const errs = []
          if (!state.email)
            errs.push({ name: 'email', message: 'Email is required' })
          if (state.password?.length < 8)
            errs.push({
              name: 'password',
              message: 'Must be at least 8 characters'
            })

          return errs
        }
      }
      ]
    ],
    '%s validation works',
    async (_, options) => {
      const onSubmit = vi.fn()

      const wrapper = await renderForm({
        fixture: 'FormBasic',
        props: { ...options, onSubmit }
      })

      const form = wrapper.find('form')
      const email = wrapper.find('#email')
      const password = wrapper.find('#password')

      await email.setValue('bob@dylan.com')
      await password.setValue('short')

      await form.trigger('submit.prevent')
      await flushPromises()

      const formComponent = wrapper.findComponent({ name: 'Form' })
      // @ts-expect-error object is possibly undefined
      expect(formComponent.emitted('error')[0][0].errors).toMatchObject([
        {
          id: 'password',
          name: 'password',
          message: 'Must be at least 8 characters'
        }
      ])

      expect(wrapper.html()).toMatchSnapshot('with error')

      await password.setValue('validpassword')
      await form.trigger('submit.prevent')
      await flushPromises()

      expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
        data: { email: 'bob@dylan.com', password: 'validpassword' }
      }))

      expect(wrapper.html()).toMatchSnapshot('without error')
    }
  )

  describe('api', async () => {
    let wrapper: any
    let form: any
    let state: any

    const onSubmit = vi.fn()
    const onError = vi.fn()

    beforeEach(async () => {
      vi.clearAllMocks()
      wrapper = await renderForm({
        fixture: 'FormBasic',
        props: {
          schema: z.object({
            email: z.email(),
            password: z.string().min(8)
          }),
          onSubmit,
          onError
        }
      })
      form = wrapper.setupState.form.value
      state = wrapper.setupState.state
    })

    it('setErrors works', async () => {
      form.setErrors([{
        name: 'email',
        message: 'this is an error'
      }])

      expect(form.errors).toMatchObject([{
        id: 'email',
        name: 'email',
        message: 'this is an error'
      }])

      await nextTick()

      const emailField = wrapper.find('#emailField')
      expect(emailField.text()).toBe('this is an error')

      const passwordField = wrapper.find('#passwordField')
      expect(passwordField.text()).toBe('')
    })

    it('setErrors with regex works', async () => {
      form.setErrors([{ id: 'email', name: 'email', message: 'this is an error' }])

      expect(form.errors).toMatchObject([{ id: 'email', name: 'email', message: 'this is an error' }])

      form.setErrors([{ id: 'password', name: 'password', message: 'this is another error' }], /email/)
      expect(form.errors).toMatchObject([{ id: 'password', name: 'password', message: 'this is another error' }])

      await nextTick()

      const emailField = wrapper.find('#emailField')
      expect(emailField.text()).toBe('')

      const passwordField = wrapper.find('#passwordField')
      expect(passwordField.text()).toBe('this is another error')
    })

    it('clear works', async () => {
      form.setErrors([{
        id: 'email',
        name: 'email',
        message: 'this is an error'
      }])

      form.clear()

      expect(form.errors).toMatchObject([])

      await flushPromises()

      const emailField = wrapper.find('#emailField')
      expect(emailField.text()).toBe('')

      const passwordField = wrapper.find('#passwordField')
      expect(passwordField.text()).toBe('')
    })

    it('clear with name works', async () => {
      form.setErrors([
        { id: 'email', name: 'email', message: 'this is an error' },
        { id: 'password', name: 'password', message: 'this is another error' }
      ])

      form.clear('email')

      expect(form.errors).toMatchObject([
        { id: 'password', name: 'password', message: 'this is another error' }
      ])

      await nextTick()

      const emailField = wrapper.find('#emailField')
      expect(emailField.text()).toBe('')

      const passwordField = wrapper.find('#passwordField')
      expect(passwordField.text()).toBe('this is another error')
    })

    it('clear with regex works', async () => {
      form.setErrors([
        { id: 'email', name: 'email', message: 'this is an error' },
        { id: 'password', name: 'password', message: 'this is another error' }
      ])

      form.clear(/email/)

      expect(form.errors).toMatchObject([
        { id: 'password', name: 'password', message: 'this is another error' }
      ])

      await nextTick()

      const emailField = wrapper.find('#emailField')
      expect(emailField.text()).toBe('')

      const passwordField = wrapper.find('#passwordField')
      expect(passwordField.text()).toBe('this is another error')
    })

    it('submit error works', async () => {
      await form.submit()

      expect(form.errors).toMatchObject([
        { id: 'email', name: 'email', message: 'Invalid input: expected string, received undefined' },
        { id: 'password', name: 'password', message: 'Invalid input: expected string, received undefined' }
      ])

      expect(onSubmit).not.toHaveBeenCalled()
      expect(onError).toHaveBeenCalledTimes(1)
      expect(onError).toHaveBeenCalledWith(expect.objectContaining({
        errors: [
          { id: 'email', name: 'email', message: 'Invalid input: expected string, received undefined' },
          { id: 'password', name: 'password', message: 'Invalid input: expected string, received undefined' }
        ]
      }))

      const emailField = wrapper.find('#emailField')
      expect(emailField.text()).toBe('Invalid input: expected string, received undefined')

      const passwordField = wrapper.find('#passwordField')
      expect(passwordField.text()).toBe('Invalid input: expected string, received undefined')
    })

    it('validate on submit works', async () => {
      state.email = 'bob@dylan.com'
      state.password = 'strongpassword'

      await form.submit()

      expect(onSubmit).toHaveBeenCalledTimes(1)
      expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
        type: 'submit',
        data: {
          email: 'bob@dylan.com',
          password: 'strongpassword'
        }
      }))

      expect(onError).toHaveBeenCalledTimes(0)
    })

    it('validate works', async () => {
      await expect(form.validate).rejects.toThrow('Form validation exception')

      state.email = 'bob@dylan.com'
      state.password = 'strongpassword'

      expect(await form.validate()).toMatchObject({
        email: 'bob@dylan.com',
        password: 'strongpassword'
      })
    })

    it('getErrors works', async () => {
      await form.submit()
      const errors = form.getErrors()

      expect(errors).toMatchObject([
        { id: 'email', name: 'email', message: 'Invalid input: expected string, received undefined' },
        { id: 'password', name: 'password', message: 'Invalid input: expected string, received undefined' }
      ])
    })

    it('getErrors with regex works', async () => {
      await form.submit()
      const errors = form.getErrors(/email/)

      expect(errors).toMatchObject([
        { id: 'email', name: 'email', message: 'Invalid input: expected string, received undefined' }
      ])
    })

    it.skip('touchedFields works', async () => {
      const email = wrapper.find('#email')

      email.trigger('focus')
      await flushPromises()

      expect(form.touchedFields.has('email')).toBe(true)
      expect(form.touchedFields.has('password')).toBe(false)
    })

    it.skip('dirtyFields works', async () => {
      const email = wrapper.find('#email')

      await email.trigger('change')
      await flushPromises()

      expect(form.dirtyFields.has('email')).toBe(true)
      expect(form.touchedFields.has('email')).toBe(true)

      expect(form.dirtyFields.has('password')).toBe(false)
      expect(form.touchedFields.has('password')).toBe(false)
    })

    it.skip('blurredFields works', async () => {
      const email = wrapper.find('#email')

      email.trigger('blur')
      await flushPromises()

      expect(form.blurredFields.has('email')).toBe(true)
      expect(form.blurredFields.has('password')).toBe(false)
    })

    it('reactivity: touchedFields works on focus', async () => {
      const email = wrapper.find('#email')

      const mockWatchCallback = vi.fn()
      watch(() => form.touchedFields, mockWatchCallback, { deep: true })

      email.trigger('focus')
      await flushPromises()
      expect(mockWatchCallback).toHaveBeenCalled()
    })

    it('reactivity: touchedFields works on change', async () => {
      const email = wrapper.find('#email')

      const mockWatchCallback = vi.fn()
      watch(() => form.touchedFields, mockWatchCallback, { deep: true })

      email.trigger('change')
      await flushPromises()
      expect(mockWatchCallback).toHaveBeenCalled()
    })

    it('reactivity: blurredFields works', async () => {
      const email = wrapper.find('#email')

      const mockWatchCallback = vi.fn()
      watch(() => form.blurredFields, mockWatchCallback, { deep: true })

      email.trigger('blur')
      await flushPromises()
      expect(mockWatchCallback).toHaveBeenCalled()
    })

    it('reactivity: dirtyFields works', async () => {
      const email = wrapper.find('#email')
      const mockWatchCallback = vi.fn()
      watch(() => form.dirtyFields, mockWatchCallback, { deep: true })

      email.trigger('change')
      await flushPromises()
      expect(mockWatchCallback).toHaveBeenCalled()
    })

    it('reactivity: dirty works', async () => {
      const email = wrapper.find('#email')
      expect(form.dirty).toBe(false)

      email.trigger('change')
      await flushPromises()

      expect(form.dirty).toBe(true)
    })

    it('validate with name ignores errors on other fields', async () => {
      await form.submit()
      state.email = 'bob@dylan.com'

      await expect(form.validate({ name: 'email' })).resolves.toBeTruthy()
      expect(await form.validate({ name: 'email', silent: true })).not.toBe(false)
      expect(form.errors).toMatchObject([{ name: 'password' }])
    })
  })

  describe('validation timing', () => {
    const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

    async function type(wrapper: any, selector: string, value: string) {
      const input = wrapper.find(selector)
      input.element.value = value
      await input.trigger('input')
    }

    it('stays clean when submit beats the input debounce', async () => {
      const wrapper: any = await renderForm({ fixture: 'FormBasic', props: { validateOnInputDelay: 50, onSubmit: vi.fn() } })
      const form = wrapper.setupState.form.value

      await type(wrapper, '#email', 'bob@dylan.com')
      expect(form.dirty).toBe(true)

      await form.submit()
      await wait(60)

      expect(form.dirty).toBe(false)
    })

    it('ignores input typed before a submit', async () => {
      const onSubmit = () => {
        wrapper.setupState.state.email = undefined
      }
      const wrapper: any = await renderForm({
        fixture: 'FormBasic',
        props: { validateOnInputDelay: 50, onSubmit, schema: z.object({ email: z.email(), password: z.string().optional() }) }
      })
      const form = wrapper.setupState.form.value

      await wrapper.find('#email').trigger('blur')
      await type(wrapper, '#email', 'bob@dylan.com')
      await form.submit()
      form.clear()
      await wait(60)

      expect(form.errors).toEqual([])
    })

    it('ignores nested input typed before the parent submits', async () => {
      const wrapper: any = await renderForm({ fixture: 'FormNested', props: { onSubmit: vi.fn() } })
      const form = wrapper.setupState.form.value
      Object.assign(wrapper.setupState.state, { email: 'bob@dylan.com', password: 'strongpassword' })

      await wrapper.find('#nested').trigger('blur')
      await type(wrapper, '#nested', 'value')
      await form.submit()
      wrapper.setupState.state.nested.field = undefined
      await wait(350)

      expect(wrapper.find('#nestedField').text()).toBe('')
    })

    it.each([
      ['by name', 'email'],
      ['entirely', undefined]
    ])('still validates a field cleared %s right after the input', async (_, target) => {
      const wrapper: any = await renderForm({
        fixture: 'FormBasic',
        props: { validateOnInputDelay: 50, schema: z.object({ email: z.email(), password: z.string().optional() }) }
      })
      const form = wrapper.setupState.form.value

      await wrapper.find('#email').trigger('blur')
      await type(wrapper, '#email', 'not-an-email')
      form.clear(target)
      await wait(60)

      expect(form.errors).toMatchObject([{ name: 'email' }])
    })

    it('keeps fields edited during an async submit dirty', async () => {
      let resolve!: () => void
      const wrapper: any = await renderForm({
        fixture: 'FormBasic',
        props: { loadingAuto: false, onSubmit: () => new Promise<void>(r => (resolve = r)) }
      })
      const form = wrapper.setupState.form.value

      await type(wrapper, '#email', 'bob@dylan.com')
      const submitting = form.submit()
      await flushPromises()
      await type(wrapper, '#password', 'strongpassword')
      resolve()
      await submitting

      expect([...form.dirtyFields]).toEqual(['password'])
    })

    it('passes the values of the controls it disables on submit', async () => {
      let formData: FormData | undefined
      const wrapper: any = await renderForm({
        fixture: 'FormBasic',
        props: { onSubmit: (event: any) => { formData = event.formData } }
      })

      await type(wrapper, '#email', 'bob@dylan.com')
      await wrapper.find('form').trigger('submit')
      await flushPromises()

      expect(formData?.get('email')).toBe('bob@dylan.com')
    })

    it('drops an older validation that finishes last', async () => {
      const validate = async ({ email }: any) => {
        await wait(email === 'bad' ? 40 : 0)
        return email === 'bad' ? [{ name: 'email', message: 'Bad' }] : []
      }
      const wrapper: any = await renderForm({ fixture: 'FormBasic', props: { validate } })
      const form = wrapper.setupState.form.value
      const email = wrapper.find('#email')

      await email.setValue('bad')
      await email.trigger('change')
      await email.setValue('good')
      await email.trigger('change')
      await wait(50)

      expect(form.errors).toEqual([])
    })
  })

  describe('nested', async () => {
    let wrapper: any
    let form: any
    let state: any

    const onSubmit = vi.fn()
    const onError = vi.fn()

    beforeEach(async () => {
      vi.clearAllMocks()
      wrapper = await renderForm({
        fixture: 'FormNested',
        props: {
          onSubmit,
          onError
        }
      })
      form = wrapper.setupState.form.value
      state = wrapper.setupState.state
    })

    it('submit error works', async () => {
      await form.submit()

      expect(onSubmit).not.toHaveBeenCalled()
      expect(onError).toHaveBeenCalledTimes(1)
      const onErrorCallArgs = onError.mock.lastCall?.[0]
      expect(onErrorCallArgs.errors).toMatchObject([
        { id: 'email', name: 'email', message: 'Invalid input: expected string, received undefined' },
        { id: 'password', name: 'password', message: 'Invalid input: expected string, received undefined' },
        { id: 'nested', name: 'nested.field', message: 'Invalid input: expected string, received undefined' }
      ])

      const nestedField = wrapper.find('#nestedField')
      expect(nestedField.text()).toBe('Invalid input: expected string, received undefined')
    })

    it('submit event contains nested attributes', async () => {
      state.email = 'bob@dylan.com'
      state.password = 'strongpassword'
      state.nested.field = 'nested'

      await form.submit()
      expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ data: { email: 'bob@dylan.com', password: 'strongpassword', nested: { field: 'nested' } } }))
    })

    it('submit works when child is disabled', async () => {
      await form.submit()
      expect(onError).toHaveBeenCalledTimes(1)
      vi.resetAllMocks()

      wrapper.setupState.showNested.value = false
      await nextTick()

      state.email = 'bob@dylan.com'
      state.password = 'strongpassword'

      await form.submit()
      expect(onSubmit).toHaveBeenCalledTimes(1)
      expect(onError).toHaveBeenCalledTimes(0)
    })
  })
  describe('nested API operations', async () => {
    let wrapper: any
    let form: any

    const onSubmit = vi.fn()
    const onError = vi.fn()

    beforeEach(async () => {
      vi.clearAllMocks()
      wrapper = await renderForm({ fixture: 'FormNested', props: { onSubmit, onError } })
      form = wrapper.setupState.form.value
    })

    it('getErrors returns nested errors', async () => {
      await form.submit()
      const errors = form.getErrors()
      expect(errors).toMatchObject([
        { id: 'email', name: 'email' },
        { id: 'password', name: 'password' },
        { id: 'nested', name: 'nested.field' }
      ])
    })

    it('getErrors works with nested paths', async () => {
      await form.submit()
      const nestedErrors = form.getErrors(/nested\./)
      expect(nestedErrors).toMatchObject([
        { id: 'nested', name: 'nested.field' }
      ])
    })

    it('clear with nested forms works', async () => {
      await form.submit()
      form.clear()
      expect(form.errors).toMatchObject({})
    })

    it('setErrors works with nested paths', async () => {
      form.setErrors([
        { name: 'nested.field', message: 'Nested error' }
      ])
      expect(form.errors).toMatchObject([
        { id: 'nested', name: 'nested.field', message: 'Nested error' }
      ])
      await flushPromises()
      expect(wrapper.html()).toContain('Nested error')
    })

    it('clear with nested forms works on root path', async () => {
      await form.submit()
      form.clear('password')
      expect(form.errors).toMatchObject([
        { id: 'email', name: 'email' },
        { id: 'nested', name: 'nested.field' }
      ])
    })

    it('clear works with nested paths', async () => {
      await form.submit()
      form.clear('nested.field')

      expect(form.errors).toMatchObject([
        { id: 'email', name: 'email' },
        { id: 'password', name: 'password' }
      ])
    })

    it('clear with a nested path keeps the other errors of the same nested form', async () => {
      const nestedWrapper: any = await renderForm({ fixture: 'FormNestedFields' })
      const nestedForm = nestedWrapper.setupState.form.value

      await nestedForm.submit()
      expect(nestedForm.errors).toMatchObject([
        { id: 'first', name: 'nested.first' },
        { id: 'second', name: 'nested.second' }
      ])

      nestedForm.clear('nested.first')
      expect(nestedForm.errors).toMatchObject([
        { id: 'second', name: 'nested.second' }
      ])
    })

    it('clear works on nested form name', async () => {
      await form.submit()
      form.clear('nested')
      expect(form.errors).toMatchObject([
        { id: 'email', name: 'email' },
        { id: 'password', name: 'password' }
      ])
    })

    it('clear works with nested regex patterns', async () => {
      await form.submit()
      form.clear(/nested.*/)
      expect(form.errors).toMatchObject([
        { id: 'email', name: 'email' },
        { id: 'password', name: 'password' }
      ])
    })

    it('dirty reflects nested forms', async () => {
      const nestedWrapper: any = await renderForm({ fixture: 'FormNestedFields' })
      const nestedForm = nestedWrapper.setupState.form.value
      const nestedState = nestedWrapper.setupState.state
      expect(nestedForm.dirty).toBe(false)

      await nestedWrapper.find('#first').trigger('change')
      await flushPromises()
      expect(nestedForm.dirty).toBe(true)

      nestedState.nested.first = 'first'
      nestedState.nested.second = 'second'
      await nestedForm.submit()
      expect(nestedForm.dirty).toBe(false)
    })
  })

  describe('apply transform', async () => {
    it.each([
      ['without a schema', {}],
      ['with a validate function', { validate: () => [] }]
    ])('merges an unnamed nested form into a parent %s', async (_, props) => {
      const onSubmit = vi.fn()
      const wrapper: any = await renderForm({ fixture: 'FormNestedTransform', props: { ...props, onSubmit } })

      await wrapper.setupState.form.value.submit()

      expect(onSubmit.mock.lastCall![0].data.field).toBe('ABC')
    })

    it.each([
      [
        'zod',
        z.object({
          value: z.string().transform(value => value.toUpperCase())
        }),
        { value: 'test' },
        { value: 'TEST' }
      ],
      [
        'yup',
        yup.object({
          value: yup.string().transform(value => value.toUpperCase())
        }),
        { value: 'test' },
        { value: 'TEST' }
      ],
      [
        'joi',
        Joi.object({
          value: Joi.string().custom(value => value.toUpperCase())
        }),
        { value: 'test' },
        { value: 'TEST' }
      ],
      [
        'valibot',
        valibot.object({
          value: valibot.pipe(valibot.string(), valibot.transform(v => v.toUpperCase()))
        }),
        { value: 'test' },
        { value: 'TEST' }
      ]
    ])(
      '%s schema transform works',
      async (_name: string, schema: any, input: any, expected: any) => {
        const onSubmit = vi.fn()
        const wrapper = await renderForm({
          fixture: 'FormTransform',
          props: {
            schema,
            onSubmit
          }
        })
        const form = wrapper.setupState.form.value
        const inputEl = wrapper.find('#input')
        inputEl.setValue(input.value)

        form.submit()
        await flushPromises()

        expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
          data: expected
        }))
      }
    )
  })

  it('form field errorPattern works', async () => {
    const wrapper = await renderForm({ fixture: 'FormErrorPattern' })
    const form = wrapper.setupState.form.value
    form.submit()
    await flushPromises()
    expect(wrapper.html()).toContain('Error message')
  })

  it('works with empty fields', async () => {
    const wrapper = await renderForm({ fixture: 'FormEmptyFields' })
    const form = wrapper.setupState.form.value
    form.setErrors([
      { name: 'field1', message: 'Error on field1' },
      { name: 'field2', message: 'Error on field2' },
      { message: 'General error' }
    ])
    await nextTick()
    await flushPromises()

    expect(wrapper.html()).toContain('Error on field1')
    expect(wrapper.html()).toContain('Error on field2')
    expect(wrapper.html()).toContain('General error')
  })

  it('hides the errors and forgets the fields on a native reset', async () => {
    const state = reactive<{ email?: string, plan?: string | null, tos?: boolean }>({ email: 'bad', plan: 'pro', tos: false })
    const wrapper: any = await renderForm({
      state,
      props: {
        validateOnInputDelay: 0,
        schema: z.object({
          email: z.email('Invalid email'),
          // The reset values fail, so a control validating on reset shows an error
          plan: z.literal('pro', 'Choose Pro'),
          tos: z.literal(false, 'Leave it off')
        })
      },
      slotTemplate: `
        <UField name="email" label="Email">
          <UInput id="email" v-model="state.email" />
        </UField>
        <UField name="plan" label="Plan">
          <URadioGroup v-model="state.plan" default-value="free" :items="[{ label: 'Pro', value: 'pro' }, { label: 'Free', value: 'free' }]" />
        </UField>
        <UField name="tos">
          <UCheckbox v-model="state.tos" default-checked label="Terms" />
        </UField>
        <button type="reset">Reset</button>
      `
    })
    const form = wrapper.vm
    // UI SDK hears the reset on the document
    document.body.appendChild(wrapper.element)

    await wrapper.find('#email').setValue('still bad')
    await wrapper.find('#email').trigger('blur')
    await form.submit()
    await flushPromises()
    expect(wrapper.text()).toContain('Invalid email')
    expect(form.dirty).toBe(true)

    ;(wrapper.element as HTMLFormElement).reset()
    await new Promise(resolve => setTimeout(resolve, 10))
    await flushPromises()

    expect(state).toEqual({ email: '', plan: 'free', tos: true })
    expect(form.errors).toEqual([])
    expect(wrapper.text()).not.toContain('Invalid email')
    expect(wrapper.text()).not.toContain('Choose Pro')
    expect(wrapper.text()).not.toContain('Leave it off')
    expect(form.dirty).toBe(false)
    expect(form.touchedFields.size).toBe(0)
    expect(form.blurredFields.size).toBe(0)

    wrapper.unmount()
  })

  it('keeps a reset over a validation that started before it', async () => {
    let release!: () => void
    const wrapper: any = await renderForm({
      props: {
        validate: () => new Promise(resolve => release = () => resolve([{ name: 'email', message: 'Required' }]))
      },
      slotTemplate: `<UField name="email"><UInput id="email" /></UField>`
    })
    document.body.appendChild(wrapper.element)

    const validation = wrapper.vm.validate({ silent: true })
    ;(wrapper.element as HTMLFormElement).reset()
    await new Promise(resolve => setTimeout(resolve, 10))
    release()
    await validation
    await flushPromises()

    expect(wrapper.vm.errors).toEqual([])
    wrapper.unmount()
  })

  it('submits nothing when reset while the submit validates', async () => {
    let release!: (errors: any[]) => void
    const onSubmit = vi.fn()
    const onError = vi.fn()
    const wrapper: any = await renderForm({
      props: {
        validate: () => new Promise(resolve => release = resolve),
        onSubmit,
        onError
      },
      slotTemplate: `<UField name="email"><UInput id="email" /></UField>`
    })
    document.body.appendChild(wrapper.element)

    for (const errors of [[], [{ name: 'email', message: 'Required' }]]) {
      const submit = wrapper.vm.submit()
      ;(wrapper.element as HTMLFormElement).reset()
      await new Promise(resolve => setTimeout(resolve, 10))
      release(errors)
      await submit
      await flushPromises()
    }

    expect(onSubmit).not.toHaveBeenCalled()
    expect(onError).not.toHaveBeenCalled()
    expect(wrapper.vm.errors).toEqual([])
    wrapper.unmount()
  })

  it('keeps its errors and fields when a listener cancels the reset', async () => {
    const wrapper: any = await renderForm({
      props: { validate: () => [{ name: 'email', message: 'Required' }] },
      slotTemplate: `<UField name="email"><UInput id="email" /></UField>`
    })
    document.body.appendChild(wrapper.element)

    await wrapper.find('#email').setValue('typed')
    await wrapper.vm.validate({ silent: true })
    expect(wrapper.vm.dirty).toBe(true)

    wrapper.element.addEventListener('reset', (event: Event) => event.preventDefault())
    ;(wrapper.element as HTMLFormElement).reset()
    await new Promise(resolve => setTimeout(resolve, 10))
    await flushPromises()

    expect(wrapper.vm.errors).toHaveLength(1)
    expect(wrapper.vm.dirty).toBe(true)
    expect((wrapper.find('#email').element as HTMLInputElement).value).toBe('typed')
    wrapper.unmount()
  })

  it('empties the bound controls when the state goes back to undefined', async () => {
    const items = [{ label: 'One', value: 'one' }, { label: 'Two', value: 'two' }]
    const filled = () => ({ select: 'two', radio: 'two', number: 4, checkbox: true, group: ['two'], rating: 3, otp: '12', password: 'secret' })
    const state = reactive<Record<string, any>>(filled())
    const wrapper: any = await renderForm({
      state,
      slotVars: { items },
      slotTemplate: `
        <USelect v-model="state.select" :items="items" aria-label="Select" />
        <URadioGroup v-model="state.radio" :items="items" legend="Radio" />
        <UNumberInput v-model="state.number" aria-label="Number" />
        <UCheckbox v-model="state.checkbox" label="Checkbox" />
        <UCheckboxGroup v-model="state.group" :items="items" legend="Group" />
        <URating v-model="state.rating" aria-label="Rating" />
        <UOtpInput v-model="state.otp" aria-label="Code" />
        <UPasswordInput v-model="state.password" aria-label="Password" />
      `
    })
    await flushPromises()

    const value = (selector: string) => (wrapper.find(selector).element as HTMLInputElement).value
    const shown = () => ({
      select: wrapper.find('[data-slot="select-value"]').text(),
      radio: wrapper.findAll('[data-slot="radio-group"] [role="radio"][aria-checked="true"]').length,
      number: value('[data-slot="number-input-control"]'),
      checkbox: wrapper.find('[role="checkbox"]').attributes('aria-checked'),
      group: wrapper.findAll('[data-slot="checkbox-group"] [role="checkbox"][aria-checked="true"]').length,
      rating: wrapper.findAll('[data-slot="rating"] [data-checked]').length,
      otp: value('[data-slot="otp-input-control"]'),
      password: value('[data-slot="password-input-control"]')
    })
    const before = shown()

    Object.assign(state, Object.fromEntries(Object.keys(filled()).map(key => [key, undefined])))
    await flushPromises()

    expect(before).not.toEqual(shown())
    expect(shown()).toMatchObject({ select: '', radio: 0, number: '', checkbox: 'false', group: 0, rating: 0, otp: '', password: '' })
  })

  it('drops errors of an unmounted form field', async () => {
    const show = ref(true)
    const wrapper: any = await renderForm({
      slotVars: { show },
      slotTemplate: `
        <UField v-if="show" name="email">
          <UInput v-model="state.email" />
        </UField>
      `
    })
    show.value = false
    await nextTick()

    wrapper.vm.setErrors([{ name: 'email', message: 'Error on email' }])

    expect(wrapper.vm.errors).toEqual([])
  })

  it('keeps errors of a remaining radio group field with the same name', async () => {
    const showFirst = ref(true)
    const wrapper: any = await renderForm({
      slotVars: { showFirst },
      slotTemplate: `
        <UField v-if="showFirst" name="value">
          <URadioGroup v-model="state.value" :items="['a', 'b']" />
        </UField>
        <UField name="value">
          <URadioGroup v-model="state.value" :items="['a', 'b']" />
        </UField>
      `
    })
    showFirst.value = false
    await nextTick()
    wrapper.vm.setErrors([{ name: 'value', message: 'Error on value' }])
    expect(wrapper.vm.errors.length).toBe(1)
  })

  it('keeps errors of a remaining form field with the same name', async () => {
    const showSecond = ref(true)
    const wrapper: any = await renderForm({
      slotVars: { showSecond },
      slotTemplate: `
        <UField name="email">
          <UInput v-model="state.email" />
        </UField>
        <UField v-if="showSecond" name="email">
          <UInput v-model="state.email" />
        </UField>
      `
    })
    showSecond.value = false
    await nextTick()
    wrapper.vm.setErrors([{ name: 'email', message: 'Error on email' }])
    expect(wrapper.vm.errors.length).toBe(1)
  })

  describe('state type', () => {
    function defineFormProps<S extends z.ZodType<object, object>>(props: FormProps<S>) {
      return props
    }

    it('accepts empty values', () => {
      const schema = z.object({
        file: z.file(),
        count: z.number(),
        date: z.date(),
        items: z.array(z.object({ quantity: z.number(), price: z.number() })),
        tags: z.array(z.string()).readonly(),
        range: z.tuple([z.number(), z.number()])
      })

      expect(defineFormProps({
        schema,
        state: reactive({
          file: null as File | null,
          count: '' as number | '',
          date: undefined as Date | undefined,
          items: [{ quantity: undefined, price: null }],
          tags: [] as readonly string[],
          range: [0, ''] as [number, number | '']
        })
      })).toBeDefined()
    })

    it('accepts the fields of every member of a union', () => {
      const schema = z.discriminatedUnion('type', [
        z.object({ type: z.literal('a'), a: z.string() }),
        z.object({ type: z.literal('b'), b: z.number() })
      ])

      expect(defineFormProps({
        schema,
        state: reactive({ type: 'a' as 'a' | 'b', a: '', b: undefined as number | undefined })
      })).toBeDefined()
    })

    it('keeps the schema input on the validate param', () => {
      const schema = z.object({ current: z.string(), new: z.string() })

      function validate(state: Partial<z.input<typeof schema>>) {
        return state.current === state.new ? [{ name: 'new', message: 'Must be different' }] : []
      }

      expect(defineFormProps({ schema, validate, state: reactive({ current: undefined, new: undefined }) })).toBeDefined()
    })

    it('rejects values of another shape', () => {
      const schema = z.object({
        name: z.string(),
        count: z.number(),
        items: z.array(z.object({ quantity: z.number() })),
        pair: z.tuple([z.string(), z.number()])
      })

      // @ts-expect-error a string is not assignable to a number field
      expect(defineFormProps({ schema, state: reactive({ count: 'abc' as string }) })).toBeDefined()
      // @ts-expect-error an object is not assignable to a string field
      expect(defineFormProps({ schema, state: reactive({ name: { first: '' } }) })).toBeDefined()
      // @ts-expect-error an object is not assignable to an array field
      expect(defineFormProps({ schema, state: reactive({ items: { quantity: 1 } }) })).toBeDefined()
      // @ts-expect-error a number is not assignable to the string position of a tuple
      expect(defineFormProps({ schema, state: reactive({ pair: [1, 1] as [number, number] }) })).toBeDefined()
    })
  })

  describe('HTML5 validation', () => {
    it('programmatic submit() triggers HTML5 validation and prevents submission when invalid', async () => {
      const onSubmit = vi.fn()

      const wrapper = await renderForm({
        fixture: 'FormHtml5Validation',
        props: { onSubmit }
      })

      const form = wrapper.setupState.form.value

      // Call submit() programmatically (simulates usage in modals with footer buttons)
      await form.submit()
      await flushPromises()

      // Verify form submission was prevented by HTML5 validation
      expect(onSubmit).not.toHaveBeenCalled()
    })

    it('programmatic submit() proceeds when HTML5 validation passes', async () => {
      const onSubmit = vi.fn()

      const wrapper = await renderForm({
        fixture: 'FormHtml5Validation',
        props: { onSubmit }
      })

      const form = wrapper.setupState.form.value
      const state = wrapper.setupState.state

      // Set valid values
      state.email = 'test@example.com'
      state.age = '25'
      state.username = 'validuser'
      await nextTick()

      // Call submit() programmatically
      await form.submit()
      await flushPromises()

      // Verify form submission proceeded
      expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
        data: {
          email: 'test@example.com',
          age: '25',
          username: 'validuser'
        }
      }))
    })

    it('handles nested forms gracefully (renders as div, no HTML5 validation)', async () => {
      const onSubmit = vi.fn()
      // Create a nested form scenario
      const wrapper = await renderForm({
        fixture: 'FormNested',
        props: { onSubmit }
      })

      const form = wrapper.setupState.form.value
      const state = wrapper.setupState.state

      // Set valid values for all fields
      state.email = 'test@example.com'
      state.password = 'strongpassword'
      state.nested = { field: 'value' }

      // Nested forms render as divs, so reportValidity should not be called
      // and submit should work normally
      await form.submit()
      await flushPromises()

      // Verify form submission proceeded (no HTML5 validation on div elements)
      expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
        data: {
          email: 'test@example.com',
          password: 'strongpassword',
          nested: { field: 'value' }
        }
      }))
    })
  })
})
