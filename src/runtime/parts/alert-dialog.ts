import type { Component, PropType } from 'vue'
import { defineComponent, h } from 'vue'
import type { AlertDialogCloseProps } from '@ui-sdk/vue/alert-dialog'
import { alertDialog } from '@ui-sdk/core/alert-dialog'
import { AlertDialog as Root, AlertDialogTrigger as Trigger, AlertDialogBackdrop as Backdrop, AlertDialogContent as Content, AlertDialogTitle as Title, AlertDialogDescription as Description, AlertDialogClose as Close, AlertDialogShortcut as Shortcut } from '@ui-sdk/vue/alert-dialog'
import theme from '../theme/alert-dialog'
import UButton from '../components/Button.vue'
import { useLocale } from '../composables/useLocale'
import { styledParts } from '../utils/parts'
import type { ButtonDefaults, StyledParts } from '../utils/parts'

// The Close part that agrees: its `value` is `'confirm'` unless it's given another
const ConfirmClose = defineComponent({
  name: 'AlertDialogConfirmClose',
  inheritAttrs: false,
  props: { value: String, action: Function as PropType<AlertDialogCloseProps['action']>, onAction: Function as PropType<AlertDialogCloseProps['action']> },
  setup(props, { attrs, slots }) {
    return () => h(Close as Component, { ...attrs, ...props, value: props.value ?? 'confirm' }, slots)
  }
}) as unknown as typeof Close

// The answers: a label from the locale unless they have content, and loading while their action runs
const cancelDefaults: ButtonDefaults = (slots, attrs) => {
  const { t } = useLocale()

  return state => ({ color: 'neutral', variant: 'outline', loading: state.pending, ...(slots.default || attrs.label ? {} : { label: t('alertDialog.cancel') }) })
}

const confirmDefaults: ButtonDefaults = (slots, attrs) => {
  const { t } = useLocale()

  return state => ({ loading: state.pending, ...(slots.default || attrs.label ? {} : { label: t('alertDialog.confirm') }) })
}

type Parts = StyledParts<typeof theme, 'alertDialog', {
  root: typeof Root
  trigger: typeof Trigger
  backdrop: typeof Backdrop
  content: typeof Content
  title: typeof Title
  description: typeof Description
  cancel: [typeof Close, 'cancel']
  confirm: [typeof ConfirmClose, 'confirm']
  shortcut: typeof Shortcut
}, {
  header: 'div'
  wrapper: 'div'
  actions: 'div'
  body: 'div'
  footer: 'div'
}, 'title' | 'description', {
  trigger: typeof UButton
  cancel: typeof UButton
  confirm: typeof UButton
}>

const parts: Parts = styledParts('alertDialog', theme, {
  root: Root,
  trigger: Trigger,
  backdrop: Backdrop,
  content: Content,
  title: Title,
  description: Description,
  cancel: [Close, 'cancel'],
  confirm: [ConfirmClose, 'confirm'],
  shortcut: Shortcut
}, {
  header: 'div',
  wrapper: 'div',
  actions: 'div',
  body: 'div',
  footer: 'div'
}, {
  as: { primitive: alertDialog, parts: ['title', 'description'] },
  buttons: {
    trigger: [UButton],
    cancel: [UButton, cancelDefaults],
    confirm: [UButton, confirmDefaults]
  },
  primitives: [alertDialog]
})

/**
 * The parts of AlertDialog with the classes of its theme, to arrange its DOM yourself.
 * `AlertDialog` renders no element: it takes the variants (`size`, `transition`, `inline`) and `ui`.
 * Each part is UI SDK's, with the same props, slots and events. `AlertDialogTitle` and `AlertDialogDescription` take `as`.
 * `AlertDialogCancel` and `AlertDialogConfirm` are UI SDK's Close part as a Button, and take its props: put Cancel first,
 * it has the focus when the alert dialog opens. `AlertDialogConfirm` closes it with `value` `'confirm'`.
 * With a `#render` slot they are bound to what you render.
 */
export const AlertDialog: Parts['root'] = parts.root
export const AlertDialogTrigger: Parts['trigger'] = parts.trigger
export const AlertDialogBackdrop: Parts['backdrop'] = parts.backdrop
export const AlertDialogContent: Parts['content'] = parts.content
export const AlertDialogTitle: Parts['title'] = parts.title
export const AlertDialogDescription: Parts['description'] = parts.description
export const AlertDialogCancel: Parts['cancel'] = parts.cancel
export const AlertDialogConfirm: Parts['confirm'] = parts.confirm
export const AlertDialogHeader: Parts['header'] = parts.header
export const AlertDialogWrapper: Parts['wrapper'] = parts.wrapper
export const AlertDialogActions: Parts['actions'] = parts.actions
export const AlertDialogBody: Parts['body'] = parts.body
export const AlertDialogFooter: Parts['footer'] = parts.footer
export const AlertDialogShortcut: Parts['shortcut'] = parts.shortcut

/** Gives the parts below the calling component the classes of the AlertDialog theme, for a component of your own around them. */
export const useAlertDialogParts: Parts['use'] = parts.use

/** UI SDK's parts as they are, without a class, for full control. */
export const unstyled: {
  Root: typeof Root
  Trigger: typeof Trigger
  Backdrop: typeof Backdrop
  Content: typeof Content
  Title: typeof Title
  Description: typeof Description
  Close: typeof Close
  Shortcut: typeof Shortcut
} = { Root, Trigger, Backdrop, Content, Title, Description, Close, Shortcut }
