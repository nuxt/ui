// UI SDK's controller for an AlertDialog: opens, closes and inspects one from anywhere through its `controller` prop
export { createAlertDialogController } from '@ui-sdk/vue/alert-dialog'
export type { AlertDialogController } from '@ui-sdk/vue/alert-dialog'

// Asks a question and resolves `true` when the alert dialog given `confirm.controller` closes on its confirm button
export { createConfirm } from '@ui-sdk/vue/alert-dialog'
