<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { RouterLinkProps } from 'vue-router'
import theme from '#build/ui/link'
import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from '../../../types/html'
import type { ComponentConfig } from '../../../types/tv'

type Link = ComponentConfig<typeof theme, AppConfig, 'link'>

export interface LinkProps extends Partial<Omit<RouterLinkProps, 'custom'>>, /** @vue-ignore */ Omit<ButtonHTMLAttributes, 'type' | 'disabled'>, /** @vue-ignore */ Omit<AnchorHTMLAttributes, 'href' | 'target' | 'rel' | 'type'> {
  /**
   * The element or component this component should render as when not a link.
   * @defaultValue 'button'
   */
  as?: any
  /**
   * An alias for `to`. If used with `to`, `href` will be ignored
   */
  href?: LinkProps['to']
  /**
   * Forces the link to be considered as external (true) or internal (false). This is helpful to handle edge-cases
   */
  external?: boolean
  /**
   * Where to display the linked URL, as the name for a browsing context.
   */
  target?: '_blank' | '_parent' | '_self' | '_top' | (string & {}) | null
  /**
   * A rel attribute value to apply on the link. Defaults to "noopener noreferrer" for external links.
   */
  rel?: 'noopener' | 'noreferrer' | 'nofollow' | 'sponsored' | 'ugc' | (string & {}) | null
  /**
   * If set to true, no rel attribute will be added to the link
   */
  noRel?: boolean
  /**
   * The type of the button when not a link.
   * @defaultValue 'button'
   */
  type?: ButtonHTMLAttributes['type']
  disabled?: boolean
  /** Force the link to be active independent of the current route. */
  active?: boolean
  /** Will only be active if the current route is an exact match. */
  exact?: boolean
  /** Will only be active if the current route query is an exact match. */
  exactQuery?: boolean | 'partial'
  /** Will only be active if the current route hash is an exact match. */
  exactHash?: boolean
  /** The class to apply when the link is inactive. */
  inactiveClass?: string
  custom?: boolean
  /** When `true`, only styles from `class`, `activeClass`, and `inactiveClass` will be applied. */
  raw?: boolean
  class?: any
}

export interface LinkSlots {
  default?(props: { active: boolean }): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { defu } from 'defu'
import { isEqual } from 'ohash/utils'
import { Slot } from 'reka-ui'
import { hasProtocol } from 'ufo'
import { useRoute, useLink } from 'vue-router'
import { useAppConfig } from '#imports'
import { tv } from '../../../utils/tv'
import { mergeClasses } from '../../../utils'
import { isPartiallyEqual } from '../../../utils/link'
import ULinkBase from '../../../components/LinkBase.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<LinkProps>(), {
  as: 'button',
  type: 'button',
  ariaCurrentValue: 'page',
  active: undefined
})
defineSlots<LinkSlots>()

const route = useRoute()

const appConfig = useAppConfig() as Link['AppConfig']

const ui = computed(() => tv({
  extend: theme,
  ...defu({
    variants: {
      active: {
        true: mergeClasses(appConfig.ui?.link?.variants?.active?.true, props.activeClass),
        false: mergeClasses(appConfig.ui?.link?.variants?.active?.false, props.inactiveClass)
      }
    }
  }, appConfig.ui?.link || {})
}))

const to = computed(() => props.to ?? props.href)

const isExternal = computed(() => {
  if (props.external) {
    return true
  }

  if (!to.value) {
    return false
  }

  return typeof to.value === 'string' && hasProtocol(to.value, { acceptRelative: true })
})

const isInternal = computed(() => !isExternal.value && !!to.value)

// unused when not internal, but dev devtools resolve it eagerly
const link = useLink({
  get to() {
    return isInternal.value ? to.value! : ''
  },
  get replace() {
    return props.replace
  },
  get viewTransition() {
    return props.viewTransition
  }
})

const hasTarget = computed(() => !!props.target && props.target !== '_self')

const rel = computed(() => {
  // If noRel is explicitly set, return null
  if (props.noRel) {
    return null
  }

  // If rel is explicitly set, use it
  if (props.rel !== undefined) {
    return props.rel || null
  }

  // Default to "noopener noreferrer" for external links or links with target
  if (isExternal.value || hasTarget.value) {
    return 'noopener noreferrer'
  }

  return null
})

const isLinkActive = computed(() => {
  if (props.active !== undefined) {
    return props.active
  }

  if (!isInternal.value) {
    return false
  }

  const linkRoute = link.route.value

  if (props.exactQuery === 'partial') {
    if (!isPartiallyEqual(linkRoute.query, route.query)) return false
  } else if (props.exactQuery === true) {
    if (!isEqual(linkRoute.query, route.query)) return false
  }

  if (props.exactHash && linkRoute.hash !== route.hash) {
    return false
  }

  return props.exact ? link.isExactActive.value : link.isActive.value
})

const linkProps = computed(() => {
  if (!isInternal.value) {
    return {
      as: props.as,
      type: props.type,
      disabled: props.disabled,
      href: to.value as string | undefined,
      rel: rel.value,
      target: props.target,
      isExternal: isExternal.value
    }
  }

  return {
    ...(props.exact && link.isExactActive.value ? { 'aria-current': props.ariaCurrentValue } : {}),
    as: props.as,
    type: props.type,
    disabled: props.disabled,
    href: link.href.value,
    navigate: link.navigate,
    rel: rel.value,
    target: props.target,
    isExternal: isExternal.value
  }
})

const linkClass = computed(() => {
  if (props.raw) {
    return [props.class, isLinkActive.value ? props.activeClass : props.inactiveClass]
  }

  return ui.value({ class: props.class, active: isLinkActive.value, disabled: props.disabled })
})
</script>

<template>
  <Slot v-if="custom">
    <slot v-bind="{ ...$attrs, ...linkProps, active: isLinkActive }" />
  </Slot>
  <ULinkBase v-else v-bind="{ ...$attrs, ...linkProps }" :class="linkClass">
    <slot :active="isLinkActive" />
  </ULinkBase>
</template>
