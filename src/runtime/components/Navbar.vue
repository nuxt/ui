<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import theme from '../theme/navbar'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type Navbar = ComponentConfig<typeof theme, AppConfig, 'navbar'>

export interface NavbarProps {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any | { root?: any, title?: any }
  /**
   * The icon displayed next to the title.
   * @IconifyIcon
   */
  icon?: IconProps['name']
  title?: string
  /**
   * Customize the button that toggles the Sidebar. Renders when `v-model:open` is bound.
   * `{ color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @defaultValue true
   */
  toggle?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The side to render the toggle button on.
   * @defaultValue 'start'
   */
  toggleSide?: 'start' | 'end'
  class?: any
  ui?: Navbar['slots']
}

export interface NavbarSlots {
  title?(props?: {}): VNode[]
  leading?(props: { ui: Navbar['ui'] }): VNode[]
  trailing?(props: { ui: Navbar['ui'] }): VNode[]
  start?(props?: {}): VNode[]
  default?(props?: {}): VNode[]
  end?(props?: {}): VNode[]
  toggle?(props: { open: boolean | undefined, toggle: () => void, ui: Navbar['ui'] }): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { Primitive } from 'reka-ui'
import { createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useLocale } from '../composables/useLocale'
import { resolveAs } from '../utils'
import { tv } from '../utils/tv'
import UButton from './Button.vue'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<NavbarProps>(), {
  toggle: true,
  toggleSide: 'start'
})
const slots = defineSlots<NavbarSlots>()

// The same ref as the Sidebar `v-model:open`
const open = defineModel<boolean | undefined>('open', { default: undefined })

const props = useComponentProps('navbar', _props, theme)

const { dir, t } = useLocale()
const appConfig = useThemeConfig() as Navbar['AppConfig']
const overrides = useComponentOverrides((ui: Navbar['AppConfig']['ui']) => ui.navbar)

// The panel icon points to the side the toggle sits on, which is the side of the sidebar it opens
const toggleIcon = computed(() => {
  const right = (props.toggleSide === 'end') !== (dir.value === 'rtl')
  if (open.value) {
    return right ? appConfig.ui.icons.panelRightClose : appConfig.ui.icons.panelClose
  }
  return right ? appConfig.ui.icons.panelRightOpen : appConfig.ui.icons.panelOpen
})

const [DefineToggleTemplate, ReuseToggleTemplate] = createReusableTemplate()

function toggleOpen() {
  open.value = !open.value
}

// eslint-disable-next-line vue/no-dupe-keys
const as = computed(() => resolveAs(props.as, { root: 'div', title: 'h1' }))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())
</script>

<template>
  <DefineToggleTemplate>
    <slot name="toggle" :open="open" :toggle="toggleOpen" :ui="ui">
      <UButton
        v-if="props.toggle && open !== undefined"
        :icon="toggleIcon"
        color="neutral"
        variant="ghost"
        :aria-label="open ? t('navbar.close') : t('navbar.open')"
        :aria-expanded="open"
        v-bind="(typeof props.toggle === 'object' ? props.toggle : {})"
        data-slot="navbar-toggle"
        :class="ui.toggle({ class: props.ui?.toggle, toggleSide: props.toggleSide })"
        @click="toggleOpen"
      />
    </slot>
  </DefineToggleTemplate>

  <Primitive :as="as.root" data-slot="navbar" v-bind="$attrs" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <div data-slot="navbar-start" :class="ui.start({ class: props.ui?.start })">
      <ReuseToggleTemplate v-if="props.toggleSide === 'start'" />

      <slot name="start">
        <slot name="leading" :ui="ui">
          <UIcon v-if="props.icon" :name="props.icon" data-slot="navbar-icon" :class="ui.icon({ class: props.ui?.icon })" />
        </slot>

        <Primitive v-if="props.title || !!slots.title" :as="as.title" data-slot="navbar-title" :class="ui.title({ class: props.ui?.title })">
          <slot name="title">
            {{ props.title }}
          </slot>
        </Primitive>

        <slot name="trailing" :ui="ui" />
      </slot>
    </div>

    <div v-if="!!slots.default" data-slot="navbar-center" :class="ui.center({ class: props.ui?.center })">
      <slot />
    </div>

    <div data-slot="navbar-end" :class="ui.end({ class: props.ui?.end })">
      <slot name="end" />

      <ReuseToggleTemplate v-if="props.toggleSide === 'end'" />
    </div>
  </Primitive>
</template>
