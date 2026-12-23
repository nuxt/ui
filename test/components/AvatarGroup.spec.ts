import { defineComponent } from 'vue'
import { describe, it, expect } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import AvatarGroup from '../../src/runtime/components/AvatarGroup.vue'
import Avatar from '../../src/runtime/components/Avatar.vue'

const AvatarGroupWrapper = defineComponent({
  components: {
    UAvatar: Avatar,
    UAvatarGroup: AvatarGroup
  },
  template: `<UAvatarGroup>
  <UAvatar src="https://github.com/benjamincanac.png" alt="Benjamin Canac" />
  <UAvatar src="https://github.com/romhml.png" alt="Romain Hamel" />
  <UAvatar src="https://github.com/noook.png" alt="Neil Richter" />
</UAvatarGroup>`
})

describe('AvatarGroup', () => {
  renderEach(AvatarGroupWrapper, [
    // Props
    ['with max', { props: { max: 2 } }],
    ['with as', { props: { as: 'span' } }],
    ['with class', { props: { class: 'justify-start' } }],
    ['with ui', { props: { ui: { base: 'rounded-lg' } } }],
    // Slots
    ['with default slot', {}]
  ])

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(AvatarGroupWrapper, {
      props: {
        max: 2
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })
})
