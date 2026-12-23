import { computed, shallowRef, watch } from 'vue'
import type { Ref } from 'vue'
import { compare, get } from '../utils'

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

  const valueOf = (item: T) => props.valueKey && typeof item === 'object' && item !== null ? get(item, props.valueKey as string) : item

  // The cache compares items and values the menu never showed together (like an old item with a new value).
  // A `by` function can throw on those, which then means they are not the same.
  function matches(item: T, value: unknown) {
    try {
      return compare(valueOf(item), value, props.by)
    } catch {
      return false
    }
  }

  function isComparable(item: T, value: unknown) {
    if (typeof props.by !== 'function') {
      return true
    }

    try {
      compare(valueOf(item), value, props.by)
      return true
    } catch {
      return false
    }
  }

  const find = (list: T[], value: unknown) => list.find(item => matches(item, value))
  const findAll = (list: T[], values: unknown[]) => values.map(value => find(list, value)).filter(item => item !== undefined) as T[]
  const without = (list: T[], values: unknown[]) => list.filter(item => !values.some(value => matches(item, value)))

  // Every item that was selected at least once, so its label survives being deselected and selected again.
  const cachedItems = shallowRef<T[]>([])
  // `items` come first, so their label wins over the cached one. So does the label of the value itself.
  // The menus compare these with the selected values, so the cached items that `by` throws on are left out.
  const lookupItems = computed(() => {
    const values = selectedValues.value
    const cached = without(cachedItems.value, values.filter(hasLabel)).filter(item => values.every(value => isComparable(item, value)))

    return cached.length ? [...items.value, ...cached] : items.value
  })

  /** Adds the items to the cache, replacing the ones with the same value. */
  function addToCache(selectedItems: T[]) {
    const alreadyCached = new Set(cachedItems.value)
    const newItems = selectedItems.filter(item => !alreadyCached.has(item))

    if (newItems.length) {
      cachedItems.value = [...without(cachedItems.value, newItems.map(valueOf)), ...newItems]
    }
  }

  let wasEnabled = false

  // A `by` function is not watched, since it is often a new function on every render.
  watch([items, selectedValues, () => props.valueKey, () => typeof props.by === 'string' ? props.by : undefined], ([newItems, values, valueKey, by], [oldItems, , oldValueKey, oldBy]) => {
    // Turning it off or on changes `selectedValues`, so this runs again.
    const isEnabled = enabled()
    // While it was off or with other keys, the items were of another kind: the old and cached ones no longer apply.
    const sameKind = isEnabled && wasEnabled && valueKey === oldValueKey && by === oldBy
    wasEnabled = isEnabled

    if (!sameKind) {
      cachedItems.value = []

      if (isEnabled) {
        addToCache(findAll(newItems, values))
      }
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
    addToCache(findAll([...newItems, ...oldItems!], values))
  }, { immediate: true })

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
