<script lang="ts">
import type { Ref, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ButtonActionDetails } from '@ui-sdk/vue/button'
import theme from '../theme/button'
import type { UseComponentIconsProps } from '../composables/useComponentIcons'
import type { LinkProps } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type Button = ComponentConfig<typeof theme, AppConfig, 'button'>

export type ButtonClickHandler = (event: MouseEvent, details: ButtonActionDetails) => unknown

export interface ButtonProps extends UseComponentIconsProps, Omit<LinkProps, 'raw' | 'custom' | 'onClick' | 'ui'> {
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
  /** Keep a disabled button in the tab order with `aria-disabled` instead of the native attribute. */
  focusableWhenDisabled?: boolean
  /**
   * What screen readers hear once the button has been pending for a second. An empty string says nothing.
   * @defaultValue t('button.pending')
   */
  pendingAnnouncement?: string
  onClick?: ButtonClickHandler | Array<ButtonClickHandler>
  class?: any
  ui?: Button['slots']
}

export interface ButtonSlots {
  leading?(props: { ui: Button['ui'] }): VNode[]
  default?(props: { ui: Button['ui'] }): VNode[]
  trailing?(props: { ui: Button['ui'] }): VNode[]
}
</script>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { Button as ButtonRoot } from '@ui-sdk/vue/button'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useComponentIcons } from '../composables/useComponentIcons'
import { useFieldGroup } from '../composables/useFieldGroup'
import { useLocale } from '../composables/useLocale'
import { formLoadingInjectionKey } from '../composables/useFormField'
import { isUnsafeAs, omit } from '../utils'
import { tv } from '../utils/tv'
import { getAvatarSize } from '../utils/size'
import { linkKeys, LinkSlot } from '../utils/link'
import UIcon from './Icon.vue'
import UAvatar from './Avatar.vue'
import ULink from './Link.vue'

const _props = defineProps<ButtonProps>()
const slots = defineSlots<ButtonSlots>()

const props = useComponentProps('button', _props, theme)

const { t } = useLocale()
const overrides = useComponentOverrides((ui: Button['AppConfig']['ui']) => ui.button)
const { orientation, size: buttonSize } = useFieldGroup<ButtonProps>(_props)

// Without `to` or `href`, `LinkSlot` stands in for the Link and these are never read
const isLink = computed(() => !!(props.to ?? props.href))

// Reads only the link props through the `useComponentProps` proxy, `type`,
// `disabled` and `onClick` go to the part
const forwardedLinkProps = computed(() => {
  const forwarded: Record<string, any> = {}
  for (const key of linkKeys) {
    if (key === 'type' || key === 'disabled' || key === 'onClick') continue
    const value = props[key as keyof typeof props]
    if (value !== undefined) forwarded[key] = value
  }
  return forwarded
})

// Link's slot passes these back, the part gets its own
const linkOwnKeys = ['as', 'type', 'disabled']

// A non-button `as` renders through the part's `#render` slot, which gives it `role="button"`
const renderAs = computed(() => !isLink.value && props.as && props.as !== 'button' && !isUnsafeAs(props.as) ? props.as : undefined)

const formLoading = inject<Ref<boolean> | undefined>(formLoadingInjectionKey, undefined)

// The `@click` Promise is tracked by the part, this is only `loading` and the form submit
const isLoading = computed(() => !!(props.loading || (props.loadingAuto && formLoading?.value && props.type === 'submit')))

// Pass only the props the composable reads: a `{ ...props }` spread would walk
// every prop through the `useComponentProps` proxy and subscribe this computed
// (and `ui`, which reads `isLeading`/`isTrailing`) to all of them, re-running
// the whole tv pipeline on unrelated prop changes like `class`.
const iconProps = (loading: () => boolean) => computed(() => ({
  icon: props.icon,
  leading: props.leading,
  leadingIcon: props.leadingIcon,
  trailing: props.trailing,
  trailingIcon: props.trailingIcon,
  loading: loading(),
  loadingIcon: props.loadingIcon
}))
const idleIcons = useComponentIcons(iconProps(() => isLoading.value))
// Only read while a `loading-auto` button is pending, computeds are lazy
const pendingIcons = useComponentIcons(iconProps(() => true))

const avatarSize = computed(() => getAvatarSize(buttonSize.value ?? props.size))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: props.color,
  variant: props.variant,
  size: buttonSize.value ?? props.size,
  loading: isLoading.value,
  block: props.block,
  square: props.square || (!slots.default && !props.label),
  leading: idleIcons.isLeading.value,
  trailing: idleIcons.isTrailing.value,
  fieldGroup: orientation.value
}))

// The part only gives its pending state to its slots
function icons(pending: boolean) {
  return props.loadingAuto && pending && !isLoading.value ? pendingIcons : idleIcons
}
</script>

<template>
  <component
    :is="isLink ? ULink : LinkSlot"
    v-slot="{ active, href, navigate, rel, target, isExternal, ...linkAttrs }"
    v-bind="isLink ? forwardedLinkProps : { as: props.as, active: props.active }"
    custom
  >
    <ButtonRoot
      data-slot="button"
      v-bind="omit(linkAttrs, linkOwnKeys)"
      :type="(props.type as 'button' | 'submit' | 'reset' | undefined)"
      :disabled="props.disabled || isLoading"
      :focusable-when-disabled="props.focusableWhenDisabled || (isLoading && !props.disabled)"
      :pending-announcement="props.pendingAnnouncement ?? t('button.pending')"
      :class="ui.root({
        class: [props.ui?.root, props.class, active ? props.activeClass : props.inactiveClass],
        active,
        ...(active && props.activeVariant ? { variant: props.activeVariant } : {}),
        ...(active && props.activeColor ? { color: props.activeColor } : {})
      })"
      :on-click="props.onClick"
    >
      <template v-if="href || renderAs" #render="{ props: partProps, children }">
        <a
          v-if="href"
          v-bind="partProps"
          :href="href"
          :rel="rel"
          :target="target"
          @click="!isExternal && navigate?.($event)"
        >
          <component :is="children" />
        </a>
        <component :is="renderAs" v-else v-bind="partProps">
          <component :is="children" />
        </component>
      </template>

      <template #default="{ state }">
        <slot name="leading" :ui="ui">
          <UIcon v-if="icons(state.pending).isLeading.value && icons(state.pending).leadingIconName.value" :name="icons(state.pending).leadingIconName.value" data-slot="button-leading-icon" :class="ui.leadingIcon({ class: props.ui?.leadingIcon, active, loading: isLoading || (props.loadingAuto && state.pending) })" />
          <UAvatar v-else-if="!!props.avatar" :size="avatarSize" v-bind="props.avatar" data-slot="button-leading-avatar" :class="ui.leadingAvatar({ class: props.ui?.leadingAvatar, active })" />
        </slot>

        <slot :ui="ui">
          <span v-if="props.label !== undefined && props.label !== null" data-slot="button-label" :class="ui.label({ class: props.ui?.label, active })">
            {{ props.label }}
          </span>
        </slot>

        <slot name="trailing" :ui="ui">
          <UIcon v-if="icons(state.pending).isTrailing.value && icons(state.pending).trailingIconName.value" :name="icons(state.pending).trailingIconName.value" data-slot="button-trailing-icon" :class="ui.trailingIcon({ class: props.ui?.trailingIcon, active, loading: (isLoading || (props.loadingAuto && state.pending)) && !icons(state.pending).isLeading.value })" />
        </slot>
      </template>
    </ButtonRoot>
  </component>
</template>
