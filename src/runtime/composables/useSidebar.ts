import type { InjectionKey, ComputedRef } from 'vue'
import { inject } from 'vue'

export interface SidebarContext {
  /** `expanded` or `collapsed`. */
  state: ComputedRef<'expanded' | 'collapsed'>
  /** Whether the sidebar shows only its icons: collapsed with `collapsible="icon"`, on desktop. */
  iconOnly: ComputedRef<boolean>
  /** Expands or collapses the sidebar, or opens and closes its menu on mobile. */
  setOpen: (open: boolean) => void
}

export const sidebarInjectionKey: InjectionKey<SidebarContext> = Symbol('nuxt-ui.sidebar')

/**
 * Reads the state of a wrapping `<USidebar>`, like shadcn/ui's `useSidebar()`.
 * Returns `undefined` outside a sidebar.
 */
export function useSidebar(): SidebarContext | undefined {
  return inject(sidebarInjectionKey, undefined)
}
