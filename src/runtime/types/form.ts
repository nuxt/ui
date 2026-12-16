import type { StandardSchemaV1 } from '@standard-schema/spec'
import type { ComputedRef, DeepReadonly, Ref } from 'vue'
import type { GetObjectField } from './utils'
import type { Struct as SuperstructSchema } from 'superstruct'

export interface Form<S extends FormSchema> {
  validate<T extends boolean>(opts?: { name?: keyof FormData<S, false> | (keyof FormData<S, false>)[], silent?: boolean, nested?: boolean, transform?: T }): Promise<FormData<S, T> | false>
  clear (path?: keyof FormData<S, false> | string | RegExp): void
  errors: Ref<FormErrorWithId[]>
  setErrors (errs: FormError[], name?: keyof FormData<S, false> | string | RegExp): void
  getErrors (name?: keyof FormData<S, false> | string | RegExp): FormErrorWithId[]
  submit (): Promise<void>
  disabled: ComputedRef<boolean>
  dirty: ComputedRef<boolean>
  loading: Ref<boolean>

  dirtyFields: ReadonlySet<DeepReadonly<keyof FormData<S, false>>>
  touchedFields: ReadonlySet<DeepReadonly<keyof FormData<S, false>>>
  blurredFields: ReadonlySet<DeepReadonly<keyof FormData<S, false>>>
}

export type FormSchema<I extends object = object, O extends object = I>
  = | SuperstructSchema<any, any>
    | StandardSchemaV1<I, O>

// Define a utility type to infer the input type based on the schema type
export type InferInput<Schema> = Schema extends StandardSchemaV1 ? StandardSchemaV1.InferInput<Schema>
  : Schema extends SuperstructSchema<infer I, any> ? I
    : never

// Define a utility type to infer the output type based on the schema type
export type InferOutput<Schema> = Schema extends StandardSchemaV1 ? StandardSchemaV1.InferOutput<Schema>
  : Schema extends SuperstructSchema<infer O, any> ? O
    : never

type FormStateLeaf = Date | Blob | RegExp | Map<any, any> | Set<any> | ((...args: any[]) => any)

type FormStateValue<T> = T extends FormStateLeaf ? T | null | undefined
  : T extends object ? { [K in keyof T]?: FormStateValue<T[K]> } | null | undefined
    : T extends number | bigint ? T | '' | null | undefined
      : T | null | undefined

// The state holds the fields before validation: any value can be empty and a cleared number input holds an empty string
export type FormState<S extends FormSchema> = NonNullable<FormStateValue<InferInput<S>>>

export type FormData<S extends FormSchema, T extends boolean = true> = T extends true ? InferOutput<S> : InferInput<S>

export type FormInputEvents = 'input' | 'blur' | 'change' | 'focus'

export interface FormError<P extends string = string> {
  name?: P
  message: string
}

export interface FormErrorWithId extends FormError {
  id?: string
}

export type FormSubmitEvent<T> = SubmitEvent & {
  data: T
  /**
   * The values of the form controls, read when the form was submitted.
   * Use it instead of `new FormData(event.target)`, which reads the controls `loadingAuto` has disabled.
   */
  formData: globalThis.FormData
}

export type FormValidationError = {
  errors: FormErrorWithId[]
  children?: FormErrorWithId[]
}

export type FormErrorEvent = SubmitEvent & FormValidationError

export type FormEventType = FormInputEvents

export type FormChildAttachEvent<S extends FormSchema> = {
  type: 'attach'
  formId: string | number
  validate: Form<any>['validate']
  clearDirty: () => void
  reset: () => void
  name?: string
  api: Form<S>
}

export type FormChildDetachEvent = {
  type: 'detach'
  formId: string | number
}

export type FormInputEvent<T extends object> = {
  type: FormEventType
  name: keyof T
  eager?: boolean
  track?: boolean
  validate?: boolean
}

export type FormEvent<T extends object>
  = | FormInputEvent<T>
    | FormChildAttachEvent<any>
    | FormChildDetachEvent

export interface FormInjectedOptions {
  disabled?: boolean
  validateOnInputDelay?: number
}

export interface FormFieldInjectedOptions<T> {
  name?: string
  size?: GetObjectField<T, 'size'>
  error?: string | boolean
  eagerValidation?: boolean
  validateOnInputDelay?: number
  errorPattern?: RegExp
  disabled?: boolean
}

export interface ValidateReturnSchema<T> {
  result: T
  errors: FormError[] | null
}

export class FormValidationException extends Error {
  formId: string | number
  errors: FormErrorWithId[]

  constructor(formId: string | number, errors: FormErrorWithId[]) {
    super('Form validation exception')
    this.formId = formId
    this.errors = errors
    Object.setPrototypeOf(this, FormValidationException.prototype)
  }
}
