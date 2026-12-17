import type { VNode } from 'vue'

// UI SDK's types that several components share, re-exported so an app never needs `@ui-sdk/*` as a dependency of its own.
// Each component re-exports its own reason, details, state and option types next to its props.
export type { ActionDetails, ChangeDetails, ChangeOptions, ChangeReason, ChangeSource, CommitDetails, DismissAttemptDetails, DismissAttemptReason, DismissReason, ListFilter, ListHighlightDetails, TextChangeDetails } from '@ui-sdk/core'
export type { ListAnnouncement, SearchFilter } from '@ui-sdk/vue/autocomplete'
export type { MatchSegment } from '@ui-sdk/vue/text-match'
export type { NumberFormat } from '@ui-sdk/vue/number'
export type { DateMatcher, DateMatchers } from '@ui-sdk/vue/calendar'
export type { HourCycle } from '@ui-sdk/vue/time-input'
export type { InputValueChangeReason } from '@ui-sdk/vue/input'

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P] | undefined
}

export type DeepRequired<T> = {
  [P in keyof T]-?: NonNullable<T[P]> extends object ? DeepRequired<NonNullable<T[P]>> : NonNullable<T[P]>
}

export type DynamicSlotsKeys<Name extends string | undefined, Suffix extends string | undefined = undefined> = (
  Name extends string
    ? Suffix extends string
      ? Name | `${Name}-${Suffix}`
      : Name
    : never
)
export type DynamicSlots<
  T extends { slot?: string },
  Suffix extends string | undefined = undefined,
  ExtraProps extends object = {}
> = {
  [K in DynamicSlotsKeys<T['slot'], Suffix>]?: (
    props: { item: Extract<T, { slot: K extends `${infer Base}-${Suffix}` ? Base : K }> } & ExtraProps
  ) => VNode[]
}

export type GetObjectField<MaybeObject, Key extends string> = MaybeObject extends Record<string, any>
  ? MaybeObject[Key]
  : never

// NOTE: `Boolean` could potentially cause casting issues, but have been safe so far.
// https://vuejs.org/guide/components/props.html#boolean-casting
export type AcceptableValue = string | number | bigint | boolean | null
export type ArrayOrNested<T> = T[] | T[][]
export type NestedItem<T> = T extends Array<infer I> ? NestedItem<I> : T
type AllKeys<T> = T extends any ? keyof T : never
type NonCommonKeys<T extends object> = Exclude<AllKeys<T>, keyof T>
type PickTypeOf<T, K extends string | number | symbol> = K extends AllKeys<T>
  ? T extends { [k in K]?: any }
    ? T[K]
    : undefined
  : never
export type MergeTypes<T extends object> = {
  [k in keyof T]: PickTypeOf<T, k>;
} & {
  [k in NonCommonKeys<T>]?: PickTypeOf<T, k>;
}

type IsPrimitive<T> = T extends (string | number | boolean | symbol | bigint | null | undefined)
  ? true
  : false

type IsPlainObject<T> = IsPrimitive<T> extends true
  ? false
  : T extends (
    | readonly any[]
    | ((...args: any[]) => any)
    | Date | RegExp | Map<any, any> | Set<any> | WeakMap<any, any> | WeakSet<any> | Promise<any> | Error
  )
    ? false
    : T extends object ? true
      : false

type DotPathKeys<T> = IsPlainObject<T> extends true
  ? {
      [K in keyof T & string]:
      IsPlainObject<NonNullable<T[K]>> extends true
        ? K | `${K}.${DotPathKeys<NonNullable<T[K]>>}`
        : K
    }[keyof T & string]
  : never

type DotPathValue<T, P extends DotPathKeys<T> | (string & {})>
  = P extends `${infer K}.${infer Rest}`
    ? K extends keyof T
      ? DotPathValue<NonNullable<T[K]>, Rest>
      : never
    : P extends keyof T
      ? T[P]
      : never

export type GetItemKeys<
  I,
  T extends NestedItem<I> = NestedItem<I>
> = (keyof Extract<T, object> & string) | DotPathKeys<Extract<T, object>>

export type GetItemValue<
  I,
  VK extends GetItemKeys<I> | undefined,
  O extends object | undefined = undefined,
  T extends NestedItem<I> = NestedItem<I>
>
  = T extends object
    ? VK extends undefined
      ? T extends O
        ? never
        : T
      : VK extends DotPathKeys<T>
        ? DotPathValue<T, VK>
        : never
    : T

export type GetModelValue<
  I,
  VK extends GetItemKeys<I> | undefined,
  M extends boolean,
  O extends object | undefined = undefined
> = M extends true
  ? GetItemValue<I, VK, O>[]
  : GetItemValue<I, VK, O>

export type GetSelectedItem<
  I,
  M extends boolean,
  O extends object | undefined = undefined
> = M extends true
  ? Exclude<NestedItem<I>, O>[]
  : Exclude<NestedItem<I>, O> | undefined

export type GetModelValueEmits<
  I,
  VK extends GetItemKeys<I> | undefined,
  M extends boolean,
  O extends object | undefined = undefined
> = {
  /** Event handler called when the value changes. */
  'update:modelValue': [value: GetModelValue<I, VK, M, O>]
}

export type StringOrVNode
  = | string
    | VNode
    | (() => VNode)

export type EmitsToProps<T> = {
  [K in keyof T as `on${Capitalize<string & K>}`]: T[K] extends [...args: infer Args]
    ? (...args: Args) => void
    : never
}

export type NonUnion<T> = [T] extends [infer U]
  ? _NonUnion<U, U>
  : never
type _NonUnion<T, U> = U extends any
  ? [T] extends [U]
      ? unknown
      : never
  : never

/** Any `aria-*` and `data-*` attribute, like the ones an item passes to the element of its row. */
export type AriaDataAttributes = {
  [key: `aria-${string}`]: unknown
  [key: `data-${string}`]: unknown
}

/**
 * An item type without its `aria-*` and `data-*` index signatures.
 * An `interface` has no index signature, so an item typed by one fits this and not the item type itself.
 */
export type WithoutAttributes<T> = { [K in keyof T as `aria-${string}` extends K ? never : `data-${string}` extends K ? never : K]: T[K] }

/** An item type, or the same item typed by an `interface`. Spreads over a union: strings stay as they are. */
export type LooseItem<T> = T extends object ? T | WithoutAttributes<T> : T
