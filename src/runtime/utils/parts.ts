import type { Component, ComputedRef, FunctionalComponent, HTMLAttributes, InjectionKey, Slots, VNode } from 'vue'
import { Fragment, computed, defineComponent, h, inject, isVNode, mergeProps, provide } from 'vue'
import { createParts } from '@ui-sdk/vue/primitive'
import type { ComponentThemeConfig, TVTheme, TVThemeCheck } from '../types/tv'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useFieldGroup } from '../composables/useFieldGroup'
import { useFormField } from '../composables/useFormField'
import { get, isUnsafeAs, resolveAs } from './index'
import { tv } from './tv'

type Primitive = Parameters<typeof createParts>[0]

/** Any HTML element, by its tag name. */
export type PartTag = keyof HTMLElementTagNameMap

// One part per primitive, part and element, shared by every instance
const cache = new WeakMap<object, Map<string, Component>>()

/**
 * The parts of a UI SDK primitive, each rendered as the element `as` asks for.
 *
 * UI SDK sets a part's element when the part is created. So a part keeps its ready-made
 * component for its own element, and any other element gets a part built from the primitive
 * with `createParts`, the way UI SDK's "Build Your Own" does. The parts around it find it
 * through the primitive, as they find a ready-made one.
 *
 * `parts` maps each `as` key to its default element and its ready-made part. A single value
 * for `as` is the root. An element that runs or loads code keeps the default.
 *
 * @example
 * const parts = computed(() => partsAs(tabs, props.as, { root: ['div', TabsRoot], list: ['div', TabsList] }))
 */
export function partsAs<K extends string>(primitive: Primitive, as: unknown, parts: Record<K, [tag: string, part: Component]>): Record<K, Component> {
  const defaults = Object.fromEntries(Object.entries<[string, Component]>(parts).map(([key, [tag]]) => [key, tag])) as Record<K, string>
  const tags = resolveAs(as, { root: undefined, ...defaults }) as Record<K, unknown>

  return Object.fromEntries(Object.entries<[string, Component]>(parts).map(([key, [tag, part]]) => {
    const wanted = tags[key as K]
    if (typeof wanted !== 'string' || wanted === tag) {
      return [key, part]
    }

    return [key, partAs(primitive, key, wanted)]
  })) as Record<K, Component>
}

/** One part of a primitive as another element, built once per primitive, part and element. */
function partAs(primitive: Primitive, key: string, tag: string): Component {
  const built = cache.get(primitive) ?? cache.set(primitive, new Map()).get(primitive)!

  // `groupLabel` is the `group-label` slot of the primitive and the `GroupLabel` part
  const slot = key.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)
  const id = `${slot}:${tag}`
  if (!built.has(id)) {
    const name = slot.replace(/(^|-)(\w)/g, (_, _dash, letter: string) => letter.toUpperCase())
    built.set(id, (createParts(primitive, { [slot]: tag } as never) as Record<string, Component>)[name]!)
  }
  return built.get(id)!
}

/**
 * The parts of `partsAs`, each as a ref a template names like any other part: `<TabsRoot>`, `<TabsList>`.
 * `as` is read again when it changes, and a part keeps the type of its ready-made component.
 *
 * @example
 * const { root: TabsRoot, list: TabsList } = usePartsAs(tabs, () => props.as, { root: ['div', Root], list: ['div', List] })
 */
export function usePartsAs<const M extends Record<string, [tag: string, part: Component]>>(primitive: Primitive, as: () => unknown, parts: M): { [K in keyof M]: ComputedRef<M[K][1]> } {
  const resolved = computed(() => partsAs(primitive, as(), parts))

  return Object.fromEntries(Object.keys(parts).map(key => [key, computed(() => resolved.value[key])])) as { [K in keyof M]: ComputedRef<M[K][1]> }
}

type ThemeSlots = Record<string, (props?: Record<string, unknown>) => string>

type PropsOf<C> = C extends abstract new (...args: any) => { $props: infer P } ? P : {}
type SlotsOf<C> = C extends abstract new (...args: any) => { $slots: infer S } ? S : {}

/** A part, or a part and the theme slot it takes its classes from when several parts share one. */
type PartSpec = Component | readonly [part: Component, slot: string]
type PartOf<S> = S extends readonly [infer C, string] ? C : S

/** `as`, on the parts whose element can change. */
type AsProp<K, A> = K extends A ? { as?: PartTag } : {}

/** The slots of the root, each with the slots of the theme as `ui` next to what UI SDK's root gives. */
type RootSlots<C, T extends Record<string, any>, N extends string> = {
  [K in keyof SlotsOf<C> | 'default']?: (props: (K extends keyof SlotsOf<C> ? (NonNullable<SlotsOf<C>[K]> extends (props: infer S) => any ? (unknown extends S ? {} : S) : {}) : {}) & { ui: ComponentThemeConfig<T, N>['ui'] }) => any
}

type Variants<T extends Record<string, any>, N extends string> = Partial<ComponentThemeConfig<T, N>['variants']>

/** The root of the styled parts: UI SDK's root, with the variants of the theme, `ui` and `class`. */
export type StyledRoot<C, T extends Record<string, any>, N extends string, A = never> = new () => {
  $props: Omit<PropsOf<C>, keyof Variants<T, N> | 'class'> & Variants<T, N> & { ui?: ComponentThemeConfig<T, N>['slots'], class?: any } & AsProp<'root', A>
  $slots: RootSlots<C, T, N>
}

/**
 * A styled part: UI SDK's part, typed as it is. It also takes the variants of the theme,
 * for the ones that change per part, like the `color` of one menu item. A button part takes
 * the props of the button instead.
 */
export type StyledPart<C, T extends Record<string, any>, N extends string, K = never, A = never, B = {}, X extends string = never> = new () => {
  $props: (K extends keyof B
    ? Omit<PropsOf<C>, keyof PropsOf<B[K]> | 'class'> & Partial<PropsOf<B[K]>>
    : Omit<PropsOf<C>, Exclude<keyof Variants<T, N>, X> | 'class'> & Omit<Variants<T, N>, X>) & { class?: any } & AsProp<K, A>
  $slots: SlotsOf<C>
}

/**
 * An element of our own in a theme, like the label of a tab: a tag, or a component such as `UAvatar`.
 * Like a part, it takes the variants of the theme that aren't props of its own.
 */
export type StyledElement<C, T extends Record<string, any>, N extends string> = new () => {
  $props: (C extends string
    ? Omit<HTMLAttributes, keyof Variants<T, N> | 'class'> & Variants<T, N>
    : Omit<PropsOf<C>, 'class'> & Omit<Variants<T, N>, keyof PropsOf<C>>) & { class?: any }
  $slots: C extends string ? { default?: () => VNode[] } : SlotsOf<C>
}

/**
 * What `styledParts` returns, by key. `root` is the root, whatever the theme's `root` slot is on.
 * A parts module writes it once and types each export with it: the build can't name the type
 * of a UI SDK part when it is inferred, and writes it out in full for every part.
 */
export type StyledParts<T extends Record<string, any>, N extends string, P extends { root: unknown }, E, A = never, B = {}, X extends string = never> = {
  root: StyledRoot<PartOf<P['root']>, T, N, A>
} & {
  [K in Exclude<keyof P, 'root'>]: StyledPart<PartOf<P[K]>, T, N, K, A, B, X>
} & {
  [K in Exclude<keyof E, 'root'>]: StyledElement<E[K], T, N>
}

/**
 * The variants a form control takes from the Field and the FieldGroup around it, as the
 * assembled components do: the group's size, then the field's, then its own, the field's
 * error color and highlight, and the side of the group it sits on.
 */
export function fieldVariants(props: Record<string, any>, resolved: Record<string, any>) {
  const { size: fieldSize, color, highlight } = useFormField<any>(props)
  const { size: groupSize, orientation } = useFieldGroup<any>(props)

  return () => ({
    size: groupSize.value ?? fieldSize.value ?? resolved.size,
    color: color.value ?? resolved.color,
    highlight: highlight.value ?? resolved.highlight,
    fieldGroup: orientation.value
  })
}

/**
 * The default props of a button part, resolved in its setup: they get its slots, its attributes, the variants
 * of its root, like the `size` of a select for its clear button, and on each render the state of the part.
 */
export type ButtonDefaults = (slots: Slots, attrs: Record<string, unknown>, variants: () => Record<string, any>) => (state: Record<string, any>) => Record<string, unknown>

/** A button part: the component it renders, and the props it gets unless the part sets them. */
type ButtonSpec = readonly [component: Component, defaults?: ButtonDefaults]
type ButtonsOf<B> = { [K in keyof B]: B[K] extends readonly [infer C, ...unknown[]] ? C : never }

export interface StyledPartsOptions<A extends string = string, B extends Record<string, ButtonSpec> = Record<string, ButtonSpec>, X extends string = string> {
  /**
   * The variants that come from around the root and not from its props, like the `size` a Field
   * or a FieldGroup gives. Runs in the root's setup with its props, as given and resolved through
   * `<UTheme>`, and returns them: what is around wins over a `<UTheme>`, and a prop wins over both.
   */
  variants?: (props: Record<string, any>, resolved: Record<string, any>) => () => Record<string, unknown>
  /**
   * The parts UI SDK's root looks for among its children, like the content of a select given `items`:
   * it only recognizes its own part, not one wrapped in ours. The styled root renders these as
   * UI SDK's part directly, with the classes, wherever they sit among its elements.
   */
  direct?: string[]
  /**
   * The primitive of the component and the parts that take `as`, to render as another element.
   * UI SDK sets a part's element when the part is created, so another element is a part built
   * from the primitive, the way UI SDK's "Build Your Own" does.
   */
  as?: { primitive: Primitive, parts: readonly A[] }
  /**
   * The parts that are a button of ours, like the close of a dialog: the component, a `UButton`, and
   * its default props, resolved in the part's setup. The part binds itself to the button, which takes
   * the classes of the theme and the rest of the part's attributes as its props. With a `#render` slot
   * the part is UI SDK's as it is, bound to what the app renders, without the classes of ours.
   */
  buttons?: B
  /**
   * The variants that are also a native attribute of a part, like the `type` of an input.
   * A part takes them as both: the attribute reaches its element and picks the variant.
   */
  attributes?: readonly X[]
}

const contexts = new Map<string, { key: InjectionKey<ComputedRef<ThemeSlots>>, variantsKey: InjectionKey<ComputedRef<Record<string, unknown>>> }>()

/**
 * The parts of a UI SDK component, each with the classes of the theme slot of the same name.
 * The assembled component is built from them, and an app arranges the DOM of a component with them.
 *
 * A `ui` key is the name of its part, so one function pairs them. The root resolves the theme
 * (variants from its props, `<UTheme>`, `app.config.ui.<name>`, `ui`, `class`) and hands the slots
 * to the parts inside it, and to its slots as `ui`. A part's own `class` comes last, so it wins.
 *
 * `elements` are the slots that aren't UI SDK parts, with the tag or the component they render.
 * When UI SDK's root renders no element, `elements.root` is the element the styled root renders
 * around its content.
 *
 * @example
 * const parts = styledParts('tabs', theme, { root: Tabs, list: TabsList }, { label: 'span' })
 */
export function styledParts<T extends TVTheme, N extends string, const P extends { root: PartSpec } & Record<string, PartSpec>, const E extends Record<string, Component | string> = {}, const A extends string = never, const B extends Record<string, ButtonSpec> = {}, const X extends string = never>(
  name: N,
  theme: T & TVThemeCheck<T>,
  parts: P,
  elements?: E,
  options: StyledPartsOptions<A, B, X> = {}
): StyledParts<T, N, P, E, A, ButtonsOf<B>, X> {
  // The sets of parts of one theme share what their roots provide: `FieldDescription` works inside `Field` and inside `FieldSet`
  let context = contexts.get(name)
  if (!context) {
    contexts.set(name, context = { key: Symbol(name), variantsKey: Symbol(`${name}:variants`) })
  }
  const { key, variantsKey } = context
  const kebab = (value: string) => value.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)
  const pascal = (value: string) => kebab(value).replace(/(^|-)(\w)/g, (_, _dash, letter: string) => letter.toUpperCase())

  // A variant with only `true` and `false` is a Boolean prop, so a bare attribute turns it on
  const variants = Object.entries((theme.variants ?? {}) as Record<string, Record<string, unknown>>)
  const variantProps = Object.fromEntries(variants.map(([variant, values]) => [variant, { type: Object.keys(values).every(value => value === 'true' || value === 'false') ? Boolean : null, default: undefined }]))
  const propsOf = (part: Component) => (part as { props?: object }).props ?? {}

  const specOf = (part: string): [Component, string] => Array.isArray(parts[part]) ? parts[part] as unknown as [Component, string] : [parts[part] as Component, part]

  // The variants UI SDK's root takes as options too, like the `orientation` of Tabs
  const [rootPart, rootSlot] = specOf('root')
  const rootOptions = variants.map(([variant]) => variant).filter(variant => variant in propsOf(rootPart))
  const hasRootSlot = rootSlot in (theme.slots ?? {})
  const rootElement = elements?.root

  // The part as the element `as` asks for. An element that runs or loads code keeps the default.
  const takesAs = (part: string) => !!options.as?.parts.includes(part as A)
  const elementOf = (part: string, component: Component, as: unknown) => typeof as === 'string' && !isUnsafeAs(as) ? partAs(options.as!.primitive, part, as) : component

  // A part the theme has no slot for, like a trigger, also works on its own, bound to a controller
  const none = computed<ThemeSlots>(() => ({}))

  function useSlots(part: string, slot = part) {
    const ui = inject(key, undefined)
    if (!ui && slot in (theme.slots ?? {})) {
      throw new Error(`<${pascal(name)}${pascal(part)}> must be used inside <${pascal(name)}>.`)
    }
    return ui ?? none
  }

  // A variant set on a part or an element, and not one of its props, styles it alone
  function splitVariants(component: Component | string, as = false) {
    const own = variants.map(([variant]) => variant).filter(variant => typeof component === 'string' || !(variant in propsOf(component)))

    return (attrs: Record<string, unknown>) => {
      const forwarded: Record<string, unknown> = {}
      const overrides: Record<string, unknown> = {}
      for (const attr in attrs) {
        if (own.includes(attr)) {
          overrides[attr] = attrs[attr] === '' ? true : attrs[attr]
          if (options.attributes?.includes(attr as X)) {
            forwarded[attr] = attrs[attr]
          }
        } else if (!as || attr !== 'as') {
          forwarded[attr] = attrs[attr]
        }
      }
      return { forwarded, overrides }
    }
  }

  // The styled parts of `options.direct`, by component, to find them in the root's slot
  const direct = new Map<unknown, string>()

  // Swaps each direct part for UI SDK's own, through elements and fragments, the way UI SDK's root walks them
  function inline(children: unknown, ui: ThemeSlots): unknown {
    if (!Array.isArray(children)) {
      return children
    }

    return children.map((child) => {
      if (Array.isArray(child)) {
        return inline(child, ui)
      }
      if (!isVNode(child)) {
        return child
      }

      const part = direct.get(child.type)
      if (part) {
        const [component, slot] = specOf(part)
        const { class: own, ...attrs } = child.props ?? {}
        return h(component, { ...attrs, key: child.key ?? undefined, class: ui[slot]!({ class: own }) }, child.children as never)
      }
      if ((typeof child.type === 'string' || child.type === Fragment) && Array.isArray(child.children)) {
        return h(child.type as never, { ...child.props, key: child.key ?? undefined }, inline(child.children, ui) as never)
      }
      return child
    })
  }

  const result: Record<string, Component> = {
    root: defineComponent({
      name: pascal(name),
      inheritAttrs: false,
      props: { ...variantProps, ui: Object, class: null, ...(takesAs('root') ? { as: String } : {}) },
      setup(props, { attrs, slots }) {
        const resolved = useComponentProps(name, props, theme) as Record<string, any>
        const overrides = useComponentOverrides(config => get(config, name))
        const around = options.variants?.(props, resolved)

        // The variants, from the props then from around the root
        const values = computed(() => {
          const result: Record<string, unknown> = {}
          for (const [variant] of variants) {
            result[variant] = resolved[variant]
          }
          return Object.assign(result, around?.())
        })
        provide(variantsKey, values)

        const ui = computed(() => {
          const themed = tv(theme, overrides.value)(values.value) as unknown as ThemeSlots
          const own = resolved.ui as Record<string, unknown> | undefined

          // Without a `ui`, the slots of the theme as they are
          if (!own) {
            return themed
          }

          // The root's `ui` for the slot, then what the part adds: its own `class`, or an item's
          const slotsOf: ThemeSlots = {}
          for (const slot in themed) {
            slotsOf[slot] = slotProps => themed[slot]!({ ...slotProps, class: [own?.[slot], slotProps?.class] })
          }
          return slotsOf
        })
        provide(key, ui)

        return () => {
          const forwarded = { ...attrs, ...Object.fromEntries(rootOptions.map(option => [option, resolved[option]])) }

          // The content gets the slots of the theme as `ui`, next to what UI SDK's root gives
          const content = (state: unknown) => {
            const given = slots.default?.({ ...(state && typeof state === 'object' ? state : {}), ui: ui.value })
            const children = direct.size ? inline(given, ui.value) as VNode[] : given

            // UI SDK's root renders no element: the `root` slot is an element of ours around the content
            return rootElement ? h(rootElement as Component, { 'data-slot': kebab(name), 'class': ui.value.root!({ class: resolved.class }) }, typeof rootElement === 'string' ? children : () => children) : children
          }
          const children: Record<string, unknown> = {}
          for (const slot in slots) {
            children[slot] = (state: unknown) => slots[slot]!({ ...(state && typeof state === 'object' ? state : {}), ui: ui.value })
          }
          if (slots.default || rootElement) {
            children.default = content
          }

          // A root without a `root` slot, like a dialog's, takes no class
          return h(elementOf('root', rootPart, props.as), hasRootSlot && !rootElement ? { class: ui.value[rootSlot]!({ class: resolved.class }), ...forwarded } : forwarded, children)
        }
      }
    })
  }

  for (const part in parts) {
    if (part === 'root') {
      continue
    }

    const [component, slot] = specOf(part)
    const split = splitVariants(component, takesAs(part))
    const button = options.buttons?.[part]

    if (button) {
      result[part] = defineComponent({
        name: `${pascal(name)}${pascal(part)}`,
        inheritAttrs: false,
        setup(_, { attrs, slots }) {
          const ui = useSlots(part, slot)
          const rootVariants = inject(variantsKey, undefined)
          const defaults = button[1]?.(slots, attrs, () => rootVariants?.value ?? {})

          return () => {
            // With `#render`, the part is UI SDK's as it is, bound to what the app renders
            if (slots.render) {
              return h(component, attrs, slots)
            }

            // A button of ours, bound to the part. It takes every attribute that isn't a prop of the part
            // as a prop of its own: its `color` is not the theme's
            const own: Record<string, unknown> = {}
            const rest: Record<string, unknown> = {}
            for (const attr in attrs) {
              if (attr !== 'class') {
                (attr in propsOf(component) ? own : rest)[attr] = attrs[attr]
              }
            }
            return h(component, { ...own, class: ui.value[slot] ? ui.value[slot]({ class: attrs.class }) : attrs.class }, {
              render: ({ props, state }: { props: Record<string, unknown>, state: Record<string, any> }) => h(button[0], mergeProps({ ...defaults?.(state ?? {}), ...rest }, props), slots)
            })
          }
        }
      })
    } else {
      // A function and no instance of its own to set up: a list renders one per item
      const styled: FunctionalComponent = (_, { attrs, slots }) => {
        const ui = useSlots(part, slot)
        const { forwarded, overrides } = split(attrs)

        // A part the theme has no slot for, like a dialog's trigger, keeps its own class
        return h(takesAs(part) ? elementOf(part, component, attrs.as) : component, { ...forwarded, class: ui.value[slot] ? ui.value[slot]({ ...overrides, class: attrs.class }) : attrs.class }, slots)
      }
      styled.displayName = `${pascal(name)}${pascal(part)}`
      styled.inheritAttrs = false
      result[part] = styled
    }

    if (options.direct?.includes(part)) {
      direct.set(result[part], part)
    }
  }

  for (const slot in elements) {
    if (slot === 'root') {
      continue
    }

    const split = splitVariants(elements[slot]!)

    const styled: FunctionalComponent = (_, { attrs, slots }) => {
      const ui = useSlots(slot)
      const { forwarded, overrides } = split(attrs)

      return h(elements[slot] as Component, { 'data-slot': `${kebab(name)}-${kebab(slot)}`, ...forwarded, 'class': ui.value[slot]!({ ...overrides, class: attrs.class }) }, slots)
    }
    styled.displayName = `${pascal(name)}${pascal(slot)}`
    styled.inheritAttrs = false
    result[slot] = styled
  }

  return result as StyledParts<T, N, P, E, A, ButtonsOf<B>, X>
}
