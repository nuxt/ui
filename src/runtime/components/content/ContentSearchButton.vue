<script lang="ts">
import type { AppConfig } from '@nuxt/schema'
import theme from '../../theme/content/content-search-button'
import type { ButtonProps, ButtonSlots } from '../Button.vue'
import type { IconProps } from '../Icon.vue'
import type { KbdProps } from '../Kbd.vue'
import type { TooltipProps } from '../Tooltip.vue'
import type { LinkPropsKeys } from '../Link.vue'
import type { ComponentConfig } from '../../types/tv'

type ContentSearchButton = ComponentConfig<typeof theme, AppConfig, 'contentSearchButton'>

export interface ContentSearchButtonProps extends Omit<ButtonProps, LinkPropsKeys | 'icon' | 'label' | 'color' | 'variant'> {
  /**
   * The icon displayed in the button. Set to `false` to hide the icon.
   * @defaultValue appConfig.ui.icons.search
   * @IconifyIcon
   */
  icon?: IconProps['name'] | false
  /**
   * The label displayed in the button.
   * @defaultValue t('contentSearchButton.label')
   */
  label?: string
  /**
   * The color of the button.
   * @defaultValue 'neutral'
   */
  color?: ButtonProps['color']
  /**
   * The variant of the button.
   * Defaults to 'outline' when not collapsed, 'ghost' when collapsed.
   */
  variant?: ButtonProps['variant']
  /**
   * Whether the button is collapsed.
   * @defaultValue true
   */
  collapsed?: boolean
  /**
   * Display a tooltip on the button when is collapsed with the button label.
   * This has priority over the global `tooltip` prop.
   */
  tooltip?: boolean | TooltipProps
  /**
   * The keyboard keys to display in the button.
   * `{ variant: 'subtle' }`{lang="ts-type"}
   * @defaultValue ['meta', 'k']
   */
  kbds?: KbdProps['value'][] | KbdProps[]
  ui?: ContentSearchButton['slots'] & ButtonProps['ui']
  class?: any
}
</script>

<script setup lang="ts">
import { computed, toRef } from 'vue'
import { defu } from 'defu'
import { reactiveOmit, createReusableTemplate } from '@vueuse/core'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../../composables/useComponentProps'
import { useFieldGroup } from '../../composables/useFieldGroup'
import { useForwardProps } from '../../composables/useForwardProps'
import { useContentSearch } from '../../composables/useContentSearch'
import { useLocale } from '../../composables/useLocale'
import { omit, transformUI } from '../../utils'
import { tv } from '../../utils/tv'
import { getItemSize } from '../../utils/size'
import UButton from '../Button.vue'
import UKbd from '../Kbd.vue'
import UTooltip from '../Tooltip.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<ContentSearchButtonProps>(), {
  color: 'neutral',
  collapsed: true,
  tooltip: false,
  kbds: () => ['meta', 'k']
})
const slots = defineSlots<ButtonSlots>()

const props = useComponentProps('contentSearchButton', _props, theme)
const { size: fieldGroupSize } = useFieldGroup<ContentSearchButtonProps>(_props)
// The kbds follow the size the button renders at, a wrapping FieldGroup included
const kbdSize = computed(() => getItemSize(fieldGroupSize.value ?? props.size))

const [DefineButtonTemplate, ReuseButtonTemplate] = createReusableTemplate()

const getProxySlots = () => omit(slots, ['trailing'])

const buttonProps = useForwardProps(reactiveOmit(props, 'icon', 'label', 'variant', 'collapsed', 'tooltip', 'kbds', 'class', 'ui'))
const tooltipProps = toRef(() => defu(typeof props.tooltip === 'boolean' ? {} : props.tooltip, { delayDuration: 0, content: { side: 'right' } }) as TooltipProps)

const { t } = useLocale()
const { open } = useContentSearch()
const appConfig = useThemeConfig() as ContentSearchButton['AppConfig']
const overrides = useComponentOverrides((ui: ContentSearchButton['AppConfig']['ui']) => ui.contentSearchButton)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  collapsed: props.collapsed
}))
</script>

<template>
  <DefineButtonTemplate>
    <UButton
      :icon="props.icon === false ? undefined : (props.icon ?? appConfig.ui.icons.search)"
      :label="props.label || t('contentSearchButton.label')"
      :variant="props.variant || (props.collapsed ? 'ghost' : 'outline')"
      data-slot="content-search-button"
      v-bind="{
        ...buttonProps,
        ...(props.collapsed ? {
          'square': true,
          'aria-label': props.label || t('contentSearchButton.label')
        } : {}),
        ...$attrs
      }"
      :class="ui.root({ class: [props.ui?.root, props.class] })"
      :ui="transformUI(ui, props.ui)"
      @click="open = true"
    >
      <template v-for="(_, name) in getProxySlots()" #[name]="slotData">
        <slot :name="name" v-bind="slotData" />
      </template>

      <template #trailing="{ ui: uiProxy, state }">
        <span data-slot="content-search-button-trailing" :class="ui.trailing({ class: props.ui?.trailing })">
          <slot name="trailing" :ui="uiProxy" :state="state">
            <template v-if="props.kbds?.length">
              <UKbd v-for="(kbd, index) in props.kbds" :key="index" variant="subtle" :size="kbdSize" v-bind="typeof kbd === 'string' ? { value: kbd } : kbd" />
            </template>
          </slot>
        </span>
      </template>
    </UButton>
  </DefineButtonTemplate>

  <UTooltip v-if="props.collapsed && props.tooltip" :text="props.label || t('contentSearchButton.label')" v-bind="tooltipProps">
    <ReuseButtonTemplate />
  </UTooltip>
  <ReuseButtonTemplate v-else />
</template>
