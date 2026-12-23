import type { InjectionKey, ComputedRef } from 'vue'
import { computed, defineComponent, inject, provide } from 'vue'
import type { ButtonGroupProps } from '../components/ButtonGroup.vue'
import type { GetObjectField } from '../types/utils'

export const buttonGroupInjectionKey: InjectionKey<ComputedRef<{
  size: ButtonGroupProps['size']
  orientation: ButtonGroupProps['orientation']
}>> = Symbol('nuxt-ui.button-group')

type Props<T> = {
  size?: GetObjectField<T, 'size'>
}

/**
 * Reads `size` / `orientation` from a wrapping `<UButtonGroup>` (or `<UButtonGroup>`, etc.).
 *
 * **Always pass the raw `_props`, never the `useComponentProps` proxy** — the
 * fallback `props?.size ?? buttonGroup?.value.size` must keep the closer context
 * winning over `<UTheme :props>`. To still apply theme defaults on bare inputs,
 * fall back to the proxy at the `tv()` call site: `size: groupSize.value ?? props.size`.
 */
export function useButtonGroup<T>(props: Props<T>) {
  const buttonGroup = inject(buttonGroupInjectionKey, undefined)
  return {
    orientation: computed(() => buttonGroup?.value.orientation),
    size: computed(() => props?.size ?? buttonGroup?.value.size)
  }
}

export const ButtonGroupReset = defineComponent({
  name: 'ButtonGroupReset',
  setup(_, { slots }) {
    provide(buttonGroupInjectionKey, computed(() => ({
      size: undefined,
      orientation: undefined
    })))
    return () => slots.default?.()
  }
})
