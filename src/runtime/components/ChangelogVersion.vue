<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/changelog-version'
import type { BadgeProps } from './Badge.vue'
import type { LinkProps } from './Link.vue'
import type { UserProps } from './User.vue'
import type { ImgHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type ChangelogVersion = ComponentConfig<typeof theme, AppConfig, 'changelogVersion'>

export interface ChangelogVersionProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'article'
   */
  as?: any | { root?: any, title?: any }
  title?: string
  description?: string
  /** The date of the changelog version. Can be a string or a Date object. */
  date?: string | Date
  /**
   * Display a badge on the changelog version.
   * Can be a string or an object.
   * `{ color: 'neutral', variant: 'solid' }`{lang="ts-type"}
   */
  badge?: string | BadgeProps
  /** The authors of the changelog version. */
  authors?: UserProps[]
  /** The image of the changelog version. Can be a string or an object. */
  image?: string | (Partial<ImgHTMLAttributes> & { [key: string]: any })
  /**
   * Display an indicator dot on the start side.
   * @defaultValue true
   */
  indicator?: boolean
  to?: LinkProps['to']
  target?: LinkProps['target']
  onClick?: (event: MouseEvent) => void
  class?: any
  ui?: ChangelogVersion['slots']
}

export interface ChangelogVersionSlots {
  header?(props?: {}): VNode[]
  badge?(props: { ui: ChangelogVersion['ui'] }): VNode[]
  date?(props?: {}): VNode[]
  title?(props?: {}): VNode[]
  description?(props?: {}): VNode[]
  image?(props: { ui: ChangelogVersion['ui'] }): VNode[]
  body?(props?: {}): VNode[]
  footer?(props?: {}): VNode[]
  authors?(props?: {}): VNode[]
  actions?(props?: {}): VNode[]
  indicator?(props: { ui: ChangelogVersion['ui'] }): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { dateFormatter } from '@ui-sdk/vue/date'
import { createReusableTemplate } from '@vueuse/core'
import { useLocale } from '../composables/useLocale'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { usePrefix } from '../composables/usePrefix'
import ImageComponent from '#build/ui-image-component'
import { getSlotChildrenText, resolveAs } from '../utils'
import { tv } from '../utils/tv'
import ULink from './Link.vue'
import UBadge from './Badge.vue'
import UUser from './User.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ChangelogVersionProps>(), {
  indicator: true
})
const slots = defineSlots<ChangelogVersionSlots>()

const props = useComponentProps('changelogVersion', _props, theme)

const { locale, t } = useLocale()
const overrides = useComponentOverrides((ui: ChangelogVersion['AppConfig']['ui']) => ui.changelogVersion)
const prefix = usePrefix()

const [DefineLinkTemplate, ReuseLinkTemplate] = createReusableTemplate()
const [DefineDateTemplate, ReuseDateTemplate] = createReusableTemplate<{ hidden?: boolean }>({
  props: {
    hidden: {
      type: Boolean,
      default: false
    }
  }
})

// eslint-disable-next-line vue/no-dupe-keys
const as = computed(() => resolveAs(props.as, { root: 'article', title: 'h2' }))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  to: !!props.to || !!props.onClick
}))

// eslint-disable-next-line vue/no-dupe-keys
const date = computed(() => {
  if (!props.date) {
    return
  }

  try {
    return dateFormatter(locale.value.code, { dateStyle: 'medium' }).format(new Date(props.date))
  } catch {
    return props.date
  }
})
const datetime = computed(() => {
  if (!props.date) {
    return
  }

  try {
    return new Date(props.date)?.toISOString()
  } catch {
    return undefined
  }
})
const ariaLabel = computed(() => {
  const slotText = slots.title && getSlotChildrenText(slots.title())
  return (slotText || props.title || t('changelogVersion.link')).trim()
})
</script>

<template>
  <DefineLinkTemplate>
    <ULink
      v-if="props.to"
      :aria-label="ariaLabel"
      v-bind="{ 'to': props.to, 'target': props.target, ...$attrs, 'data-slot': undefined }"
      :class="prefix('focus:outline-none peer')"
      raw
    >
      <span :class="prefix('absolute inset-0')" aria-hidden="true" />
    </ULink>
    <button
      v-else-if="props.onClick"
      type="button"
      :aria-label="ariaLabel"
      v-bind="{ ...$attrs, 'data-slot': undefined }"
      :class="prefix('focus:outline-none peer absolute inset-0')"
    />
  </DefineLinkTemplate>

  <DefineDateTemplate v-slot="{ hidden }">
    <time v-if="date || !!slots.date" :datetime="datetime" data-slot="changelog-version-date" :class="ui.date({ class: props.ui?.date, hidden })">
      <slot name="date">
        {{ date }}
      </slot>
    </time>
  </DefineDateTemplate>

  <Primitive :as="as.root" v-bind="!props.to && !props.onClick ? $attrs : {}" :data-slot="($attrs['data-slot'] as string | undefined) ?? 'changelog-version'" :class="ui.root({ class: [props.ui?.root, props.class] })" @click="props.onClick">
    <div v-if="!!props.indicator || !!slots.indicator" data-slot="changelog-version-indicator" :class="ui.indicator({ class: props.ui?.indicator })">
      <slot name="indicator" :ui="ui">
        <ReuseDateTemplate />

        <div data-slot="changelog-version-dot" :class="ui.dot({ class: props.ui?.dot })">
          <div data-slot="changelog-version-dot-inner" :class="ui.dotInner({ class: props.ui?.dotInner })" />
        </div>
      </slot>
    </div>

    <div data-slot="changelog-version-container" :class="ui.container({ class: props.ui?.container })">
      <div v-if="!!slots.header || (date || !!slots.date) || (props.badge || !!slots.badge) || (props.title || !!slots.title) || (props.description || !!slots.description) || (props.image || !!slots.image)" data-slot="changelog-version-header" :class="ui.header({ class: props.ui?.header })">
        <slot name="header">
          <div v-if="(date || !!slots.date) || (props.badge || !!slots.badge)" data-slot="changelog-version-meta" :class="ui.meta({ class: props.ui?.meta, badge: (!!props.badge || !!slots.badge) || !props.indicator })">
            <slot name="badge" :ui="ui">
              <UBadge
                v-if="props.badge"
                color="neutral"
                variant="solid"
                v-bind="typeof props.badge === 'string' ? { label: props.badge } : props.badge"
                data-slot="changelog-version-badge"
                :class="ui.badge({ class: props.ui?.badge })"
              />
            </slot>

            <ReuseDateTemplate :hidden="!!props.indicator" />
          </div>

          <Primitive v-if="props.title || !!slots.title" :as="as.title" data-slot="changelog-version-title" :class="ui.title({ class: props.ui?.title })">
            <ReuseLinkTemplate />

            <slot name="title">
              {{ props.title }}
            </slot>
          </Primitive>

          <div v-if="props.description || !!slots.description" data-slot="changelog-version-description" :class="ui.description({ class: props.ui?.description })">
            <slot name="description">
              {{ props.description }}
            </slot>
          </div>

          <div v-if="props.image || !!slots.image" data-slot="changelog-version-image-wrapper" :class="ui.imageWrapper({ class: props.ui?.imageWrapper })">
            <slot name="image" :ui="ui">
              <component
                :is="ImageComponent"
                v-if="props.image"
                v-bind="typeof props.image === 'string' ? { src: props.image, alt: props.title } : { alt: props.title, ...props.image }"
                data-slot="changelog-version-image"
                :class="ui.image({ class: props.ui?.image, to: !!props.to })"
              />
            </slot>

            <ReuseLinkTemplate />
          </div>
        </slot>
      </div>

      <slot name="body" />

      <div v-if="!!slots.footer || (props.authors?.length || !!slots.authors) || !!slots.actions" data-slot="changelog-version-footer" :class="ui.footer({ class: props.ui?.footer, body: !!slots.body })">
        <slot name="footer">
          <div v-if="props.authors?.length || !!slots.authors" data-slot="changelog-version-authors" :class="ui.authors({ class: props.ui?.authors })">
            <slot name="authors">
              <UUser
                v-for="(author, index) in props.authors"
                :key="index"
                v-bind="author"
              />
            </slot>
          </div>

          <slot name="actions" />
        </slot>
      </div>
    </div>
  </Primitive>
</template>
