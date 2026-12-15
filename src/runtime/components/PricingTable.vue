<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/pricing-table'
import type { PricingPlanProps } from './PricingPlan.vue'
import type { ComponentConfig } from '../types/tv'

type PricingTable = ComponentConfig<typeof theme, AppConfig, 'pricingTable'>

type DynamicSlots<T extends { id: string }, S extends string | undefined = undefined> = {
  [K in T['id'] as K extends string
    ? S extends string
      ? (K | `${K}-${S}`)
      : K
    : never
  ]?: (props: { tier: Extract<T, { id: K extends `${infer Base}-${S}` ? Base : K }> }) => VNode[]
}

type FeatureDynamicSlots<T extends PricingTableSectionFeature, S extends string | undefined = undefined> = {
  [K in (T['id'] extends string ? T['id'] : string) as K extends string
    ? S extends string
      ? (`feature-${K}` | `feature-${K}-${S}`)
      : `feature-${K}`
    : never
  ]?: (props: { feature: T, tier: PricingTableTier, section: PricingTableSection }) => VNode[]
}

type SectionDynamicSlots<T extends PricingTableSection, S extends string | undefined = undefined> = {
  [K in (T['id'] extends string ? T['id'] : string) as K extends string
    ? S extends string
      ? (`section-${K}` | `section-${K}-${S}`)
      : `section-${K}`
    : never
  ]?: (props: { section: T }) => VNode[]
}

export type PricingTableTier = Pick<PricingPlanProps, 'title' | 'description' | 'badge' | 'billingCycle' | 'billingPeriod' | 'price' | 'discount' | 'button' | 'highlight'> & {
  id: string
  [key: string]: any
}

export type PricingTableSectionFeature<T extends PricingTableTier = PricingTableTier> = {
  id?: string
  title: string
  tiers?: {
    [K in Extract<T['id'], string>]: boolean | number | string
  } & Record<string, boolean | number | string>
}

export interface PricingTableSection<T extends PricingTableTier = PricingTableTier> {
  id?: string
  title: string
  features: PricingTableSectionFeature<T>[]
}

export interface PricingTableProps<T extends PricingTableTier = PricingTableTier> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  /**
   * The caption to display above the table.
   * @defaultValue t('pricingTable.caption')
   */
  caption?: string
  /**
   * The pricing tiers to display in the table.
   * Each tier represents a pricing plan with its own title, description, price, and features.
   */
  tiers: T[]
  /**
   * The sections of features to display in the table.
   * Each section contains a title and a list of features with their availability in each tier.
   */
  sections: PricingTableSection<T>[]
  class?: any
  ui?: PricingTable['slots']
}

type SlotProps<T extends PricingTableTier> = (props: { tier: T }) => VNode[]

export type PricingTableSlots<T extends PricingTableTier = PricingTableTier> = {
  'caption'?: (props?: {}) => VNode[]
  'tier'?: SlotProps<T>
  'tier-title'?: SlotProps<T>
  'tier-description'?: SlotProps<T>
  'tier-badge'?: SlotProps<T>
  'tier-button'?: SlotProps<T>
  'tier-billing'?: SlotProps<T>
  'tier-discount'?: SlotProps<T>
  'tier-price'?: SlotProps<T>
  'section-title'?: (props: { section: PricingTableSection<T> }) => VNode[]
  'feature-title'?: (props: { feature: PricingTableSectionFeature<T>, section: PricingTableSection<T> }) => VNode[]
  'feature-value'?: (props: { feature: PricingTableSectionFeature<T>, tier: T, section: PricingTableSection<T> }) => VNode[]
} & DynamicSlots<T, 'title' | 'description' | 'badge' | 'button' | 'billing' | 'discount' | 'price'>
& FeatureDynamicSlots<PricingTableSectionFeature<T>, 'title' | 'value'>
& SectionDynamicSlots<PricingTableSection<T>, 'title'>

</script>

<script setup lang="ts" generic="T extends PricingTableTier">
import { computed } from 'vue'
import { Primitive } from '../utils/primitive'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { usePrefix } from '../composables/usePrefix'
import { tv } from '../utils/tv'
import UBadge from './Badge.vue'
import UButton from './Button.vue'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = defineProps<PricingTableProps<T>>()
const slots = defineSlots<PricingTableSlots<T>>()

const props = useComponentProps<PricingTableProps<T>>('pricingTable', _props, theme)

const { t } = useLocale()
const prefix = usePrefix()
const appConfig = useThemeConfig() as PricingTable['AppConfig']
const overrides = useComponentOverrides((ui: PricingTable['AppConfig']['ui']) => ui.pricingTable)

const formatSlotName = (item: { id?: string, title: string }): string => {
  if (item.id) return item.id

  return item.title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

const [DefineTierTemplate, ReuseTierTemplate] = createReusableTemplate<{ tier: PricingTableTier }>({
  props: {
    tier: Object
  }
})
const [DefineFeatureTemplate, ReuseFeatureTemplate] = createReusableTemplate<{ tier: PricingTableTier, feature: PricingTableSectionFeature<T> }>({
  props: {
    tier: Object,
    feature: Object
  }
})
</script>

<template>
  <DefineTierTemplate v-slot="{ tier }">
    <div data-slot="pricing-table-tier-wrapper" :class="ui.tierWrapper({ class: props.ui?.tierWrapper })">
      <slot :name="(tier.id as keyof PricingTableSlots<T>)" :tier="(tier as T)">
        <slot name="tier" :tier="(tier as T)">
          <div data-slot="pricing-table-tier-title-wrapper" :class="ui.tierTitleWrapper({ class: props.ui?.tierTitleWrapper })">
            <div data-slot="pricing-table-tier-title" :class="ui.tierTitle({ class: props.ui?.tierTitle })">
              <slot :name="(`${tier.id}-title` as keyof PricingTableSlots<T>)" :tier="tier">
                <slot name="tier-title" :tier="(tier as T)">
                  {{ tier.title }}
                </slot>
              </slot>
            </div>

            <slot :name="(`${tier.id}-badge` as keyof PricingTableSlots<T>)" :tier="tier">
              <slot name="tier-badge" :tier="(tier as T)">
                <UBadge
                  v-if="tier.badge"
                  color="primary"
                  variant="subtle"
                  v-bind="typeof tier.badge === 'string' ? { label: tier.badge } : tier.badge"
                  data-slot="pricing-table-tier-badge"
                  :class="ui.tierBadge({ class: props.ui?.tierBadge })"
                />
              </slot>
            </slot>
          </div>

          <div data-slot="pricing-table-tier-description" :class="ui.tierDescription({ class: props.ui?.tierDescription })">
            <slot :name="(`${tier.id}-description` as keyof PricingTableSlots<T>)" :tier="tier">
              <slot name="tier-description" :tier="(tier as T)">
                {{ tier.description }}
              </slot>
            </slot>
          </div>

          <div data-slot="pricing-table-tier-price-wrapper" :class="ui.tierPriceWrapper({ class: props.ui?.tierPriceWrapper })">
            <div v-if="(tier.discount && tier.price) || !!slots[(`${tier.id}-discount` as keyof PricingTableSlots<T>)] || !!slots['tier-discount']" data-slot="pricing-table-tier-discount" :class="ui.tierDiscount({ class: props.ui?.tierDiscount })">
              <slot :name="(`${tier.id}-discount` as keyof PricingTableSlots<T>)" :tier="tier">
                <slot name="tier-discount" :tier="(tier as T)">
                  {{ tier.price }}
                </slot>
              </slot>
            </div>

            <div v-if="(tier.discount || tier.price) || !!slots[(`${tier.id}-price` as keyof PricingTableSlots<T>)] || !!slots['tier-price']" data-slot="pricing-table-tier-price" :class="ui.tierPrice({ class: props.ui?.tierPrice })">
              <slot :name="(`${tier.id}-price` as keyof PricingTableSlots<T>)" :tier="tier">
                <slot name="tier-price" :tier="(tier as T)">
                  {{ tier.discount || tier.price }}
                </slot>
              </slot>
            </div>

            <div v-if="tier.billingCycle || tier.billingPeriod || !!slots[(`${tier.id}-billing` as keyof PricingTableSlots<T>)] || !!slots['tier-billing']" data-slot="pricing-table-tier-billing" :class="ui.tierBilling({ class: props.ui?.tierBilling })">
              <slot :name="(`${tier.id}-billing` as keyof PricingTableSlots<T>)" :tier="tier">
                <slot name="tier-billing" :tier="(tier as T)">
                  <span data-slot="pricing-table-tier-billing-period" :class="ui.tierBillingPeriod({ class: props.ui?.tierBillingPeriod })">
                    {{ tier.billingPeriod || '&nbsp;' }}
                  </span>

                  <span v-if="tier.billingCycle" data-slot="pricing-table-tier-billing-cycle" :class="ui.tierBillingCycle({ class: props.ui?.tierBillingCycle })">
                    {{ tier.billingCycle }}
                  </span>
                </slot>
              </slot>
            </div>
          </div>

          <div v-if="!!slots[(`${tier.id}-button` as keyof PricingTableSlots<T>)] || !!slots['tier-button'] || tier.button" data-slot="pricing-table-tier-button" :class="ui.tierButton({ class: props.ui?.tierButton })">
            <slot :name="(`${tier.id}-button` as keyof PricingTableSlots<T>)" :tier="tier">
              <slot name="tier-button" :tier="(tier as T)">
                <UButton v-if="tier.button" block size="lg" v-bind="tier.button" />
              </slot>
            </slot>
          </div>
        </slot>
      </slot>
    </div>
  </DefineTierTemplate>

  <DefineFeatureTemplate v-slot="{ feature, tier }">
    <template v-if="feature.tiers?.[tier.id] || feature.tiers?.[tier.id] === 0">
      <template v-if="typeof feature.tiers[tier.id] === 'boolean'">
        <UIcon :name="appConfig.ui.icons.success" data-slot="pricing-table-tier-feature-icon" :class="ui.tierFeatureIcon({ class: props.ui?.tierFeatureIcon, active: true })" />
        <span :class="prefix('sr-only')">{{ t('pricingTable.included') }}</span>
      </template>
      <template v-else>
        {{ feature.tiers[tier.id] }}
      </template>
    </template>

    <template v-else>
      <UIcon :name="appConfig.ui.icons.minus" data-slot="pricing-table-tier-feature-icon" :class="ui.tierFeatureIcon({ class: props.ui?.tierFeatureIcon })" />
      <span :class="prefix('sr-only')">{{ t('pricingTable.notIncluded') }}</span>
    </template>
  </DefineFeatureTemplate>

  <Primitive :as="props.as" data-slot="pricing-table" v-bind="$attrs" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <table data-slot="pricing-table-table" :class="ui.table({ class: props.ui?.table })">
      <caption data-slot="pricing-table-caption" :class="ui.caption({ class: [props.ui?.caption] })">
        <slot name="caption">
          {{ props.caption || t('pricingTable.caption') }}
        </slot>
      </caption>

      <thead data-slot="pricing-table-thead" :class="ui.thead({ class: props.ui?.thead })">
        <tr data-slot="pricing-table-tr" :class="ui.tr({ class: props.ui?.tr })">
          <td />

          <th
            v-for="(tier, index) in props.tiers"
            :key="index"
            scope="col"
            data-slot="pricing-table-tier"
            :class="ui.tier({ class: props.ui?.tier, highlight: tier.highlight })"
          >
            <ReuseTierTemplate :tier="tier" />
          </th>
        </tr>
      </thead>

      <tbody data-slot="pricing-table-tbody" :class="ui.tbody({ class: props.ui?.tbody })">
        <template v-for="(section, sectionIndex) in props.sections" :key="sectionIndex">
          <tr data-slot="pricing-table-tr" :class="ui.tr({ class: props.ui?.tr, section: sectionIndex > 0 })">
            <th scope="row" data-slot="pricing-table-th" :class="ui.th({ class: props.ui?.th })">
              <div v-if="section.title || !!slots['section-title'] || !!slots[(`section-${formatSlotName(section)}-title` as keyof PricingTableSlots<T>)]" data-slot="pricing-table-section-title" :class="ui.sectionTitle({ class: props.ui?.sectionTitle })">
                <slot :name="(`section-${formatSlotName(section)}-title` as keyof PricingTableSlots<T>)" :section="section">
                  <slot name="section-title" :section="section">
                    {{ section.title }}
                  </slot>
                </slot>
              </div>
            </th>

            <td
              v-for="(tier, index) in props.tiers"
              :key="`${sectionIndex}-tier-${index}`"
              data-slot="pricing-table-td"
              :class="ui.td({ class: props.ui?.td, highlight: tier.highlight })"
            />
          </tr>

          <tr v-for="(feature, featureIndex) in section.features" :key="`${sectionIndex}-feature-${featureIndex}`" data-slot="pricing-table-tr" :class="ui.tr({ class: props.ui?.tr })">
            <th scope="row" data-slot="pricing-table-th" :class="ui.th({ class: props.ui?.th })">
              <div data-slot="pricing-table-feature-title" :class="ui.featureTitle({ class: props.ui?.featureTitle })">
                <slot :name="(`feature-${formatSlotName(feature)}-title` as keyof PricingTableSlots<T>)" :feature="feature" :section="section">
                  <slot name="feature-title" :feature="feature" :section="section">
                    {{ feature.title }}
                  </slot>
                </slot>
              </div>
            </th>

            <td
              v-for="(tier, index) in props.tiers"
              :key="`${sectionIndex}-feature-${featureIndex}-tier-${index}`"
              data-slot="pricing-table-td"
              :class="ui.td({ class: props.ui?.td, highlight: tier.highlight })"
            >
              <div data-slot="pricing-table-feature-value" :class="ui.featureValue({ class: props.ui?.featureValue })">
                <slot :name="(`feature-${formatSlotName(feature)}-value` as keyof PricingTableSlots<T>)" :feature="feature" :tier="(tier as T)" :section="section">
                  <slot name="feature-value" :feature="feature" :tier="(tier as T)" :section="section">
                    <ReuseFeatureTemplate :tier="tier" :feature="feature" />
                  </slot>
                </slot>
              </div>
            </td>
          </tr>
        </template>
      </tbody>
    </table>

    <ul data-slot="pricing-table-list" :class="ui.list({ class: props.ui?.list })">
      <li v-for="(tier, index) in props.tiers" :key="index" data-slot="pricing-table-item" :class="ui.item({ class: props.ui?.item, highlight: tier.highlight })">
        <ReuseTierTemplate :tier="tier" />

        <div v-for="(section, sectionIndex) in props.sections" :key="`section-${sectionIndex}`" data-slot="pricing-table-section" :class="ui.section({ class: props.ui?.section })">
          <div v-if="section.title" data-slot="pricing-table-section-title" :class="ui.sectionTitle({ class: props.ui?.sectionTitle })">
            <slot :name="(`section-${formatSlotName(section)}-title` as keyof PricingTableSlots<T>)" :section="section">
              <slot name="section-title" :section="section">
                {{ section.title }}
              </slot>
            </slot>
          </div>

          <div v-for="(feature, featureIndex) in section.features" :key="`section-${sectionIndex}-feature-${featureIndex}`" data-slot="pricing-table-feature" :class="ui.feature({ class: props.ui?.feature })">
            <div data-slot="pricing-table-feature-title" :class="ui.featureTitle({ class: props.ui?.featureTitle })">
              <slot :name="(`feature-${formatSlotName(feature)}-title` as keyof PricingTableSlots<T>)" :feature="feature" :section="section">
                <slot name="feature-title" :feature="feature" :section="section">
                  {{ feature.title }}
                </slot>
              </slot>
            </div>

            <div data-slot="pricing-table-feature-value" :class="ui.featureValue({ class: props.ui?.featureValue })">
              <slot :name="(`feature-${formatSlotName(feature)}-value` as keyof PricingTableSlots<T>)" :feature="feature" :tier="(tier as T)" :section="section">
                <slot name="feature-value" :feature="feature" :tier="(tier as T)" :section="section">
                  <ReuseFeatureTemplate :tier="tier" :feature="feature" />
                </slot>
              </slot>
            </div>
          </div>
        </div>
      </li>
    </ul>
  </Primitive>
</template>
