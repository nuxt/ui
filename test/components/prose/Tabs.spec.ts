import { defineComponent, h } from 'vue'
import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Tabs from '../../../src/runtime/components/prose/Tabs.vue'
import TabsItem from '../../../src/runtime/components/prose/TabsItem.vue'

describe('Tabs', () => {
  it('keeps its selection when the synced tab does not exist', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        return () => [['A', 'B', 'C'], ['A', 'B']].map(labels => h(Tabs, { sync: 'tabs-spec' }, {
          default: () => labels.map(label => h(TabsItem, { label }, () => `Content ${label}`))
        }))
      }
    }))

    const tabs = wrapper.findAll('[role="tab"]')
    const selected = () => wrapper.findAll('[role="tab"][aria-selected="true"]').map(tab => tab.text())

    await tabs[1]!.trigger('mousedown', { button: 0 })
    expect(selected()).toEqual(['B', 'B'])

    await tabs[2]!.trigger('mousedown', { button: 0 })
    expect(selected()).toEqual(['C', 'B'])
  })

  it('syncs tabs by label with `value-key`', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        return () => [['A', 'B', 'C'], ['C', 'A']].map(labels => h(Tabs, { 'sync': 'tabs-label-spec', 'value-key': 'label', 'model-value': 'A' }, {
          default: () => labels.map(label => h(TabsItem, { label }, () => `Content ${label}`))
        }))
      }
    }))

    const tabs = wrapper.findAll('[role="tab"]')
    const selected = () => wrapper.findAll('[role="tab"][aria-selected="true"]').map(tab => tab.text())

    await tabs[2]!.trigger('mousedown', { button: 0 })
    expect(selected()).toEqual(['C', 'C'])
  })
})
