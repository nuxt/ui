import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import DashboardToolbar from '../../src/runtime/components/DashboardToolbar.vue'

describe('DashboardToolbar', () => {
  renderEach(DashboardToolbar, [
    // Props
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'px-8' } }],
    ['with ui', { props: { ui: { start: 'items-center' } }, slots: { start: (): string => 'Start slot' } }],
    // Slots
    ['with default slot', { slots: { default: (): string => 'Default slot' } }],
    ['with start slot', { slots: { start: (): string => 'Start slot' } }],
    ['with end slot', { slots: { end: (): string => 'End slot' } }]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(DashboardToolbar)

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
