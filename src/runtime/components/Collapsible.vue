<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { CollapsibleOptions, CollapsiblePanelProps, CollapsibleOpenChangeReason, CollapsibleState } from '@ui-sdk/vue/collapsible'
import theme from '../theme/collapsible'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Collapsible = ComponentConfig<typeof theme, AppConfig, 'collapsible'>

export type { CollapsibleOpenChangeReason, CollapsibleChangeOptions, CollapsibleState, CollapsiblePanelState, CollapsibleTriggerState, CollapsiblePanelProps } from '@ui-sdk/vue/collapsible'

export interface CollapsibleProps extends Omit<CollapsibleOptions, 'onOpenChange' | 'onOpenChangeComplete'>, CollapsiblePanelProps {
  /**
   * The element each part should render as. A single value is the root.
   * @defaultValue { root: 'div', panel: 'div' }
   */
  as?: PartTag | { root?: PartTag, panel?: PartTag }
  class?: any
  ui?: Collapsible['slots']
}

export interface CollapsibleEmits {
  'update:open': [open: boolean]
  /** Runs when the panel wants to open or close, before `update:open`. `details.reason` says why, and `details.cancel()` stops it. */
  'openChange': [open: boolean, details: ChangeDetails<CollapsibleOpenChangeReason>]
  /** Runs once the panel has finished opening or closing, after any animation. */
  'openChangeComplete': [open: boolean]
}

export interface CollapsibleSlots {
  /** The trigger: the element it renders opens and closes the panel. A bare text gets a `button`. */
  default?(props: CollapsibleState): VNode[]
  panel?(props: CollapsibleState): VNode[]
}
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { collapsible } from '@ui-sdk/core/collapsible'
import { Collapsible as Root, CollapsibleTrigger, CollapsiblePanel as Panel, createCollapsibleController } from '@ui-sdk/vue/collapsible'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { usePartsAs } from '../utils/parts'
import { Slot, hasElement } from '../utils/primitive'
import { tv } from '../utils/tv'
import { useCollapsibleParts } from '../parts/collapsible'

const _props = defineProps<CollapsibleProps>()
const emits = defineEmits<CollapsibleEmits>()
const slots = defineSlots<CollapsibleSlots>()

const props = useComponentProps('collapsible', _props, theme)

const overrides = useComponentOverrides((ui: Collapsible['AppConfig']['ui']) => ui.collapsible)

const rootProps = useForwardProps(props, ['open', 'defaultOpen', 'disabled', 'debug'], emits)
const panelProps = useForwardProps(props, ['keepMounted', 'hiddenUntilFound'])

// The caller's controller or our own, so a template ref can always open and close the panel
// Read through a computed, like Tabs', so a controller passed later or swapped takes over
const ownController = createCollapsibleController()
const controller = computed(() => props.controller ?? ownController)

// The parts whose element `as` can change, ready-made for their own element
const { root: CollapsibleRoot, panel: CollapsiblePanel } = usePartsAs(collapsible, () => props.as, { root: ['div', Root], panel: ['div', Panel] })

// The trigger binds to the element its slot renders, a bare text gets the part's own button
// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)())

// The parts take the classes of their theme slot from here. The trigger is what the default slot renders, without the trigger's classes
useCollapsibleParts(ui, () => props.ui, ['trigger'])

defineExpose({
  /** The controller of the collapsible: `open()`, `close()`, `toggle()`, `setOpen()`, `isOpen()` and `focus()`. */
  controller
})
</script>

<template>
  <CollapsibleRoot
    v-bind="rootProps"
    :controller="controller"
    :class="props.class"
  >
    <CollapsibleTrigger v-if="!!slots.default">
      <template #render="{ props: triggerProps, state }">
        <component :is="hasElement(slots.default(state)) ? Slot : 'button'" v-bind="triggerProps">
          <slot v-bind="state" />
        </component>
      </template>
    </CollapsibleTrigger>

    <CollapsiblePanel v-slot="{ state }: { state: CollapsibleState }" v-bind="panelProps">
      <slot name="panel" v-bind="state" />
    </CollapsiblePanel>
  </CollapsibleRoot>
</template>
