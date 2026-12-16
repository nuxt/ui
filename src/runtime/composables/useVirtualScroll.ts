import { ref } from 'vue'
import { useResizeObserver } from '@vueuse/core'

/**
 * The scroll position and the height of a virtualized list, to window its rows.
 * The list is measured once it renders and each time it resizes, not only when it scrolls.
 * @internal
 */
export function useVirtualScroll(target: () => HTMLElement | null | undefined) {
  const scroll = ref({ top: 0, height: 0 })

  function measure(el: HTMLElement) {
    scroll.value = { top: el.scrollTop, height: el.clientHeight }
  }

  useResizeObserver(target, () => {
    const el = target()
    if (el) {
      measure(el)
    }
  })

  return {
    scroll,
    onScroll: (event: Event) => measure(event.currentTarget as HTMLElement)
  }
}
