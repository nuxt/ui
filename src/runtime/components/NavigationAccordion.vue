<script lang="ts">
import type { AccordionRootProps, AccordionRootEmits } from 'reka-ui'
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/navigation-accordion'
import type { BadgeProps } from './Badge.vue'
import type { IconProps } from './Icon.vue'
import type { LinkProps } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type NavigationAccordion = ComponentConfig<typeof theme, AppConfig, 'navigationAccordion'>

/**
 * A page in a navigation tree, such as the one `queryCollectionNavigation` returns in `@nuxt/content`.
 */
export interface ContentNavigationItem {
  title: string
  path: string
  stem?: string
  children?: ContentNavigationItem[]
  /**
   * `false` on a directory without a page of its own.
   */
  page?: false
  [key: string]: unknown
}

export interface NavigationAccordionLink extends ContentNavigationItem {
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  /**
   * Display a badge on the link.
   * `{ color: 'neutral', variant: 'outline', size: 'sm' }`{lang="ts-type"}
   */
  badge?: string | number | BadgeProps
  target?: LinkProps['target']
  /**
   * @IconifyIcon
   */
  trailingIcon?: IconProps['name']
  disabled?: boolean
  children?: NavigationAccordionLink[]
  defaultOpen?: boolean
  active?: boolean
  class?: any
  ui?: Partial<Pick<NavigationAccordion['slots'], 'link' | 'linkLeadingIcon' | 'linkTitle' | 'linkTrailing' | 'linkTrailingIcon' | 'linkTrailingBadge' | 'linkTrailingIcon' | 'linkTitleExternalIcon' | 'trigger' | 'content' | 'item' | 'itemWithChildren'>>
}

export interface NavigationAccordionProps<T extends NavigationAccordionLink = NavigationAccordionLink> extends Pick<AccordionRootProps, 'disabled' | 'type' | 'unmountOnHide'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'nav'
   */
  as?: any
  /**
   * When `true`, the tree will be opened based on the current route.
   * When `false`, the tree will be closed.
   * When `undefined` (default), the first item will be opened with `type="single"` and the first level will be opened with `type="multiple"`.
   */
  defaultOpen?: boolean
  /**
   * The icon displayed to toggle the accordion.
   * @defaultValue appConfig.ui.icons.chevronDown
   * @IconifyIcon
   */
  trailingIcon?: IconProps['name']
  /**
   * @defaultValue 'primary'
   */
  color?: NavigationAccordion['variants']['color']
  /**
   * @defaultValue 'pill'
   */
  variant?: NavigationAccordion['variants']['variant']
  /**
   * Display a line next to the active link.
   * @defaultValue false
   */
  highlight?: boolean
  /**
   * @defaultValue 'primary'
   */
  highlightColor?: NavigationAccordion['variants']['highlightColor']
  /**
   * When type is "single", prevents closing the open item when clicking its trigger.
   * When type is "multiple", disables the collapsible behavior.
   * @defaultValue true
   */
  collapsible?: boolean
  level?: number
  navigation?: T[]
  class?: any
  ui?: NavigationAccordion['slots']
}

export interface NavigationAccordionEmits extends AccordionRootEmits {}

type SlotProps<T> = (props: { link: T, active: boolean, ui: NavigationAccordion['ui'] }) => VNode[]

export interface NavigationAccordionSlots<T extends NavigationAccordionLink = NavigationAccordionLink> {
  'link'?: SlotProps<T>
  'link-leading'?: SlotProps<T>
  'link-title'?: SlotProps<T>
  'link-trailing'?: SlotProps<T>
}
</script>

<script setup lang="ts" generic="T extends NavigationAccordionLink">
import { computed } from 'vue'
import { Primitive, AccordionRoot, AccordionItem, AccordionTrigger, AccordionContent } from 'reka-ui'
import { useForwardProps } from '../composables/useForwardProps'
import { createReusableTemplate } from '@vueuse/core'
import { useRoute } from '#imports'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { pickLinkProps } from '../utils/link'
import { tv } from '../utils/tv'
import { mapContentNavigationItem } from '../utils/content'
import UNavigationAccordion from './NavigationAccordion.vue'
import ULink from './Link.vue'
import ULinkBase from './LinkBase.vue'
import UBadge from './Badge.vue'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<NavigationAccordionProps<T>>(), {
  as: 'nav',
  defaultOpen: undefined,
  level: 0,
  type: 'multiple',
  collapsible: true,
  highlight: false,
  unmountOnHide: true
})
const emits = defineEmits<NavigationAccordionEmits>()
const slots = defineSlots<NavigationAccordionSlots<T>>()

const props = useComponentProps<NavigationAccordionProps<T>>('navigationAccordion', _props, theme)

const rootProps = useForwardProps(props, ['collapsible', 'type', 'unmountOnHide'], emits)

const route = useRoute()
const appConfig = useThemeConfig() as NavigationAccordion['AppConfig']
const overrides = useComponentOverrides((ui: NavigationAccordion['AppConfig']['ui']) => ui.navigationAccordion)

const [DefineLinkTemplate, ReuseLinkTemplate] = createReusableTemplate<{ link: NavigationAccordionLink, active: boolean }>()

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  color: props.color,
  variant: props.variant,
  highlight: props.highlight,
  highlightColor: props.highlightColor || props.color
}))

const disabled = computed(() => props.disabled || (props.type === 'multiple' && props.collapsible === false))

function isRouteInTree(link: NavigationAccordionLink, routePath: string): boolean {
  if (link.children?.length) {
    return link.children.some(child => isRouteInTree(child, routePath))
  }
  return routePath === link.path
}

const defaultValue = computed(() => {
  // When `defaultOpen` is `false`, return `undefined` to close all items
  if (props.defaultOpen === false) {
    return undefined
  }
  // When `defaultOpen` is `undefined`, open the first item or the first level
  if (props.defaultOpen === undefined) {
    return props.type === 'single' ? '0' : props.navigation?.map((link, index) => link.defaultOpen !== false && String(index)).filter(Boolean) as string[]
  }
  // When `defaultOpen` is `true`, open items based on the current route
  const indices = props.navigation?.reduce((acc, link, index) => {
    // Inertia's route only has `fullPath`
    if (isRouteInTree(link, route.path ?? route.fullPath?.split(/[?#]/)[0])) {
      acc.push(String(index))
    }
    return acc
  }, [] as string[]) || []

  return props.type === 'multiple' ? indices : indices[0]
})
</script>

<template>
  <DefineLinkTemplate v-slot="{ link, active }">
    <slot name="link" :link="(link as T)" :active="active" :ui="ui">
      <slot name="link-leading" :link="(link as T)" :active="active" :ui="ui">
        <UIcon v-if="link.icon" :name="link.icon" data-slot="navigation-accordion-link-leading-icon" :class="ui.linkLeadingIcon({ class: [props.ui?.linkLeadingIcon, link.ui?.linkLeadingIcon], active })" />
      </slot>

      <span v-if="link.title || !!slots['link-title']" data-slot="navigation-accordion-link-title" :class="ui.linkTitle({ class: [props.ui?.linkTitle, link.ui?.linkTitle], active })">
        <slot name="link-title" :link="(link as T)" :active="active" :ui="ui">
          {{ link.title }}
        </slot>

        <UIcon v-if="link.target === '_blank'" :name="appConfig.ui.icons.external" data-slot="navigation-accordion-link-title-external-icon" :class="ui.linkTitleExternalIcon({ class: [props.ui?.linkTitleExternalIcon, link.ui?.linkTitleExternalIcon], active })" />
      </span>

      <span v-if="(link.badge || link.badge === 0) || (link.children?.length && !disabled) || link.trailingIcon || !!slots['link-trailing']" data-slot="navigation-accordion-link-trailing" :class="ui.linkTrailing({ class: [props.ui?.linkTrailing, link.ui?.linkTrailing] })">
        <slot name="link-trailing" :link="(link as T)" :active="active" :ui="ui">
          <UBadge
            v-if="link.badge || link.badge === 0"
            color="neutral"
            variant="outline"
            size="sm"
            v-bind="(typeof link.badge === 'string' || typeof link.badge === 'number') ? { label: link.badge } : link.badge"
            data-slot="navigation-accordion-link-trailing-badge"
            :class="ui.linkTrailingBadge({ class: props.ui?.linkTrailingBadge })"
          />
          <UIcon v-if="link.children?.length && !disabled" :name="link.trailingIcon || props.trailingIcon || appConfig.ui.icons.chevronDown" data-slot="navigation-accordion-link-trailing-icon" :class="ui.linkTrailingIcon({ class: [props.ui?.linkTrailingIcon, link.ui?.linkTrailingIcon] })" />
          <UIcon v-else-if="link.trailingIcon" :name="link.trailingIcon" data-slot="navigation-accordion-link-trailing-icon" :class="ui.linkTrailingIcon({ class: [props.ui?.linkTrailingIcon, link.ui?.linkTrailingIcon] })" />
        </slot>
      </span>
    </slot>
  </DefineLinkTemplate>

  <Primitive :as="props.as" data-slot="navigation-accordion" v-bind="$attrs" :as-child="props.level! > 0" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <AccordionRoot
      as="ul"
      :disabled="disabled"
      :data-slot="props.level! > 0 ? 'navigation-accordion-list-with-children' : 'navigation-accordion-list'"
      v-bind="rootProps"
      :model-value="disabled ? defaultValue : undefined"
      :default-value="disabled ? undefined : defaultValue"
      :class="props.level! > 0 ? ui.listWithChildren({ class: props.ui?.listWithChildren }) : ui.list({ class: props.ui?.list })"
    >
      <template v-for="(link, index) in props.navigation" :key="`${index}-${link.path}`">
        <AccordionItem
          v-if="link.children?.length"
          as="li"
          :disabled="!!link.disabled"
          data-slot="navigation-accordion-item-with-children"
          :class="ui.itemWithChildren({ class: [props.ui?.itemWithChildren, link.ui?.itemWithChildren], level: props.level! > 0 })"
          :value="String(index)"
        >
          <AccordionTrigger
            as="button"
            data-slot="navigation-accordion-link"
            :class="[
              ui.link({ class: [props.ui?.link, link.ui?.link, link.class], active: link.active, disabled: !!link.disabled || disabled }),
              ui.trigger({ class: [props.ui?.trigger, link.ui?.trigger], disabled: !!link.disabled || disabled })
            ]"
          >
            <ReuseLinkTemplate :link="link" :active="link.active || false" />
          </AccordionTrigger>

          <AccordionContent data-slot="navigation-accordion-content" :class="ui.content({ class: [props.ui?.content, link.ui?.content] })">
            <UNavigationAccordion
              v-bind="rootProps"
              :navigation="link.children"
              :default-open="props.defaultOpen"
              :level="props.level! + 1"
              :trailing-icon="props.trailingIcon"
              :color="props.color"
              :variant="props.variant"
              :highlight="props.highlight"
              :highlight-color="props.highlightColor"
              :ui="props.ui"
            >
              <template v-for="(_, name) in slots" #[name]="slotData">
                <slot :name="name" v-bind="{ ...slotData, link: slotData.link as T }" />
              </template>
            </UNavigationAccordion>
          </AccordionContent>
        </AccordionItem>

        <li v-else data-slot="navigation-accordion-item" :class="ui.item({ class: [props.ui?.item, link.ui?.item], level: props.level! > 0 })">
          <ULink v-slot="{ active, ...slotProps }" v-bind="pickLinkProps(mapContentNavigationItem(link))" custom>
            <ULinkBase v-bind="slotProps" data-slot="navigation-accordion-link" :class="ui.link({ class: [props.ui?.link, link.ui?.link, link.class], active, disabled: !!link.disabled, level: props.level! > 0 })">
              <ReuseLinkTemplate :link="link" :active="active" />
            </ULinkBase>
          </ULink>
        </li>
      </template>
    </AccordionRoot>
  </Primitive>
</template>
