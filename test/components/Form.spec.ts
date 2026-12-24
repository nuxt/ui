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
    ['with ui', { props: { ...props, ui: { base: 'rounded-lg' } } }],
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

  it('drops errors of an unmounted form field', async () => {
    const show = ref(true)
    const wrapper: any = await renderForm({
      slotVars: { show },
      slotTemplate: `
        <UFormField v-if="show" name="email">
          <UInput v-model="state.email" />
        </UFormField>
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
        <UFormField v-if="showFirst" name="value">
          <URadioGroup v-model="state.value" :items="['a', 'b']" />
        </UFormField>
        <UFormField name="value">
          <URadioGroup v-model="state.value" :items="['a', 'b']" />
        </UFormField>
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
        <UFormField name="email">
          <UInput v-model="state.email" />
        </UFormField>
        <UFormField v-if="showSecond" name="email">
          <UInput v-model="state.email" />
        </UFormField>
      `
    })
    showSecond.value = false
    await nextTick()
    wrapper.vm.setErrors([{ name: 'email', message: 'Error on email' }])
    expect(wrapper.vm.errors.length).toBe(1)
  })

  describe('error id of grouped inputs', () => {
    const groups = {
      URadioGroup: '<URadioGroup :items="[\'A\', \'B\']"',
      UCheckboxGroup: '<UCheckboxGroup :items="[\'A\', \'B\']"',
      UToggleGroup: '<UToggleGroup :items="[{ label: \'A\', value: \'a\' }]"',
      UListbox: '<UListbox filter :items="[\'A\', \'B\']"'
    }

    it.each(Object.entries(groups).flatMap(([name, template]) => [
      [name, 'its own id', `${template} />`],
      [name, 'an `id` prop', `${template} id="custom" />`]
    ]))('%s is found with %s', async (_, type, template) => {
      const onError = vi.fn()
      const wrapper = await renderForm({
        props: { onError, validate: () => [{ name: 'value', message: 'Error message' }] },
        slotTemplate: `<UFormField name="value" label="Label">${template}</UFormField>`
      })

      await wrapper.find('form').trigger('submit')
      await flushPromises()

      const { id } = onError.mock.calls[0]![0].errors[0]
      expect(id).toBeTruthy()
      if (type === 'an `id` prop') {
        expect(id).toBe('custom')
      }

      const matches = wrapper.findAll(`[id="${id}"]`)
      expect(matches).toHaveLength(1)
      expect(matches[0]!.attributes('data-slot')).toBe('root')
      expect(wrapper.find('label[data-slot="label"]').attributes('for')).toBeUndefined()
    })
  })

  it('keeps the ids of several groups in one form field apart', async () => {
    const wrapper = await renderForm({
      slotTemplate: `
        <UFormField name="value">
          <URadioGroup :items="['A', 'B']" />
          <URadioGroup :items="['A', 'B']" />
        </UFormField>
      `
    })

    const ids = wrapper.findAll('[id]').map(element => element.attributes('id'))
    expect(wrapper.findAll('[role="radio"]')).toHaveLength(4)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('does not give a listbox the id of an input in the same form field', async () => {
    const wrapper = await renderForm({
      slotTemplate: `
        <UFormField name="value">
          <UListbox :items="['A', 'B']" />
          <UInput id="custom" />
        </UFormField>
      `
    })

    const matches = wrapper.findAll('[id="custom"]')
    expect(matches).toHaveLength(1)
    expect(matches[0]!.element.tagName).toBe('INPUT')
  })

  it('follows the id of a listbox', async () => {
    const id = ref('first')
    const wrapper: any = await renderForm({
      slotVars: { id },
      slotTemplate: `
        <UFormField name="value">
          <UListbox :id="id" :items="['A', 'B']" />
        </UFormField>
      `
    })
    id.value = 'second'
    await nextTick()
    wrapper.vm.setErrors([{ name: 'value', message: 'Error on value' }])
    expect(wrapper.vm.errors[0].id).toBe('second')
    expect(wrapper.find('#second').exists()).toBe(true)
  })

  it('drops the id of an unmounted group', async () => {
    const showFirst = ref(true)
    const wrapper: any = await renderForm({
      slotVars: { showFirst },
      slotTemplate: `
        <UFormField name="value">
          <URadioGroup v-if="showFirst" id="first" :items="['A', 'B']" />
          <URadioGroup id="second" :items="['A', 'B']" />
        </UFormField>
      `
    })
    wrapper.vm.setErrors([{ name: 'value', message: 'Error on value' }])
    expect(wrapper.vm.errors[0].id).toBe('first')

    showFirst.value = false
    await nextTick()
    wrapper.vm.setErrors([{ name: 'value', message: 'Error on value' }])
    expect(wrapper.vm.errors[0].id).toBe('second')
    expect(wrapper.find('#second').exists()).toBe(true)
  })

  it.each(['URadioGroup', 'UCheckboxGroup', 'UListbox', 'UToggleGroup'])('still finds a %s when its id is removed', async (name) => {
    const id = ref<string | undefined>('custom')
    const items = name === 'UToggleGroup' ? [{ label: 'A', value: 'a' }] : ['A', 'B']
    const wrapper: any = await renderForm({
      slotVars: { id, items },
      slotTemplate: `
        <UFormField name="value">
          <${name} :id="id" :items="items" />
        </UFormField>
      `
    })
    id.value = undefined
    await nextTick()
    wrapper.vm.setErrors([{ name: 'value', message: 'Error on value' }])
    expect(wrapper.findAll(`[id="${wrapper.vm.errors[0].id}"]`)).toHaveLength(1)
  })

  it.each(['URadioGroup', 'UCheckboxGroup'])('keeps the item ids of a %s when its id changes', async (name) => {
    const id = ref('first')
    const wrapper = await renderForm({
      slotVars: { id },
      slotTemplate: `
        <UFormField name="value">
          <${name} :id="id" :items="['A', 'B']">
            <template #label="{ item }"><i :data-item-id="item.id" /></template>
          </${name}>
        </UFormField>
      `
    })
    id.value = 'second'
    await nextTick()

    const slotIds = wrapper.findAll('[data-item-id]').map(element => element.attributes('data-item-id'))
    expect(slotIds).toHaveLength(2)
    expect(wrapper.findAll('[role="radio"], [role="checkbox"]').map(element => element.attributes('id'))).toEqual(slotIds)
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
