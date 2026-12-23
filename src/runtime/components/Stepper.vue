<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { StepperOptions, StepperStatus, StepperValueChangeReason } from '@ui-sdk/vue/stepper'
import theme from '../theme/stepper'
import type { IconProps } from './Icon.vue'
import type { DynamicSlots, AriaDataAttributes, LooseItem } from '../types/utils'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Stepper = ComponentConfig<typeof theme, AppConfig, 'stepper'>

export type { StepperValueChangeReason, StepperChangeOptions, StepperOrientation, StepperStatus, StepperState, StepperListState, StepperItemState, StepperTriggerState, StepperIndicatorState, StepperSeparatorState, StepperTitleState, StepperDescriptionState, StepperPanelState, StepperPreviousState, StepperNextState } from '@ui-sdk/vue/stepper'

interface StepperItemBase extends AriaDataAttributes {
  /** What the step is. It names its trigger for screen readers. */
  title?: string
  /** More about the step. It describes its trigger. */
  description?: string
  /**
   * @IconifyIcon
   */
  icon?: IconProps['name']
  content?: string
  /**
   * Names the step and pairs it with its panel. Always a string, defaults to the index as a string.
   * Also the Vue `key` of the item.
   */
  value?: string
  /** Keeps the step out of reach. Next and previous skip it. */
  disabled?: boolean
  /** Marks a step after the current one as done, which a linear stepper lets people jump past. */
  completed?: boolean
  /** Whether the panel stays in the page, hidden, while its step isn't current. Overrides the stepper's. */
  keepMounted?: boolean
  slot?: string
  class?: any
  ui?: Partial<Pick<Stepper['slots'], 'item' | 'container' | 'trigger' | 'indicator' | 'icon' | 'separator' | 'wrapper' | 'title' | 'description' | 'panel'>>
}

/**
 * A step and its panel, with the custom fields `TMeta` adds, like `StepperItem<{ fields: string[] }>`.
 * They reach the slots typed.
 */
export type StepperItem<TMeta extends object = {}> = StepperItemBase & TMeta

export interface StepperProps<T extends LooseItem<StepperItem> = StepperItem> extends Omit<StepperOptions, 'value' | 'defaultValue' | 'onValueChange'> {
  /**
   * The element each part should render as. A single value is the root.
   * @defaultValue { root: 'div', panel: 'div' }
   */
  as?: PartTag | { root?: PartTag, panel?: PartTag }
  items?: T[]
  /** The current step's value. Can be bound with `v-model`. `null` makes the first step current. */
  modelValue?: string | null
  /** The step current at first, when uncontrolled. Defaults to the first step. */
  defaultValue?: string | null
  /**
   * @defaultValue 'md'
   */
  size?: Stepper['variants']['size']
  /**
   * @defaultValue 'primary'
   */
  color?: Stepper['variants']['color']
  /**
   * Which way the steps run, and which arrow keys move between them.
   * @defaultValue 'horizontal'
   */
  orientation?: Stepper['variants']['orientation']
  /**
   * Render the panels, can be disabled to only render the steps.
   * @defaultValue true
   */
  panel?: boolean
  /** Whether the panels stay in the page, hidden, while their step isn't current. */
  keepMounted?: boolean
  class?: any
  ui?: Stepper['slots']
}

export interface StepperEmits {
  'update:modelValue': [value: string | null]
  'valueChange': [value: string | null, details: ChangeDetails<StepperValueChangeReason>]
}

type SlotProps<T extends LooseItem<StepperItem>> = (props: { item: T, index: number, status: StepperStatus }) => VNode[]

export type StepperSlots<T extends LooseItem<StepperItem> = StepperItem> = {
  indicator?(props: { item: T, index: number, status: StepperStatus, ui: Stepper['ui'] }): VNode[]
  wrapper?: SlotProps<T>
  title?: SlotProps<T>
  description?: SlotProps<T>
  panel?(props: { item: T, index: number, ui: Stepper['ui'] }): VNode[]
} & DynamicSlots<T, 'indicator' | 'wrapper' | 'title' | 'description', { index: number, ui: Stepper['ui'] }>

</script>

<script setup lang="ts" generic="T extends LooseItem<StepperItem>">
import { computed } from 'vue'
import { stepper } from '@ui-sdk/core/stepper'
import { createStepperController, Stepper as Root, StepperList, StepperItem as Item, StepperTrigger, StepperIndicator, StepperSeparator, StepperTitle, StepperDescription, StepperPanel as Panel } from '@ui-sdk/vue/stepper'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useLocale } from '../composables/useLocale'
import { getItemAttrs } from '../utils/attributes'
import { usePartsAs } from '../utils/parts'
import { tv } from '../utils/tv'
import { useStepperParts } from '../parts/stepper'
import UIcon from './Icon.vue'

const _props = withDefaults(defineProps<StepperProps<T>>(), {
  orientation: 'horizontal',
  panel: true
})
const emits = defineEmits<StepperEmits>()
const slots = defineSlots<StepperSlots<T>>()

const props = useComponentProps<StepperProps<T>>('stepper', _props, theme)

const { t } = useLocale()
const overrides = useComponentOverrides((ui: Stepper['AppConfig']['ui']) => ui.stepper)

const rootProps = useForwardProps(props, ['defaultValue', 'orientation', 'linear', 'loop', 'debug'])

const { root: StepperRoot, panel: StepperPanel } = usePartsAs(stepper, () => props.as, { root: ['div', Root], panel: ['div', Panel] })

// The caller's controller or our own, exposed to move between steps from a template ref
// Read through a computed, like Tabs', so a controller passed later or swapped takes over
const ownController = createStepperController()
const controller = computed(() => props.controller ?? ownController)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  orientation: props.orientation,
  size: props.size,
  color: props.color
}))

// The parts take the classes of their theme slot from here
useStepperParts(ui, () => props.ui)

function slotName(item: T, name: 'indicator' | 'wrapper' | 'title' | 'description') {
  return (item.slot ? `${item.slot}-${name}` : name) as keyof StepperSlots<T>
}

defineExpose({
  /** The controller of the stepper: `next()`, `previous()`, `setValue(value)`, `getValue()` and `focus()`. */
  controller
})
</script>

<template>
  <StepperRoot
    v-bind="rootProps"
    :value="props.modelValue"
    :controller="controller"
    :aria-label="t('stepper.label')"
    :class="props.class"
    @update:value="emits('update:modelValue', $event)"
    @value-change="(value: string | null, details: ChangeDetails<StepperValueChangeReason>) => emits('valueChange', value, details)"
  >
    <StepperList>
      <Item
        v-for="(item, index) in props.items"
        :key="item.value ?? index"
        v-slot="{ state }: { state: { status: StepperStatus } }"
        v-bind="getItemAttrs(item)"
        :value="item.value ?? String(index)"
        :disabled="item.disabled"
        :completed="item.completed"
        :class="[item.ui?.item, item.class]"
      >
        <div data-slot="stepper-container" :class="ui.container({ class: [props.ui?.container, item.ui?.container] })">
          <StepperTrigger :class="item.ui?.trigger">
            <StepperIndicator :class="item.ui?.indicator">
              <slot :name="slotName(item, 'indicator')" :item="(item as Extract<T, { slot: string; }>)" :index="index" :status="state.status" :ui="ui">
                <UIcon v-if="item.icon" :name="item.icon" data-slot="stepper-icon" :class="ui.icon({ class: [props.ui?.icon, item.ui?.icon] })" />
                <template v-else>
                  {{ index + 1 }}
                </template>
              </slot>
            </StepperIndicator>
          </StepperTrigger>

          <StepperSeparator v-if="index < props.items!.length - 1" :class="item.ui?.separator" />
        </div>

        <div data-slot="stepper-wrapper" :class="ui.wrapper({ class: [props.ui?.wrapper, item.ui?.wrapper] })">
          <slot :name="slotName(item, 'wrapper')" :item="(item as Extract<T, { slot: string; }>)" :index="index" :status="state.status">
            <StepperTitle v-if="item.title || !!slots[slotName(item, 'title')]" :class="item.ui?.title">
              <slot :name="slotName(item, 'title')" :item="(item as Extract<T, { slot: string; }>)" :index="index" :status="state.status">
                {{ item.title }}
              </slot>
            </StepperTitle>
            <StepperDescription v-if="item.description || !!slots[slotName(item, 'description')]" :class="item.ui?.description">
              <slot :name="slotName(item, 'description')" :item="(item as Extract<T, { slot: string; }>)" :index="index" :status="state.status">
                {{ item.description }}
              </slot>
            </StepperDescription>
          </slot>
        </div>
      </Item>
    </StepperList>

    <template v-if="props.panel">
      <template v-for="(item, index) in props.items" :key="item.value ?? index">
        <StepperPanel
          v-if="item.content || !!slots[(item.slot || 'panel') as keyof StepperSlots<T>]"
          :value="item.value ?? String(index)"
          :keep-mounted="item.keepMounted ?? props.keepMounted"
          :class="item.ui?.panel"
        >
          <slot :name="((item.slot || 'panel') as keyof StepperSlots<T>)" :item="(item as Extract<T, { slot: string; }>)" :index="index" :ui="ui">
            {{ item.content }}
          </slot>
        </StepperPanel>
      </template>
    </template>
  </StepperRoot>
</template>
