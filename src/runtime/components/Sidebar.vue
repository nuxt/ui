<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '#build/ui/sidebar'
import type { ButtonProps } from './Button.vue'
import type { DrawerProps } from './Drawer.vue'
import type { IconProps } from './Icon.vue'
import type { ModalProps } from './Modal.vue'
import type { SlideoverProps } from './Slideover.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type Sidebar = ComponentConfig<typeof theme, AppConfig, 'sidebar'>

type SidebarState = 'expanded' | 'collapsed'
type SidebarMode = 'modal' | 'slideover' | 'drawer'
type SidebarMenu<T> = T extends 'modal' ? ModalProps : T extends 'slideover' ? SlideoverProps : T extends 'drawer' ? DrawerProps : never

export interface SidebarProps<T extends SidebarMode = SidebarMode> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'aside'
   */
  as?: any
  /**
   * The visual variant of the sidebar.
   * @defaultValue 'sidebar'
   */
  variant?: Sidebar['variants']['variant']
  /**
   * The collapse behavior of the sidebar.
   * - `offcanvas`: The sidebar slides out of view completely.
   * - `icon`: The sidebar shrinks to icon-only width.
   * - `none`: The sidebar is not collapsible.
   * @defaultValue 'offcanvas'
   */
  collapsible?: Sidebar['variants']['collapsible']
  /**
   * The side to render the sidebar on.
   * @defaultValue 'left'
   */
  side?: Sidebar['variants']['side']
  /**
   * The title displayed in the sidebar header.
   */
  title?: string
  /**
   * The description displayed in the sidebar header.
   */
  description?: string
  /**
   * Display a close button to collapse the sidebar.
   * Only renders when `collapsible` is not `none`.
   * `{ size: 'md', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @defaultValue false
   */
  close?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed in the close button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  closeIcon?: IconProps['name']
  /**
   * Display a rail on the sidebar edge to toggle collapse.
   * Only renders when `collapsible` is not `none`.
   * @defaultValue false
   */
  rail?: boolean
  /**
   * Let the user drag the rail to resize the sidebar, between a `min` and `max` width in rem. Bind `v-model:width` to keep the width.
   * Dragging below half the `min` width collapses the sidebar.
   * @defaultValue false
   */
  resizable?: boolean | { min?: number, max?: number }
  /**
   * Animate the sidebar when collapsing or expanding.
   * @defaultValue true
   */
  transition?: boolean
  /**
   * Close the mobile menu when the route changes.
   * @defaultValue true
   */
  autoClose?: boolean
  /**
   * The breakpoint below which the sidebar renders as a menu.
   * @defaultValue 'lg'
   */
  breakpoint?: Sidebar['variants']['breakpoint']
  /**
   * The mode of the sidebar menu on mobile.
   * @defaultValue 'slideover'
   */
  mode?: T
  /**
   * The props for the sidebar menu component on mobile.
   */
  menu?: SidebarMenu<T>
  class?: any
  ui?: Sidebar['slots']
}

export interface SidebarSlots {
  header?(props: { state: SidebarState, open: boolean, close: () => void }): VNode[]
  title?(props: { state: SidebarState }): VNode[]
  description?(props: { state: SidebarState }): VNode[]
  actions?(props: { state: SidebarState }): VNode[]
  close?(props: { ui: Sidebar['ui'], state: SidebarState }): VNode[]
  default?(props: { state: SidebarState, open: boolean, close: () => void }): VNode[]
  footer?(props: { state: SidebarState, open: boolean, close: () => void }): VNode[]
  rail?(props: { ui: Sidebar['ui'], state: SidebarState }): VNode[]
  content?(props: { close: () => void }): VNode[]
}
</script>

<script setup lang="ts" generic="T extends SidebarMode">
import { computed, onBeforeUnmount, onMounted, ref, toRef, watch } from 'vue'
import { Primitive } from 'reka-ui'
import { defu } from 'defu'
import { createReusableTemplate, useMediaQuery } from '@vueuse/core'
import { useAppConfig, useRoute } from '#imports'
import { useComponentProps } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { useLazyOverlay } from '../composables/useLazyOverlay'
import { lazyOverlays, loadOverlay } from '../utils/lazy-overlay'
import { tv } from '../utils/tv'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<SidebarProps<T>>(), {
  as: 'aside',
  variant: 'sidebar',
  collapsible: 'offcanvas',
  side: 'left',
  close: false,
  transition: true,
  rail: false,
  autoClose: true,
  breakpoint: 'lg',
  mode: 'slideover' as never
})
const slots = defineSlots<SidebarSlots>()

const props = useComponentProps<SidebarProps<T>>('sidebar', _props)

const [DefineInnerTemplate, ReuseInnerTemplate] = createReusableTemplate()
const [DefineContentTemplate, ReuseContentTemplate] = createReusableTemplate()

// Same values as the Tailwind CSS variants in the theme, in rem
const breakpoints = { 'sm': 40, 'md': 48, 'lg': 64, 'xl': 80, '2xl': 96 }

const mediaQuery = useMediaQuery(() => `(min-width: ${breakpoints[props.breakpoint || 'lg']}rem)`)
const isMounted = ref(false)
onMounted(() => {
  isMounted.value = true
})
const isMobile = computed(() => isMounted.value && !mediaQuery.value)

// Viewport-aware open model: on desktop controls expanded/collapsed, on mobile controls the sheet
const modelOpen = defineModel<boolean>('open', { default: true })
const openMobile = ref(false)

// Saved desktop state so viewport transitions don't lose it
const desktopOpen = ref(modelOpen.value)

const open = computed({
  get: () => isMobile.value ? openMobile.value : modelOpen.value,
  set: (value: boolean) => {
    if (isMobile.value) {
      openMobile.value = value
    } else {
      modelOpen.value = value
    }
  }
})

// Handle viewport transitions and initial mobile state
watch(isMobile, (mobile) => {
  if (mobile) {
    // Save desktop state and align model to mobile (closed)
    desktopOpen.value = modelOpen.value
    modelOpen.value = false
  } else {
    // Close the menu left open on mobile and restore desktop state
    openMobile.value = false
    modelOpen.value = desktopOpen.value
  }
}, { immediate: true })

// Sync model changes into mobile state
watch(modelOpen, (value) => {
  if (isMobile.value) {
    openMobile.value = value
  }
})

// Sync mobile dismissal (overlay click, swipe) back to model so toggle stays in sync
watch(openMobile, (value) => {
  if (isMobile.value) {
    modelOpen.value = value
  }
})

// The mobile menu covers the page, a new route closes it
const route = useRoute()
watch(() => route.fullPath, () => {
  if (props.autoClose && isMobile.value) {
    openMobile.value = false
  }
})

const { t, dir } = useLocale()

// Width in rem, `undefined` keeps the `--sidebar-width` of the theme
const width = defineModel<number | undefined>('width', { default: undefined })
const resizeRange = computed(() => {
  if (!props.resizable) {
    return
  }
  const { min, max } = typeof props.resizable === 'object' ? props.resizable : {}
  return { min: min ?? 12, max: max ?? 24 }
})
const isResizing = ref(false)
let resized = false
// Only the pointer that started the drag resizes
let dragPointer: number | undefined
let stopDrag: (() => void) | undefined

function onRailPointerDown(event: PointerEvent) {
  if (dragPointer !== undefined) {
    return
  }
  // A drag that ended without a click leaves `resized` set, a new press starts clean
  resized = false
  const range = resizeRange.value
  if (!range || event.button !== 0) {
    return
  }

  dragPointer = event.pointerId
  const rail = event.currentTarget as HTMLElement
  const startX = event.clientX
  // An offcanvas sidebar that slid away starts from nothing, its container keeps its width off screen
  const startWidth = props.collapsible === 'offcanvas' && !open.value ? 0 : rail.parentElement!.getBoundingClientRect().width
  const rem = Number.parseFloat(getComputedStyle(document.documentElement).fontSize)
  // Dragging away from the page grows the sidebar: right for a left sidebar in LTR
  const sign = (props.side === 'right') !== (dir.value === 'rtl') ? -1 : 1

  rail.setPointerCapture?.(event.pointerId)

  function onMove(event: PointerEvent) {
    if (event.pointerId !== dragPointer) {
      return
    }
    const delta = (event.clientX - startX) * sign
    if (!resized && Math.abs(delta) < 3) {
      return
    }
    resized = true
    isResizing.value = true

    const next = (startWidth + delta) / rem
    if (next < range!.min / 2) {
      open.value = false
      return
    }
    open.value = true
    width.value = Math.min(range!.max, Math.max(range!.min, Math.round(next * 4) / 4))
  }

  function onUp(event: PointerEvent) {
    if (event.pointerId === dragPointer) {
      // A cancelled drag gets no click to clear `resized`
      if (event.type === 'pointercancel') {
        resized = false
      }
      stopDrag?.()
    }
  }

  stopDrag = () => {
    stopDrag = undefined
    dragPointer = undefined
    isResizing.value = false
    rail.removeEventListener('pointermove', onMove)
    rail.removeEventListener('pointerup', onUp)
    rail.removeEventListener('pointercancel', onUp)
  }

  rail.addEventListener('pointermove', onMove)
  rail.addEventListener('pointerup', onUp)
  rail.addEventListener('pointercancel', onUp)
}

// The rail goes away with `resizable`, `collapsible: 'none'` or below the breakpoint, its drag with it
watch(() => !!resizeRange.value && !isMobile.value && props.collapsible !== 'none', (value) => {
  if (!value) {
    stopDrag?.()
  }
})
onBeforeUnmount(() => stopDrag?.())

// A drag ends with a click on the rail: only a click without a drag toggles
function onRailClick() {
  if (resized) {
    resized = false
    return
  }
  open.value = !open.value
}
const appConfig = useAppConfig() as Sidebar['AppConfig']

const state = computed<SidebarState>(() => open.value ? 'expanded' : 'collapsed')

// Close button only works when collapsible is not 'none'
const canClose = computed(() => (props.close && props.collapsible !== 'none') || isMobile.value)

function closeSidebar() {
  open.value = false
}

const hasHeader = computed(() => !!slots.header || props.title || !!slots.title || props.description || !!slots.description || !!slots.actions || canClose.value || !!slots.close)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv({ extend: theme, ...(appConfig.ui?.sidebar || {}) })({
  side: props.side,
  variant: props.variant,
  collapsible: props.collapsible,
  breakpoint: props.breakpoint,
  transition: props.transition && !isResizing.value,
  resizable: !!props.resizable
}))

const { slideover: USlideover, modal: UModal, drawer: UDrawer } = lazyOverlays

const Menu = computed(() => ({
  slideover: USlideover,
  modal: UModal,
  drawer: UDrawer
})[props.mode as SidebarMode])

const menuProps = toRef(() => defu(props.menu, {
  // The menu dialog needs a name, even when the sidebar has no title
  title: props.title || t('dashboardSidebarToggle.open'),
  description: props.description,
  close: props.close,
  closeIcon: props.closeIcon
}, props.mode === 'modal' ? { } : props.mode === 'slideover' ? { side: props.side, inset: props.variant === 'inset' } : {}) as SidebarMenu<T>)

const renderMenu = useLazyOverlay(() => openMobile.value || (props.menu as ModalProps | undefined)?.unmountOnHide === false, async () => {
  if (isMobile.value) {
    await loadOverlay(props.mode as SidebarMode)
  }
})
</script>

<template>
  <DefineContentTemplate>
    <div v-if="hasHeader" data-slot="header" :class="ui.header({ class: props.ui?.header })">
      <slot name="header" :state="state" :open="open" :close="closeSidebar">
        <div v-if="props.title || !!slots.title || props.description || !!slots.description" data-slot="wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
          <p v-if="props.title || !!slots.title" data-slot="title" :class="ui.title({ class: props.ui?.title })">
            <slot name="title" :state="state">
              {{ props.title }}
            </slot>
          </p>

          <p v-if="props.description || !!slots.description" data-slot="description" :class="ui.description({ class: props.ui?.description })">
            <slot name="description" :state="state">
              {{ props.description }}
            </slot>
          </p>
        </div>

        <div v-if="!!slots.actions || canClose" data-slot="actions" :class="ui.actions({ class: props.ui?.actions })">
          <slot name="actions" :state="state" />

          <slot name="close" :state="state" :ui="ui">
            <UButton
              v-if="canClose"
              :icon="props.closeIcon || appConfig.ui.icons.close"
              color="neutral"
              variant="ghost"
              :aria-label="t('sidebar.close')"
              v-bind="(typeof props.close === 'object' ? props.close : {})"
              data-slot="close"
              :class="ui.close({ class: props.ui?.close })"
              @click="closeSidebar"
            />
          </slot>
        </div>
      </slot>
    </div>

    <div data-slot="body" :class="ui.body({ class: props.ui?.body })">
      <slot :state="state" :open="open" :close="closeSidebar" />
    </div>

    <div v-if="!!slots.footer" data-slot="footer" :class="ui.footer({ class: props.ui?.footer })">
      <slot name="footer" :state="state" :open="open" :close="closeSidebar" />
    </div>
  </DefineContentTemplate>

  <DefineInnerTemplate>
    <div data-slot="inner" :inert="state === 'collapsed' && props.collapsible === 'offcanvas'" :class="ui.inner({ class: props.ui?.inner })">
      <ReuseContentTemplate />
    </div>
  </DefineInnerTemplate>

  <!-- Non-collapsible: simple inline sidebar -->
  <Primitive
    v-if="props.collapsible === 'none'"
    :as="props.as"
    data-slot="root"
    v-bind="$attrs"
    :data-variant="props.variant"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    :style="width === undefined || width === null ? undefined : { '--sidebar-width': `${width}rem` }"
  >
    <ReuseInnerTemplate />
  </Primitive>

  <!-- Collapsible: fixed sidebar with gap spacer + mobile menu -->
  <template v-else>
    <Primitive
      :as="props.as"
      data-slot="root"
      v-bind="$attrs"
      :data-state="state"
      :data-collapsible="state === 'collapsed' ? props.collapsible : undefined"
      :data-variant="props.variant"
      :data-side="props.side"
      :class="ui.root({ class: [props.ui?.root, props.class] })"
      :style="width === undefined || width === null ? undefined : { '--sidebar-width': `${width}rem` }"
    >
      <!-- Gap spacer: reserves layout space for the fixed sidebar -->
      <div
        data-slot="gap"
        :data-state="state"
        :class="ui.gap({ class: props.ui?.gap })"
      />

      <!-- Fixed container: the actual visible sidebar -->
      <div
        data-slot="container"
        :data-state="state"
        :class="ui.container({ class: props.ui?.container })"
      >
        <ReuseInnerTemplate />

        <slot v-if="props.rail || props.resizable" name="rail" :state="state" :ui="ui">
          <button
            type="button"
            data-slot="rail"
            :data-state="state"
            :aria-label="t('sidebar.toggle')"
            :tabindex="-1"
            :class="ui.rail({ class: props.ui?.rail })"
            @pointerdown="onRailPointerDown"
            @click="onRailClick"
          />
        </slot>
      </div>
    </Primitive>

    <!-- Mobile menu -->
    <Menu
      v-if="isMobile && renderMenu"
      v-model:open="openMobile"
      v-bind="menuProps"
    >
      <template #content="contentData">
        <slot name="content" v-bind="contentData" :close="closeSidebar">
          <ReuseContentTemplate />
        </slot>
      </template>
    </Menu>
  </template>
</template>
