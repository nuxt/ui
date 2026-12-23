<script lang="ts">
import type { Component, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/sidebar'
import type { ButtonProps } from './Button.vue'
import type { DrawerProps } from './Drawer.vue'
import type { IconProps } from './Icon.vue'
import type { DialogProps } from './Dialog.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type Sidebar = ComponentConfig<typeof theme, AppConfig, 'sidebar'>

type SidebarState = 'expanded' | 'collapsed'
type SidebarMode = 'dialog' | 'drawer'
type SidebarMenu<T> = T extends 'dialog' ? DialogProps : T extends 'drawer' ? DrawerProps : never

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
   * @defaultValue 'start'
   */
  side?: Sidebar['variants']['side']
  /**
   * The title displayed in the sidebar header. It also names the menu on mobile, which falls back to the `sidebar.title` locale key.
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
   * Dragging below half the `min` width collapses the sidebar. Only works when `collapsible` is not `none`.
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
   * @defaultValue 'drawer'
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
import { computed, onMounted, provide, ref, toRef, useTemplateRef, watch } from 'vue'
import { Primitive } from '../utils/primitive'
import { defu } from 'defu'
import { createReusableTemplate, refDebounced, useEventListener, useMediaQuery } from '@vueuse/core'
import { useRoute } from '#imports'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { sidebarInjectionKey } from '../composables/useSidebar'
import { useLazyOverlay } from '../composables/useLazyOverlay'
import { lazyOverlays, loadOverlay } from '../utils/lazy-overlay'
import { tv } from '../utils/tv'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<SidebarProps<T>>(), {
  as: 'aside',
  variant: 'sidebar',
  collapsible: 'offcanvas',
  side: 'start',
  close: false,
  transition: true,
  rail: false,
  autoClose: true,
  breakpoint: 'lg',
  mode: 'drawer' as never
})
const slots = defineSlots<SidebarSlots>()

const props = useComponentProps<SidebarProps<T>>('sidebar', _props, theme)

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
const width = defineModel<number>('width')
const widthStyle = computed(() => Number.isFinite(width.value) ? { '--sidebar-width': `${width.value}rem` } : undefined)
const drag = ref<{ x: number, width: number, saved?: number, moved: boolean, held: boolean }>()

// Resizing can become unavailable mid drag
watch(() => !!props.resizable && props.collapsible !== 'none' && !isMobile.value, () => {
  drag.value = undefined
})

function onRailPointerDown({ button, clientX, pointerId, isPrimary, currentTarget }: PointerEvent) {
  // A second finger doesn't take over the drag
  if (!isPrimary) return
  drag.value = undefined
  if (!props.resizable || button !== 0) return
  const rail = currentTarget as HTMLElement
  rail.setPointerCapture?.(pointerId)
  // A closed offcanvas sidebar keeps its width off screen
  drag.value = { x: clientX, width: state.value === 'collapsed' && props.collapsible === 'offcanvas' ? 0 : rail.parentElement!.getBoundingClientRect().width, saved: width.value, moved: false, held: true }
}

function onRailPointerMove({ buttons, clientX, isPrimary }: PointerEvent) {
  if (!isPrimary) return
  // Released without a click
  if (!buttons) drag.value = undefined
  if (!drag.value) return

  // Dragging away from the page grows the sidebar: right for a left sidebar in LTR
  const delta = (clientX - drag.value.x) * ((props.side === 'end') === (dir.value === 'rtl') ? 1 : -1)
  if (!drag.value.moved && Math.abs(delta) < 3) return
  drag.value.moved = true

  const { min = 12, max = Math.max(24, min) } = typeof props.resizable === 'object' ? props.resizable : {}
  const next = (drag.value.width + delta) / Number.parseFloat(getComputedStyle(document.documentElement).fontSize)
  open.value = next >= min / 2
  if (next >= min / 2) {
    width.value = Math.min(max, Math.max(min, Math.round(next * 4) / 4))
  } else {
    endPeek()
  }
}

// A touch drag ends without a click
function onRailRelease({ isPrimary }: PointerEvent) {
  if (!isPrimary || !drag.value) return
  drag.value.held = false
  // Collapsed by the drag, reopens at the width from before it
  if (drag.value.moved && !open.value) {
    width.value = drag.value.saved
  }
}

// A drag ends with a click on the rail: only a click without a drag toggles
function onRailClick() {
  if (!drag.value?.moved) {
    open.value = !open.value
  }
  drag.value = undefined
}

const appConfig = useThemeConfig() as Sidebar['AppConfig']
const overrides = useComponentOverrides((ui: Sidebar['AppConfig']['ui']) => ui.sidebar)

// Show the collapsed sidebar over the page. `undefined` when the app doesn't bind it, the sidebar then slides as usual
const peek = defineModel<boolean | undefined>('peek', { default: undefined })
// Shows at once, the short delay to hide lets the pointer go from the button to the sidebar
const settledPeek = refDebounced(peek, () => peek.value ? 0 : 100)
const peeking = computed(() => !!settledPeek.value && !open.value && !isMobile.value)
const container = useTemplateRef<HTMLElement>('container')

// A menu opened from the sidebar renders outside of it and holds the peek
let held = false

function endPeek() {
  held = false
  if (peek.value) {
    peek.value = false
  }
}

function onLeave() {
  held = !!container.value?.querySelector('[aria-haspopup][aria-expanded="true"]')
  if (!held) {
    endPeek()
  }
}

// Closing that menu moves focus back or takes a click, with no `pointerleave`
function onInteract() {
  if (held && !container.value?.matches(':hover')) {
    onLeave()
  }
}

watch([open, isMobile], endPeek)
useEventListener('click', onInteract)
useEventListener('keydown', (event: KeyboardEvent) => event.key === 'Escape' && peeking.value && endPeek())

const state = computed<SidebarState>(() => open.value || peeking.value ? 'expanded' : 'collapsed')

// What it holds, like a NavigationAccordion, follows the sidebar: icons only while it is collapsed to them
provide(sidebarInjectionKey, {
  state,
  iconOnly: computed(() => !isMobile.value && state.value === 'collapsed' && props.collapsible === 'icon'),
  setOpen: (value: boolean) => {
    open.value = value
  }
})

// Close button only works when collapsible is not 'none'
const canClose = computed(() => (props.close && props.collapsible !== 'none') || isMobile.value)

function closeSidebar() {
  open.value = false
  endPeek()
}

// A function and not a computed: slots aren't reactive in production, so it reads them on each render
const hasTitle = () => !!slots.header || !!(props.title || slots.title) || !!(props.description || slots.description) || !!slots.actions
const hasHeader = computed(() => !!slots.header || props.title || !!slots.title || props.description || !!slots.description || !!slots.actions || canClose.value || !!slots.close)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  side: props.side,
  variant: props.variant,
  collapsible: props.collapsible,
  breakpoint: props.breakpoint,
  transition: props.transition && !(drag.value?.moved && drag.value.held),
  resizable: !!props.resizable,
  peek: peek.value !== undefined
}))

const { dialog: UDialog, drawer: UDrawer } = lazyOverlays

const Menu = computed(() => (props.mode === 'dialog' ? UDialog : UDrawer) as Component)

// The menu is a dialog, so it needs a name even when the sidebar has no title
const menuProps = toRef(() => defu(props.menu, {
  title: props.title || t('sidebar.title'),
  description: props.description,
  close: props.close,
  closeIcon: props.closeIcon
}, props.mode === 'dialog' ? { } : { side: props.side, inset: props.variant === 'inset', size: 'sm' }) as SidebarMenu<T>)

const renderMenu = useLazyOverlay(() => openMobile.value || !!props.menu?.content?.keepMounted, async () => {
  if (isMobile.value) {
    await loadOverlay(props.mode === 'dialog' ? 'dialog' : 'drawer')
  }
})
</script>

<template>
  <DefineContentTemplate>
    <div v-if="hasHeader" data-slot="sidebar-header" :class="ui.header({ class: props.ui?.header, title: hasTitle() })">
      <slot name="header" :state="state" :open="open" :close="closeSidebar">
        <div v-if="props.title || !!slots.title || props.description || !!slots.description" data-slot="sidebar-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
          <p v-if="props.title || !!slots.title" data-slot="sidebar-title" :class="ui.title({ class: props.ui?.title })">
            <slot name="title" :state="state">
              {{ props.title }}
            </slot>
          </p>

          <p v-if="props.description || !!slots.description" data-slot="sidebar-description" :class="ui.description({ class: props.ui?.description })">
            <slot name="description" :state="state">
              {{ props.description }}
            </slot>
          </p>
        </div>

        <div v-if="!!slots.actions || canClose || !!slots.close" data-slot="sidebar-actions" :class="ui.actions({ class: props.ui?.actions })">
          <slot name="actions" :state="state" />

          <slot name="close" :state="state" :ui="ui">
            <UButton
              v-if="canClose"
              :icon="props.closeIcon || appConfig.ui.icons.close"
              color="neutral"
              variant="ghost"
              :aria-label="t('sidebar.close')"
              v-bind="(typeof props.close === 'object' ? props.close : {})"
              data-slot="sidebar-close"
              :class="ui.close({ class: props.ui?.close })"
              @click="closeSidebar"
            />
          </slot>
        </div>
      </slot>
    </div>

    <div data-slot="sidebar-body" :class="ui.body({ class: props.ui?.body })">
      <slot :state="state" :open="open" :close="closeSidebar" />
    </div>

    <div v-if="!!slots.footer" data-slot="sidebar-footer" :class="ui.footer({ class: props.ui?.footer })">
      <slot name="footer" :state="state" :open="open" :close="closeSidebar" />
    </div>
  </DefineContentTemplate>

  <DefineInnerTemplate>
    <div data-slot="sidebar-inner" :inert="state === 'collapsed' && props.collapsible === 'offcanvas'" :class="ui.inner({ class: props.ui?.inner })">
      <ReuseContentTemplate />
    </div>
  </DefineInnerTemplate>

  <!-- Non-collapsible: simple inline sidebar -->
  <Primitive
    v-if="props.collapsible === 'none'"
    :as="props.as"
    data-slot="sidebar"
    v-bind="$attrs"
    :data-variant="props.variant"
    :data-side="props.side"
    :class="ui.root({ class: [props.ui?.root, props.class] })"
    :style="widthStyle"
  >
    <ReuseInnerTemplate />
  </Primitive>

  <!-- Collapsible: fixed sidebar with gap spacer + mobile menu -->
  <template v-else>
    <Primitive
      :as="props.as"
      data-slot="sidebar"
      v-bind="$attrs"
      :data-state="state"
      :data-collapsible="open ? undefined : props.collapsible"
      :data-variant="props.variant"
      :data-side="props.side"
      :class="ui.root({ class: [props.ui?.root, props.class] })"
      :style="widthStyle"
    >
      <!-- Gap spacer: reserves layout space for the fixed sidebar -->
      <div
        data-slot="sidebar-gap"
        :data-state="open ? 'expanded' : 'collapsed'"
        :class="ui.gap({ class: props.ui?.gap })"
      />

      <!-- Fixed container: the actual visible sidebar -->
      <div
        ref="container"
        data-slot="sidebar-container"
        :data-state="state"
        :data-peek="peeking || (peek !== undefined && !open && props.collapsible === 'offcanvas') || undefined"
        :class="ui.container({ class: props.ui?.container })"
        @pointerenter="peeking && (peek = true)"
        @pointerleave="onLeave"
        @focusin="onInteract"
      >
        <ReuseInnerTemplate />

        <slot v-if="props.rail || props.resizable" name="rail" :state="state" :ui="ui">
          <button
            type="button"
            data-slot="sidebar-rail"
            :data-state="state"
            :aria-label="t('sidebar.toggle')"
            :tabindex="-1"
            :class="ui.rail({ class: props.ui?.rail })"
            @pointerdown="onRailPointerDown"
            @pointermove="onRailPointerMove"
            @lostpointercapture="onRailRelease"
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
