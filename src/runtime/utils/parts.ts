import type { Component, ComputedRef, FunctionalComponent, HTMLAttributes, InjectionKey, Slots, VNode } from 'vue'
import { Fragment, camelize, computed, defineComponent, h, inject, isVNode, mergeProps, provide, toHandlerKey } from 'vue'
import { createParts, providePartAttributes } from '@ui-sdk/vue/primitive'
import type { ComponentThemeConfig, TVTheme, TVThemeCheck } from '../types/tv'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useButtonGroup } from '../composables/useButtonGroup'
import { useFormField } from '../composables/useFormField'
import { get, isUnsafeAs, resolveAs } from './index'
import { tv } from './tv'

type Primitive = Parameters<typeof createParts>[0]

/** Any HTML element, by its tag name. */
export type PartTag = keyof HTMLElementTagNameMap

// One part per primitive, part and element, shared by every instance. `as` can come from data,
// so each primitive keeps the parts it used last and builds an evicted one again when asked.
const cache = new WeakMap<object, Map<string, Component>>()
const CACHE_SIZE = 32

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
  let part = built.get(id)
  if (part) {
    built.delete(id)
  } else {
    const name = slot.replace(/(^|-)(\w)/g, (_, _dash, letter: string) => letter.toUpperCase())
    part = (createParts(primitive, { [slot]: tag } as never) as Record<string, Component>)[name]!
    if (built.size >= CACHE_SIZE) built.delete(built.keys().next().value!)
  }
  built.set(id, part)
  return part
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

/**
 * A primitive whose parts take the classes of a theme, and the theme slot of each of its slots
 * that isn't named like it. A slot set to `false` keeps its attributes as they are.
 */
export type ThemedPrimitive = Primitive | readonly [primitive: Primitive, slots: Record<string, string | false>]

export interface PartClassesOptions {
  /** The variants a part takes as an attribute, to style that part alone, like the `color` of one menu item. */
  variants?: readonly string[]
  /** The variants that are also a native attribute of a part, like the `type` of an input: they reach its element too. */
  attributes?: readonly string[]
  /** The theme slots whose parts bind their classes themselves, like a part whose variants are its own props. */
  bound?: readonly string[]
  /** The only theme slots that go to parts, when other slots of the theme are elements of ours. */
  only?: readonly string[]
}

const camel = (value: string) => value.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase())

/**
 * Gives the parts of each primitive below the calling component the classes of its theme slot, through
 * UI SDK's `providePartAttributes`: no component around a part, and the same DOM as a `:class` on it.
 * A part's slot names its theme slot (`tab-icon` is `tabIcon`), `own` is the component's `ui` prop, under
 * the part's own `class`. A part given `unstyled` keeps UI SDK's attributes, like one bound through `#render`.
 *
 * @example
 * usePartClasses([tabs], () => ui.value, () => props.ui)
 */
export function usePartClasses(primitives: readonly ThemedPrimitive[], ui: () => ThemeSlots, own?: () => Record<string, any> | undefined, options: PartClassesOptions = {}) {
  const variants = new Set(options.variants)
  const attributes = new Set(options.attributes)
  const bound = new Set(options.bound)
  const only = options.only && new Set(options.only)

  for (const spec of primitives) {
    const [primitive, slots] = Array.isArray(spec) ? spec as readonly [Primitive, Record<string, string | false>] : [spec as Primitive, undefined]

    providePartAttributes(primitive as never, (slot: string, given: Record<string, unknown>) => {
      if (given.unstyled !== undefined && given.unstyled !== false) {
        const { unstyled: _, ...rest } = given
        return rest
      }

      const themeSlot = slots?.[slot] ?? camel(slot)
      const classes = themeSlot !== false && !bound.has(themeSlot) && (!only || only.has(themeSlot)) ? ui()[themeSlot] : undefined
      if (!classes) {
        return given
      }

      // In one pass, with the class where the part's own `:class` sits, or first
      const result: Record<string, unknown> = 'class' in given ? {} : { class: undefined }
      let overrides: Record<string, unknown> | undefined
      for (const attribute in given) {
        if (attribute === 'unstyled') {
          continue
        }
        // A template writes `auto-height`, the variant is `autoHeight`
        const variant = camelize(attribute)
        if (variants.has(variant)) {
          // An `undefined` variant keeps the component's own
          if (given[attribute] !== undefined) {
            overrides ??= {}
            overrides[variant] = given[attribute] === '' ? true : given[attribute]
          }
          if (!attributes.has(variant)) {
            continue
          }
        }
        result[attribute] = given[attribute]
      }

      const extra = own?.()?.[themeSlot as string]
      result.class = classes({ ...overrides, class: extra === undefined ? given.class : [extra, given.class] })
      return result
    })
  }
}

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
 * The root of the styled parts of a component UI SDK has no part for, like a card: an element of ours,
 * with the variants of the theme, `ui` and `class`.
 */
export type StyledElementRoot<C, T extends Record<string, any>, N extends string, A = never> = new () => {
  $props: (C extends string ? Omit<HTMLAttributes, keyof Variants<T, N> | 'class'> : Omit<PropsOf<C>, keyof Variants<T, N> | 'class'>) & Variants<T, N> & { ui?: ComponentThemeConfig<T, N>['slots'], class?: any } & AsProp<'root', A>
  $slots: { default?: (props: { ui: ComponentThemeConfig<T, N>['ui'] }) => any }
}

/**
 * An element of our own in a theme, like the label of a tab: a tag, or a component such as `UAvatar`.
 * Like a part, it takes the variants of the theme that aren't props of its own.
 */
export type StyledElement<C, T extends Record<string, any>, N extends string, K = never, A = never> = new () => {
  $props: (C extends string
    ? Omit<HTMLAttributes, keyof Variants<T, N> | 'class'> & Variants<T, N>
    : Omit<PropsOf<C>, 'class'> & Omit<Variants<T, N>, keyof PropsOf<C>>) & { class?: any } & AsProp<K, A>
  $slots: C extends string ? { default?: () => VNode[] } : SlotsOf<C>
}

/**
 * What `styledParts` returns, by key. `root` is the root, whatever the theme's `root` slot is on.
 * A parts module writes it once and types each export with it: the build can't name the type
 * of a UI SDK part when it is inferred, and writes it out in full for every part.
 * Without a UI SDK root in `P`, the root is `E['root']`, an element of ours.
 */
export type StyledParts<T extends Record<string, any>, N extends string, P, E, A = never, B = {}, X extends string = never> = {
  root: P extends { root: infer R } ? StyledRoot<PartOf<R>, T, N, A> : StyledElementRoot<E extends { root: infer C } ? C : 'div', T, N, A>
  /**
   * Gives the parts below the calling component the classes of `ui`, the slots of the theme, with `own`,
   * its `ui` prop, under a part's own class. The assembled component calls it in its setup.
   */
  use: UseParts
} & {
  [K in Exclude<keyof P, 'root'>]: StyledPart<PartOf<P[K]>, T, N, K, A, B, X>
} & {
  [K in Exclude<keyof E, 'root'>]: StyledElement<E[K], T, N, K, A>
}

/**
 * The variants a form control takes from the Field and the ButtonGroup around it, as the
 * assembled components do: the group's size, then the field's, then its own, the field's
 * error color and highlight, and the side of the group it sits on.
 */
export function fieldVariants(props: Record<string, any>, resolved: Record<string, any>) {
  const { size: fieldSize, color, highlight } = useFormField<any>(props)
  const { size: groupSize, orientation } = useButtonGroup<any>(props)

  return () => ({
    size: groupSize.value ?? fieldSize.value ?? resolved.size,
    color: color.value ?? resolved.color,
    highlight: highlight.value ?? resolved.highlight,
    buttonGroup: orientation.value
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

/**
 * Gives the parts below the calling component the classes of `ui`, with `own`, its `ui` prop, under a part's own class.
 * `bound` are the theme slots the component binds itself, like a close part whose `#render` already holds a styled button.
 * `variants` are the variants the button parts read from their root, like the `size` of a step, when no root is around them.
 */
export type UseParts = (ui: ComputedRef<any>, own?: () => Record<string, any> | undefined, bound?: readonly string[], variants?: () => Record<string, unknown>) => void

export interface StyledPartsOptions<A extends string = string, B extends Record<string, ButtonSpec> = Record<string, ButtonSpec>, X extends string = string> {
  /**
   * The variants that come from around the root and not from its props, like the `size` a Field
   * or a ButtonGroup gives. Runs in the root's setup with its props, as given and resolved through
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
   * from the primitive, the way UI SDK's "Build Your Own" does. Without a UI SDK root, there is
   * no primitive: the root and the elements are elements of ours and render the tag `as` gives.
   */
  as?: { primitive?: Primitive, parts: readonly A[] }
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
  /**
   * The primitives of the parts, each with the theme slot of its slots that aren't named like their part.
   * UI SDK gives their parts the classes of the theme through `providePartAttributes`, so a part is
   * UI SDK's own, with no component of ours around it, in an assembled component as in an app.
   */
  primitives?: readonly ThemedPrimitive[]
  /** The theme slots whose parts bind their classes themselves, like a part whose variants are its own props. */
  bound?: readonly string[]
  /**
   * The parts that keep a styled part of ours around UI SDK's, because UI SDK gives their slot to another part:
   * a submenu's trigger is a `trigger`, like the menu's own, and takes the classes of an item.
   */
  wrapped?: readonly string[]
  /**
   * The button parts UI SDK lets stand without their root, like a toggle outside a group.
   * Outside it, such a part resolves the theme with its defaults and gives the parts inside it their classes.
   */
  standalone?: readonly string[]
  /**
   * The attributes an element of ours renders like the component's, such as the `role` of a menu's list.
   * The app's own attributes win over them.
   */
  attrs?: Record<string, Record<string, unknown>>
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
 * around its content. For a component UI SDK has no part for, like a card, `parts` is empty and
 * `elements.root` is the root itself: every part is an element of ours, with the same props.
 *
 * @example
 * const parts = styledParts('tabs', theme, { root: Tabs, list: TabsList }, { label: 'span' })
 * const parts = styledParts('card', theme, {}, { root: 'div', title: 'div' })
 */
export function styledParts<T extends TVTheme, N extends string, const P extends Record<string, PartSpec>, const E extends Record<string, Component | string> = {}, const A extends string = never, const B extends Record<string, ButtonSpec> = {}, const X extends string = never>(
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
  const booleans = new Set(variants.filter(([, values]) => Object.keys(values).every(value => value === 'true' || value === 'false')).map(([variant]) => variant))
  const variantProps = Object.fromEntries(variants.map(([variant]) => [variant, { type: booleans.has(variant) ? Boolean : null, default: undefined }]))
  const propsOf = (part: Component) => (part as { props?: object }).props ?? {}
  // The listeners of a part's events, like `onPressedChange` and `onUpdate:pressed` of a toggle
  const listenersOf = (part: Component) => new Set<string>(Object.keys((part as { emits?: object }).emits ?? {}).map(event => toHandlerKey(camelize(event))))

  const specOf = (part: string): [Component, string] => Array.isArray(parts[part]) ? parts[part] as unknown as [Component, string] : [parts[part] as Component, part]

  // No UI SDK root: the root and every part are elements of ours
  const plain = !parts.root
  const rootElement = elements?.root

  // The variants UI SDK's root takes as options too, like the `orientation` of Tabs
  const [rootPart, rootSlot] = plain ? [rootElement as Component, 'root'] : specOf('root')
  const rootOptions = plain ? [] : variants.map(([variant]) => variant).filter(variant => variant in propsOf(rootPart))
  const hasRootSlot = rootSlot in (theme.slots ?? {})

  // The part as the element `as` asks for. An element that runs or loads code keeps the default.
  const takesAs = (part: string) => !!options.as?.parts.includes(part as A)
  const elementOf = <C>(part: string, component: C, as: unknown): C | Component | string => typeof as === 'string' && !isUnsafeAs(as) ? (options.as?.primitive ? partAs(options.as.primitive, part, as) : as) : component

  // The slots of the theme with a `ui` prop under each part's own class
  function withOwn(themed: ThemeSlots, own: Record<string, unknown> | undefined): ThemeSlots {
    if (!own) {
      return themed
    }
    const slotsOf: ThemeSlots = {}
    for (const slot in themed) {
      slotsOf[slot] = slotProps => themed[slot]!({ ...slotProps, class: [own[slot], slotProps?.class] })
    }
    return slotsOf
  }

  // UI SDK gives the parts their classes: a part is UI SDK's own, with nothing of ours around it
  const hooked = !!options.primitives?.length
  const partSlots = Object.keys(parts).map(part => specOf(part)[1])
  const variantNames = variants.map(([variant]) => variant)
  const use: UseParts = (ui, own, bound, values) => {
    // Elements of ours and the button parts find the classes through the root's context, which a component of the app provides here
    provide(key, own ? computed(() => withOwn(ui.value, own())) : ui)
    if (values) {
      provide(variantsKey, computed(values))
    }
    if (plain) {
      return
    }
    usePartClasses(options.primitives ?? [], () => ui.value, own, { variants: variantNames, attributes: options.attributes, bound: bound ? [...bound, ...(options.bound ?? [])] : options.bound, only: partSlots })
  }

  // A part the theme has no slot for, like a trigger, also works on its own, bound to a controller.
  // So does a part bound to a controller outside its root, like a carousel's step: its slot only places it in the root
  const none = computed<ThemeSlots>(() => ({}))

  function useSlots(part: string, slot = part, attrs?: Record<string, unknown>) {
    const ui = inject(key, undefined)
    if (!ui && options.standalone?.includes(part)) {
      const overrides = useComponentOverrides(config => get(config, name))
      const alone = computed(() => tv(theme, overrides.value)({}) as unknown as ThemeSlots)
      use(alone)
      return alone
    }
    if (!ui && slot in (theme.slots ?? {}) && !attrs?.controller) {
      throw new Error(`<${pascal(name)}${pascal(part)}> must be used inside <${pascal(name)}>.`)
    }
    return ui ?? none
  }

  // A variant set on a part or an element, and not one of its props, styles it alone
  function splitVariants(component: Component | string, as = false) {
    // One of `attributes` picks the classes even when it's a prop of the part, like the `disabled` of a trigger
    const own = variants.map(([variant]) => variant).filter(variant => typeof component === 'string' || !(variant in propsOf(component)) || options.attributes?.includes(variant as X))

    return (attrs: Record<string, unknown>) => {
      const forwarded: Record<string, unknown> = {}
      const overrides: Record<string, unknown> = {}
      for (const attr in attrs) {
        // A template writes `auto-resize`, the variant is `autoResize`
        const variant = camelize(attr)
        if (own.includes(variant)) {
          // A boolean variant set from a value, like a link's `to`, is on when the value is
          overrides[variant] = attrs[attr] === '' ? true : booleans.has(variant) ? !!attrs[attr] : attrs[attr]
          if (options.attributes?.includes(variant as X)) {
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

        // The root's `ui` for the slot, then what the part adds: its own `class`, or an item's
        const ui = computed(() => withOwn(tv(theme, overrides.value)(values.value) as unknown as ThemeSlots, resolved.ui as Record<string, unknown> | undefined))
        provide(key, ui)
        if (hooked) {
          use(ui)
        }

        // An element of ours, like a card: a caller's `data-slot` wins, as on the assembled component
        if (plain) {
          return () => {
            return h(elementOf('root', rootElement!, props.as) as Component, { 'data-slot': kebab(name), ...attrs, 'class': ui.value.root!({ class: resolved.class }) }, {
              default: () => slots.default?.({ ui: ui.value })
            })
          }
        }

        return () => {
          const forwarded = { ...attrs, ...Object.fromEntries(rootOptions.map(option => [option, resolved[option]])) }

          // The content gets the slots of the theme as `ui`, next to what UI SDK's root gives
          const content = (state: unknown) => {
            const given = slots.default?.({ ...(state && typeof state === 'object' ? state : {}), ui: ui.value })
            const children = direct.size && !hooked ? inline(given, ui.value) as VNode[] : given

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

          // A root without a `root` slot, like a dialog's, takes no class. UI SDK gives it the theme's when it hooks the parts
          return h(elementOf('root', rootPart, props.as), hasRootSlot && !rootElement ? { class: hooked && !options.bound?.includes(rootSlot) ? resolved.class : ui.value[rootSlot]!({ class: resolved.class }), ...forwarded } : forwarded, children)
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
      const listeners = listenersOf(component)
      result[part] = defineComponent({
        name: `${pascal(name)}${pascal(part)}`,
        inheritAttrs: false,
        setup(_, { attrs, slots }) {
          const ui = useSlots(part, slot, attrs)
          const rootVariants = inject(variantsKey, undefined)
          const defaults = button[1]?.(slots, attrs, () => rootVariants?.value ?? {})

          return () => {
            // With `#render`, the part is UI SDK's as it is, bound to what the app renders
            if (slots.render) {
              return h(component, hooked ? { ...attrs, unstyled: true } : attrs, slots)
            }

            // A button of ours, bound to the part. It takes every attribute that isn't a prop or a listener
            // of the part as a prop of its own: its `color` is not the theme's
            const own: Record<string, unknown> = {}
            const rest: Record<string, unknown> = {}
            for (const attr in attrs) {
              if (attr === 'class') {
                continue
              }
              // A template writes `keep-mounted`, the part's prop is `keepMounted`
              const prop = camelize(attr)
              if (prop in propsOf(component)) {
                own[prop] = attrs[attr]
              } else {
                (listeners.has(attr) ? own : rest)[attr] = attrs[attr]
              }
            }
            // Outside its root, bound to a controller, a part keeps the button's look: UI SDK would give it the classes the root places it with
            return h(component, { ...own, ...(hooked && ui === none && attrs.controller ? { unstyled: true } : {}), class: hooked || !ui.value[slot] ? attrs.class : ui.value[slot]({ class: attrs.class }) }, {
              render: ({ props, state }: { props: Record<string, unknown>, state: Record<string, any> }) => {
                // The slots get the state of the part, as UI SDK's part gives it, in place of the button's
                const given: Record<string, (scope?: Record<string, unknown>) => unknown> = {}
                for (const name in slots) {
                  given[name] = (scope?: Record<string, unknown>) => slots[name]!({ ...scope, state })
                }
                return h(button[0], mergeProps({ ...defaults?.(state ?? {}), ...rest }, props), given)
              }
            })
          }
        }
      })
    } else if (hooked && !options.bound?.includes(slot) && !options.wrapped?.includes(part)) {
      if (takesAs(part)) {
        // The part as the element `as` asks for, with the classes UI SDK gives it
        const styled: FunctionalComponent = (_, { attrs, slots }) => {
          const { as, ...rest } = attrs
          return h(elementOf(part, component, as), rest, slots)
        }
        styled.displayName = `${pascal(name)}${pascal(part)}`
        styled.inheritAttrs = false
        result[part] = styled
      } else {
        // UI SDK's part as it is
        result[part] = component
      }
    } else {
      // A function and no instance of its own to set up: a list renders one per item
      const styled: FunctionalComponent = (_, { attrs, slots }) => {
        const ui = useSlots(part, slot, attrs)
        const { forwarded, overrides } = split(attrs)

        // A part the theme has no slot for, like a dialog's trigger, keeps its own class. UI SDK leaves the class of a wrapped part alone
        return h(takesAs(part) ? elementOf(part, component, attrs.as) : component, { ...forwarded, class: ui.value[slot] ? ui.value[slot]({ ...overrides, class: attrs.class }) : attrs.class, ...(hooked ? { unstyled: true } : {}) }, slots)
      }
      styled.displayName = `${pascal(name)}${pascal(part)}`
      styled.inheritAttrs = false
      result[part] = styled
    }

    if (options.direct?.includes(part) && !hooked) {
      direct.set(result[part], part)
    }
  }

  for (const slot in elements) {
    if (slot === 'root') {
      continue
    }

    const split = splitVariants(elements[slot]!, takesAs(slot))

    const styled: FunctionalComponent = (_, { attrs, slots }) => {
      const ui = useSlots(slot)
      const { forwarded, overrides } = split(attrs)
      const element = takesAs(slot) ? elementOf(slot, elements[slot]!, attrs.as) : elements[slot]!

      return h(element as Component, { 'data-slot': `${kebab(name)}-${kebab(slot)}`, ...options.attrs?.[slot], ...forwarded, 'class': ui.value[slot]!({ ...overrides, class: attrs.class }) }, slots)
    }
    styled.displayName = `${pascal(name)}${pascal(slot)}`
    styled.inheritAttrs = false
    result[slot] = styled
  }

  return Object.assign(result, { use }) as unknown as StyledParts<T, N, P, E, A, ButtonsOf<B>, X>
}
