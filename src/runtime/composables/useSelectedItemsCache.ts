import { computed, shallowRef, watch } from 'vue'
import type { Ref } from 'vue'
import { findItem, get } from '../utils'

interface SelectionProps {
  modelValue?: unknown
  defaultValue?: unknown
  multiple?: boolean
  valueKey?: unknown
  labelKey?: unknown
  by?: string | ((a: any, b: any) => boolean)
}

/**
 * Remembers the selected items, so their label can still be displayed when a custom search removes them from `items`.
 *
 * Use `lookupItems` to find a label or the `item` slot prop, never to render the list.
 */
export function useSelectedItemsCache<T>(items: Ref<T[]>, props: SelectionProps) {
  // Without `v-model`, `modelValue` stays `undefined`, so we remember the last selected value ourselves.
  const lastValue = shallowRef(props.defaultValue)

  // Without `valueKey`, the model value can be the item itself. Its own label is then more up to date than the cached one.
  const hasLabel = (value: unknown) => !props.valueKey && get(value as Record<string, any>, props.labelKey as string) !== undefined

  // The selected values that need `items` to find their label.
  const selectedValues = computed<unknown[]>(() => {
    const value = props.modelValue !== undefined ? props.modelValue : lastValue.value

    return (props.multiple && Array.isArray(value) ? value : [value]).filter(value => !hasLabel(value))
  })

  // Selected items that are not in the current `items`.
  const cachedItems = shallowRef<T[]>([])
  const lookupItems = computed(() => cachedItems.value.length ? [...items.value, ...cachedItems.value] : items.value)

  watch([items, selectedValues], ([newItems, values], [oldItems]) => {
    const find = (list: T[], value: unknown): T | undefined => findItem<any[], unknown>(list, value, { valueKey: props.valueKey as string | undefined, by: props.by })
    const previousItems = [...oldItems, ...cachedItems.value]

    cachedItems.value = values
      .filter(value => find(newItems, value) === undefined)
      .map(value => find(previousItems, value))
      .filter(item => item !== undefined) as T[]
  })

  /** Call it every time the user selects something. */
  function onUpdate(value: unknown) {
    lastValue.value = value
  }

  return { lookupItems, onUpdate }
}
