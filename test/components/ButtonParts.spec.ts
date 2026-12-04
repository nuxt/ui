import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import Button from '../../src/runtime/components/Button.vue'
import FieldGroup from '../../src/runtime/components/FieldGroup.vue'
import { ButtonRoot, ButtonLabel, ButtonLeadingIcon } from '../../src/runtime/parts/button'
import { expectSameClasses } from '../utils/parts'

describe('Button parts', () => {
  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(ButtonRoot, { leading: true, ...props.root }, () => [
      h(ButtonLabel, () => 'Save'),
      h('kbd', 'S'),
      h(ButtonLeadingIcon, { name: 'i-lucide-save' })
    ])
  })

  it.each([
    ['the defaults', {}],
    ['a size, a color and a variant', { size: 'xl', color: 'neutral', variant: 'outline' }]
  ])('gives each part the classes UButton gives it, with %s', async (_name, variants) => {
    const parts = await mountSuspended(Composed, { props: { root: variants } })
    const button = await mountSuspended(Button, { props: { label: 'Save', icon: 'i-lucide-save', ...variants } as any })

    expectSameClasses(parts, button, ['button', 'button-label', 'button-leading-icon'])
  })

  it('takes its size from the group around it', async () => {
    const parts = await mountSuspended(defineComponent({ setup: () => () => h(FieldGroup, { size: 'xl' }, () => h(Composed)) }))
    const button = await mountSuspended(defineComponent({ setup: () => () => h(FieldGroup, { size: 'xl' }, () => h(Button, { label: 'Save', icon: 'i-lucide-save' })) }))

    expectSameClasses(parts, button, ['button', 'button-leading-icon'])
    expect(parts.find('[data-slot="button"]').classes()).toContain('text-(length:--ui-control-text-xl)/(--ui-control-text-xl--line-height)')
  })
})
