<script lang="ts">
import type { FunctionalComponent, VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { DialogOptions, DialogController, DialogTriggerProps, DialogContentProps, DialogContentState, DialogCloseState, DialogOpenChangeDetails, DialogPayloadChangeReason, DialogDismissAttemptDetails } from '@ui-sdk/vue/dialog'
import theme from '../theme/dialog'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type Dialog = ComponentConfig<typeof theme, AppConfig, 'dialog'>

export type { DialogOpenChangeDetails, DialogDismissAttemptDetails, DialogCloseActionDetails, DialogOpenChangeReason, DialogPayloadChangeReason, DialogDismissReason, DialogInitialFocus, DialogFinalFocus, DialogBackdropState, DialogCloseState, DialogContentState, DialogShortcutState, DialogTriggerState, DialogViewportState, DialogTriggerProps, DialogContentProps } from '@ui-sdk/vue/dialog'

export interface DialogProps<P = unknown> extends Omit<DialogOptions, 'controller' | 'onOpenChange' | 'onOpenChangeComplete' | 'onPayloadChange' | 'onDismissAttempt'> {
  /**
   * The element each part should render as, like `{ title: 'h3' }`.
   * @defaultValue { title: 'h2', description: 'p' }
   */
  as?: { title?: PartTag, description?: PartTag }
  title?: string
  description?: string
  /** Opens, closes and inspects the dialog from anywhere, and gives it a typed `payload`. Create one with `createDialogController()`. */
  controller?: DialogController<P, any>
  /** The trigger of the dialog: its keyboard `shortcut`, the `payload` it opens the dialog with, `disabled` and `focusableWhenDisabled`. */
  trigger?: Omit<DialogTriggerProps, 'controller'>
  /** The content of the dialog: where focus goes when it opens and closes, `keepMounted`, `inline` and its own `container`. */
  content?: DialogContentProps
  /**
   * Render a backdrop behind the dialog. Defaults to `true` for a `modal` dialog, and to `false` with `modal` set to `'trap-focus'` or `false`, where the page stays clickable.
   */
  backdrop?: boolean
  /**
   * Animate the dialog when opening or closing.
   * @defaultValue true
   */
  transition?: boolean
  /**
   * When `true`, the dialog takes up the full screen.
   * @defaultValue false
   */
  fullscreen?: boolean
  /**
   * Scroll the whole dialog over the page, in UI SDK's `DialogViewport`, instead of its body. Has no effect with `fullscreen`.
   * @defaultValue false
   */
  scrollable?: boolean
  /**
   * How wide the dialog grows.
   * @defaultValue 'md'
   */
  size?: Dialog['variants']['size']
  /**
   * Display a close button to dismiss the dialog.
   * Its `onClick` runs before the dialog closes, and a Promise it returns keeps the dialog open and the button loading until it settles.
   * `{ size: 'md', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
   * @defaultValue true
   */
  close?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed in the close button.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  closeIcon?: IconProps['name']
  class?: any
  ui?: Dialog['slots']
}

export interface DialogEmits<P = unknown> {
  'update:open': [open: boolean]
  'openChange': [open: boolean, details: DialogOpenChangeDetails]
  'openChangeComplete': [open: boolean]
  'payloadChange': [payload: P, details: ChangeDetails<DialogPayloadChangeReason>]
  'dismissAttempt': [details: DialogDismissAttemptDetails]
}

export interface DialogSlotProps<P = unknown> {
  /** Closes the dialog. A string is reported as `returnValue` in `@open-change` and by the controller's `open()`. */
  close: (returnValue?: unknown) => void
  /** The state of the content: `open`, `modal`, `nested`, `nestedOpen`, `stack`, `payload`, `pending` and `presentation`. */
  state: DialogContentState<P>
}

export interface DialogSlots<P = unknown> {
  default?(props: { open: boolean }): VNode[]
  content?(props: DialogSlotProps<P>): VNode[]
  header?(props: DialogSlotProps<P>): VNode[]
  title?(props: Pick<DialogSlotProps<P>, 'state'>): VNode[]
  description?(props: Pick<DialogSlotProps<P>, 'state'>): VNode[]
  actions?(props: Pick<DialogSlotProps<P>, 'state'>): VNode[]
  close?(props: { ui: Dialog['ui'], state: DialogCloseState }): VNode[]
  body?(props: DialogSlotProps<P>): VNode[]
  footer?(props: DialogSlotProps<P>): VNode[]
}
</script>

<script setup lang="ts" generic="P = unknown">
import { computed } from 'vue'
import { dialog } from '@ui-sdk/core/dialog'
import { Dialog as DialogRoot, DialogTrigger, DialogBackdrop, DialogViewport, DialogContent, DialogTitle as Title, DialogDescription as Description, DialogClose, createDialogController } from '@ui-sdk/vue/dialog'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { ButtonGroupReset } from '../composables/useButtonGroup'
import { useLocale } from '../composables/useLocale'
import { closeAction, closeButtonProps } from '../utils/close'
import { usePartsAs } from '../utils/parts'
import { Slot, hasElement } from '../utils/primitive'
import { tv } from '../utils/tv'
import { useDialogParts } from '../parts/dialog'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<DialogProps<P>>(), {
  transition: true,
  close: true
})
const emits = defineEmits<DialogEmits<P>>()
const slots = defineSlots<DialogSlots<P>>()

const props = useComponentProps<DialogProps<P>>('dialog', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Dialog['AppConfig']
const overrides = useComponentOverrides((ui: Dialog['AppConfig']['ui']) => ui.dialog)

const rootProps = useForwardProps(props, ['open', 'defaultOpen', 'modal', 'dismissible', 'closeOnOutsidePress', 'presentation', 'persistentElements', 'container', 'debug'], emits)

// The content typed by the controller's payload, which its state hands to the slots
const DialogContentOf = DialogContent<P>

// With `scrollable`, the content goes in a viewport that scrolls over the page. Without, it renders on its own.
const hasViewport = () => !!props.scrollable && !props.fullscreen
const Passthrough: FunctionalComponent = (_, { slots }) => slots.default?.()

// The parts whose element `as` can change, ready-made for their own element
const { title: DialogTitle, description: DialogDescription } = usePartsAs(dialog, () => props.as, { title: ['h2', Title], description: ['p', Description] })

// The slots close the dialog through its controller, the caller's or our own
const ownController = createDialogController()
// eslint-disable-next-line vue/no-dupe-keys
const controller = computed(() => (props.controller ?? ownController) as DialogController<P, any>)

// A button's `@click` hands its event over, only a string is a return value
// eslint-disable-next-line vue/no-dupe-keys
function close(returnValue?: unknown) {
  controller.value.close({ reason: 'close-press', returnValue: typeof returnValue === 'string' ? returnValue : undefined })
}

// A part binds to the element its slot renders, a bare text gets the part's own button
// Functions and not computeds: slots aren't reactive in production, so they read them on each render
const hasTitle = () => !!(props.title || slots.title)
const hasDescription = () => !!(props.description || slots.description)
const hasClose = () => !!(props.close || slots.close)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  transition: props.transition,
  size: props.size,
  fullscreen: props.fullscreen,
  inline: props.content?.inline
}))

// The parts take the classes of their theme slot from here
useDialogParts(ui, () => props.ui, ['content', 'close'])

defineExpose({
  /** The controller of the dialog: `open({ payload })`, `close({ returnValue })`, `toggle()`, `isOpen()`, `getPayload()` and `focus()`. */
  controller
})
</script>

<template>
  <DialogRoot v-bind="rootProps" :controller="controller" :pending-announcement="props.pendingAnnouncement ?? t('dialog.pending')">
    <DialogTrigger v-if="!!slots.default" v-bind="props.trigger">
      <template #render="{ props: triggerProps, state }">
        <component :is="hasElement(slots.default({ open: state.open })) ? Slot : 'button'" v-bind="triggerProps" :class="props.class">
          <slot :open="state.open" />
        </component>
      </template>
    </DialogTrigger>

    <DialogBackdrop v-if="props.backdrop ?? (props.modal ?? true) === true" />

    <ButtonGroupReset>
      <component :is="hasViewport() ? DialogViewport : Passthrough" v-bind="hasViewport() ? { keepMounted: props.content?.keepMounted } : {}">
        <DialogContentOf v-slot="{ state }" v-bind="{ ...props.content, ...$attrs }" data-slot="dialog-content" :class="ui.content({ class: [!slots.default && props.class, props.ui?.content] })">
          <template v-if="!!slots.content">
            <DialogTitle v-if="hasTitle()" :content="true">
              <slot name="title" :state="state">
                {{ props.title }}
              </slot>
            </DialogTitle>

            <DialogDescription v-if="hasDescription()" :content="true">
              <slot name="description" :state="state">
                {{ props.description }}
              </slot>
            </DialogDescription>

            <slot name="content" :close="close" :state="state" />
          </template>

          <template v-else>
            <div v-if="!!slots.header || hasTitle() || hasDescription() || !!slots.actions || hasClose()" data-slot="dialog-header" :class="ui.header({ class: props.ui?.header, title: !!slots.header || hasTitle() || hasDescription() || !!slots.actions })">
              <slot name="header" :close="close" :state="state">
                <div v-if="hasTitle() || hasDescription()" data-slot="dialog-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
                  <DialogTitle v-if="hasTitle()">
                    <slot name="title" :state="state">
                      {{ props.title }}
                    </slot>
                  </DialogTitle>

                  <DialogDescription v-if="hasDescription()">
                    <slot name="description" :state="state">
                      {{ props.description }}
                    </slot>
                  </DialogDescription>
                </div>

                <div v-if="!!slots.actions || hasClose()" data-slot="dialog-actions" :class="ui.actions({ class: props.ui?.actions })">
                  <slot name="actions" :state="state" />

                  <DialogClose v-if="hasClose()" :action="closeAction(props.close)">
                    <template #render="{ props: closeProps, state: closeState }">
                      <component :is="!slots.close || hasElement(slots.close({ ui, state: closeState })) ? Slot : 'button'" v-bind="closeProps">
                        <slot name="close" :ui="ui" :state="closeState">
                          <UButton
                            :icon="props.closeIcon || appConfig.ui.icons.close"
                            color="neutral"
                            variant="ghost"
                            :loading="closeState.pending"
                            :aria-label="t('dialog.close')"
                            data-slot="dialog-close"
                            v-bind="closeButtonProps(props.close)"
                            :class="ui.close({ class: props.ui?.close })"
                          />
                        </slot>
                      </component>
                    </template>
                  </DialogClose>
                </div>
              </slot>
            </div>

            <div v-if="!!slots.body" data-slot="dialog-body" :class="ui.body({ class: props.ui?.body })">
              <slot name="body" :close="close" :state="state" />
            </div>

            <div v-if="!!slots.footer" data-slot="dialog-footer" :class="ui.footer({ class: props.ui?.footer })">
              <slot name="footer" :close="close" :state="state" />
            </div>
          </template>
        </DialogContentOf>
      </component>
    </ButtonGroupReset>
  </DialogRoot>
</template>
