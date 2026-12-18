import { toRaw } from 'vue'
import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { flushPromises } from '@vue/test-utils'
import Accordion from '../../src/runtime/components/Accordion.vue'
import Carousel from '../../src/runtime/components/Carousel.vue'
import ChatReasoning from '../../src/runtime/components/ChatReasoning.vue'
import ChatTool from '../../src/runtime/components/ChatTool.vue'
import Collapsible from '../../src/runtime/components/Collapsible.vue'
import NavigationAccordion from '../../src/runtime/components/NavigationAccordion.vue'
import NavigationMenu from '../../src/runtime/components/NavigationMenu.vue'
import Resizable from '../../src/runtime/components/Resizable.vue'
import Timeline from '../../src/runtime/components/Timeline.vue'
import {
  createAccordionController,
  createCarouselController,
  createCollapsibleController,
  createNavigationMenuController,
  createResizableController,
  createTimelineController
} from '../../src/runtime/composables/controllers'

// Set by UI SDK on a controller while a component drives it
const attached = Symbol.for('ui-sdk.controller.attached')

// A `controller` is read through a computed everywhere: one passed after the mount, or swapped, takes over
describe('controller passed after the mount', () => {
  const items = [{ label: 'A', value: 'a', content: 'A' }, { label: 'B', value: 'b', content: 'B' }]

  it.each([
    ['Accordion', Accordion, { items }, createAccordionController],
    ['Carousel', Carousel, { items: ['a', 'b'] }, createCarouselController],
    ['ChatReasoning', ChatReasoning, { text: 'Thinking' }, createCollapsibleController],
    ['ChatTool', ChatTool, { text: 'Tool' }, createCollapsibleController],
    ['Collapsible', Collapsible, {}, createCollapsibleController],
    ['NavigationAccordion', NavigationAccordion, { items: [{ label: 'A', value: 'a', children: [{ label: 'A1', to: '/a1' }] }] }, createAccordionController],
    ['NavigationMenu', NavigationMenu, { items: [{ label: 'A', value: 'a', children: [{ label: 'A1', to: '/a1' }] }] }, createNavigationMenuController],
    ['Resizable', Resizable, { items: [{}, {}] }, createResizableController],
    ['Timeline', Timeline, { items: [{ title: 'A', value: 'a' }] }, createTimelineController]
  ] as const)('%s', async (_, component: any, props, create) => {
    const wrapper = await mountSuspended(component, { props, attachTo: document.body })
    const own = (wrapper.vm as any).controller

    const controller = create() as Record<symbol, unknown>
    await wrapper.setProps({ controller })
    await flushPromises()

    // `setProps` hands the props through `reactive()`
    expect(toRaw((wrapper.vm as any).controller)).toBe(controller)
    expect(controller[attached]).toBe(true)
    expect(own[attached]).toBeFalsy()

    wrapper.unmount()
  })
})
