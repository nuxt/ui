import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import Page from '../../src/runtime/components/Page.vue'

describe('Page', () => {
  renderEach(Page, [
    // Props
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'lg:gap-4' } }],
    ['with ui', { props: { ui: { end: 'order-last lg:order-first' } } }],
    // Slots
    ['with default slot', { slots: { default: () => 'Default slot' as any } }],
    ['with start slot', { slots: { start: () => 'Start slot' as any } }],
    ['with end slot', { slots: { end: () => 'End slot' as any } }],
    ['with all slots', { slots: { start: () => 'Start slot' as any, end: () => 'End slot' as any, default: () => 'Default slot' as any } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(Page, {
      slots: {
        default: () => 'Default slot',
        start: () => 'Start slot',
        end: () => 'End slot'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
