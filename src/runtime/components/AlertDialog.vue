<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { DialogOpenChangeDetails, DialogDismissAttemptDetails, DialogContentState } from '@ui-sdk/vue/dialog'
import type { AlertDialogOptions, AlertDialogController, AlertDialogTriggerProps, AlertDialogContentProps, AlertDialogContentState, AlertDialogOpenChangeReason, AlertDialogPayloadChangeReason } from '@ui-sdk/vue/alert-dialog'
import theme from '../theme/alert-dialog'
import type { ButtonProps } from './Button.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'
import type { PartTag } from '../utils/parts'

type AlertDialog = ComponentConfig<typeof theme, AppConfig, 'alertDialog'>

export interface AlertDialogProps<P = unknown> extends Omit<AlertDialogOptions, 'controller' | 'onOpenChange' | 'onOpenChangeComplete' | 'onPayloadChange' | 'onDismissAttempt'> {
  /**
   * The element each part should render as, like `{ title: 'h3' }`.
   * @defaultValue { title: 'h2', description: 'p' }
   */
  as?: { title?: PartTag, description?: PartTag }
  title?: string
  description?: string
  /** Opens, closes and inspects the alert dialog from anywhere, and gives it a typed `payload`. Create one with `createAlertDialogController()`, or take `controller` from `createConfirm()`. */
  controller?: AlertDialogController<P, any>
  /** The trigger of the alert dialog: its keyboard `shortcut`, the `payload` it opens the alert dialog with, `disabled` and `focusableWhenDisabled`. */
  trigger?: Omit<AlertDialogTriggerProps, 'controller'>
  /** The content of the alert dialog: where focus goes when it opens and closes, `keepMounted`, `inline` and its own `container`. */
  content?: AlertDialogContentProps
  /**
   * Render a backdrop behind the alert dialog.
   * @defaultValue true
   */
  backdrop?: boolean
  /**
   * Animate the alert dialog when opening or closing.
   * @defaultValue true
   */
  transition?: boolean
  /**
   * How wide the alert dialog grows.
   * @defaultValue 'md'
   */
  size?: AlertDialog['variants']['size']
  /**
   * Display a button that closes the alert dialog without agreeing. It comes first, so it has the focus when the alert dialog opens.
   * A Promise returned by its `onClick` keeps the alert dialog open until it settles.
   * `{ color: 'neutral', variant: 'outline' }`{lang="ts-type"}
   * @defaultValue true
   */
  cancel?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * Display the button that agrees. It closes the alert dialog with `returnValue` `'confirm'`.
   * A Promise returned by its `onClick` keeps the alert dialog open until it settles, and shows it loading.
   * `{ color: 'primary' }`{lang="ts-type"}
   * @defaultValue true
   */
  confirm?: boolean | Omit<ButtonProps, LinkPropsKeys>
  class?: any
  ui?: AlertDialog['slots']
}

export interface AlertDialogEmits<P = unknown> {
  'update:open': [open: boolean]
  'openChange': [open: boolean, details: DialogOpenChangeDetails<AlertDialogOpenChangeReason>]
  'openChangeComplete': [open: boolean]
  'payloadChange': [payload: P, details: ChangeDetails<AlertDialogPayloadChangeReason>]
  'dismissAttempt': [details: DialogDismissAttemptDetails]
}

export interface AlertDialogSlotProps<P = unknown> {
  /** Closes the alert dialog. A string is reported as `returnValue` in `@open-change` and by the controller's `open()`, and `'confirm'` agrees. */
  close: (returnValue?: unknown) => void
  /** The state of the content: `open`, `modal`, `nested`, `nestedOpen`, `stack`, `payload`, `pending` and `presentation`. */
  state: AlertDialogContentState<P>
}

export interface AlertDialogSlots<P = unknown> {
  default?(props: { open: boolean }): VNode[]
  content?(props: AlertDialogSlotProps<P>): VNode[]
  header?(props: AlertDialogSlotProps<P>): VNode[]
  title?(props: Pick<AlertDialogSlotProps<P>, 'state'>): VNode[]
  description?(props: Pick<AlertDialogSlotProps<P>, 'state'>): VNode[]
  actions?(props: Pick<AlertDialogSlotProps<P>, 'state'>): VNode[]
  body?(props: AlertDialogSlotProps<P>): VNode[]
  footer?(props: AlertDialogSlotProps<P>): VNode[]
  cancel?(props: { ui: AlertDialog['ui'] }): VNode[]
  confirm?(props: { ui: AlertDialog['ui'] }): VNode[]
}
</script>

<script setup lang="ts" generic="P = unknown">
import { Comment, Fragment, Text, computed } from 'vue'
import { alertDialog } from '@ui-sdk/core/alert-dialog'
import { AlertDialog as AlertDialogRoot, AlertDialogTrigger, AlertDialogBackdrop, AlertDialogContent, AlertDialogTitle as Title, AlertDialogDescription as Description, AlertDialogClose, createAlertDialogController } from '@ui-sdk/vue/alert-dialog'
import { useComponentProps, useComponentOverrides } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { FieldGroupReset } from '../composables/useFieldGroup'
import { useLocale } from '../composables/useLocale'
import { usePartsAs } from '../utils/parts'
import { Slot } from '../utils/primitive'
import { tv } from '../utils/tv'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<AlertDialogProps<P>>(), {
  backdrop: true,
  transition: true,
  cancel: true,
  confirm: true
})
const emits = defineEmits<AlertDialogEmits<P>>()
const slots = defineSlots<AlertDialogSlots<P>>()

const props = useComponentProps<AlertDialogProps<P>>('alertDialog', _props, theme)

const { t } = useLocale()
const overrides = useComponentOverrides((ui: AlertDialog['AppConfig']['ui']) => ui.alertDialog)

const rootProps = useForwardProps(props, ['open', 'defaultOpen', 'dismissible', 'persistentElements', 'container', 'debug'], emits)

// The content typed by the controller's payload, which its state hands to the slots
const AlertDialogContentOf = AlertDialogContent<P>

// The parts whose element `as` can change, ready-made for their own element
const { title: AlertDialogTitle, description: AlertDialogDescription } = usePartsAs(alertDialog, () => props.as, { title: ['h2', Title], description: ['p', Description] })

// The slots close the alert dialog through its controller, the caller's or our own
// eslint-disable-next-line vue/no-dupe-keys
const controller = (props.controller ?? createAlertDialogController()) as AlertDialogController<P, any>

// A button's `@click` hands its event over, only a string is a return value
function close(returnValue?: unknown) {
  controller.close({ reason: 'close-press', returnValue: typeof returnValue === 'string' ? returnValue : undefined })
}

// A button's `onClick` runs as the Close part's `action`, so a returned Promise keeps the alert dialog open and pending.
// Without one, the part closes on its own with the reason `close-press`.
function actionOf(button: boolean | Omit<ButtonProps, LinkPropsKeys> | undefined) {
  const onClick = typeof button === 'object' ? button.onClick : undefined
  if (!onClick) {
    return undefined
  }
  const handlers = Array.isArray(onClick) ? onClick : [onClick]
  return (event: Event | undefined) => Promise.all(handlers.map(handler => handler(event as MouseEvent, { source: 'programmatic' })))
}

function buttonProps(button: boolean | Omit<ButtonProps, LinkPropsKeys> | undefined) {
  if (typeof button !== 'object') {
    return {}
  }
  const { onClick: _onClick, ...rest } = button
  return rest
}

// Cancel renders first: the alert dialog opens on its first Close part, the least destructive answer.
// UI SDK types the state of `AlertDialogContent` as a Dialog's, where `presentation` can be `'sheet'`. An alert dialog's is always `'dialog'`.
function alertState(state: DialogContentState<P>) {
  return state as AlertDialogContentState<P>
}

// A part binds to the element its slot renders, a bare text gets the part's own button
function hasElement(nodes: VNode[] | undefined): boolean {
  return (nodes ?? []).some(node => node.type === Fragment ? hasElement(node.children as VNode[]) : node.type !== Comment && node.type !== Text)
}

// Functions and not computeds: slots aren't reactive in production, so they read them on each render
const hasTitle = () => !!(props.title || slots.title)
const hasDescription = () => !!(props.description || slots.description)
const hasCancel = () => !!(props.cancel || slots.cancel)
const hasConfirm = () => !!(props.confirm || slots.confirm)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  transition: props.transition,
  size: props.size,
  inline: props.content?.inline
}))

defineExpose({
  /** The controller of the alert dialog: `open({ payload })`, `close({ returnValue })`, `toggle()`, `isOpen()`, `getPayload()` and `focus()`. */
  controller
})
</script>

<template>
  <AlertDialogRoot v-bind="rootProps" :controller="controller" :pending-announcement="props.pendingAnnouncement ?? t('alertDialog.pending')">
    <AlertDialogTrigger v-if="!!slots.default" v-bind="props.trigger">
      <template #render="{ props: triggerProps, state }">
        <component :is="hasElement(slots.default({ open: state.open })) ? Slot : 'button'" v-bind="triggerProps" :class="props.class">
          <slot :open="state.open" />
        </component>
      </template>
    </AlertDialogTrigger>

    <AlertDialogBackdrop v-if="props.backdrop" :class="ui.backdrop({ class: props.ui?.backdrop })" />

    <FieldGroupReset>
      <AlertDialogContentOf v-slot="{ state }" v-bind="{ ...props.content, ...$attrs }" data-slot="alert-dialog-content" :class="ui.content({ class: [!slots.default && props.class, props.ui?.content] })">
        <template v-if="!!slots.content">
          <AlertDialogTitle v-if="hasTitle()" :class="ui.title({ class: props.ui?.title, content: true })" data-slot="alert-dialog-title">
            <slot name="title" :state="alertState(state)">
              {{ props.title }}
            </slot>
          </AlertDialogTitle>

          <AlertDialogDescription v-if="hasDescription()" :class="ui.description({ class: props.ui?.description, content: true })" data-slot="alert-dialog-description">
            <slot name="description" :state="alertState(state)">
              {{ props.description }}
            </slot>
          </AlertDialogDescription>

          <slot name="content" :close="close" :state="alertState(state)" />
        </template>

        <template v-else>
          <div v-if="!!slots.header || hasTitle() || hasDescription() || !!slots.actions" data-slot="alert-dialog-header" :class="ui.header({ class: props.ui?.header })">
            <slot name="header" :close="close" :state="alertState(state)">
              <div v-if="hasTitle() || hasDescription()" data-slot="alert-dialog-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
                <AlertDialogTitle v-if="hasTitle()" :class="ui.title({ class: props.ui?.title })" data-slot="alert-dialog-title">
                  <slot name="title" :state="alertState(state)">
                    {{ props.title }}
                  </slot>
                </AlertDialogTitle>

                <AlertDialogDescription v-if="hasDescription()" :class="ui.description({ class: props.ui?.description })" data-slot="alert-dialog-description">
                  <slot name="description" :state="alertState(state)">
                    {{ props.description }}
                  </slot>
                </AlertDialogDescription>
              </div>

              <div v-if="!!slots.actions" data-slot="alert-dialog-actions" :class="ui.actions({ class: props.ui?.actions })">
                <slot name="actions" :state="alertState(state)" />
              </div>
            </slot>
          </div>

          <div v-if="!!slots.body" data-slot="alert-dialog-body" :class="ui.body({ class: props.ui?.body })">
            <slot name="body" :close="close" :state="alertState(state)" />
          </div>

          <div v-if="!!slots.footer || hasCancel() || hasConfirm()" data-slot="alert-dialog-footer" :class="ui.footer({ class: props.ui?.footer })">
            <slot name="footer" :close="close" :state="alertState(state)">
              <AlertDialogClose v-if="hasCancel()" :action="actionOf(props.cancel)">
                <template #render="{ props: cancelProps, state: cancelState }">
                  <component :is="!slots.cancel || hasElement(slots.cancel({ ui })) ? Slot : 'button'" v-bind="cancelProps">
                    <slot name="cancel" :ui="ui">
                      <UButton
                        :label="t('alertDialog.cancel')"
                        color="neutral"
                        variant="outline"
                        :loading="cancelState.pending"
                        data-slot="alert-dialog-cancel"
                        v-bind="buttonProps(props.cancel)"
                        :class="ui.cancel({ class: props.ui?.cancel })"
                      />
                    </slot>
                  </component>
                </template>
              </AlertDialogClose>

              <AlertDialogClose v-if="hasConfirm()" value="confirm" :action="actionOf(props.confirm)">
                <template #render="{ props: confirmProps, state: confirmState }">
                  <component :is="!slots.confirm || hasElement(slots.confirm({ ui })) ? Slot : 'button'" v-bind="confirmProps">
                    <slot name="confirm" :ui="ui">
                      <UButton
                        :label="t('alertDialog.confirm')"
                        :loading="confirmState.pending"
                        data-slot="alert-dialog-confirm"
                        v-bind="buttonProps(props.confirm)"
                        :class="ui.confirm({ class: props.ui?.confirm })"
                      />
                    </slot>
                  </component>
                </template>
              </AlertDialogClose>
            </slot>
          </div>
        </template>
      </AlertDialogContentOf>
    </FieldGroupReset>
  </AlertDialogRoot>
</template>
