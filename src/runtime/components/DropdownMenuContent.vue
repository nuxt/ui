<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { DropdownMenuContentProps as RekaDropdownMenuContentProps, DropdownMenuContentEmits as RekaDropdownMenuContentEmits } from 'reka-ui'
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type theme from '#build/ui/dropdown-menu'
import type { KbdProps } from './Kbd.vue'
import type { AvatarProps } from './Avatar.vue'
import type { DropdownMenuItem, DropdownMenuSlots } from './DropdownMenu.vue'
import type { IconProps } from './Icon.vue'
import type { InputProps } from './Input.vue'
import type { ArrayOrNested, GetItemKeys, NestedItem, DynamicSlots, MergeTypes } from '../types/utils'
import type { ComponentConfig } from '../types/tv'

type DropdownMenu = ComponentConfig<typeof theme, AppConfig, 'dropdownMenu'>

interface DropdownMenuContentProps<T extends ArrayOrNested<DropdownMenuItem>> extends Omit<RekaDropdownMenuContentProps, 'as' | 'asChild' | 'forceMount'> {
  items?: T
  portal?: boolean | string | HTMLElement
  sub?: boolean
  labelKey: GetItemKeys<T>
  descriptionKey: GetItemKeys<T>
  /**
   * @IconifyIcon
   */
  checkedIcon?: IconProps['name']
  /**
   * @IconifyIcon
   */
  loadingIcon?: IconProps['name']
  /**
   * @IconifyIcon
   */
  externalIcon?: boolean | IconProps['name']
  size?: DropdownMenu['variants']['size']
  filter?: boolean | Omit<InputProps, 'modelValue' | 'defaultValue'>
  filterFields?: string[]
  ignoreFilter?: boolean
  searchTerm?: string
  class?: any
  ui: DropdownMenu['ui']
  uiOverride?: DropdownMenu['slots']
}

interface DropdownMenuContentEmits extends RekaDropdownMenuContentEmits {
  'update:searchTerm': [value: string]
}

type DropdownMenuContentSlots<
  A extends ArrayOrNested<DropdownMenuItem> = ArrayOrNested<DropdownMenuItem>,
  T extends NestedItem<A> = NestedItem<A>
> = Pick<DropdownMenuSlots<A>, 'item' | 'item-leading' | 'item-label' | 'item-description' | 'item-trailing' | 'empty' | 'content-top' | 'content-bottom'> & {
  default?(props?: {}): VNode[]
}
& DynamicSlots<MergeTypes<T>, 'label' | 'description', { active: boolean, index: number }>
& DynamicSlots<MergeTypes<T>, 'leading' | 'trailing', { active: boolean, index: number, ui: DropdownMenu['ui'] }>

</script>

<script setup lang="ts" generic="T extends ArrayOrNested<DropdownMenuItem>">
import { computed, ref, toRef, useTemplateRef, watch } from 'vue'
import { defu } from 'defu'
import { DropdownMenuPortal, DropdownMenuContent, DropdownMenuItem as RekaDropdownMenuItem, DropdownMenuGroup, DropdownMenuSeparator, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuItemIndicator, DropdownMenuLabel, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuFilter, injectDropdownMenuRootContext, useForwardPropsEmits } from 'reka-ui'
import { reactiveOmit, createReusableTemplate } from '@vueuse/core'
import { useAppConfig } from '#imports'
import { FieldGroupReset } from '../composables/useFieldGroup'
import { useFilter } from '../composables/useFilter'
import { useLocale } from '../composables/useLocale'
import { usePortal } from '../composables/usePortal'
import { omit, get, isArrayOfArray } from '../utils'
import { pickLinkProps } from '../utils/link'
import ULinkBase from './LinkBase.vue'
import ULink from './Link.vue'
import UAvatar from './Avatar.vue'
import UIcon from './Icon.vue'
import UInput from './Input.vue'
import UKbd from './Kbd.vue'
import UDropdownMenuContent from './DropdownMenuContent.vue'

const DropdownMenu = { Portal: DropdownMenuPortal, Content: DropdownMenuContent, Item: RekaDropdownMenuItem, Group: DropdownMenuGroup, Separator: DropdownMenuSeparator, CheckboxItem: DropdownMenuCheckboxItem, RadioGroup: DropdownMenuRadioGroup, RadioItem: DropdownMenuRadioItem, ItemIndicator: DropdownMenuItemIndicator, Label: DropdownMenuLabel, Sub: DropdownMenuSub, SubContent: DropdownMenuSubContent, SubTrigger: DropdownMenuSubTrigger, Filter: DropdownMenuFilter }

const props = defineProps<DropdownMenuContentProps<T>>()
const emits = defineEmits<DropdownMenuContentEmits>()
const slots = defineSlots<DropdownMenuContentSlots<T>>()

const { t, dir } = useLocale()
const appConfig = useAppConfig()
const { filter: filterItems, filterGroups } = useFilter()

const _searchTerm = ref('')
const searchTerm = computed({
  get: () => props.searchTerm ?? _searchTerm.value,
  set: (value: string) => {
    _searchTerm.value = value
    emits('update:searchTerm', value)
  }
})

const inputProps = toRef(() => defu(props.filter, { placeholder: t('dropdownMenu.search'), variant: 'none' }) as Omit<InputProps, 'modelValue' | 'defaultValue'>)
const inputRef = useTemplateRef('inputRef')

// With `unmountOnHide: false` the content stays mounted while closed, so the input's
// `autofocus` only runs on the first open. Focus it again on each open, after Reka's own focus.
function onOpenAutoFocus(event: Event) {
  if (!props.filter || inputProps.value.autofocus === false || event.defaultPrevented) {
    return
  }

  setTimeout(() => inputRef.value?.inputRef?.focus(), inputProps.value.autofocusDelay ?? 0)
}

// A sub menu's search lives in this component, which stays mounted with the root content
// when `unmountOnHide` is `false`. Reset it when the menu opens again, as a remount would.
if (props.sub) {
  watch(injectDropdownMenuRootContext().open, (open) => {
    if (open) {
      _searchTerm.value = ''
    }
  })
}

const portalProps = usePortal(toRef(() => props.portal))
const contentProps = useForwardPropsEmits(reactiveOmit(props, 'sub', 'items', 'portal', 'labelKey', 'descriptionKey', 'checkedIcon', 'loadingIcon', 'externalIcon', 'size', 'filter', 'filterFields', 'ignoreFilter', 'searchTerm', 'class', 'ui', 'uiOverride'), emits)
const getProxySlots = () => omit(slots, ['default'])

const [DefineItemTemplate, ReuseItemTemplate] = createReusableTemplate<{ item: DropdownMenuItem, active?: boolean, index: number }>()

const childrenIcon = computed(() => dir.value === 'rtl' ? appConfig.ui.icons.chevronLeft : appConfig.ui.icons.chevronRight)
const groups = computed(() => {
  if (!props.items?.length) return [] as DropdownMenuItem[][]
  return (isArrayOfArray(props.items) ? props.items : [props.items]) as DropdownMenuItem[][]
})
const isStructuralItem = (item: DropdownMenuItem) => !!item.type && ['label', 'separator'].includes(item.type)
// Reka turns an `undefined` model value into `''`, which could match an option.
const unsetValue: any = Symbol('unset')
const getRadioOptions = (item: DropdownMenuItem) => (item.children?.flat() ?? []).filter(option => !isStructuralItem(option))

const filteredGroups = computed(() => {
  if (!props.filter || props.ignoreFilter || !searchTerm.value) {
    return groups.value
  }

  const fields = Array.isArray(props.filterFields) && props.filterFields.length ? props.filterFields : [props.labelKey] as string[]

  return groups.value.flatMap((group) => {
    const items = group.flatMap((item) => {
      if (item?.type !== 'radiogroup') return [item]

      const children = filterItems(getRadioOptions(item), searchTerm.value, fields)
      return children.length ? [{ ...item, children }] : []
    })

    // Keep radio groups in place alongside labels and separators during relevance sorting.
    const isStructural = (item: DropdownMenuItem) => isStructuralItem(item) || item.type === 'radiogroup'
    const matches = filterGroups([items], searchTerm.value, { fields, isStructural })
    return !matches.length && items.some(item => item?.type === 'radiogroup')
      ? [items.filter(item => item && isStructural(item))]
      : matches
  })
})
const hasFilteredItems = computed(() => filteredGroups.value.some(group => group.some(item => item.type === 'radiogroup' ? getRadioOptions(item).length : !isStructuralItem(item))))
</script>

<template>
  <DefineItemTemplate v-slot="{ item, active = false, index }">
    <slot :name="((item.slot || 'item') as keyof DropdownMenuContentSlots<T>)" :item="(item as Extract<NestedItem<T>, { slot: string; }>)" :active="active" :index="index" :ui="ui">
      <slot :name="((item.slot ? `${item.slot}-leading`: 'item-leading') as keyof DropdownMenuContentSlots<T>)" :item="(item as Extract<NestedItem<T>, { slot: string; }>)" :active="active" :index="index" :ui="ui">
        <UIcon v-if="item.loading" :name="loadingIcon || appConfig.ui.icons.loading" data-slot="itemLeadingIcon" :class="ui.itemLeadingIcon({ class: [uiOverride?.itemLeadingIcon, item.ui?.itemLeadingIcon], color: item?.color, loading: true })" />
        <UIcon v-else-if="item.icon" :name="item.icon" data-slot="itemLeadingIcon" :class="ui.itemLeadingIcon({ class: [uiOverride?.itemLeadingIcon, item.ui?.itemLeadingIcon], color: item?.color, active })" />
        <UAvatar v-else-if="item.avatar" :size="((item.ui?.itemLeadingAvatarSize || uiOverride?.itemLeadingAvatarSize || ui.itemLeadingAvatarSize()) as AvatarProps['size'])" v-bind="item.avatar" data-slot="itemLeadingAvatar" :class="ui.itemLeadingAvatar({ class: [uiOverride?.itemLeadingAvatar, item.ui?.itemLeadingAvatar], active })" />
      </slot>

      <span v-if="(get(item, props.labelKey as string) || !!slots[(item.slot ? `${item.slot}-label`: 'item-label') as keyof DropdownMenuSlots<T>]) || (get(item, props.descriptionKey as string) || !!slots[(item.slot ? `${item.slot}-description`: 'item-description') as keyof DropdownMenuSlots<T>])" data-slot="itemWrapper" :class="ui.itemWrapper({ class: [uiOverride?.itemWrapper, item.ui?.itemWrapper] })">
        <span data-slot="itemLabel" :class="ui.itemLabel({ class: [uiOverride?.itemLabel, item.ui?.itemLabel], active })">
          <slot :name="((item.slot ? `${item.slot}-label`: 'item-label') as keyof DropdownMenuContentSlots<T>)" :item="(item as Extract<NestedItem<T>, { slot: string; }>)" :active="active" :index="index">
            {{ get(item, props.labelKey as string) }}
          </slot>

          <UIcon v-if="item.target === '_blank' && externalIcon !== false" :name="typeof externalIcon === 'string' ? externalIcon : appConfig.ui.icons.external" data-slot="itemLabelExternalIcon" :class="ui.itemLabelExternalIcon({ class: [uiOverride?.itemLabelExternalIcon, item.ui?.itemLabelExternalIcon], color: item?.color, active })" />
        </span>

        <span v-if="get(item, props.descriptionKey as string) || !!slots[(item.slot ? `${item.slot}-description`: 'item-description') as keyof DropdownMenuContentSlots<T>]" data-slot="itemDescription" :class="ui.itemDescription({ class: [uiOverride?.itemDescription, item.ui?.itemDescription] })">
          <slot :name="((item.slot ? `${item.slot}-description`: 'item-description') as keyof DropdownMenuContentSlots<T>)" :item="(item as Extract<NestedItem<T>, { slot: string; }>)" :active="active" :index="index">
            {{ get(item, props.descriptionKey as string) }}
          </slot>
        </span>
      </span>

      <span data-slot="itemTrailing" :class="ui.itemTrailing({ class: [uiOverride?.itemTrailing, item.ui?.itemTrailing] })">
        <slot :name="((item.slot ? `${item.slot}-trailing`: 'item-trailing') as keyof DropdownMenuContentSlots<T>)" :item="(item as Extract<NestedItem<T>, { slot: string; }>)" :active="active" :index="index" :ui="ui">
          <UIcon v-if="item.children?.length" :name="childrenIcon" data-slot="itemTrailingIcon" :class="ui.itemTrailingIcon({ class: [uiOverride?.itemTrailingIcon, item.ui?.itemTrailingIcon], color: item?.color, active })" />
          <span v-else-if="item.kbds?.length" data-slot="itemTrailingKbds" :class="ui.itemTrailingKbds({ class: [uiOverride?.itemTrailingKbds, item.ui?.itemTrailingKbds] })">
            <UKbd v-for="(kbd, kbdIndex) in item.kbds" :key="kbdIndex" :size="((item.ui?.itemTrailingKbdsSize || uiOverride?.itemTrailingKbdsSize || ui.itemTrailingKbdsSize()) as KbdProps['size'])" v-bind="typeof kbd === 'string' ? { value: kbd } : kbd" />
          </span>
        </slot>

        <DropdownMenu.ItemIndicator as-child>
          <UIcon :name="checkedIcon || appConfig.ui.icons.check" data-slot="itemTrailingIcon" :class="ui.itemTrailingIcon({ class: [uiOverride?.itemTrailingIcon, item.ui?.itemTrailingIcon], color: item?.color })" />
        </DropdownMenu.ItemIndicator>
      </span>
    </slot>
  </DefineItemTemplate>

  <DropdownMenu.Portal v-bind="portalProps">
    <FieldGroupReset>
      <component :is="sub ? DropdownMenu.SubContent : DropdownMenu.Content" data-slot="content" :class="ui.content({ class: [uiOverride?.content, props.class] })" v-bind="contentProps" @open-auto-focus="onOpenAutoFocus">
        <DropdownMenu.Filter v-if="!!filter" v-model="searchTerm" as-child>
          <UInput
            ref="inputRef"
            autofocus
            autocomplete="off"
            :size="size"
            v-bind="inputProps"
            data-slot="input"
            :class="ui.input({ class: uiOverride?.input })"
            @change.stop
          />
        </DropdownMenu.Filter>

        <slot name="content-top" :sub="sub ?? false" />

        <div v-if="!searchTerm || hasFilteredItems" role="presentation" data-slot="viewport" :class="ui.viewport({ class: uiOverride?.viewport })">
          <DropdownMenu.Group v-for="(group, groupIndex) in filteredGroups" :key="`group-${groupIndex}`" data-slot="group" :class="ui.group({ class: uiOverride?.group })">
            <template v-for="(item, index) in group" :key="`group-${groupIndex}-${index}`">
              <DropdownMenu.Label v-if="item.type === 'label'" data-slot="label" :class="ui.label({ class: [uiOverride?.label, item.ui?.label, item.class] })">
                <ReuseItemTemplate :item="item" :index="index" />
              </DropdownMenu.Label>
              <DropdownMenu.Separator v-else-if="item.type === 'separator'" data-slot="separator" :class="ui.separator({ class: [uiOverride?.separator, item.ui?.separator, item.class] })" />
              <template v-else-if="item.type === 'radiogroup'">
                <DropdownMenu.RadioGroup
                  v-if="getRadioOptions(item).length"
                  :model-value="item.modelValue === undefined ? unsetValue : item.modelValue"
                  :aria-label="get(item, props.labelKey as string)"
                  data-slot="radioGroup"
                  @update:model-value="item.onUpdateModelValue"
                >
                  <DropdownMenu.RadioItem
                    v-for="(option, optionIndex) in getRadioOptions(item)"
                    :key="optionIndex"
                    :value="option.value"
                    :disabled="!!(item.disabled || option.disabled)"
                    :text-value="get(option, props.labelKey as string)"
                    data-slot="item"
                    :class="ui.item({ class: [uiOverride?.item, option.ui?.item, option.class], color: option.color })"
                    @select="option.onSelect"
                  >
                    <ReuseItemTemplate :item="option" :index="optionIndex" />
                  </DropdownMenu.RadioItem>
                </DropdownMenu.RadioGroup>
              </template>
              <DropdownMenu.Sub v-else-if="item?.children?.length" :open="item.open" :default-open="item.defaultOpen">
                <DropdownMenu.SubTrigger
                  as="button"
                  type="button"
                  :disabled="item.disabled"
                  :text-value="get(item, props.labelKey as string)"
                  data-slot="item"
                  :class="ui.item({ class: [uiOverride?.item, item.ui?.item, item.class], color: item?.color })"
                >
                  <ReuseItemTemplate :item="item" :index="index" />
                </DropdownMenu.SubTrigger>

                <UDropdownMenuContent
                  sub
                  :class="item.ui?.content"
                  :ui="ui"
                  :ui-override="uiOverride"
                  :portal="portal"
                  :items="(item.children as T)"
                  align="start"
                  :align-offset="-4"
                  :side-offset="3"
                  :label-key="labelKey"
                  :description-key="descriptionKey"
                  :checked-icon="checkedIcon"
                  :loading-icon="loadingIcon"
                  :external-icon="externalIcon"
                  :size="size"
                  :filter="item.filter"
                  :filter-fields="item.filterFields || filterFields"
                  :ignore-filter="item.ignoreFilter ?? ignoreFilter"
                  v-bind="item.content"
                >
                  <template v-for="(_, name) in getProxySlots()" #[name]="slotData">
                    <slot :name="(name as keyof DropdownMenuContentSlots<T>)" v-bind="slotData" />
                  </template>
                </UDropdownMenuContent>
              </DropdownMenu.Sub>
              <DropdownMenu.CheckboxItem
                v-else-if="item.type === 'checkbox'"
                :model-value="item.checked"
                :disabled="item.disabled"
                :text-value="get(item, props.labelKey as string)"
                data-slot="item"
                :class="ui.item({ class: [uiOverride?.item, item.ui?.item, item.class], color: item?.color })"
                @update:model-value="item.onUpdateChecked"
                @select="item.onSelect"
              >
                <ReuseItemTemplate :item="item" :index="index" />
              </DropdownMenu.CheckboxItem>
              <ULink v-else v-slot="{ active, ...slotProps }" v-bind="pickLinkProps(item as Omit<DropdownMenuItem, 'type'>)" custom>
                <DropdownMenu.Item
                  as-child
                  :disabled="item.disabled"
                  :text-value="get(item, props.labelKey as string)"
                  @select="item.onSelect"
                >
                  <ULinkBase v-bind="slotProps" data-slot="item" :class="ui.item({ class: [uiOverride?.item, item.ui?.item, item.class], color: item?.color, active })">
                    <ReuseItemTemplate :item="item" :active="active" :index="index" />
                  </ULinkBase>
                </DropdownMenu.Item>
              </ULink>
            </template>
          </DropdownMenu.Group>
        </div>

        <div v-if="searchTerm && !hasFilteredItems" data-slot="empty" :class="ui.empty({ class: uiOverride?.empty })">
          <slot name="empty" :search-term="searchTerm">
            {{ t('dropdownMenu.noMatch', { searchTerm }) }}
          </slot>
        </div>

        <slot />

        <slot name="content-bottom" :sub="sub ?? false" />
      </component>
    </FieldGroupReset>
  </DropdownMenu.Portal>
</template>
