import { test } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Select from '../../src/runtime/components/Select.vue'

const items = Array.from({ length: 100 }, (_, i) => ({ value: `item-${i}`, label: `Item ${i}`, description: `Description ${i}` }))

const CYCLES = 5

// Under CodSpeed's simulator this runs well past the 60s timeout Vitest gives
// benchmark projects, so it is disabled.
test('Select mount', { timeout: 0 }, async ({ bench }) => {
  await bench(`closed, 100 items x${CYCLES}`, async () => {
    for (let i = 0; i < CYCLES; i++) {
      const wrapper = await mountSuspended(Select, { props: { items, defaultValue: 'item-3' } })
      wrapper.unmount()
    }
  }).run({ time: 0, iterations: 20, warmupIterations: 3, warmupTime: 0 })

  await bench(`open, 100 items x${CYCLES}`, async () => {
    for (let i = 0; i < CYCLES; i++) {
      const wrapper = await mountSuspended(Select, { props: { items, defaultValue: 'item-3', defaultOpen: true } })
      wrapper.unmount()
    }
  }).run({ time: 0, iterations: 20, warmupIterations: 3, warmupTime: 0 })
})
