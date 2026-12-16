<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/pricing-plan'
import type { BadgeProps } from './Badge.vue'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { ComponentConfig } from '../types/tv'

type PricingPlan = ComponentConfig<typeof theme, AppConfig, 'pricingPlan'>

type PricingPlanFeature = {
  title: string
  /**
   * @defaultValue appConfig.ui.icons.success
   * @IconifyIcon
   */
  icon?: IconProps['name']
}

export interface PricingPlanProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any | { root?: any, title?: any }
  title?: string
  description?: string
  /**
   * Display a badge next to the title.
   * Can be a string or an object.
   * `{ color: 'primary', variant: 'subtle' }`{lang="ts-type"}
   */
  badge?: string | BadgeProps
  /**
   * The unit price period that appears next to the price.
   * Typically used to show the recurring interval.
   * @example "/month", "/year", "/seat/month"
   */
  billingCycle?: string
  /**
   * Additional billing context that appears above the billing cycle.
   * Typically used to show the actual billing frequency.
   * @example "billed annually", "billed monthly", "per user, billed annually"
   */
  billingPeriod?: string
  /**
   * The current price of the plan.
   * When used with `discount`, this becomes the original price.
   * @example "$99", "€99", "Free"
   */
  price?: string
  /**
   * The discounted price of the plan.
   * When provided, the `price` prop will be displayed as strikethrough.
   * @example "$79", "€79"
   */
  discount?: string
  /**
   * Display a list of features under the price.
   * Can be an array of strings or an array of objects.
   */
  features?: string[] | PricingPlanFeature[]
  /**
   * Display a buy button at the bottom.
   * `{ size: 'lg', block: true }`{lang="ts-type"}
   * Use the `onClick` field to add a click handler.
   */
  button?: ButtonProps
  /**
   * Display a tagline highlighting the pricing value proposition.
   * @example 'Pay once, own it forever'
   */
  tagline?: string
  /**
   * Display terms at the bottom.
   * @example '14-day free trial'
   */
  terms?: string
  /**
   * The orientation of the pricing plan.
   * @defaultValue 'vertical'
   */
  orientation?: PricingPlan['variants']['orientation']
  /**
   * @defaultValue 'outline'
   */
  variant?: PricingPlan['variants']['variant']
  /** Display a ring around the pricing plan to highlight it. */
  highlight?: boolean
  /** Enlarge the plan to make it more prominent. */
  scale?: boolean
  class?: any
  ui?: PricingPlan['slots']
}

export interface PricingPlanSlots {
  badge?(props: { ui: PricingPlan['ui'] }): VNode[]
  title?(props?: {}): VNode[]
  description?(props?: {}): VNode[]
  price?(props?: {}): VNode[]
  discount?(props?: {}): VNode[]
  billing?(props: { ui: PricingPlan['ui'] }): VNode[]
  features?(props?: {}): VNode[]
  button?(props: { ui: PricingPlan['ui'] }): VNode[]
  header?(props?: {}): VNode[]
  body?(props?: {}): VNode[]
  footer?(props?: {}): VNode[]
  tagline?(props?: {}): VNode[]
  terms?(props?: {}): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { resolveAs } from '../utils'
import { tv } from '../utils/tv'
import UBadge from './Badge.vue'
import UButton from './Button.vue'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<PricingPlanProps>(), {
  orientation: 'vertical'
})
const slots = defineSlots<PricingPlanSlots>()

const props = useComponentProps('pricingPlan', _props, theme)

const appConfig = useThemeConfig() as PricingPlan['AppConfig']
const overrides = useComponentOverrides((ui: PricingPlan['AppConfig']['ui']) => ui.pricingPlan)

const [DefinePriceTemplate, ReusePriceTemplate] = createReusableTemplate()

// eslint-disable-next-line vue/no-dupe-keys
const as = computed(() => resolveAs(props.as, { root: 'div', title: 'div' }))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  orientation: props.orientation,
  variant: props.variant,
  highlight: props.highlight,
  scale: props.scale
}))

// eslint-disable-next-line vue/no-dupe-keys
const features = computed(() => props.features?.map(feature => typeof feature === 'string' ? { title: feature } : feature))
</script>

<template>
  <DefinePriceTemplate>
    <div v-if="props.discount || props.price || !!slots.discount || !!slots.price || props.billingCycle || props.billingPeriod || !!slots.billing" data-slot="pricing-plan-price-wrapper" :class="ui.priceWrapper({ class: props.ui?.priceWrapper })">
      <div v-if="(props.discount && props.price) || !!slots.discount" data-slot="pricing-plan-discount" :class="ui.discount({ class: props.ui?.discount })">
        <slot name="discount">
          {{ props.price }}
        </slot>
      </div>

      <div v-if="(props.discount || props.price) || !!slots.price" data-slot="pricing-plan-price" :class="ui.price({ class: props.ui?.price })">
        <slot name="price">
          {{ props.discount || props.price }}
        </slot>
      </div>

      <div v-if="props.billingCycle || props.billingPeriod || !!slots.billing" data-slot="pricing-plan-billing" :class="ui.billing({ class: props.ui?.billing })">
        <slot name="billing" :ui="ui">
          <span data-slot="pricing-plan-billing-period" :class="ui.billingPeriod({ class: props.ui?.billingPeriod })">
            {{ props.billingPeriod || '&nbsp;' }}
          </span>

          <span v-if="props.billingCycle" data-slot="pricing-plan-billing-cycle" :class="ui.billingCycle({ class: props.ui?.billingCycle })">
            {{ props.billingCycle }}
          </span>
        </slot>
      </div>
    </div>
  </DefinePriceTemplate>

  <Primitive :as="as.root" data-slot="pricing-plan" v-bind="$attrs" :data-orientation="props.orientation" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <div v-if="!!slots.header && props.orientation === 'vertical'" data-slot="pricing-plan-header" :class="ui.header({ class: props.ui?.header })">
      <slot name="header" />
    </div>

    <div data-slot="pricing-plan-body" :class="ui.body({ class: props.ui?.body })">
      <slot name="body">
        <div data-slot="pricing-plan-title-wrapper" :class="ui.titleWrapper({ class: props.ui?.titleWrapper })">
          <Primitive v-if="props.title || !!slots.title" :as="as.title" data-slot="pricing-plan-title" :class="ui.title({ class: props.ui?.title })">
            <slot name="title">
              {{ props.title }}
            </slot>
          </Primitive>

          <slot name="badge" :ui="ui">
            <UBadge
              v-if="props.badge"
              color="primary"
              variant="subtle"
              v-bind="typeof props.badge === 'string' ? { label: props.badge } : props.badge"
              data-slot="pricing-plan-badge"
              :class="ui.badge({ class: props.ui?.badge })"
            />
          </slot>
        </div>

        <div v-if="props.description || !!slots.description" data-slot="pricing-plan-description" :class="ui.description({ class: props.ui?.description })">
          <slot name="description">
            {{ props.description }}
          </slot>
        </div>

        <ReusePriceTemplate v-if="props.orientation === 'vertical'" />

        <ul v-if="features?.length || !!slots.features" data-slot="pricing-plan-features" :class="ui.features({ class: props.ui?.features })">
          <slot name="features">
            <li v-for="(feature, index) in features" :key="index" data-slot="pricing-plan-feature" :class="ui.feature({ class: props.ui?.feature })">
              <UIcon :name="feature.icon || appConfig.ui.icons.success" data-slot="pricing-plan-feature-icon" :class="ui.featureIcon({ class: props.ui?.featureIcon })" />

              <span data-slot="pricing-plan-feature-title" :class="ui.featureTitle({ class: props.ui?.featureTitle })">{{ feature.title }}</span>
            </li>
          </slot>
        </ul>
      </slot>
    </div>

    <div v-if="(props.terms || !!slots.terms) || (props.button || !!slots.button) || props.orientation === 'horizontal' || (props.tagline || !!slots.tagline) || !!slots.footer" data-slot="pricing-plan-footer" :class="ui.footer({ class: props.ui?.footer })">
      <slot name="footer">
        <div v-if="props.tagline || !!slots.tagline" data-slot="pricing-plan-tagline" :class="ui.tagline({ class: props.ui?.tagline })">
          <slot name="tagline">
            {{ props.tagline }}
          </slot>
        </div>

        <ReusePriceTemplate v-if="props.orientation === 'horizontal'" />

        <slot name="button" :ui="ui">
          <UButton v-if="props.button" v-bind="{ block: true, size: 'lg', ...props.button }" data-slot="pricing-plan-button" :class="ui.button({ class: props.ui?.button })" @click="props.button?.onClick" />
        </slot>

        <div v-if="props.terms || !!slots.terms" data-slot="pricing-plan-terms" :class="ui.terms({ class: props.ui?.terms })">
          <slot name="terms">
            {{ props.terms }}
          </slot>
        </div>
      </slot>
    </div>
  </Primitive>
</template>
