import { computed, defineComponent, h, onBeforeUnmount, shallowRef, watch } from 'vue'
import type { CSSProperties, Directive, PropType, SlotsType, VNode } from 'vue'
import { createVirtualizer } from '@ui-sdk/core'
import type { Virtualizer, VirtualItem } from '@ui-sdk/core'

export interface VirtualizerConfig {
  /** Size of a row along the list, in pixels, from its index. With `measure`, only a guess until the row renders. */
  estimate?: (index: number) => number
  /** Without `estimate`: the size every row takes, from the rows the list renders, like the taller one when a row has a description. */
  size?: (rows: readonly any[]) => number
  /** Number of rows rendered past each edge. */
  overscan: number
  /** Whether the list scrolls sideways. */
  horizontal?: boolean
  /** Height of a row of a list that scrolls sideways, in pixels. */
  height?: number
  /** Measure each row as it renders, for rows of different sizes. */
  measure?: boolean
  /** A row rendered wherever the list is scrolled, like the one with focus. */
  keep?: number
}

/**
 * Renders only the rows of a list that are in view, through UI SDK's `createVirtualizer`.
 * Render `<VirtualRows :rows>` inside the scroller: its default slot renders each row in view, with the style that places it.
 * @internal
 */
export function useVirtualizer(config: () => VirtualizerConfig | undefined, scroller: () => HTMLElement | null | undefined) {
  const current = shallowRef<Virtualizer>()

  const VirtualRows = defineComponent({
    name: 'VirtualRows',
    props: {
      rows: { type: Array as PropType<readonly unknown[]>, required: true }
    },
    slots: Object as SlotsType<{ default: { item: any, row: VirtualItem, style: CSSProperties } }>,
    setup(props, { slots }) {
      let padding = 0
      // Read from the rows handed in, not the items of the component: an empty query or a page renders other rows
      const shared = computed(() => {
        const value = config()
        return value?.estimate ? undefined : value?.size?.(props.rows)
      })
      const virtual = createVirtualizer({
        count: () => props.rows.length,
        estimate: index => config()?.estimate?.(index) ?? shared.value ?? 0,
        get overscan() {
          return config()?.overscan
        },
        get horizontal() {
          return config()?.horizontal
        },
        // The scroller's padding sits before the first row
        get scrollMargin() {
          return padding
        },
        keep: () => {
          const keep = config()?.keep ?? -1
          return keep >= 0 ? [keep] : []
        }
      })
      const items = shallowRef(virtual.items())
      const size = shallowRef(virtual.size())
      const sync = () => {
        items.value = virtual.items()
        size.value = virtual.size()
      }
      const unsubscribe = virtual.subscribe(sync)
      current.value = virtual

      watch(scroller, (el, _, onCleanup) => {
        if (!el) {
          return
        }
        const style = getComputedStyle(el)
        padding = Number.parseFloat((config()?.horizontal ? style.paddingInlineStart : style.paddingTop) || '0')
        onCleanup(virtual.connect(el))
      }, { immediate: true, flush: 'post' })

      // New rows, a new estimate or a new kept row lay the list out again
      watch(() => {
        const value = config()
        // Rows of one size only move when their count changes: templates hand a new array on each render
        return [value?.measure ? props.rows : props.rows.length, value?.estimate, shared.value, value?.overscan, value?.horizontal, value?.keep]
      }, () => {
        virtual.refresh()
        sync()
      })

      onBeforeUnmount(() => {
        unsubscribe()
        if (current.value === virtual) {
          current.value = undefined
        }
      })

      return () => {
        const { horizontal, height, measure } = config() ?? {}
        const children: VNode[] = []
        for (const row of items.value) {
          const style: CSSProperties = horizontal
            ? { position: 'absolute', insetBlock: 0, insetInlineStart: `${row.start}px`, ...(measure ? {} : { width: `${row.size}px` }) }
            : { position: 'absolute', insetInline: 0, top: `${row.start}px`, height: `${row.size}px` }
          children.push(...(slots.default?.({ item: props.rows[row.index], row, style }) ?? []))
        }
        return h('div', {
          style: horizontal
            ? { position: 'relative', flexShrink: 0, width: `${size.value}px`, height: `${height ?? 0}px` }
            : { position: 'relative', flexShrink: 0, height: `${size.value}px` }
        }, children)
      }
    }
  })

  /** Measures the row it's on, with `measure`: `v-measure="row.index"`. */
  const vMeasure = createMeasureDirective(() => config()?.measure ? current.value : undefined)

  /** Scrolls the list so the row shows. */
  function scrollToIndex(index: number) {
    if (index >= 0) {
      current.value?.scrollToIndex(index)
    }
  }

  return { VirtualRows, scrollToIndex, vMeasure }
}

/**
 * A directive that measures the row it's on with a virtualizer: `v-measure="index"`.
 * It follows the row to a new index, like after sorting, and stops when the row unmounts.
 * @internal
 */
export function createMeasureDirective(virtualizer: () => Virtualizer | undefined): Directive<Element, number | undefined> {
  const stops = new WeakMap<Element, { index: number, stop: () => void }>()

  function measure(el: Element, index: number | undefined) {
    const previous = stops.get(el)
    if (previous?.index === index) {
      return
    }
    previous?.stop()
    stops.delete(el)
    const virtual = virtualizer()
    if (virtual && index !== undefined) {
      stops.set(el, { index, stop: virtual.measure(index, el as HTMLElement) })
    }
  }

  return {
    mounted: (el, { value }) => measure(el, value),
    updated: (el, { value }) => measure(el, value),
    unmounted: (el) => {
      stops.get(el)?.stop()
      stops.delete(el)
    }
  }
}
