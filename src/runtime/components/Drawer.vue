<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { DialogOpenChangeDetails } from '@ui-sdk/vue/dialog'
import type { DrawerOptions, DrawerController, DrawerTriggerProps, DrawerContentProps, DrawerContentState, DrawerOpenChangeReason, DrawerPayloadChangeReason, DrawerSnapPointChangeReason, DrawerDismissAttemptDetails, SnapPoint } from '@ui-sdk/vue/drawer'
import theme from '../theme/drawer'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Drawer = ComponentConfig<typeof theme, AppConfig, 'drawer'>

export interface DrawerProps<P = unknown> extends Omit<DrawerOptions, 'controller' | 'side' | 'onOpenChange' | 'onOpenChangeComplete' | 'onPayloadChange' | 'onDismissAttempt' | 'onSnapPointChange'> {
  /**
   * The element each part should render as, like `{ title: 'h3' }`.
   * @defaultValue { title: 'h2', description: 'p' }
   */
  as?: { title?: PartTag, description?: PartTag }
  title?: string
  description?: string
  /** Opens, closes, moves and inspects the drawer from anywhere, and gives it a typed `payload`. Create one with `createDrawerController()`. */
  controller?: DrawerController<P, any>
  /** The trigger of the drawer: its keyboard `shortcut`, the `payload` it opens the drawer with, `disabled` and `focusableWhenDisabled`. */
  trigger?: Omit<DrawerTriggerProps, 'controller'>
  /** The content of the drawer: where focus goes when it opens and closes, `keepMounted` and its own `container`. */
  content?: DrawerContentProps
  /**
   * The side of the screen the drawer slides in from. `start` and `end` follow the writing direction.
   * @defaultValue 'bottom'
   */
  side?: 'top' | 'end' | 'bottom' | 'start'
  /**
   * Render a backdrop behind the drawer. Defaults to `true` for a `modal` drawer, and to `false` with `modal` set to `'trap-focus'` or `false`, where the page stays clickable.
   */
  backdrop?: boolean
  /**
   * Whether to inset the drawer from the edges of the screen.
   * @defaultValue true
   */
  inset?: boolean
  /**
   * Render a handle on the drawer. With more than one snap point, it's a button that moves the drawer between them.
   * @defaultValue false
   */
  handle?: boolean
  /**
   * How wide the drawer grows from the `left` or the `right`.
   * @defaultValue 'md'
   */
  size?: Drawer['variants']['size']
  /**
   * Display a close button to dismiss the drawer.
   * `{ size: 'xs', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @defaultValue false
   */
  close?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed in the close button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  closeIcon?: IconProps['name']
  class?: any
  ui?: Drawer['slots']
}

export interface DrawerEmits<P = unknown> {
  'update:open': [open: boolean]
  'openChange': [open: boolean, details: DialogOpenChangeDetails<DrawerOpenChangeReason>]
  'openChangeComplete': [open: boolean]
  'payloadChange': [payload: P, details: ChangeDetails<DrawerPayloadChangeReason>]
  'dismissAttempt': [details: DrawerDismissAttemptDetails]
  'update:snapPoint': [snapPoint: SnapPoint]
  'snapPointChange': [snapPoint: SnapPoint, details: ChangeDetails<DrawerSnapPointChangeReason>]
}

export interface DrawerSlotProps<P = unknown> {
  /** Closes the drawer. A string is reported as `returnValue` in `@open-change` and by the controller's `open()`. */
  close: (returnValue?: unknown) => void
  /** The state of the content: `open`, `modal`, `nested`, `nestedOpen`, `stack`, `payload`, `pending`, `snapPoint`, `expanded`, `dragging`, `side` and `interactive`. */
  state: DrawerContentState<P>
}

export interface DrawerSlots<P = unknown> {
  default?(props: { open: boolean }): VNode[]
  content?(props: DrawerSlotProps<P>): VNode[]
  header?(props: DrawerSlotProps<P>): VNode[]
  title?(props: Pick<DrawerSlotProps<P>, 'state'>): VNode[]
  description?(props: Pick<DrawerSlotProps<P>, 'state'>): VNode[]
  actions?(props: Pick<DrawerSlotProps<P>, 'state'>): VNode[]
  close?(props: { ui: Drawer['ui'] }): VNode[]
  body?(props: DrawerSlotProps<P>): VNode[]
  footer?(props: DrawerSlotProps<P>): VNode[]
}
</script>

<script setup lang="ts" generic="P = unknown">
import { Comment, Fragment, Text, computed } from 'vue'
import { drawer } from '@ui-sdk/core/drawer'
import { Drawer as DrawerRoot, DrawerTrigger, DrawerBackdrop, DrawerContent, DrawerHandle, DrawerTitle as Title, DrawerDescription as Description, DrawerClose, createDrawerController } from '@ui-sdk/vue/drawer'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { FieldGroupReset } from '../composables/useFieldGroup'
import { useLocale } from '../composables/useLocale'
import { usePartsAs } from '../utils/parts'
import { Slot } from '../utils/primitive'
import { tv } from '../utils/tv'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<DrawerProps<P>>(), {
  inset: true
})
const emits = defineEmits<DrawerEmits<P>>()
const slots = defineSlots<DrawerSlots<P>>()

const props = useComponentProps<DrawerProps<P>>('drawer', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Drawer['AppConfig']
const overrides = useComponentOverrides((ui: Drawer['AppConfig']['ui']) => ui.drawer)

const rootProps = useForwardProps(props, ['open', 'defaultOpen', 'modal', 'dismissible', 'closeOnOutsidePress', 'persistentElements', 'container', 'debug', 'snapPoints', 'snapPoint', 'defaultSnapPoint', 'side', 'modalAbove', 'driver', 'expandOnScroll', 'physics', 'themeColor', 'preventEdgeSwipe'], emits)

// The content typed by the controller's payload, which its state hands to the slots
const DrawerContentOf = DrawerContent<P>

// The parts whose element `as` can change, ready-made for their own element
const { title: DrawerTitle, description: DrawerDescription } = usePartsAs(drawer, () => props.as, { title: ['h2', Title], description: ['p', Description] })

// The slots close the drawer through its controller, the caller's or our own
// eslint-disable-next-line vue/no-dupe-keys
const controller = (props.controller ?? createDrawerController()) as DrawerController<P, any>

// A button's `@click` hands its event over, only a string is a return value
// eslint-disable-next-line vue/no-dupe-keys
function close(returnValue?: unknown) {
  controller.close({ reason: 'close-press', returnValue: typeof returnValue === 'string' ? returnValue : undefined })
}

// A part binds to the element its slot renders, a bare text gets the part's own button
function hasElement(nodes: VNode[] | undefined): boolean {
  return (nodes ?? []).some(node => node.type === Fragment ? hasElement(node.children as VNode[]) : node.type !== Comment && node.type !== Text)
}

// Functions and not computeds: slots aren't reactive in production, so they read them on each render
const hasTitle = () => !!(props.title || slots.title)
const hasDescription = () => !!(props.description || slots.description)
const hasClose = () => !!(props.close || slots.close)

// A snap point other than `content` needs the drawer as large as it can be, since a snap point can't make it larger
const sizedSnapPoints = computed(() => (props.snapPoints ?? []).filter(point => point !== 'content'))

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  inset: props.inset,
  snapPoints: sizedSnapPoints.value.length > 0,
  size: props.size
}))

defineExpose({
  /** The controller of the drawer: `open({ payload })`, `close({ returnValue })`, `toggle()`, `isOpen()`, `getPayload()`, `focus()`, `getSnapPoint()` and `setSnapPoint()`. */
  controller
})
</script>

<template>
  <DrawerRoot v-bind="rootProps" :controller="controller" :pending-announcement="props.pendingAnnouncement ?? t('drawer.pending')">
    <DrawerTrigger v-if="!!slots.default" v-bind="props.trigger">
      <template #render="{ props: triggerProps, state }">
        <component :is="hasElement(slots.default({ open: state.open })) ? Slot : 'button'" v-bind="triggerProps" :class="props.class">
          <slot :open="state.open" />
        </component>
      </template>
    </DrawerTrigger>

    <DrawerBackdrop v-if="props.backdrop ?? (props.modal ?? true) === true" :class="ui.backdrop({ class: props.ui?.backdrop })" />

    <FieldGroupReset>
      <DrawerContentOf v-slot="{ state }" v-bind="{ ...props.content, ...$attrs }" data-slot="drawer-content" :class="ui.content({ class: [!slots.default && props.class, props.ui?.content] })">
        <template v-if="props.handle">
          <DrawerHandle v-if="(props.snapPoints?.length ?? 0) > 1" :aria-label="t('drawer.resize')" :class="ui.handle({ class: props.ui?.handle })" />
          <div v-else data-slot="drawer-handle" aria-hidden="true" :class="ui.handle({ class: props.ui?.handle })" />
        </template>

        <template v-if="!!slots.content">
          <DrawerTitle v-if="hasTitle()" :class="ui.title({ class: props.ui?.title, content: true })" data-slot="drawer-title">
            <slot name="title" :state="state">
              {{ props.title }}
            </slot>
          </DrawerTitle>

          <DrawerDescription v-if="hasDescription()" :class="ui.description({ class: props.ui?.description, content: true })" data-slot="drawer-description">
            <slot name="description" :state="state">
              {{ props.description }}
            </slot>
          </DrawerDescription>

          <slot name="content" :close="close" :state="state" />
        </template>

        <template v-else>
          <div v-if="!!slots.header || hasTitle() || hasDescription() || !!slots.actions || hasClose()" data-slot="drawer-header" :class="ui.header({ class: props.ui?.header, title: !!slots.header || hasTitle() || hasDescription() || !!slots.actions })">
            <slot name="header" :close="close" :state="state">
              <div v-if="hasTitle() || hasDescription()" data-slot="drawer-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
                <DrawerTitle v-if="hasTitle()" :class="ui.title({ class: props.ui?.title })" data-slot="drawer-title">
                  <slot name="title" :state="state">
                    {{ props.title }}
                  </slot>
                </DrawerTitle>

                <DrawerDescription v-if="hasDescription()" :class="ui.description({ class: props.ui?.description })" data-slot="drawer-description">
                  <slot name="description" :state="state">
                    {{ props.description }}
                  </slot>
                </DrawerDescription>
              </div>

              <div v-if="!!slots.actions || hasClose()" data-slot="drawer-actions" :class="ui.actions({ class: props.ui?.actions })">
                <slot name="actions" :state="state" />

                <DrawerClose v-if="hasClose()">
                  <template #render="{ props: closeProps }">
                    <component :is="!slots.close || hasElement(slots.close({ ui })) ? Slot : 'button'" v-bind="closeProps">
                      <slot name="close" :ui="ui">
                        <UButton
                          :icon="props.closeIcon || appConfig.ui.icons.close"
                          color="neutral"
                          variant="ghost"
                          size="xs"
                          :aria-label="t('drawer.close')"
                          data-slot="drawer-close"
                          v-bind="typeof props.close === 'object' ? props.close : {}"
                          :class="ui.close({ class: props.ui?.close })"
                        />
                      </slot>
                    </component>
                  </template>
                </DrawerClose>
              </div>
            </slot>
          </div>

          <div v-if="!!slots.body" data-slot="drawer-body" :class="ui.body({ class: props.ui?.body })">
            <slot name="body" :close="close" :state="state" />
          </div>

          <div v-if="!!slots.footer" data-slot="drawer-footer" :class="ui.footer({ class: props.ui?.footer })">
            <slot name="footer" :close="close" :state="state" />
          </div>
        </template>
      </DrawerContentOf>
    </FieldGroupReset>
  </DrawerRoot>
</template>
