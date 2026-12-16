<script lang="ts">
import type { Component, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/dashboard-sidebar'
import type { UseResizableProps } from '../composables/useResizable'
import type { ButtonProps } from './Button.vue'
import type { DrawerProps } from './Drawer.vue'
import type { DialogProps } from './Dialog.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type DashboardSidebar = ComponentConfig<typeof theme, AppConfig, 'dashboardSidebar'>

type DashboardSidebarMode = 'dialog' | 'drawer'
type DashboardSidebarMenu<T> = T extends 'dialog' ? DialogProps : T extends 'drawer' ? DrawerProps : never

export interface DashboardSidebarProps<T extends DashboardSidebarMode = DashboardSidebarMode> extends Pick<UseResizableProps, 'id' | 'side' | 'minSize' | 'maxSize' | 'defaultSize' | 'resizable' | 'collapsible' | 'collapsedSize'> {
  /**
   * The mode of the sidebar menu.
   * @defaultValue 'drawer'
   */
  mode?: T
  /**
   * The props for the sidebar menu component.
   */
  menu?: DashboardSidebarMenu<T>
  /**
   * Customize the toggle button to open the sidebar.
   * `{ color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @defaultValue true
   */
  toggle?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The side to render the toggle button on.
   * @defaultValue 'start'
   */
  toggleSide?: 'start' | 'end'
  /**
   * Automatically close when route changes.
   * @defaultValue true
   */
  autoClose?: boolean
  class?: any
  ui?: DashboardSidebar['slots']
}

export interface DashboardSidebarSlots {
  'header'?(props: { collapsed: boolean, collapse: (value: boolean) => void }): VNode[]
  'default'?(props: { collapsed: boolean, collapse: (value: boolean) => void }): VNode[]
  'footer'?(props: { collapsed: boolean, collapse: (value: boolean) => void }): VNode[]
  'toggle'?(props: { open: boolean, toggle: () => void, ui: DashboardSidebar['ui'] }): VNode[]
  'content'?(props: { close?: () => void }): VNode[]
  'resize-handle'?(props: { onMouseDown: (e: MouseEvent) => void, onTouchStart: (e: TouchEvent) => void, onDoubleClick: (e: MouseEvent) => void, ui: DashboardSidebar['ui'] }): VNode[]
}
</script>

<script setup lang="ts" generic="T extends DashboardSidebarMode">
import { ref, computed, toRef, useId, watch } from 'vue'
import { defu } from 'defu'
import { createReusableTemplate } from '@vueuse/core'
import { useRuntimeHook, useRoute } from '#imports'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useResizable } from '../composables/useResizable'
import { useLocale } from '../composables/useLocale'
import { useLazyOverlay } from '../composables/useLazyOverlay'
import { lazyOverlays, loadOverlay } from '../utils/lazy-overlay'
import { useDashboard } from '../utils/dashboard'
import { tv } from '../utils/tv'
import UDashboardResizeHandle from './DashboardResizeHandle.vue'
import UDashboardSidebarToggle from './DashboardSidebarToggle.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<DashboardSidebarProps<T>>(), {
  side: 'start',
  mode: 'drawer' as never,
  autoClose: true,
  toggle: true,
  toggleSide: 'start',
  minSize: 10,
  maxSize: 20,
  defaultSize: 15,
  resizable: false,
  collapsible: false,
  collapsedSize: 0
})
const slots = defineSlots<DashboardSidebarSlots>()

const props = useComponentProps<DashboardSidebarProps<T>>('dashboardSidebar', _props, theme)

const open = defineModel<boolean>('open', { default: false })
const collapsed = defineModel<boolean>('collapsed', { default: false })

const route = useRoute()
const { t, locale } = useLocale()
const overrides = useComponentOverrides((ui: DashboardSidebar['AppConfig']['ui']) => ui.dashboardSidebar)

const dashboardContext = useDashboard({
  storageKey: 'dashboard',
  unit: '%',
  sidebarOpen: ref(false),
  sidebarCollapsed: ref(false)
})

const id = `${dashboardContext.storageKey}-sidebar-${props.id || useId()}`

const { el, size, collapse, isCollapsed, isDragging, onMouseDown, onTouchStart, onDoubleClick } = useResizable(id, toRef(() => ({ ...dashboardContext, ...props })), { collapsed })

const [DefineToggleTemplate, ReuseToggleTemplate] = createReusableTemplate()
const [DefineResizeHandleTemplate, ReuseResizeHandleTemplate] = createReusableTemplate()

useRuntimeHook('dashboard:sidebar:toggle', () => {
  open.value = !open.value
})

useRuntimeHook('dashboard:sidebar:collapse', (value: boolean) => {
  isCollapsed.value = value
})

watch(open, () => dashboardContext.sidebarOpen!.value = open.value, { immediate: true })
watch(isCollapsed, () => dashboardContext.sidebarCollapsed!.value = isCollapsed.value, { immediate: true })

watch(() => route.fullPath, () => {
  if (!props.autoClose) return

  open.value = false
})

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  side: props.side
}))

const { dialog: UDialog, drawer: UDrawer } = lazyOverlays

const Menu = computed(() => (props.mode === 'dialog' ? UDialog : UDrawer) as Component)

const menuProps = toRef(() => defu(props.menu, {}, props.mode === 'dialog' ? { fullscreen: true, transition: false } : { side: props.side, inset: false, size: 'sm' }) as DashboardSidebarMenu<T>)

// A bottom or top sheet has no room for the header row
const hasMenuHeader = computed(() => !['top', 'bottom'].includes((menuProps.value as DrawerProps).side ?? ''))

const renderMenu = useLazyOverlay(() => open.value || !!props.menu?.content?.keepMounted, () => loadOverlay(props.mode === 'dialog' ? 'dialog' : 'drawer'))

function toggleOpen() {
  open.value = !open.value
}
</script>

<template>
  <DefineToggleTemplate>
    <slot name="toggle" :open="open" :toggle="toggleOpen" :ui="ui">
      <UDashboardSidebarToggle
        v-if="props.toggle"
        v-bind="(typeof props.toggle === 'object' ? props.toggle : {})"
        :side="props.toggleSide"
        data-slot="dashboard-sidebar-toggle"
        :class="ui.toggle({ class: props.ui?.toggle, toggleSide: props.toggleSide })"
      />
    </slot>
  </DefineToggleTemplate>

  <DefineResizeHandleTemplate>
    <slot name="resize-handle" :on-mouse-down="onMouseDown" :on-touch-start="onTouchStart" :on-double-click="onDoubleClick" :ui="ui">
      <UDashboardResizeHandle
        v-if="props.resizable"
        :aria-controls="id"
        data-slot="dashboard-sidebar-handle"
        :class="ui.handle({ class: props.ui?.handle })"
        @mousedown="onMouseDown"
        @touchstart="onTouchStart"
        @dblclick="onDoubleClick"
      />
    </slot>
  </DefineResizeHandleTemplate>

  <ReuseResizeHandleTemplate v-if="props.side === 'end'" />

  <div
    :id="id"
    ref="el"
    data-slot="dashboard-sidebar"
    v-bind="$attrs"
    :data-collapsed="isCollapsed"
    :data-dragging="isDragging"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    :style="{ '--width': `${size || 0}${dashboardContext.unit}` }"
  >
    <div v-if="!!slots.header" data-slot="dashboard-sidebar-header" :class="ui.header({ class: props.ui?.header })">
      <slot name="header" :collapsed="isCollapsed" :collapse="collapse" />
    </div>

    <div data-slot="dashboard-sidebar-body" :class="ui.body({ class: props.ui?.body })">
      <slot :collapsed="isCollapsed" :collapse="collapse" />
    </div>

    <div v-if="!!slots.footer" data-slot="dashboard-sidebar-footer" :class="ui.footer({ class: props.ui?.footer })">
      <slot name="footer" :collapsed="isCollapsed" :collapse="collapse" />
    </div>
  </div>

  <ReuseResizeHandleTemplate v-if="props.side === 'start'" />

  <Menu
    v-if="renderMenu"
    v-model:open="open"
    :title="locale.messages.dashboardSidebar?.title || t('dashboardSidebarToggle.open')"
    :description="locale.messages.dashboardSidebar?.description"
    v-bind="menuProps"
    :ui="{
      backdrop: ui.backdrop({ class: props.ui?.backdrop }),
      content: ui.content({ class: props.ui?.content })
    }"
  >
    <template #content="contentData">
      <slot name="content" v-bind="contentData">
        <div v-if="!!slots.header || hasMenuHeader" data-slot="dashboard-sidebar-header" :class="ui.header({ class: props.ui?.header, menu: true })">
          <ReuseToggleTemplate v-if="hasMenuHeader && props.toggleSide === 'start'" />

          <slot name="header" :collapsed="false" :collapse="() => {}" />

          <ReuseToggleTemplate v-if="hasMenuHeader && props.toggleSide === 'end'" />
        </div>

        <div data-slot="dashboard-sidebar-body" :class="ui.body({ class: props.ui?.body, menu: true })">
          <slot :collapsed="false" :collapse="() => {}" />
        </div>

        <div v-if="!!slots.footer" data-slot="dashboard-sidebar-footer" :class="ui.footer({ class: props.ui?.footer, menu: true })">
          <slot name="footer" :collapsed="false" :collapse="() => {}" />
        </div>
      </slot>
    </template>
  </Menu>
</template>
