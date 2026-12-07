import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import Popover from '../../src/runtime/components/Popover.vue'
import { PopoverRoot, PopoverTrigger, PopoverContent, PopoverArrow, PopoverTitle, PopoverDescription, PopoverClose, PopoverShortcut, PopoverHeader, PopoverWrapper } from '../../src/runtime/parts/popover'
import { expectSameClasses } from '../utils/parts'

describe('Popover parts', () => {
  // The close sits above the title, and the description below the content: UPopover keeps both in its header
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(PopoverRoot, props.root, () => [
      h(PopoverTrigger, { shortcut: 'mod+i' }, () => ['Open', h(PopoverShortcut)]),
      h(PopoverContent, () => [
        h(PopoverHeader, () => [
          h(PopoverClose, { id: 'close' }),
          h(PopoverWrapper, () => h(PopoverTitle, () => 'Title'))
        ]),
        h('p', 'Body'),
        h(PopoverDescription, () => 'Description'),
        h(PopoverArrow)
      ])
    ])
  })

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed, { props: { root: { open: true } } })

    expect(wrapper.find('[data-slot="popover-header"] > [data-slot="popover-close"] + [data-slot="popover-wrapper"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="popover-content"] > [data-slot="popover-description"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="popover-trigger"] [data-slot="popover-shortcut"]').exists()).toBe(true)
  })

  it('gives each part the classes UPopover gives it', async () => {
    const parts = await mountSuspended(Composed, { props: { root: { open: true } } })
    const popover = await mountSuspended(Popover, { props: { open: true, arrow: true, title: 'Title', description: 'Description', close: true } })
    await flushPromises()

    expectSameClasses(parts, popover, ['popover-content', 'popover-header', 'popover-wrapper', 'popover-title', 'popover-description', 'popover-close', 'popover-arrow'])
  })

  it('opens from the trigger, is named by its title and closes from the close part', async () => {
    const wrapper = await mountSuspended(Composed)

    await wrapper.find('[aria-haspopup="dialog"]').trigger('click')
    await flushPromises()

    const content = wrapper.find('[data-slot="popover-content"]')
    expect(content.attributes('aria-labelledby')).toBe(wrapper.find('[data-slot="popover-title"]').attributes('id'))

    await wrapper.find('#close').trigger('click')
    await flushPromises()

    expect(wrapper.find('[data-slot="popover-content"]').exists()).toBe(false)
  })
})
