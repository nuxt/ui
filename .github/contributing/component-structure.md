# Component Structure

## File Location

Components live in `src/runtime/components/` with PascalCase naming (e.g., `Button.vue`, `ButtonGroup.vue`).

## Standard Component Template

```vue
<script lang="ts">
// 1. Type imports first (always separate)
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ComponentConfig } from '../types/tv'

// 2. Theme import
import theme from '../theme/component-name'

// 3. Type definition
type ComponentName = ComponentConfig<typeof theme, AppConfig, 'componentName'>

// 4. Props interface with JSDoc defaults
export interface ComponentNameProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  /**
   * @defaultValue 'primary'
   */
  color?: ComponentName['variants']['color']
  /**
   * @defaultValue 'md'
   */
  size?: ComponentName['variants']['size']
  class?: any
  ui?: ComponentName['slots']
}

// 5. Slots interface - always pass ui for customization
//    Return type is VNode[], slots are optional with `?`
export interface ComponentNameSlots {
  default?(props: { ui: ComponentName['ui'] }): VNode[]
}
</script>

<script setup lang="ts">
// 6. Regular imports (separate from type imports)
import { computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { tv } from '../utils/tv'

// 7. Raw props (use withDefaults only when you actually need a runtime default)
const _props = defineProps<ComponentNameProps>()
const slots = defineSlots<ComponentNameSlots>()

// 8. Theme-aware proxy: resolves explicit > <UTheme :props> > <UTheme :props> '*'
//    > app.config.ui.<name>.defaultVariants > app.config.ui.defaultVariants
//    > withDefaults. `props.ui` is the component's own `ui`, a `<UTheme :ui>`
//    reaches the engine through `useComponentOverrides`, so reach for
//    `props.ui?.<slot>` in the template. The theme is passed so `'*'` only
//    replaces a `primary` color or an `md` size.
const props = useComponentProps('componentName', _props, theme)

// 9. Overrides, from `app.config.ui` and each `<UTheme>` around the component
const overrides = useComponentOverrides((ui: ComponentName['AppConfig']['ui']) => ui.componentName)

// 10. Computed UI - always computed for reactivity
const ui = computed(() => tv(theme, overrides.value)({
  color: props.color,
  size: props.size
}))
</script>

<template>
  <!-- 11. data-slot on every element, always read props as `props.x` -->
  <Primitive :as="props.as" data-slot="component-name" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <slot :ui="ui" />
  </Primitive>
</template>
```

## UI SDK Components

For components built on [UI SDK](https://ui-sdk.dev) parts (example: `Collapsible.vue`, shortened):

```vue
<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { CollapsibleOptions, CollapsiblePanelProps, CollapsibleOpenChangeReason, CollapsibleState } from '@ui-sdk/vue/collapsible'
import theme from '../theme/collapsible'
import type { ComponentConfig } from '../types/tv'

type Collapsible = ComponentConfig<typeof theme, AppConfig, 'collapsible'>

// Apps never import `@ui-sdk/vue`, so re-export the types they need
export type { CollapsibleOpenChangeReason, CollapsibleState } from '@ui-sdk/vue/collapsible'

export interface CollapsibleProps extends Omit<CollapsibleOptions, 'onOpenChange' | 'onOpenChangeComplete'>, CollapsiblePanelProps {
  class?: any
  ui?: Collapsible['slots']
}

// The callbacks of UI SDK are emits, next to the `update:` one of the model
export interface CollapsibleEmits {
  'update:open': [open: boolean]
  'openChange': [open: boolean, details: ChangeDetails<CollapsibleOpenChangeReason>]
  'openChangeComplete': [open: boolean]
}

export interface CollapsibleSlots {
  default?(props: CollapsibleState): VNode[]
  panel?(props: CollapsibleState): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Collapsible as CollapsibleRoot, CollapsibleTrigger, CollapsiblePanel, createCollapsibleController } from '@ui-sdk/vue/collapsible'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useCollapsibleParts } from '../parts/collapsible'
import { Slot } from '../utils/primitive'
import { tv } from '../utils/tv'

const _props = defineProps<CollapsibleProps>()
const emits = defineEmits<CollapsibleEmits>()
const slots = defineSlots<CollapsibleSlots>()

// Theme-aware proxy. `props` resolves <UTheme :props> defaults.
const props = useComponentProps('collapsible', _props, theme)

const overrides = useComponentOverrides((ui: Collapsible['AppConfig']['ui']) => ui.collapsible)

// Pick from `props` (the proxy) so theme-supplied values flow through
const rootProps = useForwardProps(props, ['open', 'defaultOpen', 'disabled', 'debug'], emits)
const panelProps = useForwardProps(props, ['keepMounted', 'hiddenUntilFound'])

// Read through a computed, so a controller passed later or swapped takes over
const ownController = createCollapsibleController()
const controller = computed(() => props.controller ?? ownController)

const ui = computed(() => tv(theme, overrides.value)())

// Gives UI SDK's parts the classes of their theme slot and `props.ui`. The parts
// listed last keep their own look: here the trigger is what the slot renders
useCollapsibleParts(ui, () => props.ui, ['trigger'])

defineExpose({
  controller
})
</script>

<template>
  <CollapsibleRoot v-bind="rootProps" :controller="controller" :class="props.class">
    <!-- `#render` binds a part to an element of ours -->
    <CollapsibleTrigger v-if="!!slots.default">
      <template #render="{ props: triggerProps, state }">
        <Slot v-bind="triggerProps">
          <slot v-bind="state" />
        </Slot>
      </template>
    </CollapsibleTrigger>

    <CollapsiblePanel v-slot="{ state }" v-bind="panelProps">
      <slot name="panel" v-bind="state" />
    </CollapsiblePanel>
  </CollapsibleRoot>
</template>
```

- UI SDK's parts write their own `data-slot` and take their class from `use<Name>Parts`, so the template sets neither. An element of ours between them gets both, like anywhere else.
- `src/runtime/parts/<name>.ts` declares the parts with `styledParts` and exports them for apps that arrange the DOM themselves (`@nuxt/ui/collapsible`). Export a new module in `package.json` too.
- Popups render in place, in the browser's top layer: no portal, no provider and no `z-index`.

## Generic Components

For components with typed items (Accordion, Select, Table):

```vue
<script lang="ts">
export interface AccordionItem {
  label?: string
  icon?: string
  content?: string
  value?: string
  disabled?: boolean
  [key: string]: any
}

export interface AccordionProps<T extends AccordionItem = AccordionItem> {
  items?: T[]
  // ...
}
</script>

<script setup lang="ts" generic="T extends AccordionItem">
const _props = withDefaults(defineProps<AccordionProps<T>>(), {
  type: 'single',
  collapsible: true
})

const props = useComponentProps<AccordionProps<T>>('accordion', _props, theme)
</script>
```

## Form Components

For inputs that integrate with UForm:

```vue
<script setup lang="ts">
import { useFormField } from '../composables/useFormField'
import { useButtonGroup } from '../composables/useButtonGroup'

defineOptions({ inheritAttrs: false })

// Pass raw `_props` (not the proxy) so the wrapping `<UField>` /
// `<UButtonGroup>` keep precedence over `<UTheme :props>` / `withDefaults` /
// `app.config` defaults. Their internal fallback is `props?.x ?? injected.x`,
// so handing them the proxy would leak theme defaults into "explicit prop"
// and silently override the wrapper.
const {
  id, name, size: formFieldSize, color, highlight, disabled,
  ariaAttrs, emitFormBlur, emitFormInput, emitFormChange
} = useFormField<InputProps>(_props, { deferInputValidation: true })

const { orientation, size: buttonGroupSize } = useButtonGroup<InputProps>(_props)

const inputSize = computed(() => buttonGroupSize.value || formFieldSize.value)

// In `tv()` calls, fall back to `props.X` (the proxy) so `<UTheme :props>`
// applies when there is no wrapping Field/ButtonGroup. Without `?? props.X`,
// theme size/color/highlight is silently dropped on bare inputs.
//
// Final precedence: explicit > closer-context (form/group) > <UTheme :props>
//                   > its '*' > app.config > withDefaults
const ui = computed(() => tv(theme, overrides.value)({
  color: color.value ?? props.color,
  size: inputSize.value ?? props.size,
  highlight: highlight.value ?? props.highlight,
  variant: props.variant
}))
</script>

<template>
  <input
    :id="id"
    :name="name"
    :disabled="disabled"
    v-bind="{ ...$attrs, ...ariaAttrs }"
    @blur="emitFormBlur"
    @input="emitFormInput"
    @change="emitFormChange"
  >
</template>
```

The same `?? props.X` pattern applies to `useAvatarGroup` (`size`) and any other context composable whose contract is `props?.x ?? injected.x`. The composable itself stays untouched — the fallback lives at the `tv()` call site so the wrapper-vs-theme precedence is explicit and reviewable.

## `data-slot` namespacing

Every element styled by a slot carries `data-slot="<component>-<slot>"`, except the outermost one, which carries the component name alone: `data-slot="card"`, `data-slot="card-header"`, `data-slot="button-leading-icon"`. Each value is unique across the library, so a stylesheet can target one part of one component.

- `<component>` is the theme path in kebab-case, read from the `../theme/<path>` import: `page-hero`, `prose-h1`, and `page-toc` for `../theme/page-toc`.
- `<slot>` is the theme slot key in kebab case: `leadingIcon` is `leading-icon`. The `ui` keys stay camelCase.
- The outermost element is the `root` slot, or the `group` around the native element of an Input or a Textarea, which carries `input-group`. Overlays have neither, their content is `dialog-content` like any other part.
- Prose components emit no marker: one on every `<p>` and `<li>` of a rendered document is weight nobody selects on.

Don't write the values by hand. The `nuxt-ui/data-slot-namespace` lint rule derives each one from the `ui.<slot>()` call on its tag, so `pnpm run lint:fix` writes a wrong value, adds the marker where a styled tag has none, and leaves the rest alone. A tag whose `:class` picks between two slots, and a `:data-slot` expression, are reported rather than guessed: those are written by hand, and the rule still checks every value they can take.

## `data-slot` on the root

Parents label a child by passing `data-slot`, with **their own** namespace: `Button` writes `<UIcon data-slot="button-leading-icon" />` and `PageHero` writes `<UContainer data-slot="page-hero-container" />`, because those are Button's `leadingIcon` slot and PageHero's `container` slot, styled from their theme. The child's own name only shows on a standalone `<UIcon>` or `<UContainer>`. The rule is: **a caller-supplied `data-slot` always wins on the component's root element**, with the component's own name as the fallback. Inner elements keep their own `data-slot`.

How you achieve it depends on how the root receives attributes:

- **Single root, default `inheritAttrs`** (Badge, Card, …): nothing to do. Vue's attribute fallthrough already lets the caller's `data-slot` override the static one on the root. This only holds when the template root renders an element: `Button`'s root is a renderless `ULink custom` that hands `$attrs` back as slot props, so its `ULinkBase` needs the default placed before the spread (`<ULinkBase data-slot="button" v-bind="slotProps">`), same as the `$attrs` case below.
- **`inheritAttrs: false`, `$attrs` spread on the root**: fallthrough is off, so a static `data-slot="card"` placed *after* `v-bind` would win over the caller. Put the attribute *before* the `v-bind` instead, so a caller value in `$attrs` overrides it:

  ```vue
  <Primitive :as="props.as" data-slot="card" v-bind="$attrs" :class="ui.root({ class: [props.ui?.root, props.class] })" />

  <Separator data-slot="separator" v-bind="{ ...rootProps, ...$attrs }" :class="ui.root({ class: [props.ui?.root, props.class] })" />
  ```

  Keep `:id`, `ref` and `v-slot` **before** `data-slot`: `vue/attributes-order` ranks them first, and its autofix moves `data-slot` past the `v-bind` (reverting the override) instead of moving them up. `test/components/DataSlot.spec.ts` catches this, but better not to trip it.

- **`inheritAttrs: false`, `$attrs` forwarded to an inner element** (Chip, AuthForm, Editor, …): the root never receives `$attrs`, so read the caller's value on the root explicitly, and keep each inner element's own `data-slot` *after* its `$attrs` spread so the caller's value does not leak onto it:

  ```vue
  <Primitive :as="props.as" :data-slot="($attrs['data-slot'] as string | undefined) ?? 'auth-form'" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <UForm v-bind="$attrs" data-slot="auth-form-form" :class="ui.form({ class: props.ui?.form })" />
  </Primitive>
  ```

  For `<Slot>` forwards and inner elements that have no `data-slot` of their own, strip it from what you forward so it cannot leak: `v-bind="{ ...$attrs, 'data-slot': undefined }"`. The same applies when attributes are forwarded from the script, like `Editor` spreading `useAttrs()` into tiptap's `editorProps.attributes`: use `omit(attrs, ['data-slot'])`.

- **The root is a UI SDK part** (Collapsible, Progress, Input, Checkbox, …): UI SDK writes the part's own `data-slot`, and the caller's attributes go to the part they belong to, like the native input of an Input. Nothing to do, but list the component with its reason in `partOwned` in `test/components/DataSlot.spec.ts`.

Both rules are enforced. `test/components/DataSlot.spec.ts` mounts every component with a caller `data-slot` and asserts it lands exactly once on the outermost rendered element, then mounts it bare and asserts the root is named after the component. The lint rule covers what a mount can't reach: closed overlays and the values a dynamic `:data-slot` can take.

## Components with Icons

```vue
<script setup lang="ts">
import { useComponentIcons } from '../composables/useComponentIcons'
import UIcon from './Icon.vue'

const { isLeading, isTrailing, leadingIconName, trailingIconName } = useComponentIcons(props)
</script>

<template>
  <UIcon v-if="isLeading && leadingIconName" :name="leadingIconName" data-slot="input-leading-icon" :class="ui.leadingIcon()" />
</template>
```

## Exposing Refs

```vue
<script setup lang="ts">
const inputRef = useTemplateRef('inputRef')

defineExpose({
  inputRef
})
</script>
```

## Theme Defaults

`useComponentProps` is the primary integration with `<UTheme>`. The proxy resolves the priority chain **explicit prop > nearest `<UTheme :props>` > its `'*'` key > `app.config.ui.<name>.defaultVariants` > `app.config.ui.defaultVariants` > `withDefaults`** for every prop — including ones driving template logic that `tv().defaultVariants` can't reach (`<component :is>`, `v-if`, computed conditionals). The theme's `defaultVariants` are intentionally NOT in the proxy chain, they only feed `tv()` class resolution. The proxy reads them to apply `'*'` only where the default is `primary` or `md`, which is why the component passes `theme` as the third argument. If a prop value is consumed in template logic, it must come from one of the proxy-resolved sources (typically `withDefaults`):

```vue
<template>
  <component :is="props.variant === 'list' ? 'div' : Label" />
</template>
```

Notes:
- Read the `ui` config through `useThemeConfig()`, never `useAppConfig()`: it comes from the nearest `<UTheme>`, or `app.config.ui` at the root. Pass the component's entry to `tv()` through `useComponentOverrides((ui: X['AppConfig']['ui']) => ui.<name>)`, never directly. It reads the entry from `app.config.ui` and from each `<UTheme>` around the component, nearest last, flags the overrides `unstyled` under `<UTheme unstyled>` (or `app.config.ui.unstyled`), carries the engine for the app's merge config and Tailwind prefix, and types the overrides so variant values the app adds, a custom `color` for example, type-check in the `tv()` call.
- The proxy passes through to `_props` for explicitly set props, so `withDefaults` fallbacks stay lower priority than `<UTheme>` overrides.
- The `ui` prop holds the component's own `ui` only: a `<UTheme :ui>` reaches the engine as a level of overrides, not through the prop. `class` merges a `<UTheme :props>` class under the component's own. All other props are explicit-wins.
- **Always read props as `props.x` in templates and `<script setup>`.** Bare prop names (`{{ label }}`, `v-if="arrow"`) resolve to `_props` and bypass the proxy, so `<UTheme :props>` defaults won't apply. The `nuxt-ui/no-bare-prop-refs` ESLint rule autofixes this.
- Pass the **raw** `_props` (not the proxy) to context composables — `useFormField`, `useButtonGroup`, `useAvatarGroup`. Their internal fallback is `props?.x ?? injected.x`, so the wrapping `<UField>` / `<UButtonGroup>` / `<UAvatarGroup>` should beat `<UTheme :props>` / `withDefaults` / `app.config` defaults (closer context wins). **Then always fall back to the proxy in `tv()` calls** — `size: formSize.value ?? props.size`, `color: color.value ?? props.color`, `highlight: highlight.value ?? props.highlight`. Without `?? props.X`, `<UTheme :props>` is silently dropped when no closer context wraps the component. Final chain: `explicit > closer-context > <UTheme :props> > its '*' > app.config.ui.<name>.defaultVariants > app.config.ui.defaultVariants > withDefaults`. `useComponentIcons` has no injection chain, so pass the proxy `props` directly.
- Forward props to a UI SDK part with `useForwardProps` from `composables/useForwardProps.ts`: it reads the proxy, so theme-supplied values reach the part.

## Key Patterns

| Pattern | Usage |
|---------|-------|
| `useComponentProps(name, _props, theme)` | Theme-aware proxy — default for new components |
| `useForwardProps(props, keys?, emits?)` (local) | Forward the listed props and emits to a UI SDK part, theme defaults included |
| `withDefaults` | Runtime default values |
| `defineOptions({ inheritAttrs: false })` | When spreading `$attrs` to inner element |
| Caller `data-slot` wins on root | Place the default `data-slot` before the root `v-bind`, or read `$attrs['data-slot']` on the root — see [`data-slot` on the root](#data-slot-on-the-root) |
| `createReusableTemplate` | Complex template reuse (Table, prose Img) |
| `useTemplateRef` | Template refs (Vue 3.5+) |
| `toRef(() => props.x)` | Reactive prop access |

## Export Types

Add to `src/runtime/types/index.ts`:

```ts
export * from '../components/ComponentName.vue'
```

## Register in `ThemeDefaults`

The `ThemeDefaults` interface in `src/runtime/types/theme.ts` powers autocomplete inside `<UTheme :props="{ componentName: { … } }">`. Add the entry for every new component:

```ts
export interface ThemeDefaults {
  // ... existing entries
  componentName?: Partial<ComponentTypes.ComponentNameProps>
}
```

The key is the component name in camelCase (matches the `#build/ui` registry). The value is `Partial<XProps>`. This is a flat literal interface (not a mapped type) because Volar only surfaces inner-prop autocomplete for interface members, not mapped-type members, in template inline objects.
