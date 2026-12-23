<script lang="ts">
import type { Component, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/header'
import type { ButtonProps } from './Button.vue'
import type { DrawerProps } from './Drawer.vue'
import type { DialogProps } from './Dialog.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type Header = ComponentConfig<typeof theme, AppConfig, 'header'>

type HeaderMode = 'dialog' | 'drawer'
type HeaderMenu<T> = T extends 'dialog' ? DialogProps : T extends 'drawer' ? DrawerProps : never

export interface HeaderProps<T extends HeaderMode = HeaderMode> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'header'
   */
  as?: any
  title?: string
  to?: string
  /**
   * The mode of the header menu.
   * @defaultValue 'dialog'
   */
  mode?: T
  /**
   * The props for the header menu component.
   */
  menu?: HeaderMenu<T>
  /**
   * Customize the toggle button to open the header menu displayed when the `content` slot is used.
   * `{ color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   */
  toggle?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The side to render the toggle button on.
   * @defaultValue 'end'
   */
  toggleSide?: 'start' | 'end'
  /**
   * The breakpoint below which the header renders the toggle and the menu.
   * @defaultValue 'lg'
   */
  breakpoint?: Header['variants']['breakpoint']
  /**
   * Automatically close when route changes.
   * @defaultValue true
   */
  autoClose?: boolean
  class?: any
  ui?: Header['slots']
}

export interface HeaderSlots {
  title?(props?: {}): VNode[]
  start?(props?: {}): VNode[]
  default?(props?: {}): VNode[]
  end?(props?: {}): VNode[]
  toggle?(props: { open: boolean, toggle: () => void, ui: Header['ui'] }): VNode[]
  top?(props?: {}): VNode[]
  bottom?(props?: {}): VNode[]
  body?(props?: {}): VNode[]
  content?(props: { close?: () => void }): VNode[]
}
</script>

<script setup lang="ts" generic="T extends HeaderMode">
import { computed, watch, toRef } from 'vue'
import { Primitive } from '../utils/primitive'
import { defu } from 'defu'
import { createReusableTemplate } from '@vueuse/core'
import { useRoute } from '#imports'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { useLazyOverlay } from '../composables/useLazyOverlay'
import { lazyOverlays, loadOverlay } from '../utils/lazy-overlay'
import { getSlotChildrenText } from '../utils'
import { tv } from '../utils/tv'
import UButton from './Button.vue'
import ULink from './Link.vue'
import UContainer from './Container.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<HeaderProps<T>>(), {
  as: 'header',
  mode: 'dialog' as never,
  autoClose: true,
  toggle: true,
  toggleSide: 'end',
  breakpoint: 'lg',
  to: '/'
})
const slots = defineSlots<HeaderSlots>()

const props = useComponentProps<HeaderProps<T>>('header', _props, theme)

const open = defineModel<boolean>('open', { default: false })

const route = useRoute()
const { t, locale } = useLocale()
const appConfig = useThemeConfig() as Header['AppConfig']
const overrides = useComponentOverrides((ui: Header['AppConfig']['ui']) => ui.header)

const [DefineLeftTemplate, ReuseLeftTemplate] = createReusableTemplate()
const [DefineRightTemplate, ReuseRightTemplate] = createReusableTemplate()
const [DefineToggleTemplate, ReuseToggleTemplate] = createReusableTemplate()

const ariaLabel = computed(() => {
  const slotText = slots.title && getSlotChildrenText(slots.title())
  return (slotText || props.title)?.trim() || undefined
})

watch(() => route.fullPath, () => {
  if (!props.autoClose) return

  open.value = false
})

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  breakpoint: props.breakpoint
}))

const { dialog: UDialog, drawer: UDrawer } = lazyOverlays

const Menu = computed(() => (props.mode === 'dialog' ? UDialog : UDrawer) as Component)

// The drawer comes from the end of the screen, against the edge
const menuDefaults = { dialog: { fullscreen: true, transition: false }, drawer: { side: 'end', size: 'sm' } }

const menuProps = toRef(() => defu(props.menu, {}, menuDefaults[props.mode as HeaderMode]) as HeaderMenu<T>)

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
      <UButton
        v-if="props.toggle"
        color="neutral"
        variant="ghost"
        :aria-label="open ? t('header.close') : t('header.open')"
        :aria-expanded="open"
        :icon="open ? appConfig.ui.icons.close : appConfig.ui.icons.menu"
        v-bind="(typeof props.toggle === 'object' ? props.toggle : {})"
        data-slot="header-toggle"
        :class="ui.toggle({ class: props.ui?.toggle, toggleSide: props.toggleSide })"
        @click="toggleOpen"
      />
    </slot>
  </DefineToggleTemplate>

  <DefineLeftTemplate>
    <div data-slot="header-start" :class="ui.start({ class: props.ui?.start })">
      <ReuseToggleTemplate v-if="props.toggleSide === 'start'" />

      <slot name="start">
        <ULink v-if="props.title || !!slots.title" :to="props.to" :aria-label="ariaLabel" data-slot="header-title" :class="ui.title({ class: props.ui?.title })">
          <slot name="title">
            {{ props.title }}
          </slot>
        </ULink>
      </slot>
    </div>
  </DefineLeftTemplate>

  <DefineRightTemplate>
    <div data-slot="header-end" :class="ui.end({ class: props.ui?.end })">
      <slot name="end" />

      <ReuseToggleTemplate v-if="props.toggleSide === 'end'" />
    </div>
  </DefineRightTemplate>

  <Primitive :as="props.as" data-slot="header" v-bind="$attrs" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <slot name="top" />

    <UContainer data-slot="header-container" :class="ui.container({ class: props.ui?.container })">
      <ReuseLeftTemplate />

      <div data-slot="header-center" :class="ui.center({ class: props.ui?.center })">
        <slot />
      </div>

      <ReuseRightTemplate />
    </UContainer>

    <slot name="bottom" />
  </Primitive>

  <Menu
    v-if="renderMenu"
    v-model:open="open"
    :title="locale.messages.header?.title || t('header.open')"
    :description="locale.messages.header?.description"
    v-bind="menuProps"
    :ui="{
      backdrop: ui.backdrop({ class: props.ui?.backdrop }),
      content: ui.content({ class: props.ui?.content })
    }"
  >
    <template #content="contentData">
      <slot name="content" v-bind="contentData">
        <div v-if="hasMenuHeader" data-slot="header-header" :class="ui.header({ class: props.ui?.header })">
          <ReuseLeftTemplate />

          <ReuseRightTemplate />
        </div>

        <div data-slot="header-body" :class="ui.body({ class: props.ui?.body })">
          <slot name="body" />
        </div>
      </slot>
    </template>
  </Menu>
</template>
