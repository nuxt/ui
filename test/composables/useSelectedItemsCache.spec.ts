import { describe, it, expect } from 'vitest'
import { nextTick, reactive, shallowRef } from 'vue'
import { useSelectedItemsCache } from '../../src/runtime/composables/useSelectedItemsCache'

const ali = { id: 1, label: 'Ali' }
const veli = { id: 2, label: 'Veli' }

function setup(initialItems: any[], initialProps: Record<string, any>) {
  const items = shallowRef<any[]>(initialItems)
  const props = reactive<Record<string, any>>({ labelKey: 'label', ...initialProps })

  return { items, props, ...useSelectedItemsCache(items, props) }
}

describe('useSelectedItemsCache', () => {
  it('remembers a value pushed in place, even once removed from the model value', async () => {
    const { items, props, lookupItems } = setup([ali, veli], { valueKey: 'id', multiple: true, modelValue: [1] })

    props.modelValue.push(2)
    await nextTick()
    props.modelValue.pop()
    await nextTick()
    items.value = []
    await nextTick()

    expect(lookupItems.value).toEqual([ali, veli])
  })

  it('updates the label of cached items, selected or not', async () => {
    const { items, props, lookupItems } = setup([ali], { valueKey: 'id', modelValue: 1 })

    props.modelValue = undefined
    await nextTick()
    items.value = [{ id: 1, label: 'Ali 2' }]
    await nextTick()
    items.value = []
    await nextTick()

    expect(lookupItems.value).toEqual([{ id: 1, label: 'Ali 2' }])
  })

  it('finds the selected item in the old items when both change together', async () => {
    const { items, props, lookupItems } = setup([ali, veli], { valueKey: 'id', modelValue: 1 })

    props.modelValue = 2
    items.value = []
    await nextTick()

    expect(lookupItems.value).toEqual([ali, veli])
  })

  it('forgets the cached items when valueKey changes', async () => {
    const users = [{ id: 1, slug: 'ali', label: 'Ali' }, { id: 2, slug: 'veli', label: 'Veli' }]
    const { items, props, lookupItems } = setup(users, { valueKey: 'id', modelValue: 1 })

    props.valueKey = 'slug'
    props.modelValue = 'veli'
    await nextTick()
    items.value = []
    await nextTick()

    expect(lookupItems.value).toEqual([users[1]])
  })

  it('forgets the cached items when by changes to another key', async () => {
    const users = [{ id: 1, slug: 'ali', label: 'Ali' }, { id: 2, slug: 'veli', label: 'Veli' }]
    const { items, props, lookupItems } = setup(users, { by: 'id', modelValue: { id: 1 } })

    props.by = 'slug'
    props.modelValue = { slug: 'veli' }
    await nextTick()
    items.value = []
    await nextTick()

    expect(lookupItems.value).toEqual([users[1]])
  })

  it('keeps the cached items that have the new labelKey', async () => {
    const red = { id: 1, en: 'Red', tr: 'Kırmızı' }
    const blue = { id: 2, en: 'Blue' }
    const { items, props, lookupItems } = setup([red, blue], { valueKey: 'id', labelKey: 'en', multiple: true, modelValue: [1, 2] })

    items.value = []
    await nextTick()
    props.labelKey = 'tr'
    await nextTick()

    expect(lookupItems.value).toEqual([red])
  })

  it('keeps the cached items when by is a new function', async () => {
    const { items, props, lookupItems } = setup([ali, veli], { by: (a: any, b: any) => a.id === b.id, modelValue: { id: 1 } })

    props.by = (a: any, b: any) => a.id === b.id
    items.value = []
    await nextTick()

    expect(lookupItems.value).toEqual([ali])
  })
})
