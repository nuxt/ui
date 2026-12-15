<!-- eslint-disable vue/block-tag-newline -->
<script lang="ts">
import type { Component, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/dashboard-search'
import type { ButtonProps } from './Button.vue'
import type { DialogProps } from './Dialog.vue'
import type { CommandProps, CommandSlots, CommandItem } from './Command.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type DashboardSearch = ComponentConfig<typeof theme, AppConfig, 'dashboardSearch'>

export interface DashboardSearchProps<T extends readonly CommandItem<any>[] = CommandItem<any>[]> extends Pick<DialogProps, 'title' | 'description' | 'backdrop' | 'transition' | 'content' | 'dismissible' | 'fullscreen' | 'modal'>, Pick<CommandProps<T>, 'items' | 'emptyItems' | 'filter' | 'input' | 'status' | 'loading' | 'loadingIcon' | 'closeIcon' | 'back' | 'backIcon' | 'autoHighlight' | 'loop' | 'virtualize' | 'onAction'> {
  /**
   * @defaultValue 'md'
   */
  size?: DashboardSearch['variants']['size']
  /**
   * Display a close button in the input (useful when inside a Dialog for example).
   * `{ size: 'md', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @emits 'update:open'
   * @defaultValue true
   */
  close?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * Keyboard shortcut to open the search, like `mod+k`, where `mod` is Command on Apple platforms and Control elsewhere (used by [`defineShortcuts`](https://ui.nuxt.com/docs/composables/define-shortcuts))
   * @defaultValue 'mod+k'
   */
  shortcut?: string
  /**
   * When `true`, the theme command will be added to the items.
   * @defaultValue true
   */
  colorMode?: boolean
  class?: any
  ui?: DashboardSearch['slots'] & CommandProps['ui']
}

export type DashboardSearchSlots = CommandSlots & {
  content?(props: { close: () => void }): VNode[]
}

</script>

<script setup lang="ts">
import { computed, onServerPrefetch, shallowRef, useTemplateRef, watch } from 'vue'
import { useColorMode, defineShortcuts, useRuntimeHook } from '#imports'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { useLocale } from '../composables/useLocale'
import { useLazyOverlay } from '../composables/useLazyOverlay'
import { lazyOverlays, loadOverlay } from '../utils/lazy-overlay'
import { omit, transformUI } from '../utils'
import { tv } from '../utils/tv'

const _props = withDefaults(defineProps<DashboardSearchProps>(), {
  shortcut: 'mod+k',
  colorMode: true,
  close: true,
  fullscreen: false
})
const slots = defineSlots<DashboardSearchSlots>()

const props = useComponentProps('dashboardSearch', _props, theme)

const open = defineModel<boolean>('open', { default: false })
const query = defineModel<string>('query', { default: '' })

useRuntimeHook('dashboard:search:toggle', () => {
  open.value = !open.value
})

const { t, locale } = useLocale()
// eslint-disable-next-line vue/no-dupe-keys
const colorMode = useColorMode()
const appConfig = useThemeConfig() as DashboardSearch['AppConfig']
const overrides = useComponentOverrides((ui: DashboardSearch['AppConfig']['ui']) => ui.dashboardSearch)

const commandProps = useForwardProps(props, ['size', 'emptyItems', 'filter', 'input', 'status', 'loading', 'loadingIcon', 'close', 'closeIcon', 'back', 'backIcon', 'autoHighlight', 'loop', 'virtualize'])
const modalProps = useForwardProps(props, ['backdrop', 'transition', 'content', 'dismissible', 'fullscreen', 'modal'])
const getProxySlots = () => omit(slots, ['content'])

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  size: props.size,
  fullscreen: props.fullscreen
}))

const entries = computed<CommandItem[]>(() => {
  if (!props.colorMode || colorMode?.forced) {
    return [...(props.items || [])]
  }

  return [...(props.items || []), {
    type: 'group',
    label: t('dashboardSearch.theme'),
    items: (['system', 'light', 'dark'] as const).map(preference => ({
      value: `color-mode-${preference}`,
      label: t(`colorMode.${preference}`),
      icon: appConfig.ui.icons[preference],
      onSelect: () => {
        colorMode.preference = preference
      }
    }))
  }]
})

// Rendered once loaded, not through `defineAsyncComponent`: a Command that mounts a tick after the dialog misses its initial focus
const UCommand = shallowRef<Component>()
const loadCommand = () => import('./Command.vue').then((module) => {
  UCommand.value = module.default
})

const UDialog = lazyOverlays.dialog

const renderModal = useLazyOverlay(() => open.value || !!props.content?.keepMounted, () => Promise.all([loadOverlay('dialog'), loadCommand()]))

watch(renderModal, (rendered) => {
  if (rendered && !UCommand.value) {
    loadCommand()
  }
}, { immediate: true })

// The server waits for it when the dialog renders there, with `keepMounted`
onServerPrefetch(() => renderModal.value ? loadCommand() : undefined)

const commandRef = useTemplateRef('commandRef')

// A command ran: the dialog closes and the search is cleared for the next time
function onAction(...args: Parameters<NonNullable<DashboardSearchProps['onAction']>>) {
  const result = props.onAction?.(...args)
  open.value = false
  query.value = ''
  return result
}

// A page shortcut, so it pauses while a modal is open, the search included: Escape closes it
defineShortcuts(() => ({
  [props.shortcut]: {
    allowInInput: true,
    description: t('dashboardSearchButton.label'),
    handler: () => open.value = true
  }
}))

defineExpose({
  commandRef
})
</script>

<template>
  <UDialog
    v-if="renderModal && UCommand"
    v-model:open="open"
    :title="props.title || locale.messages.dashboardSearch?.title || t('dashboardSearchButton.label')"
    :description="props.description || locale.messages.dashboardSearch?.description"
    v-bind="modalProps"
    data-slot="dashboard-search-modal"
    :class="ui.modal({ class: [props.ui?.modal, props.class] })"
  >
    <template #content="contentData">
      <slot name="content" v-bind="contentData">
        <component
          :is="UCommand"
          ref="commandRef"
          v-model:query="query"
          v-bind="commandProps"
          :items="entries"
          :ui="transformUI(omit(ui, ['modal']), props.ui)"
          @action="onAction"
          @update:open="open = $event"
        >
          <template v-for="(_, name) in getProxySlots()" #[name]="slotData">
            <slot :name="name" v-bind="(slotData as any)" />
          </template>
        </component>
      </slot>
    </template>
  </UDialog>
</template>
