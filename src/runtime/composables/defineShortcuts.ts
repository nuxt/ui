import { toValue, watchEffect, onScopeDispose, getCurrentScope } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { shortcuts } from '@ui-sdk/vue/shortcuts'
import type { ShortcutHandler, UseShortcutOptions } from '@ui-sdk/vue/shortcuts'

// UI SDK's registry and hint helpers, re-exported so an app never needs `@ui-sdk/vue` as a dependency of its own:
// `shortcuts.setScope()` turns a `scope` on, `shortcuts.list()` feeds a help screen, the rest show the keys
export { ariaKeyshortcuts, formatShortcut, shortcuts, useShortcutHint } from '@ui-sdk/vue/shortcuts'
export type { ShortcutInfo, Shortcuts } from '@ui-sdk/vue/shortcuts'

export interface ShortcutConfig extends UseShortcutOptions {
  handler: ShortcutHandler
}

export interface ShortcutsConfig {
  [keys: string]: ShortcutConfig | ShortcutHandler | false | null | undefined
}

/**
 * Registers keyboard shortcuts in UI SDK's shared registry, like `{ 'mod+k': open }`, for the life of
 * the component. Returns a function that unregisters them.
 */
export function defineShortcuts(config: MaybeRefOrGetter<ShortcutsConfig>) {
  let offs: (() => void)[] = []

  const unregister = () => {
    offs.forEach(off => off())
    offs = []
  }

  const stopWatch = watchEffect(() => {
    unregister()
    if (typeof document === 'undefined') {
      return
    }

    for (const [keys, entry] of Object.entries(toValue(config))) {
      if (!entry) {
        continue
      }

      const { handler, layer, ...options } = typeof entry === 'function' ? { handler: entry } : entry
      offs.push(shortcuts.register(keys, handler, {
        ...options,
        layer: layer === undefined ? undefined : () => toValue(layer)
      }))
    }
  })

  if (getCurrentScope()) {
    onScopeDispose(unregister)
  }

  return () => {
    stopWatch()
    unregister()
  }
}
