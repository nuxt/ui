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
 * Remembers the items that were selected, so their label can still be displayed when a custom search removes them from `items`.
 *
 * Use `lookupItems` to find a label or the `item` slot prop, never to render the list.
 *
 * Pass `enabled` to turn it off when the model value is not a selected item (like the typed text in autocomplete mode).
 */
export function useSelectedItemsCache<T>(items: Ref<T[]>, props: SelectionProps, enabled: () => boolean = () => true) {
  // Without `v-model`, `modelValue` stays `undefined`, so we keep our own copy of the selected value.
  // It starts with `defaultValue`, then `trackValue` keeps it up to date. Changing it doesn't change the selection.
  const lastValue = shallowRef(props.defaultValue)

  // Without `valueKey`, the model value can be the item itself. Its own label is then more up to date than the cached one.
  const hasLabel = (value: unknown) => !props.valueKey && get(value as Record<string, any>, props.labelKey as string) !== undefined

  const selectedValues = computed<unknown[]>(() => {
    if (!enabled()) {
      return []
    }

    const value = props.modelValue !== undefined ? props.modelValue : lastValue.value

    return props.multiple && Array.isArray(value) ? [...value] : [value]
  })

  const find = (list: T[], value: unknown): T | undefined => findItem<any[], unknown>(list, value, { valueKey: props.valueKey as string | undefined, by: props.by })
  const findAll = (list: T[], values: unknown[]) => values.map(value => find(list, value)).filter(item => item !== undefined) as T[]
  const without = (list: T[], values: unknown[]) => list.filter(item => !values.some(value => find([item], value) !== undefined))

  // Every item that was selected at least once, so its label survives being deselected and selected again.
  const cachedItems = shallowRef<T[]>([])
  // `items` come first, so their label wins over the cached one. So does the label of the value itself.
  const lookupItems = computed(() => {
    const cached = without(cachedItems.value, selectedValues.value.filter(hasLabel))

    return cached.length ? [...items.value, ...cached] : items.value
  })

  const valueOf = (item: T) => props.valueKey && typeof item === 'object' && item !== null ? get(item, props.valueKey as string) : item

  /** Adds the items to the cache, replacing the ones with the same value. */
  function addToCache(selectedItems: T[]) {
    const alreadyCached = new Set(cachedItems.value)
    const newItems = selectedItems.filter(item => !alreadyCached.has(item))

    if (newItems.length) {
      cachedItems.value = [...without(cachedItems.value, newItems.map(valueOf)), ...newItems]
    }
  }

  watch([items, selectedValues], ([newItems, values], [oldItems]) => {
    // Nothing is selected once it is turned off, so nothing is compared either.
    // Turning it off or on changes `selectedValues`, so this runs again.
    if (!enabled()) {
      cachedItems.value = []
      return
    }

    // Only the selection changed.
    if (newItems === oldItems) {
      addToCache(findAll(newItems, values))
      return
    }

    // Keep the cached items up to date, selected or not.
    if (cachedItems.value.length) {
      cachedItems.value = cachedItems.value.map(item => find(newItems, valueOf(item)) ?? item)
    }

    // The value and `items` can change together, so the selected item may only be in the old ones.
    addToCache(findAll([...newItems, ...(oldItems ?? [])], values))
  }, { immediate: true })

  // Other keys mean another kind of items, so the cached ones no longer apply.
  // A `by` function is left out, since it is often a new function on every render.
  watch([() => props.valueKey, () => typeof props.by === 'string' ? props.by : undefined], () => {
    cachedItems.value = []
    addToCache(findAll(items.value, selectedValues.value))
  })

  // The items stay the same when only the label changes (like another language), so keep the ones that have the new label.
  watch(() => props.labelKey, (labelKey) => {
    cachedItems.value = cachedItems.value.filter(item => get(item as Record<string, any>, labelKey as string) !== undefined)
  })

  /**
   * Call it when the user picks an item, before anything can change `items` (like resetting the search term).
   * The model value can be updated later, or never when the parent saves first.
   */
  function cacheItem(item: T) {
    if (enabled()) {
      addToCache([item])
    }
  }

  /** Call it every time the model value is updated. */
  function trackValue(value: unknown) {
    lastValue.value = value
  }

  return { lookupItems, cacheItem, trackValue }
}
