/**
 * Opens, closes and inspects a `UMenu` from outside it, and connects triggers outside the menu.
 * Pass it as the `controller` prop. `Payload` is the type of the data `open({ payload })` hands to the menu.
 * Re-exported from UI SDK, so an app doesn't need `@ui-sdk/vue` as a dependency of its own.
 */
export { createMenuController } from '@ui-sdk/vue/menu'
export type { MenuController } from '@ui-sdk/vue/menu'
