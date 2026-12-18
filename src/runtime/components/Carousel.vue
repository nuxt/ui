<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { CarouselOptions, CarouselPageChangeReason, CarouselPlayingChangeReason } from '@ui-sdk/vue/carousel'
import theme from '../theme/carousel'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { AcceptableValue } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type Carousel = ComponentConfig<typeof theme, AppConfig, 'carousel'>

export type { CarouselPageChangeReason, CarouselPlayingChangeReason, CarouselPageOptions, CarouselPlayingOptions, CarouselAlign, CarouselOrientation, CarouselSlidesPerPage, CarouselState, CarouselContentState, CarouselIndicatorGroupState, CarouselIndicatorState, CarouselItemState, CarouselNextState, CarouselPlayToggleState, CarouselPreviousState, CarouselStepState, CarouselViewportState } from '@ui-sdk/vue/carousel'

export type CarouselValue = AcceptableValue
export type CarouselItem = CarouselValue | {
  class?: any
  ui?: Partial<Pick<Carousel['slots'], 'item'>>
  [key: string]: any
}

export interface CarouselProps<T extends CarouselItem = CarouselItem> extends Omit<CarouselOptions, 'onPageChange' | 'onPageChangeComplete' | 'onPlayingChange'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  /**
   * Configure the prev button when arrows are enabled.
   * @defaultValue { color: 'neutral', variant: 'outline' }
   */
  prev?: Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed in the prev button.
   * It flips in right-to-left text, unless the carousel is vertical.
   * @defaultValue appConfig.ui.icons.arrowLeft
   * @IconifyIcon
   */
  prevIcon?: IconProps['name']
  /**
   * Configure the next button when arrows are enabled.
   * @defaultValue { color: 'neutral', variant: 'outline' }
   */
  next?: Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed in the next button.
   * It flips in right-to-left text, unless the carousel is vertical.
   * @defaultValue appConfig.ui.icons.arrowRight
   * @IconifyIcon
   */
  nextIcon?: IconProps['name']
  /**
   * Display prev and next buttons to scroll the carousel.
   * @defaultValue false
   */
  arrows?: boolean
  /**
   * Display dots to show a specific page.
   * @defaultValue false
   */
  dots?: boolean
  /**
   * The orientation of the carousel.
   * @defaultValue 'horizontal'
   */
  orientation?: Carousel['variants']['orientation']
  /**
   * When `true`, the viewport takes the height of the tallest slide on the current page, from UI SDK's `--carousel-page-height`. Horizontal only.
   * @defaultValue false
   */
  autoHeight?: boolean
  items?: T[]
  class?: any
  ui?: Carousel['slots']
}

export type CarouselSlots<T extends CarouselItem = CarouselItem> = {
  default?(props: { item: T, index: number, active: boolean, inView: boolean }): VNode[]
  indicator?(props: { page: number, selected: boolean }): VNode[]
}

export interface CarouselEmits {
  'update:page': [page: number]
  'pageChange': [page: number, details: ChangeDetails<CarouselPageChangeReason>]
  'pageChangeComplete': [page: number]
  'update:playing': [playing: boolean]
  'playingChange': [playing: boolean, details: ChangeDetails<CarouselPlayingChangeReason>]
}
</script>

<script setup lang="ts" generic="T extends CarouselItem">
import { computed, mergeProps } from 'vue'
import { createCarouselController, Carousel as CarouselRoot, CarouselViewport, CarouselContent, CarouselItem as CarouselSlide, CarouselPrevious, CarouselNext, CarouselIndicatorGroup, CarouselIndicator } from '@ui-sdk/vue/carousel'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useLocale } from '../composables/useLocale'
import { omit } from '../utils'
import { getItemAttrs } from '../utils/attributes'
import { tv } from '../utils/tv'
import { useCarouselParts } from '../parts/carousel'
import UButton from './Button.vue'

const _props = withDefaults(defineProps<CarouselProps<T>>(), {
  orientation: 'horizontal'
})
defineSlots<CarouselSlots<T>>()
const emits = defineEmits<CarouselEmits>()

const props = useComponentProps<CarouselProps<T>>('carousel', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Carousel['AppConfig']
const overrides = useComponentOverrides((ui: Carousel['AppConfig']['ui']) => ui.carousel)

const rootProps = useForwardProps(props, ['page', 'defaultPage', 'playing', 'defaultPlaying', 'interval', 'orientation', 'align', 'slidesPerPage', 'loop', 'skipSnaps', 'dragFree', 'drag', 'disabled', 'debug'], emits)

// The caller's controller or our own, exposed to page it from a template ref
// Read through a computed, like Tabs', so a controller passed later or swapped takes over
const ownController = createCarouselController()
const controller = computed(() => props.controller ?? ownController)

const steps = computed(() => ({
  previous: { part: CarouselPrevious, icon: props.prevIcon || appConfig.ui.icons.arrowLeft, label: t('carousel.prev'), button: props.prev },
  next: { part: CarouselNext, icon: props.nextIcon || appConfig.ui.icons.arrowRight, label: t('carousel.next'), button: props.next }
}))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  orientation: props.orientation,
  autoHeight: !!props.autoHeight && props.orientation !== 'vertical'
}))

// The parts take the classes of their theme slot from here
useCarouselParts(ui, () => props.ui, ['previous', 'next'])

function isCarouselItem(item: CarouselItem): item is Exclude<CarouselItem, CarouselValue> {
  return typeof item === 'object' && item !== null
}

defineExpose({
  /** The controller of the carousel: `setPage(page)`, `next()`, `previous()`, `play()`, `pause()`, `getPage()`, `getPageCount()`, `canNext()` and `canPrevious()`. */
  controller
})
</script>

<template>
  <CarouselRoot
    v-bind="rootProps"
    :controller="controller"
    :aria-roledescription="t('carousel.roledescription')"
    :class="props.class"
  >
    <template v-if="props.as" #render="{ props: part, children }">
      <component :is="props.as" v-bind="part">
        <component :is="children" />
      </component>
    </template>

    <template #default="{ state }">
      <CarouselViewport>
        <CarouselContent>
          <CarouselSlide
            v-for="(item, index) in props.items"
            :key="index"
            v-slot="{ state: slide }"
            :aria-roledescription="t('carousel.slide')"
            :aria-label="t('carousel.slideLabel', { slide: index + 1, total: props.items!.length })"
            v-bind="getItemAttrs(item)"
            :class="[isCarouselItem(item) && item.ui?.item, isCarouselItem(item) && item.class]"
          >
            <slot :item="item" :index="index" :active="slide.active" :in-view="slide.inView" />
          </CarouselSlide>
        </CarouselContent>
      </CarouselViewport>

      <div v-if="props.arrows || props.dots" data-slot="carousel-controls" :class="ui.controls({ class: props.ui?.controls })">
        <div v-if="props.arrows" data-slot="carousel-arrows" :class="ui.arrows({ class: props.ui?.arrows })">
          <component :is="step.part" v-for="(step, name) in steps" :key="name">
            <template #render="{ props: part }">
              <UButton
                :icon="step.icon"
                color="neutral"
                variant="outline"
                :aria-label="step.label"
                v-bind="mergeProps(omit(step.button ?? {}, ['class']), part)"
                :class="ui[name]({ class: [props.ui?.[name], step.button?.class] })"
              />
            </template>
          </component>
        </div>

        <CarouselIndicatorGroup v-if="props.dots" :aria-label="t('carousel.dots')">
          <!-- One per slide: those past the page count hide themselves, so the server renders them all -->
          <CarouselIndicator
            v-for="page in props.items?.length ?? 0"
            :key="page"
            v-slot="{ state: indicator }"
            :page="page"
            :aria-label="t('carousel.slideLabel', { slide: page, total: state.pageCount ?? props.items!.length })"
          >
            <slot name="indicator" :page="page" :selected="indicator.selected" />
          </CarouselIndicator>
        </CarouselIndicatorGroup>
      </div>
    </template>
  </CarouselRoot>
</template>
