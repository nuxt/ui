<script lang="ts">
import type { Component, PropType, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { PaginationOptions, PaginationPageChangeReason, PaginationLinkState, PaginationStepState } from '@ui-sdk/vue/pagination'
// Above the component's theme, which names its `data-slot` values for the lint rule
import buttonTheme from '../theme/button'
import theme from '../theme/pagination'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { ComponentConfig } from '../types/tv'

type Pagination = ComponentConfig<typeof theme, AppConfig, 'pagination'>

export type { PaginationLinkState, PaginationStepState }

export interface PaginationProps extends Omit<PaginationOptions, 'onPageChange'> {
  /**
   * The icon to use for the first page control.
   * @defaultValue appConfig.ui.icons.chevronDoubleLeft
   * @IconifyIcon
   */
  firstIcon?: IconProps['name']
  /**
   * The icon to use for the previous page control.
   * @defaultValue appConfig.ui.icons.chevronLeft
   * @IconifyIcon
   */
  previousIcon?: IconProps['name']
  /**
   * The icon to use for the next page control.
   * @defaultValue appConfig.ui.icons.chevronRight
   * @IconifyIcon
   */
  nextIcon?: IconProps['name']
  /**
   * The icon to use for the last page control.
   * @defaultValue appConfig.ui.icons.chevronDoubleRight
   * @IconifyIcon
   */
  lastIcon?: IconProps['name']
  /**
   * The icon to use for the ellipsis.
   * @defaultValue appConfig.ui.icons.ellipsis
   * @IconifyIcon
   */
  ellipsisIcon?: IconProps['name']
  /**
   * The color of the pagination controls.
   * @defaultValue 'neutral'
   */
  color?: ButtonProps['color']
  /**
   * The variant of the pagination controls.
   * @defaultValue 'outline'
   */
  variant?: ButtonProps['variant']
  /**
   * The color of the current page.
   * @defaultValue 'primary'
   */
  activeColor?: ButtonProps['color']
  /**
   * The variant of the current page.
   * @defaultValue 'solid'
   */
  activeVariant?: ButtonProps['variant']
  /**
   * Whether to show the first, previous, next, and last controls.
   * @defaultValue true
   */
  showControls?: boolean
  size?: ButtonProps['size']
  class?: any
  ui?: Pagination['slots']
}

export interface PaginationEmits {
  'update:page': [page: number]
  'pageChange': [page: number, details: ChangeDetails<PaginationPageChangeReason>]
}

export interface PaginationSlots {
  first?(props: PaginationStepState): VNode[]
  previous?(props: PaginationStepState): VNode[]
  link?(props: PaginationLinkState): VNode[]
  ellipsis?(props: { ui: Pagination['ui'] }): VNode[]
  next?(props: PaginationStepState): VNode[]
  last?(props: PaginationStepState): VNode[]
}
</script>

<script setup lang="ts">
import { Comment, Fragment, Text, computed } from 'vue'
import { createReusableTemplate } from '@vueuse/core'
import { createPaginationController, Pagination as PaginationRoot, PaginationList, PaginationItem, PaginationLink, PaginationEllipsis, PaginationFirst, PaginationPrevious, PaginationNext, PaginationLast } from '@ui-sdk/vue/pagination'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { Slot } from '../utils/primitive'
import { tv } from '../utils/tv'
import UButton from './Button.vue'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<PaginationProps>(), {
  color: 'neutral',
  variant: 'outline',
  activeColor: 'primary',
  activeVariant: 'solid',
  showControls: true
})
const emits = defineEmits<PaginationEmits>()
const slots = defineSlots<PaginationSlots>()

const props = useComponentProps('pagination', _props, theme)

const { dir, t } = useLocale()
const appConfig = useThemeConfig() as Pagination['AppConfig']
const overrides = useComponentOverrides((ui: Pagination['AppConfig']['ui']) => ui.pagination)
const buttonOverrides = useComponentOverrides((ui: Pagination['AppConfig']['ui']) => ui.button)

const rootProps = useForwardProps(props, ['page', 'defaultPage', 'pageCount', 'total', 'pageSize', 'siblings', 'boundaries', 'getHref', 'disabled', 'debug'], emits)

// The caller's controller or our own, exposed to page it from a template ref
const controller = props.controller ?? createPaginationController()

type Step = 'first' | 'previous' | 'next' | 'last'

const rtl = computed(() => dir.value === 'rtl')

const steps = computed<Record<Step, { part: Component, icon: string, label: string }>>(() => ({
  first: { part: PaginationFirst, icon: props.firstIcon || (rtl.value ? appConfig.ui.icons.chevronDoubleRight : appConfig.ui.icons.chevronDoubleLeft), label: t('pagination.first') },
  previous: { part: PaginationPrevious, icon: props.previousIcon || (rtl.value ? appConfig.ui.icons.chevronRight : appConfig.ui.icons.chevronLeft), label: t('pagination.prev') },
  next: { part: PaginationNext, icon: props.nextIcon || (rtl.value ? appConfig.ui.icons.chevronLeft : appConfig.ui.icons.chevronRight), label: t('pagination.next') },
  last: { part: PaginationLast, icon: props.lastIcon || (rtl.value ? appConfig.ui.icons.chevronDoubleLeft : appConfig.ui.icons.chevronDoubleRight), label: t('pagination.last') }
}))

// A slot that renders text only gets the part's own element around it
function hasElement(nodes: VNode[] | undefined): boolean {
  return (nodes ?? []).some(node => node.type === Fragment ? hasElement(node.children as VNode[]) : node.type !== Comment && node.type !== Text)
}

const [DefineStep, ReuseStep] = createReusableTemplate<{ name: Step }>({ props: { name: String as PropType<Step> } })

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

// The ellipsis is no button, it looks like the controls around it
const buttonUi = computed(() => tv(buttonTheme, buttonOverrides.value)({
  color: props.color,
  variant: props.variant,
  size: props.size,
  square: true,
  leading: true
}))

defineExpose({
  /** The controller of the pagination: `setPage(page)`, `next()`, `previous()`, `first()`, `last()`, `getPage()` and `getPageCount()`. */
  controller
})
</script>

<template>
  <DefineStep v-slot="{ name }">
    <PaginationItem v-if="props.showControls || !!slots[name]" data-slot="pagination-item" :class="ui.item({ class: props.ui?.item })">
      <component :is="steps[name].part" :class="ui[name]({ class: props.ui?.[name] })">
        <template #render="{ props: partProps, state }: { props: Record<string, any>, state: PaginationStepState }">
          <component :is="hasElement(slots[name]({ page: state.page, disabled: state.disabled })) ? Slot : partProps.href ? 'a' : 'button'" v-if="slots[name]" v-bind="partProps">
            <slot :name="name" :page="state.page" :disabled="state.disabled" />
          </component>
          <UButton
            v-else
            v-bind="partProps"
            :color="props.color"
            :variant="props.variant"
            :size="props.size"
            :icon="steps[name].icon"
            :aria-label="steps[name].label"
          />
        </template>
      </component>
    </PaginationItem>
  </DefineStep>

  <PaginationRoot
    v-bind="{ 'aria-label': $attrs['aria-labelledby'] ? undefined : t('pagination.label'), ...$attrs, ...rootProps }"
    :controller="controller"
    data-slot="pagination"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
  >
    <PaginationList v-slot="{ state }" data-slot="pagination-list" :class="ui.list({ class: props.ui?.list })">
      <ReuseStep name="first" />
      <ReuseStep name="previous" />

      <PaginationItem v-for="item in state.items" :key="item" data-slot="pagination-item" :class="ui.item({ class: props.ui?.item })">
        <PaginationLink v-if="typeof item === 'number'" :page="item" data-slot="pagination-link" :class="ui.link({ class: props.ui?.link })">
          <template #render="{ props: partProps, state: link }: { props: Record<string, any>, state: PaginationLinkState }">
            <component :is="hasElement(slots.link({ page: link.page, current: link.current })) ? Slot : partProps.href ? 'a' : 'button'" v-if="slots.link" v-bind="partProps">
              <slot name="link" :page="link.page" :current="link.current" />
            </component>
            <UButton
              v-else
              v-bind="partProps"
              :color="props.color"
              :variant="props.variant"
              :active-color="props.activeColor"
              :active-variant="props.activeVariant"
              :active="link.current"
              :size="props.size"
              :label="String(link.page)"
              :aria-label="t('pagination.page', { page: link.page })"
              :ui="{ label: ui.label({ class: props.ui?.label }) }"
              square
            />
          </template>
        </PaginationLink>

        <PaginationEllipsis v-else data-slot="pagination-ellipsis" :class="ui.ellipsis({ class: [buttonUi.root(), props.ui?.ellipsis] })">
          <slot name="ellipsis" :ui="ui">
            <UIcon :name="props.ellipsisIcon || appConfig.ui.icons.ellipsis" data-slot="pagination-ellipsis-icon" :class="ui.ellipsisIcon({ class: [buttonUi.leadingIcon(), props.ui?.ellipsisIcon] })" />
          </slot>
        </PaginationEllipsis>
      </PaginationItem>

      <ReuseStep name="next" />
      <ReuseStep name="last" />
    </PaginationList>
  </PaginationRoot>
</template>
