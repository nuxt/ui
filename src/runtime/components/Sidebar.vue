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
   * Animate the sidebar when collapsing or expanding.
   * @defaultValue true
   */
  transition?: boolean
  /**
   * Show the collapsed sidebar over the page while a button that controls it is hovered or focused.
   * The button points to the sidebar `id` with `aria-controls`.
   * @defaultValue false
   */
  peek?: boolean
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
import { computed, onBeforeUnmount, onMounted, onUpdated, ref, toRef, useAttrs, useTemplateRef, watch } from 'vue'
import { Primitive } from 'reka-ui'
import { defu } from 'defu'
import { createReusableTemplate, useEventListener, useMediaQuery } from '@vueuse/core'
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

const { t } = useLocale()
const appConfig = useAppConfig() as Sidebar['AppConfig']

const state = computed<SidebarState>(() => open.value ? 'expanded' : 'collapsed')

// Peek: a collapsed sidebar shows over the page, without moving it, while a button that controls it is hovered or focused
const attrs = useAttrs()
const container = useTemplateRef<HTMLElement>('container')
const peeking = ref(false)
let peekTimer: ReturnType<typeof setTimeout> | undefined
// The last pointer type and whether it's over the sidebar or a button that controls it
let lastPointer = ''
let pointerHolds = false
// Set while Escape hands focus back to the button, so its `focusin` doesn't peek again
let returningFocus = false
// The button that started the peek, Escape returns focus to it
let peekController: HTMLElement | null = null

function setPeeking(value: boolean, delay: number) {
  clearTimeout(peekTimer)
  peekTimer = setTimeout(() => {
    peekTimer = undefined
    // The `id` may be gone since the timer started
    peeking.value = value && !!attrs.id
  }, delay)
}

// Keyboard focus on the button or in the sidebar keeps a peek, the pointer moving away doesn't end it
function focusHolds() {
  const focused = document.activeElement
  if (!focused?.matches?.(':focus-visible')) {
    return false
  }
  return !!container.value?.contains(focused) || !!focused.closest(controlsSelector())
}

// `aria-controls` holds a list of ids
function controlsSelector() {
  return `[aria-controls~="${CSS.escape(String(attrs.id))}"]`
}

function onPeekTarget(event: Event, delay: { show: number, hide: number }, pointer: boolean, start = true) {
  if (!props.peek || !attrs.id || isMobile.value || open.value) {
    // Nothing to hold while no peek can start
    pointerHolds = false
    // Without an `id` nothing controls the sidebar anymore: end a peek left over
    if (peeking.value || peekTimer) {
      setPeeking(false, 0)
    }
    return
  }
  const target = event.target as Element | null
  // The sidebar itself only keeps a peek open, hovering the collapsed sidebar doesn't start one
  const controller = target?.closest?.<HTMLElement>(controlsSelector()) ?? null
  const controls = !!controller
  const inside = !!container.value?.contains(target)
  if (pointer) {
    pointerHolds = controls || inside
  }
  if (peeking.value && (controls || inside)) {
    clearTimeout(peekTimer)
    peekTimer = undefined
  } else if (!peeking.value && controls) {
    // Focus replaces a pending hover delay and shows it at once
    if (start && (!peekTimer || !pointer)) {
      peekController = controller
      setPeeking(true, delay.show)
    }
  } else if ((peeking.value || peekTimer) && !(pointer ? focusHolds() : pointerHolds)) {
    setPeeking(false, peeking.value ? delay.hide : 0)
  }
}

// Listen on the document only while `peek` is on
const peekTarget = () => props.peek && typeof document !== 'undefined' ? document : undefined
useEventListener(peekTarget, 'pointerover', (event: PointerEvent) => event.pointerType !== 'touch' && onPeekTarget(event, { show: 150, hide: 250 }, true), { passive: true })
// Leaving the window fires no `pointerover`, close from the `pointerout` with nowhere to go
useEventListener(peekTarget, 'pointerout', (event: PointerEvent) => {
  if (!event.relatedTarget) {
    pointerHolds = false
  }
  if (!event.relatedTarget && (peeking.value || peekTimer) && !focusHolds()) {
    setPeeking(false, peeking.value ? 250 : 0)
  }
}, { passive: true })
useEventListener(peekTarget, 'pointerdown', (event: PointerEvent) => {
  lastPointer = event.pointerType
}, { passive: true })
// A tap focuses the button too, touch doesn't peek
useEventListener(peekTarget, 'focusin', (event: FocusEvent) => !returningFocus && onPeekTarget(event, { show: 0, hide: 0 }, false, lastPointer !== 'touch'))
// Focus that leaves without landing anywhere ends a peek the pointer doesn't hold
useEventListener(peekTarget, 'focusout', (event: FocusEvent) => {
  if (!event.relatedTarget && (peeking.value || peekTimer) && !pointerHolds) {
    setPeeking(false, 0)
  }
})
useEventListener(peekTarget, 'keydown', (event: KeyboardEvent) => {
  lastPointer = ''
  // A pending peek too, Escape during the hover delay cancels it
  if (event.key === 'Escape' && (peeking.value || peekTimer)) {
    // Focus in the sidebar goes back to the button, the collapsed sidebar can't keep it
    if (container.value?.contains(document.activeElement)) {
      returningFocus = true
      const controller = peekController?.isConnected ? peekController : document.querySelector<HTMLElement>(controlsSelector())
      controller?.focus()
      returningFocus = false
    }
    setPeeking(false, 0)
  }
})

function resetPeek() {
  clearTimeout(peekTimer)
  peekTimer = undefined
  peeking.value = false
  pointerHolds = false
}

watch([open, isMobile, () => props.peek], resetPeek)

// A new `id` is a new controller: drop what the old one started. `attrs` isn't reactive
let controlledId = attrs.id
onUpdated(() => {
  if (attrs.id === controlledId) {
    return
  }
  controlledId = attrs.id
  resetPeek()
})

onBeforeUnmount(() => clearTimeout(peekTimer))

// What the content renders: expanded while peeking
const contentState = computed<SidebarState>(() => peeking.value ? 'expanded' : state.value)

// Close button only works when collapsible is not 'none'
const canClose = computed(() => (props.close && props.collapsible !== 'none') || isMobile.value)

function closeSidebar() {
  open.value = false
  // A peek shows the sidebar while `open` is already false
  clearTimeout(peekTimer)
  peekTimer = undefined
  peeking.value = false
}

const hasHeader = computed(() => !!slots.header || props.title || !!slots.title || props.description || !!slots.description || !!slots.actions || canClose.value || !!slots.close)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv({ extend: theme, ...(appConfig.ui?.sidebar || {}) })({
  side: props.side,
  variant: props.variant,
  collapsible: props.collapsible,
  breakpoint: props.breakpoint,
  transition: props.transition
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
      <slot name="header" :state="contentState" :open="open" :close="closeSidebar">
        <div v-if="props.title || !!slots.title || props.description || !!slots.description" data-slot="wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
          <p v-if="props.title || !!slots.title" data-slot="title" :class="ui.title({ class: props.ui?.title })">
            <slot name="title" :state="contentState">
              {{ props.title }}
            </slot>
          </p>

          <p v-if="props.description || !!slots.description" data-slot="description" :class="ui.description({ class: props.ui?.description })">
            <slot name="description" :state="contentState">
              {{ props.description }}
            </slot>
          </p>
        </div>

        <div v-if="!!slots.actions || canClose" data-slot="actions" :class="ui.actions({ class: props.ui?.actions })">
          <slot name="actions" :state="contentState" />

          <slot name="close" :state="contentState" :ui="ui">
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
      <slot :state="contentState" :open="open" :close="closeSidebar" />
    </div>

    <div v-if="!!slots.footer" data-slot="footer" :class="ui.footer({ class: props.ui?.footer })">
      <slot name="footer" :state="contentState" :open="open" :close="closeSidebar" />
    </div>
  </DefineContentTemplate>

  <DefineInnerTemplate>
    <div data-slot="inner" :inert="contentState === 'collapsed' && props.collapsible === 'offcanvas'" :class="ui.inner({ class: props.ui?.inner })">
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
  >
    <ReuseInnerTemplate />
  </Primitive>

  <!-- Collapsible: fixed sidebar with gap spacer + mobile menu -->
  <template v-else>
    <Primitive
      :as="props.as"
      data-slot="root"
      v-bind="$attrs"
      :data-state="contentState"
      :data-collapsible="state === 'collapsed' ? props.collapsible : undefined"
      :data-variant="props.variant"
      :data-side="props.side"
      :class="ui.root({ class: [props.ui?.root, props.class] })"
    >
      <!-- Gap spacer: reserves layout space for the fixed sidebar -->
      <div
        data-slot="gap"
        :data-state="state"
        :class="ui.gap({ class: props.ui?.gap })"
      />

      <!-- Fixed container: the actual visible sidebar -->
      <div
        ref="container"
        data-slot="container"
        :data-state="contentState"
        :data-peek="peeking || undefined"
        :class="ui.container({ class: props.ui?.container })"
      >
        <ReuseInnerTemplate />

        <slot v-if="props.rail" name="rail" :state="state" :ui="ui">
          <button
            type="button"
            data-slot="rail"
            :data-state="state"
            :aria-label="t('sidebar.toggle')"
            :tabindex="-1"
            :class="ui.rail({ class: props.ui?.rail })"
            @click="open = !open"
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
