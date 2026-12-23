import { ref } from 'vue'
import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Field from '../../../src/runtime/components/prose/Field.vue'
import fr from '../../../src/runtime/locale/fr'

describe('Field', () => {
  // First in the file and unmounted after: `useLocale` is shared on the client
  it('writes required in the locale', async () => {
    const wrapper = await mountSuspended(Field, {
      props: { name: 'id', type: 'string', required: true },
      global: { provide: { [Symbol.for('nuxt-ui.locale-context')]: ref(fr) } }
    })

    expect(wrapper.text()).toContain('requis')
    expect(wrapper.text()).not.toContain('required')

    wrapper.unmount()
  })
})
