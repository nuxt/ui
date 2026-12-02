<script lang="ts">
import type { PropType, VNode } from 'vue'
import type { ContentNavigationItem } from '@nuxt/content'
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/content/page-surround'
import type { IconProps } from '../Icon.vue'
import type { ComponentConfig } from '../../types/tv'

type PageSurround = ComponentConfig<typeof theme, AppConfig, 'pageSurround'>

export interface PageSurroundLink extends ContentNavigationItem {
  description?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  class?: any
  ui?: Partial<Pick<PageSurround['slots'], 'link' | 'linkLeading' | 'linkLeadingIcon' | 'linkTitle' | 'linkDescription'>>
}

export interface PageSurroundProps<T extends PageSurroundLink = PageSurroundLink> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  /**
   * The icon displayed in the prev link.
   * @defaultValue appConfig.ui.icons.arrowLeft
   * @IconifyIcon
   */
  prevIcon?: IconProps['name']
  /**
   * The icon displayed in the next link.
   * @defaultValue appConfig.ui.icons.arrowRight
   * @IconifyIcon
   */
  nextIcon?: IconProps['name']
  surround?: T[]
  class?: any
  ui?: PageSurround['slots']
}

type SlotProps<T> = (props: { link: T, ui: PageSurround['ui'] }) => VNode[]

export interface PageSurroundSlots<T extends PageSurroundLink = PageSurroundLink> {
  'link'?: SlotProps<T>
  'link-leading'?: SlotProps<T>
  'link-title'?: SlotProps<T>
  'link-description'?: SlotProps<T>
}
</script>

<script setup lang="ts" generic="T extends PageSurroundLink">
import { computed } from 'vue'
import { Primitive } from '../../utils/primitive'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../../composables/useComponentProps'
import { useLocale } from '../../composables/useLocale'
import { usePrefix } from '../../composables/usePrefix'
import { tv } from '../../utils/tv'
import ULink from '../Link.vue'
import UIcon from '../Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<PageSurroundProps<T>>()

defineSlots<PageSurroundSlots<T>>()

const props = useComponentProps<PageSurroundProps<T>>('pageSurround', _props, theme)

const { dir } = useLocale()
const appConfig = useThemeConfig() as PageSurround['AppConfig']
const overrides = useComponentOverrides((ui: PageSurround['AppConfig']['ui']) => ui.pageSurround)
const prefix = usePrefix()

const [DefineLinkTemplate, ReuseLinkTemplate] = createReusableTemplate<{ link?: PageSurroundLink, icon: IconProps['name'], direction: 'left' | 'right' }>({
  props: {
    link: Object,
    icon: String,
    direction: String as PropType<'left' | 'right'>
  }
})

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

// eslint-disable-next-line vue/no-dupe-keys
const prevIcon = computed(() => props.prevIcon || (dir.value === 'rtl' ? appConfig.ui.icons.arrowRight : appConfig.ui.icons.arrowLeft))
// eslint-disable-next-line vue/no-dupe-keys
const nextIcon = computed(() => props.nextIcon || (dir.value === 'rtl' ? appConfig.ui.icons.arrowLeft : appConfig.ui.icons.arrowRight))
</script>

<template>
  <DefineLinkTemplate v-slot="{ link, icon, direction }">
    <ULink v-if="link" :to="link.path" raw data-slot="page-surround-link" :class="ui.link({ class: [props.ui?.link, link.ui?.link, link.class], direction })">
      <slot name="link" :link="(link as T)" :ui="ui">
        <div data-slot="page-surround-link-leading" :class="ui.linkLeading({ class: [props.ui?.linkLeading, link.ui?.linkLeading] })">
          <slot name="link-leading" :link="(link as T)" :ui="ui">
            <UIcon :name="link.icon || icon" data-slot="page-surround-link-leading-icon" :class="ui.linkLeadingIcon({ class: [props.ui?.linkLeadingIcon, link.ui?.linkLeadingIcon], direction })" />
          </slot>
        </div>

        <p data-slot="page-surround-link-title" :class="ui.linkTitle({ class: [props.ui?.linkTitle, link.ui?.linkTitle] })">
          <slot name="link-title" :link="(link as T)" :ui="ui">
            {{ link.title }}
          </slot>
        </p>

        <p data-slot="page-surround-link-description" :class="ui.linkDescription({ class: [props.ui?.linkDescription, link.ui?.linkDescription] })">
          <slot name="link-description" :link="(link as T)" :ui="ui">
            {{ link.description }}
          </slot>
        </p>
      </slot>
    </ULink>
    <span v-else :class="prefix('hidden sm:block')">&nbsp;</span>
  </DefineLinkTemplate>

  <Primitive v-if="props.surround" :as="props.as" data-slot="page-surround" v-bind="$attrs" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <ReuseLinkTemplate :link="props.surround[0]" :icon="prevIcon" direction="left" />
    <ReuseLinkTemplate :link="props.surround[1]" :icon="nextIcon" direction="right" />
  </Primitive>
</template>
