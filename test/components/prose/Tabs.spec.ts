import { defineComponent, h } from 'vue'
import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Tabs from '../../../src/runtime/components/prose/Tabs.vue'
import TabsItem from '../../../src/runtime/components/prose/TabsItem.vue'

describe('Tabs', () => {
  it('keeps its selection when the synced tab does not exist', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        return () => [['A', 'B', 'C'], ['1', '2']].map(labels => h(Tabs, { sync: 'tabs-spec' }, {
          default: () => labels.map(label => h(TabsItem, { label }, () => `Content ${label}`))
        }))
      }
    }))

    const tabs = wrapper.findAll('[role="tab"]')
    const selected = () => wrapper.findAll('[role="tab"][aria-selected="true"]').map(tab => tab.text())

    await tabs[1]!.trigger('mousedown', { button: 0 })
    expect(selected()).toEqual(['B', '2'])

    await tabs[2]!.trigger('mousedown', { button: 0 })
    expect(selected()).toEqual(['C', '2'])
  })

  it.each([
    ['label', 'A'],
    ['description', 'value-A']
  ])('syncs tabs by %s with `value-key`', async (valueKey, modelValue) => {
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        return () => [['A', 'B', 'C'], ['C', 'A']].map(labels => h(Tabs, { 'sync': `tabs-${valueKey}-spec`, 'value-key': valueKey, 'model-value': modelValue }, {
          default: () => labels.map(label => h(TabsItem, { label, description: `value-${label}` }, () => `Content ${label}`))
        }))
      }
    }))

    const tabs = wrapper.findAll('[role="tab"]')
    const selected = () => wrapper.findAll('[role="tab"][aria-selected="true"]').map(tab => tab.text())

    await tabs[2]!.trigger('mousedown', { button: 0 })
    expect(selected()).toEqual(['C', 'C'])
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        return () => h(Tabs, null, {
          default: () => ['A', 'B'].map(label => h(TabsItem, { label }, () => `Content ${label}`))
        })
      }
    }))

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
