import { describe, it, expect, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'
import { createTriggerMenuController } from '@ui-sdk/vue/trigger-menu'
import UTriggerMenu from '../../src/runtime/components/TriggerMenu.vue'
import { TriggerMenu, TriggerMenuInput, TriggerMenuStatus, TriggerMenuContent, TriggerMenuList, TriggerMenuItem, TriggerMenuItemWrapper, TriggerMenuItemLabel } from '../../src/runtime/parts/trigger-menu'

const slots = ['trigger-menu', 'trigger-menu-input', 'trigger-menu-status', 'trigger-menu-content', 'trigger-menu-list', 'trigger-menu-item', 'trigger-menu-item-wrapper', 'trigger-menu-item-label']

// Mounts, opens the menu on `@` and reads the classes of each slot, the content's in the top layer included
async function classesOf(component: any, props: Record<string, any>) {
  const controller = createTriggerMenuController()
  const wrapper = mount(component, { attachTo: document.body, props: { ...props, controller } })
  await flushPromises()
  controller.focus()
  controller.open({ trigger: '@' })
  await vi.waitFor(() => expect(document.querySelector('[data-slot="trigger-menu-item"]')).not.toBeNull())

  const classes = Object.fromEntries(slots.map(slot => [slot, [...document.querySelector(`[data-slot="${slot}"]`)?.classList ?? []].sort()]))
  wrapper.unmount()
  return classes
}

describe('TriggerMenu parts', () => {
  const triggers = [{ char: '@', items: [{ value: 'ben', label: 'Benjamin' }, { value: 'seb', label: 'Sébastien' }] }]

  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) }, controller: { type: Object, default: undefined } },
    setup: props => () => h(TriggerMenu as any, { triggers, controller: props.controller, ...props.root }, () => [
      h(TriggerMenuInput, { 'aria-label': 'Message' }),
      h(TriggerMenuStatus),
      h(TriggerMenuContent, () => h(TriggerMenuList, () => triggers[0]!.items.map(item => h(TriggerMenuItem, { key: item.value, value: item.value, label: item.label }, () => [
        h(TriggerMenuItemWrapper, () => h(TriggerMenuItemLabel, () => item.label))
      ]))))
    ])
  })

  it.each([
    ['the defaults', {}],
    ['a size, a color and a variant', { size: 'xs', color: 'neutral', variant: 'soft' }]
  ])('gives each part the classes UTriggerMenu gives it, with %s', async (_name, variants) => {
    const parts = await classesOf(defineComponent({
      props: { controller: { type: Object, default: undefined } },
      setup: props => () => h(Composed, { root: variants, controller: props.controller })
    }), {})
    const assembled = await classesOf(UTriggerMenu, { triggers, 'aria-label': 'Message', ...variants })

    for (const slot of slots) {
      expect(parts[slot], slot).not.toEqual([])
      expect(parts[slot], slot).toEqual(assembled[slot])
    }
  })
})
