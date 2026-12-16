<script lang="ts">
import type { Ref, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ButtonOptions, ButtonState, ButtonActionDetails } from '@ui-sdk/vue/button'
import theme from '../theme/button'
import type { UseComponentIconsProps } from '../composables/useComponentIcons'
import type { LinkProps } from './Link.vue'
import type { ComponentConfig } from '../types/tv'
import { linkKeys, LinkSlot } from '../utils/link'

type Button = ComponentConfig<typeof theme, AppConfig, 'button'>

export type { ButtonActionDetails, ButtonState } from '@ui-sdk/vue/button'

export type ButtonClickHandler = (event: MouseEvent, details: ButtonActionDetails) => unknown

export interface ButtonProps extends ButtonOptions, UseComponentIconsProps, Omit<LinkProps, 'raw' | 'custom' | 'type' | 'disabled' | 'onClick' | 'ui'> {
  label?: string
  /**
   * @defaultValue 'primary'
   */
  color?: Button['variants']['color']
  activeColor?: Button['variants']['color']
  /**
   * @defaultValue 'solid'
   */
  variant?: Button['variants']['variant']
  activeVariant?: Button['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: Button['variants']['size']
  /** Render the button with equal padding on all sides. */
  square?: boolean
  /** Render the button full width. */
  block?: boolean
  /** Show the loading icon while the Promise returned by `@click`, or the form submit, is running. */
  loadingAuto?: boolean
  /** Receives the native click event and `{ source }`, how the button was pressed. A returned Promise keeps the button pending until it settles. */
  onClick?: ButtonClickHandler | Array<ButtonClickHandler>
  class?: any
  ui?: Button['slots']
}

export interface ButtonSlots {
  leading?(props: { ui: Button['ui'], state: ButtonState }): VNode[]
  default?(props: { ui: Button['ui'], state: ButtonState }): VNode[]
  trailing?(props: { ui: Button['ui'], state: ButtonState }): VNode[]
}

// `type`, `disabled` and `onClick` are the part's, and `as` picks its element
const linkPropKeys = linkKeys.filter(key => !['as', 'type', 'disabled', 'onClick'].includes(key)) as Array<keyof ButtonProps>
</script>

<script setup lang="ts">
import { computed, inject, mergeProps, useAttrs } from 'vue'
import { Button as ButtonRoot } from '@ui-sdk/vue/button'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useComponentIcons } from '../composables/useComponentIcons'
import { useForwardProps } from '../composables/useForwardProps'
import { useButtonGroup } from '../composables/useButtonGroup'
import { useLocale } from '../composables/useLocale'
import { formLoadingInjectionKey } from '../composables/useFormField'
import { isUnsafeAs, omit } from '../utils'
import { tv } from '../utils/tv'
import { getAvatarSize } from '../utils/size'
import { useButtonParts } from '../parts/button'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'
import ULink from './Link.vue'
import ULinkBase from './LinkBase.vue'

// The attributes land on the button, through UI SDK's part, and not on the link around it
defineOptions({ inheritAttrs: false })

const _props = defineProps<ButtonProps>()
const slots = defineSlots<ButtonSlots>()

const props = useComponentProps('button', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Button['AppConfig']
const overrides = useComponentOverrides((ui: Button['AppConfig']['ui']) => ui.button)
const { orientation, size: buttonSize } = useButtonGroup<ButtonProps>(_props)

// Without `to` or `href`, `LinkSlot` stands in for the Link and these are never read.
// With them, the element is `ULinkBase`, the router's own link (Inertia's too): it runs the part's `onClick`
// before `navigate`, so a disabled or pending button stops the router, and a disabled one keeps its `href` like UI SDK's link buttons
const isLink = computed(() => !!(props.to ?? props.href))
const linkProps = useForwardProps(props, linkPropKeys)

const tag = computed(() => props.as && !isUnsafeAs(props.as) ? props.as : 'button')

const attrs = useAttrs()

// The link's props, then the part's, without the class the element binds first. UI SDK's part sets its own `data-slot`:
// the one a caller gives the button wins, like the `alert-close` of an Alert
function bindings(link: Record<string, any>, { class: _, ...part }: Record<string, any>) {
  const merged = mergeProps(omit(link, ['as', 'type', 'disabled']), part)
  if (attrs['data-slot']) {
    merged['data-slot'] = attrs['data-slot']
  }
  return merged
}

const formLoading = inject<Ref<boolean> | undefined>(formLoadingInjectionKey, undefined)

// The part tracks the Promise of `@click` itself, as `state.pending`. This is `loading` and the form submit
const isLoading = computed(() => !!(props.loading || (props.loadingAuto && formLoading?.value && props.type === 'submit')))

// Pass only the props the composable reads: a `{ ...props }` spread would walk
// every prop through the `useComponentProps` proxy and subscribe this computed
// (and `ui`, which reads `isLeading`/`isTrailing`) to all of them, re-running
// the whole tv pipeline on unrelated prop changes like `class`.
const { isLeading, isTrailing, leadingIconName, trailingIconName } = useComponentIcons(computed(() => ({
  icon: props.icon,
  leading: props.leading,
  leadingIcon: props.leadingIcon,
  trailing: props.trailing,
  trailingIcon: props.trailingIcon
})))

const loadingIcon = computed(() => props.loadingIcon || appConfig.ui.icons.loading)

// The loading icon takes the leading side, or the trailing one with `trailing` and no leading icon.
// A function, since the part only gives `state.pending` to its slots
function loadingSide(pending = false) {
  if (!isLoading.value && !(props.loadingAuto && pending)) return
  return props.trailing && !isLeading.value ? 'trailing' : 'leading'
}

const avatarSize = computed(() => getAvatarSize(buttonSize.value ?? props.size))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: props.color,
  variant: props.variant,
  size: buttonSize.value ?? props.size,
  loading: isLoading.value,
  block: props.block,
  square: props.square || (!slots.default && !props.label),
  leading: isLeading.value || loadingSide() === 'leading',
  trailing: isTrailing.value || loadingSide() === 'trailing',
  buttonGroup: orientation.value
}))

// The part takes the classes of its slot from here. Inside a link, `active` and its variants reach it as attributes
useButtonParts(ui, () => props.ui)
</script>

<template>
  <component
    :is="isLink ? ULink : LinkSlot"
    v-slot="{ active, href, navigate, rel, target, isExternal, ...link }"
    v-bind="isLink ? linkProps : { active: props.active }"
    custom
  >
    <ButtonRoot
      v-bind="$attrs"
      :type="props.type"
      :disabled="props.disabled || isLoading"
      :focusable-when-disabled="props.focusableWhenDisabled || (isLoading && !props.disabled)"
      :pending-announcement="props.pendingAnnouncement ?? t('button.pending')"
      :debug="props.debug"
      :on-click="props.onClick"
      :active="active"
      :variant="active && props.activeVariant ? props.activeVariant : undefined"
      :color="active && props.activeColor ? props.activeColor : undefined"
      :class="[props.class, active ? props.activeClass : props.inactiveClass]"
    >
      <template #render="{ props: part, state }">
        <component
          :is="href ? ULinkBase : tag"
          data-slot="button"
          :class="part.class"
          v-bind="href ? { ...bindings(link, part), href, rel, target, navigate, isExternal } : bindings(link, part)"
        >
          <slot name="leading" :ui="ui" :state="state">
            <UIcon v-if="loadingSide(state.pending) === 'leading'" :name="loadingIcon" data-slot="button-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon, active, loading: true })" />
            <UIcon v-else-if="isLeading && leadingIconName" :name="leadingIconName" data-slot="button-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon, active, loading: false })" />
            <UAvatar v-else-if="!!props.avatar" :size="avatarSize" v-bind="props.avatar" data-slot="button-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar, active })" />
          </slot>

          <slot :ui="ui" :state="state">
            <span v-if="props.label !== undefined && props.label !== null" data-slot="button-label" :class="ui.label({ class: props.ui?.label, active })">
              {{ props.label }}
            </span>
          </slot>

          <slot name="trailing" :ui="ui" :state="state">
            <UIcon v-if="loadingSide(state.pending) === 'trailing'" :name="loadingIcon" data-slot="button-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, active, loading: true })" />
            <UIcon v-else-if="isTrailing && trailingIconName" :name="trailingIconName" data-slot="button-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, active, loading: false })" />
          </slot>
        </component>
      </template>
    </ButtonRoot>
  </component>
</template>
