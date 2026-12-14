import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import ButtonGroup from '../../src/runtime/components/ButtonGroup.vue'
import buttonTheme from '#build/ui/button'
import { UInput, UButton, USelect } from '#components'

describe('ButtonGroup', () => {
  const sizes = Object.keys(buttonTheme.variants.size) as any

  renderEach(ButtonGroup, [
    // Props
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'absolute' } }],
    // Slots
    ['with default slot', {
      slots: {
        default: {
          components: { UInput, UButton },
          template: `<UInput /> <UButton> Click me! </UButton>`
        }
      }
    }],
    ['orientation vertical with default slot', {
      props: { orientation: 'vertical' },
      slots: {
        default: {
          components: { UInput, UButton },
          template: `<UInput /> <UButton> Click me! </UButton>`
        }
      }
    }],
    ['with select and select menu in default slot', {
      slots: {
        default: {
          components: { UButton, USelect },
          template: `<UButton> Click me! </UButton> <USelect name="select" /> <USelect name="select-input" input />`
        }
      }
    }],
    ['orientation vertical with select and select menu in default slot', {
      props: { orientation: 'vertical' },
      slots: {
        default: {
          components: { UButton, USelect },
          template: `<UButton> Click me! </UButton> <USelect name="select" /> <USelect name="select-input" input />`
        }
      }
    }],
    ...sizes.map((size: string) =>
      [`with size ${size}`, {
        props: { size },
        slots: {
          default: {
            components: { UInput, UButton },
            template: `<UInput /> <UButton> Click me! </UButton>`
          }
        }
      }]
    )
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(ButtonGroup, {
      slots: {
        default: {
          template: `<UInput /> <UButton> Click me! </UButton>`
        }
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
