import { defineComponent, h, nextTick } from 'vue'
import type { PropType } from 'vue'
import { describe, it, expect, afterEach } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Tabs from '../../../src/runtime/components/prose/Tabs.vue'

const labels = ['pnpm', 'yarn', 'npm']

const Wrapper = defineComponent({
  props: {
    tabsProps: { type: Object as PropType<Record<string, unknown>>, default: () => ({}) },
    count: { type: Number, default: 1 }
  },
  setup(props) {
    return () => h('div', Array.from({ length: props.count }, () => h(Tabs, props.tabsProps, {
      default: () => labels.map(label => h('p', { label }, `${label} add @nuxt/ui`))
    })))
  }
})

function shown(wrapper: { findAll: (selector: string) => { text: () => string }[] }) {
  return wrapper.findAll('[role="tabpanel"]:not([hidden])').map(panel => panel.text())
}

describe('Tabs', () => {
  afterEach(() => {
    localStorage.clear()
  })

  it('keeps the tabs of one `sync` key on the same tab, and saves it', async () => {
    const wrapper = await mountSuspended(Wrapper, { props: { count: 2, tabsProps: { sync: 'pm' } } })

    await wrapper.findAll('[role="tab"]')[2]!.trigger('click')
    await nextTick()

    expect(shown(wrapper)).toEqual(['npm add @nuxt/ui', 'npm add @nuxt/ui'])
    expect(localStorage.getItem('tabs-pm')).toBe('2')
  })

  it('opens on the tab saved for its `sync` key', async () => {
    localStorage.setItem('tabs-pm', '1')

    const wrapper = await mountSuspended(Wrapper, { props: { tabsProps: { sync: 'pm' } } })
    await nextTick()

    expect(shown(wrapper)).toEqual(['yarn add @nuxt/ui'])
  })

  it('follows a tab chosen in another browser tab', async () => {
    const wrapper = await mountSuspended(Wrapper, { props: { tabsProps: { sync: 'os' } } })

    localStorage.setItem('tabs-os', '2')
    window.dispatchEvent(new StorageEvent('storage', { key: 'tabs-os', newValue: '2', storageArea: localStorage }))
    await nextTick()

    expect(shown(wrapper)).toEqual(['npm add @nuxt/ui'])
  })
})
