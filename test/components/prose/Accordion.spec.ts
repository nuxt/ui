import { h } from 'vue'
import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Accordion from '../../../src/runtime/components/prose/Accordion.vue'
import Theme from '../../../src/runtime/components/Theme.vue'

const items = () => ['One', 'Two'].map(label => h('p', { label }, `${label} content`))

function expanded(wrapper: { findAll: (selector: string) => { attributes: (name: string) => string | undefined }[] }) {
  return wrapper.findAll('[data-slot="accordion-trigger"]').map(trigger => trigger.attributes('aria-expanded'))
}

async function openBoth(wrapper: { findAll: (selector: string) => { trigger: (event: string) => Promise<void> }[] }) {
  const triggers = wrapper.findAll('[data-slot="accordion-trigger"]')
  await triggers[0]!.trigger('click')
  await triggers[1]!.trigger('click')
}

describe('Accordion', () => {
  it('keeps several items open by default', async () => {
    const wrapper = await mountSuspended(Accordion, { slots: { default: items } })

    await openBoth(wrapper)

    expect(expanded(wrapper)).toEqual(['true', 'true'])
  })

  it('keeps one item open with `multiple` off', async () => {
    const wrapper = await mountSuspended(Accordion, { props: { multiple: false }, slots: { default: items } })

    await openBoth(wrapper)

    expect(expanded(wrapper)).toEqual(['false', 'true'])
  })

  it('takes `multiple` from the Theme props', async () => {
    const wrapper = await mountSuspended({
      render: () => h(Theme, { props: { prose: { accordion: { multiple: false } } } }, () => h(Accordion, null, { default: items }))
    })

    await openBoth(wrapper)

    expect(expanded(wrapper)).toEqual(['false', 'true'])
  })
})
