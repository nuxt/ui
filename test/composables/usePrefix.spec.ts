import type { Component } from 'vue'
import { computed, defineComponent, h } from 'vue'
import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { provideThemeContext } from '../../src/runtime/composables/useComponentProps'
import Calendar from '../../src/runtime/components/Calendar.vue'
import ChatAttachment from '../../src/runtime/components/ChatAttachment.vue'
import FileInput from '../../src/runtime/components/FileInput.vue'
import NavigationMenu from '../../src/runtime/components/NavigationMenu.vue'
import Timeline from '../../src/runtime/components/Timeline.vue'

// The classes a component writes outside its theme take the Tailwind prefix of the app too
describe('usePrefix', () => {
  const nested = [{ label: 'Docs', value: 'docs', children: [{ label: 'Guide', children: [{ label: 'Install', to: '/' }] }] }]

  it.each([
    ['Calendar', Calendar, { monthSelect: true }, ['sr-only']],
    ['ChatAttachment', ChatAttachment, { name: 'a.txt', status: 'uploading' }, ['sr-only']],
    ['FileInput', FileInput, { label: 'Avatar' }, ['sr-only']],
    ['NavigationMenu', NavigationMenu, { items: nested, defaultValue: 'docs' }, ['contents']],
    ['Timeline', Timeline, { items: [{ title: 'Shipped', icon: 'i-lucide-check' }] }, ['text-inherit']]
  ] as [string, Component, Record<string, unknown>, string[]][])('prefixes the classes of %s', async (_, component, props, classes) => {
    const wrapper = await mountSuspended(defineComponent({
      setup() {
        const ui = { icons: { chevronDown: 'i-lucide-chevron-down', chevronRight: 'i-lucide-chevron-right' }, prefix: 'tw' }
        provideThemeContext({ defaults: computed(() => ({})), unstyled: computed(() => undefined), config: computed(() => ui), levels: computed(() => [ui]) })
        return () => h(component, props)
      }
    }))
    const found = [...wrapper.element.querySelectorAll('[class]'), wrapper.element].flatMap(el => [...el.classList])

    for (const name of classes) {
      expect(found).toContain(`tw:${name}`)
      expect(found).not.toContain(name)
    }
  })
})
