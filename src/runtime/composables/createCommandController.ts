/**
 * Reads and drives a `UCommand` from outside it: the highlight, the search, the pages, and running a command.
 * Pass it as the `controller` prop. Re-exported from UI SDK, so an app doesn't need `@ui-sdk/vue` as a dependency of its own.
 */
export { createCommandController } from '@ui-sdk/vue/command'
export type { CommandController } from '@ui-sdk/vue/command'
