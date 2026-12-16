<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/page-anchors'
import type { IconProps } from './Icon.vue'
import type { LinkProps } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type PageAnchors = ComponentConfig<typeof theme, AppConfig, 'pageAnchors'>

export interface PageAnchor extends Omit<LinkProps, 'custom' | 'ui'> {
  label: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  class?: any
  ui?: Partial<Pick<PageAnchors['slots'], 'item' | 'link' | 'linkLabel' | 'linkLabelExternalIcon' | 'linkLeading' | 'linkLeadingIcon'>>
}

export interface PageAnchorsProps<T extends PageAnchor = PageAnchor> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'nav'
   */
  as?: any
  links?: T[]
  class?: any
  ui?: PageAnchors['slots']
}

type SlotProps<T> = (props: { link: T, active: boolean, ui: PageAnchors['ui'] }) => VNode[]

export interface PageAnchorsSlots<T extends PageAnchor = PageAnchor> {
  'link'?: SlotProps<T>
  'link-leading'?: SlotProps<T>
  'link-label'?(props: { link: T, active: boolean }): VNode[]
  'link-trailing'?(props: { link: T, active: boolean }): VNode[]
}
</script>

<script setup lang="ts" generic="T extends PageAnchor">
import { computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { pickLinkProps } from '../utils/link'
import { tv } from '../utils/tv'
import ULink from './Link.vue'
import ULinkBase from './LinkBase.vue'
import UIcon from './Icon.vue'

const _props = withDefaults(defineProps<PageAnchorsProps<T>>(), {
  as: 'nav'
})
const slots = defineSlots<PageAnchorsSlots<T>>()

const props = useComponentProps<PageAnchorsProps<T>>('pageAnchors', _props, theme)

const appConfig = useThemeConfig() as PageAnchors['AppConfig']
const overrides = useComponentOverrides((ui: PageAnchors['AppConfig']['ui']) => ui.pageAnchors)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <Primitive :as="props.as" data-slot="page-anchors" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <ul data-slot="page-anchors-list" :class="ui.list({ class: props.ui?.list })">
      <li v-for="(link, index) in props.links" :key="index" data-slot="page-anchors-item" :class="ui.item({ class: [props.ui?.item, link.ui?.item] })">
        <ULink v-slot="{ active, ...slotProps }" v-bind="pickLinkProps(link)" custom>
          <ULinkBase v-bind="slotProps" data-slot="page-anchors-link" :class="ui.link({ class: [props.ui?.link, link.ui?.link, link.class], active })">
            <slot name="link" :link="link" :active="active" :ui="ui">
              <div v-if="link.icon || !!slots['link-leading']" data-slot="page-anchors-link-leading" :class="ui.linkLeading({ class: [props.ui?.linkLeading, link.ui?.linkLeading], active })">
                <slot name="link-leading" :link="link" :active="active" :ui="ui">
                  <UIcon v-if="link.icon" :name="link.icon" data-slot="page-anchors-link-leading-icon" :class="ui.linkLeadingIcon({ class: [props.ui?.linkLeadingIcon, link.ui?.linkLeadingIcon], active })" />
                </slot>
              </div>

              <span v-if="link.label || !!slots['link-label']" data-slot="page-anchors-link-label" :class="ui.linkLabel({ class: [props.ui?.linkLabel, link.ui?.linkLabel], active })">
                <slot name="link-label" :link="link" :active="active">
                  {{ link.label }}
                </slot>

                <UIcon v-if="link.target === '_blank'" :name="appConfig.ui.icons.external" data-slot="page-anchors-link-label-external-icon" :class="ui.linkLabelExternalIcon({ class: [props.ui?.linkLabelExternalIcon, link.ui?.linkLabelExternalIcon], active })" />
              </span>

              <slot name="link-trailing" :link="link" :active="active" />
            </slot>
          </ULinkBase>
        </ULink>
      </li>
    </ul>
  </Primitive>
</template>
