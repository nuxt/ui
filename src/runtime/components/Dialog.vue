<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { ChangeDetails } from '@ui-sdk/core'
import type { DialogOptions, DialogContentProps, DialogOpenChangeDetails, DialogPayloadChangeReason, DialogDismissAttemptDetails } from '@ui-sdk/vue/dialog'
import theme from '../theme/dialog'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type Dialog = ComponentConfig<typeof theme, AppConfig, 'dialog'>

export interface DialogProps extends Omit<DialogOptions, 'onOpenChange' | 'onOpenChangeComplete' | 'onPayloadChange' | 'onDismissAttempt'> {
  title?: string
  description?: string
  /** The content of the dialog: where focus goes when it opens and closes, `keepMounted`, `inline` and its own `container`. */
  content?: DialogContentProps
  /**
   * Render a backdrop behind the dialog. Only a `modal` dialog has one.
   * @defaultValue true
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
   * How wide the dialog grows.
   * @defaultValue 'md'
   */
  size?: Dialog['variants']['size']
  /**
   * Display a close button to dismiss the dialog.
   * `{ size: 'xs', color: 'neutral', variant: 'ghost' }`{lang="ts-type"}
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

export interface DialogEmits {
  'update:open': [open: boolean]
  'openChange': [open: boolean, details: DialogOpenChangeDetails]
  'openChangeComplete': [open: boolean]
  'payloadChange': [payload: unknown, details: ChangeDetails<DialogPayloadChangeReason>]
  'dismissAttempt': [details: DialogDismissAttemptDetails]
}

export interface DialogSlots {
  default?(props: { open: boolean }): VNode[]
  content?(props: { close: () => void }): VNode[]
  header?(props: { close: () => void }): VNode[]
  title?(props?: {}): VNode[]
  description?(props?: {}): VNode[]
  actions?(props?: {}): VNode[]
  close?(props: { ui: Dialog['ui'] }): VNode[]
  body?(props: { close: () => void }): VNode[]
  footer?(props: { close: () => void }): VNode[]
}
</script>

<script setup lang="ts">
import { Comment, Fragment, Text, computed } from 'vue'
import { Dialog as DialogRoot, DialogTrigger, DialogBackdrop, DialogContent, DialogTitle, DialogDescription, DialogClose, createDialogController } from '@ui-sdk/vue/dialog'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useForwardProps } from '../composables/useForwardProps'
import { FieldGroupReset } from '../composables/useFieldGroup'
import { useLocale } from '../composables/useLocale'
import { Slot } from '../utils/primitive'
import { tv } from '../utils/tv'
import UButton from './Button.vue'

defineOptions({ inheritAttrs: false })

// Booleans default to `undefined`: a `false` is a choice for UI SDK, like a controlled closed dialog
const _props = withDefaults(defineProps<DialogProps>(), {
  open: undefined,
  defaultOpen: undefined,
  modal: undefined,
  dismissible: undefined,
  closeOnOutsidePress: undefined,
  debug: undefined,
  backdrop: true,
  transition: true,
  close: true
})
const emits = defineEmits<DialogEmits>()
const slots = defineSlots<DialogSlots>()

const props = useComponentProps('dialog', _props, theme)

const { t } = useLocale()
const appConfig = useThemeConfig() as Dialog['AppConfig']
const overrides = useComponentOverrides((ui: Dialog['AppConfig']['ui']) => ui.dialog)

const rootProps = useForwardProps(props, ['open', 'defaultOpen', 'modal', 'dismissible', 'closeOnOutsidePress', 'presentation', 'persistentElements', 'container', 'debug'], emits)

// The slots close the dialog through its controller, the caller's or our own
const controller = props.controller ?? createDialogController()

// eslint-disable-next-line vue/no-dupe-keys
function close() {
  controller.close()
}

// A part binds to the element its slot renders, a bare text gets the part's own button
function hasElement(nodes: VNode[] | undefined): boolean {
  return (nodes ?? []).some(node => node.type === Fragment ? hasElement(node.children as VNode[]) : node.type !== Comment && node.type !== Text)
}

// Functions and not computeds: slots aren't reactive in production, so they read them on each render
const hasTitle = () => !!(props.title || slots.title)
const hasDescription = () => !!(props.description || slots.description)
const hasClose = () => !!(props.close || slots.close)

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  transition: props.transition,
  size: props.size,
  fullscreen: props.fullscreen
}))
</script>

<template>
  <DialogRoot v-bind="rootProps" :controller="controller" :pending-announcement="props.pendingAnnouncement ?? t('dialog.pending')">
    <DialogTrigger v-if="!!slots.default">
      <template #render="{ props: triggerProps, state }">
        <component :is="hasElement(slots.default({ open: state.open })) ? Slot : 'button'" v-bind="triggerProps" :class="props.class">
          <slot :open="state.open" />
        </component>
      </template>
    </DialogTrigger>

    <!-- Only a modal dialog dims the page: with `trap-focus` or `false` the page stays clickable -->
    <DialogBackdrop v-if="props.backdrop && (props.modal ?? true) === true" :class="ui.backdrop({ class: props.ui?.backdrop })" />

    <FieldGroupReset>
      <DialogContent v-bind="{ ...props.content, ...$attrs }" :class="ui.content({ class: [!slots.default && props.class, props.ui?.content] })">
        <template v-if="!!slots.content">
          <DialogTitle v-if="hasTitle()" :class="ui.title({ class: props.ui?.title, content: true })">
            <slot name="title">
              {{ props.title }}
            </slot>
          </DialogTitle>

          <DialogDescription v-if="hasDescription()" :class="ui.description({ class: props.ui?.description, content: true })">
            <slot name="description">
              {{ props.description }}
            </slot>
          </DialogDescription>

          <slot name="content" :close="close" />
        </template>

        <template v-else>
          <div v-if="!!slots.header || hasTitle() || hasDescription() || !!slots.actions || hasClose()" data-slot="dialog-header" :class="ui.header({ class: props.ui?.header, title: !!slots.header || hasTitle() || hasDescription() || !!slots.actions })">
            <slot name="header" :close="close">
              <div v-if="hasTitle() || hasDescription()" data-slot="dialog-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
                <DialogTitle v-if="hasTitle()" :class="ui.title({ class: props.ui?.title })">
                  <slot name="title">
                    {{ props.title }}
                  </slot>
                </DialogTitle>

                <DialogDescription v-if="hasDescription()" :class="ui.description({ class: props.ui?.description })">
                  <slot name="description">
                    {{ props.description }}
                  </slot>
                </DialogDescription>
              </div>

              <div v-if="!!slots.actions || hasClose()" data-slot="dialog-actions" :class="ui.actions({ class: props.ui?.actions })">
                <slot name="actions" />

                <DialogClose v-if="hasClose()">
                  <template #render="{ props: closeProps }">
                    <component :is="!slots.close || hasElement(slots.close({ ui })) ? Slot : 'button'" v-bind="closeProps">
                      <slot name="close" :ui="ui">
                        <UButton
                          :icon="props.closeIcon || appConfig.ui.icons.close"
                          color="neutral"
                          variant="ghost"
                          size="xs"
                          :aria-label="t('dialog.close')"
                          data-slot="dialog-close"
                          v-bind="typeof props.close === 'object' ? props.close : {}"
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
            <slot name="body" :close="close" />
          </div>

          <div v-if="!!slots.footer" data-slot="dialog-footer" :class="ui.footer({ class: props.ui?.footer })">
            <slot name="footer" :close="close" />
          </div>
        </template>
      </DialogContent>
    </FieldGroupReset>
  </DialogRoot>
</template>
