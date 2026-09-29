<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { StepperRootProps, StepperRootEmits } from 'reka-ui'
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '#build/ui/stepper'
import type { IconProps } from './Icon.vue'
import type { DynamicSlots, GetItemKeys } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type Stepper = ComponentConfig<typeof theme, AppConfig, 'stepper'>

export interface StepperItem {
  slot?: string
  value?: string | number
  title?: string
  description?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  content?: string
  disabled?: boolean
  class?: any
  ui?: Partial<Pick<Stepper['slots'], 'item' | 'container' | 'trigger' | 'indicator' | 'icon' | 'separator' | 'wrapper' | 'title' | 'description'>>
  [key: string]: any
}

export interface StepperProps<T extends StepperItem = StepperItem> extends Pick<StepperRootProps, 'linear'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  items: T[]
  /**
   * @defaultValue 'md'
   */
  size?: Stepper['variants']['size']
  /**
   * @defaultValue 'primary'
   */
  color?: Stepper['variants']['color']
  /**
   * The orientation of the stepper.
   * @defaultValue 'horizontal'
   */
  orientation?: Stepper['variants']['orientation']
  /**
   * The key used to get the value from the item.
   * @defaultValue 'value'
   */
  valueKey?: GetItemKeys<T>
  /**
   * The value of the step that should be active when initially rendered. Use when you do not need to control the state of the steps.
   */
  defaultValue?: string | number
  disabled?: boolean
  class?: any
  ui?: Stepper['slots']
}

export type StepperEmits<T extends StepperItem = StepperItem> = Omit<StepperRootEmits, 'update:modelValue'> & {
  next: [value: T]
  prev: [value: T]
}

type SlotProps<T extends StepperItem> = (props: { item: T }) => VNode[]

export type StepperSlots<T extends StepperItem = StepperItem> = {
  indicator?(props: { item: T, ui: Stepper['ui'] }): VNode[]
  wrapper?: SlotProps<T>
  title?: SlotProps<T>
  description?: SlotProps<T>
  content?: SlotProps<T>
} & DynamicSlots<T, 'wrapper' | 'title' | 'description', { item: T }>

</script>

<script setup lang="ts" generic="T extends StepperItem">
import { computed } from 'vue'
import { StepperRoot, StepperItem, StepperTrigger, StepperIndicator, StepperSeparator, StepperTitle, StepperDescription } from 'reka-ui'
import { useAppConfig } from '#imports'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useLocale } from '../composables/useLocale'
import { tv } from '../utils/tv'
import { get } from '../utils'
import UIcon from './Icon.vue'

const _props = withDefaults(defineProps<StepperProps<T>>(), {
  orientation: 'horizontal',
  linear: true,
  valueKey: 'value'
})
const emits = defineEmits<StepperEmits<T>>()
const slots = defineSlots<StepperSlots<T>>()

const props = useComponentProps<StepperProps<T>>('stepper', _props, theme)

const modelValue = defineModel<string | number>()

const { t } = useLocale()
const appConfig = useAppConfig() as Stepper['AppConfig']
const overrides = useComponentOverrides(() => appConfig.ui?.stepper)

const rootProps = useForwardProps(props, ['as', 'linear'])

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  orientation: props.orientation,
  size: props.size,
  color: props.color
}))

const currentStepIndex = computed({
  get() {
    const value = modelValue.value ?? props.defaultValue

    return ((typeof value === 'string')
      ? props.items.findIndex(item => get(item, props.valueKey as string) === value)
      : value) ?? 0
  },
  set(value: number) {
    modelValue.value = get(props.items?.[value], props.valueKey as string) ?? value
  }
})

// Reka UI numbers steps from 1, `currentStepIndex` is the 0-based index in `items`
const rootStep = computed({
  get() {
    return currentStepIndex.value + 1
  },
  set(value: number) {
    currentStepIndex.value = value - 1
  }
})

const currentStep = computed(() => props.items?.[currentStepIndex.value])
const hasNext = computed(() => currentStepIndex.value < props.items?.length - 1)
const hasPrev = computed(() => currentStepIndex.value > 0)

function announce(step: number, total: number) {
  return t('stepper.announcement', { step, total })
}

defineExpose({
  next() {
    if (hasNext.value) {
      currentStepIndex.value += 1
      emits('next', currentStep.value as T)
    }
  },
  prev() {
    if (hasPrev.value) {
      currentStepIndex.value -= 1
      emits('prev', currentStep.value as T)
    }
  },
  hasNext,
  hasPrev
})
</script>

<template>
  <StepperRoot
    v-bind="rootProps"
    v-model="rootStep"
    :orientation="props.orientation"
    :aria-label="t('stepper.label')"
    :announce="announce"
    data-slot="root"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
  >
    <div data-slot="header" :class="ui.header({ class: props.ui?.header })">
      <StepperItem
        v-for="(item, count) in props.items"
        :key="count"
        :step="count + 1"
        :disabled="item.disabled || props.disabled"
        data-slot="stepper-item"
        :class="ui.item({ class: [props.ui?.item, item.ui?.item, item.class] })"
      >
        <div data-slot="stepper-container" :class="ui.container({ class: [props.ui?.container, item.ui?.container] })">
          <StepperTrigger data-slot="stepper-trigger" :class="ui.trigger({ class: [props.ui?.trigger, item.ui?.trigger] })">
            <StepperIndicator data-slot="stepper-indicator" :class="ui.indicator({ class: [props.ui?.indicator, item.ui?.indicator] })">
              <slot name="indicator" :item="item" :ui="ui">
                <UIcon v-if="item.icon" :name="item.icon" data-slot="stepper-icon" :class="ui.icon({ class: [props.ui?.icon, item.ui?.icon] })" />
                <template v-else>
                  {{ count + 1 }}
                </template>
              </slot>
            </StepperIndicator>
          </StepperTrigger>

          <StepperSeparator
            v-if="count < props.items.length - 1"
            data-slot="stepper-separator"
            :class="ui.separator({ class: [props.ui?.separator, item.ui?.separator] })"
          />
        </div>

        <div data-slot="stepper-wrapper" :class="ui.wrapper({ class: [props.ui?.wrapper, item.ui?.wrapper] })">
          <slot :name="((item.slot ? `${item.slot}-wrapper` : 'wrapper') as keyof StepperSlots<T>)" :item="(item as Extract<T, { slot: string; }>)">
            <StepperTitle v-if="item.title || !!slots[(item.slot ? `${item.slot}-title` : 'title') as keyof StepperSlots<T>]" as="div" data-slot="stepper-title" :class="ui.title({ class: [props.ui?.title, item.ui?.title] })">
              <slot :name="((item.slot ? `${item.slot}-title` : 'title') as keyof StepperSlots<T>)" :item="(item as Extract<T, { slot: string; }>)">
                {{ item.title }}
              </slot>
            </StepperTitle>
            <StepperDescription v-if="item.description || !!slots[(item.slot ? `${item.slot}-description` : 'description') as keyof StepperSlots<T>]" as="div" data-slot="stepper-description" :class="ui.description({ class: [props.ui?.description, item.ui?.description] })">
              <slot :name="((item.slot ? `${item.slot}-description` : 'description') as keyof StepperSlots<T>)" :item="(item as Extract<T, { slot: string; }>)">
                {{ item.description }}
              </slot>
            </StepperDescription>
          </slot>
        </div>
      </StepperItem>
    </div>

    <div v-if="currentStep?.content || !!slots.content || (currentStep?.slot && !!slots[currentStep.slot as keyof StepperSlots<T>])" data-slot="stepper-content" :class="ui.content({ class: props.ui?.content })">
      <slot
        :name="((currentStep?.slot || 'content') as keyof StepperSlots<T>)"
        :item="(currentStep as Extract<T, { slot: string }>)"
      >
        {{ currentStep?.content }}
      </slot>
    </div>
  </StepperRoot>
</template>
