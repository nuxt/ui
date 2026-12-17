import { describe, it, expect } from 'vitest'
import { tabs } from '@ui-sdk/core/tabs'
import { Tabs as Root, TabsList as List } from '@ui-sdk/vue/tabs'
import { partsAs } from '../../src/runtime/utils/parts'

const parts = { root: ['div', Root], list: ['div', List] } as const

describe('partsAs', () => {
  it('keeps the ready-made part for its own element', () => {
    expect(partsAs(tabs, undefined, parts as any)).toEqual({ root: Root, list: List })
  })

  it('builds a part once per element', () => {
    const first = partsAs(tabs, { list: 'nav' }, parts as any)
    expect(first.list).not.toBe(List)
    expect(partsAs(tabs, { list: 'nav' }, parts as any).list).toBe(first.list)
  })

  it('keeps the parts it used last and builds an evicted one again', () => {
    const nav = partsAs(tabs, { list: 'nav' }, parts as any).list
    const first = partsAs(tabs, { root: 'x-tag-0' }, parts as any).root

    for (let i = 1; i < 100; i++) {
      partsAs(tabs, { root: `x-tag-${i}` }, parts as any)
      // Used last, so never the one evicted
      expect(partsAs(tabs, { list: 'nav' }, parts as any).list).toBe(nav)
    }

    expect(partsAs(tabs, { root: 'x-tag-0' }, parts as any).root).not.toBe(first)
  })
})
