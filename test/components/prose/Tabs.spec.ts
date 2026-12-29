import { defineComponent, h } from 'vue'
import { afterEach, describe, it, expect, vi } from 'vitest'
import { axe } from 'vitest-axe'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Tabs from '../../../src/runtime/components/prose/Tabs.vue'
import TabsItem from '../../../src/runtime/components/prose/TabsItem.vue'

const Wrapper = defineComponent({
  props: { sync: String },
  setup(props) {
    return () => h(Tabs, { sync: props.sync }, {
      default: () => ['pnpm', 'npm'].map(label =>
        h(TabsItem, { label }, () => `${label} install`))
    })
  }
})

describe('Tabs', () => {
  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Wrapper)

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
  describe('when storage is not accessible', () => {
    afterEach(() => {
      vi.restoreAllMocks()
    })

    it('renders and keeps synced groups in step', async () => {
      vi.spyOn(window, 'localStorage', 'get').mockImplementation(() => {
        throw new DOMException('Access is denied for this document.', 'SecurityError')
      })

      const wrapper = await mountSuspended(defineComponent({
        setup: () => () => h('div', [h(Wrapper, { sync: 'blocked' }), h(Wrapper, { sync: 'blocked' })])
      }))
      const tabs = () => wrapper.findAll('[role="tab"]').map(tab => tab.attributes('aria-selected'))
      expect(tabs()).toEqual(['true', 'false', 'true', 'false'])

      await wrapper.findAll('[role="tab"]')[1]!.trigger('mousedown', { button: 0 })
      await flushPromises()
      expect(tabs()).toEqual(['false', 'true', 'false', 'true'])
    })
  })
})
