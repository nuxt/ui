<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/blog-post'
import type { BadgeProps } from './Badge.vue'
import type { LinkProps } from './Link.vue'
import type { UserProps } from './User.vue'
import type { ImgHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type BlogPost = ComponentConfig<typeof theme, AppConfig, 'blogPost'>

export interface BlogPostProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'article'
   */
  as?: any | { root?: any, title?: any }
  title?: string
  description?: string
  /** The date of the blog post. Can be a string or a Date object. */
  date?: string | Date
  /**
   * Display a badge on the blog post.
   * Can be a string or an object.
   * `{ color: 'neutral', variant: 'subtle' }`{lang="ts-type"}
   */
  badge?: string | BadgeProps
  /** The authors of the blog post. */
  authors?: UserProps[]
  /** The image of the blog post. Can be a string or an object. */
  image?: string | (Partial<ImgHTMLAttributes> & { [key: string]: any })
  /**
   * The orientation of the blog post.
   * @defaultValue 'vertical'
   */
  orientation?: BlogPost['variants']['orientation']
  /**
   * @defaultValue 'outline'
   */
  variant?: BlogPost['variants']['variant']
  to?: LinkProps['to']
  target?: LinkProps['target']
  onClick?: (event: MouseEvent) => void
  class?: any
  ui?: BlogPost['slots']
}

export interface BlogPostSlots {
  date?(props?: {}): VNode[]
  badge?(props?: {}): VNode[]
  title?(props?: {}): VNode[]
  description?(props?: {}): VNode[]
  authors?(props: { ui: BlogPost['ui'] }): VNode[]
  header?(props: { ui: BlogPost['ui'] }): VNode[]
  body?(props?: {}): VNode[]
  footer?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { dateFormatter } from '@ui-sdk/vue/date'
import { useLocale } from '../composables/useLocale'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { usePrefix } from '../composables/usePrefix'
import ImageComponent from '#build/ui-image-component'
import { getSlotChildrenText, resolveAs } from '../utils'
import { tv } from '../utils/tv'
import ULink from './Link.vue'
import UBadge from './Badge.vue'
import UAvatar from './Avatar.vue'
import UAvatarGroup from './AvatarGroup.vue'
import UUser from './User.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<BlogPostProps>(), {
  orientation: 'vertical'
})
const slots = defineSlots<BlogPostSlots>()

const props = useComponentProps('blogPost', _props, theme)

const { locale, t } = useLocale()
const overrides = useComponentOverrides((ui: BlogPost['AppConfig']['ui']) => ui.blogPost)
const prefix = usePrefix()

// eslint-disable-next-line vue/no-dupe-keys
const as = computed(() => resolveAs(props.as, { root: 'article', title: 'h2' }))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  orientation: props.orientation,
  variant: props.variant,
  image: !!props.image,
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
  return (slotText || props.title || t('blogPost.link')).trim()
})
</script>

<template>
  <Primitive
    :as="as.root"
    v-bind="!props.to && !props.onClick ? $attrs : {}"
    :data-orientation="props.orientation"
    :data-slot="($attrs['data-slot'] as string | undefined) ?? 'blog-post'"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    @click="props.onClick"
  >
    <ULink
      v-if="props.to"
      :aria-label="ariaLabel"
      v-bind="{ 'to': props.to, 'target': props.target, ...$attrs, 'data-slot': undefined }"
      :class="prefix('focus:outline-none absolute inset-0')"
      raw
    />
    <button
      v-else-if="props.onClick"
      type="button"
      :aria-label="ariaLabel"
      v-bind="{ ...$attrs, 'data-slot': undefined }"
      :class="prefix('focus:outline-none absolute inset-0')"
    />

    <div v-if="props.image || !!slots.header" data-slot="blog-post-header" :class="ui.header({ class: props.ui?.header })">
      <slot name="header" :ui="ui">
        <component
          :is="ImageComponent"
          v-bind="typeof props.image === 'string' ? { src: props.image, alt: props.title } : { alt: props.title, ...props.image }"
          data-slot="blog-post-image"
          :class="ui.image({ class: props.ui?.image, to: !!props.to })"
        />
      </slot>
    </div>

    <div data-slot="blog-post-body" :class="ui.body({ class: props.ui?.body })">
      <slot name="body">
        <div v-if="(date || !!slots.date) || (props.badge || !!slots.badge)" data-slot="blog-post-meta" :class="ui.meta({ class: props.ui?.meta })">
          <slot name="badge">
            <UBadge
              v-if="props.badge"
              color="neutral"
              variant="subtle"
              v-bind="typeof props.badge === 'string' ? { label: props.badge } : props.badge"
              data-slot="blog-post-badge"
              :class="ui.badge({ class: props.ui?.badge })"
            />
          </slot>

          <time v-if="date || !!slots.date" :datetime="datetime" data-slot="blog-post-date" :class="ui.date({ class: props.ui?.date })">
            <slot name="date">
              {{ date }}
            </slot>
          </time>
        </div>

        <Primitive v-if="props.title || !!slots.title" :as="as.title" data-slot="blog-post-title" :class="ui.title({ class: props.ui?.title })">
          <slot name="title">
            {{ props.title }}
          </slot>
        </Primitive>

        <div v-if="props.description || !!slots.description" data-slot="blog-post-description" :class="ui.description({ class: props.ui?.description })">
          <slot name="description">
            {{ props.description }}
          </slot>
        </div>

        <div v-if="props.authors?.length || !!slots.authors" data-slot="blog-post-authors" :class="ui.authors({ class: props.ui?.authors })">
          <slot name="authors" :ui="ui">
            <template v-if="props.authors?.length">
              <UAvatarGroup v-if="props.authors.length > 1">
                <ULink
                  v-for="(author, index) in props.authors"
                  :key="index"
                  :to="author.to"
                  :target="author.target"
                  data-slot="blog-post-avatar"
                  :class="ui.avatar({ class: props.ui?.avatar, to: !!author.to })"
                  raw
                >
                  <UAvatar :alt="author.name" v-bind="author.avatar" />
                </ULink>
              </UAvatarGroup>
              <UUser v-else v-bind="props.authors[0]" />
            </template>
          </slot>
        </div>
      </slot>
    </div>

    <div v-if="!!slots.footer" data-slot="blog-post-footer" :class="ui.footer({ class: props.ui?.footer })">
      <slot name="footer" />
    </div>
  </Primitive>
</template>
