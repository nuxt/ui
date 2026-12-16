import { describe, it, expect, afterEach } from 'vitest'
import { nextTick } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Input from '../../src/runtime/components/Input.vue'
import { createAgent, createHistory } from '../../src/runtime/composables/agent'

describe('createAgent', () => {
  let wrapper: Awaited<ReturnType<typeof mountSuspended>> | undefined

  afterEach(() => {
    wrapper?.unmount()
    wrapper = undefined
  })

  // The bridge reaches Nuxt UI's components through the UI SDK primitives they render
  it('reads a component and changes its value through its api', async () => {
    const agent = createAgent()
    const sources: unknown[] = []
    wrapper = await mountSuspended({
      components: { UInput: Input },
      data: () => ({ value: 'Apollo' }),
      methods: { onValueChange: (_: string, details: { source: unknown }) => sources.push(details.source) },
      template: '<UInput v-model="value" aria-label="Project name" @value-change="onValueChange" />'
    }, { attachTo: document.body })

    expect(agent.snapshot()).toEqual(expect.arrayContaining([
      expect.objectContaining({ component: 'input', label: 'Project name', value: 'Apollo', actions: expect.arrayContaining(['setValue']) })
    ]))

    const result = await agent.act({ steps: [{ ref: 'Project name', action: 'setValue', args: ['Atlas'] }] })
    await nextTick()

    expect(result.ok).toBe(true)
    expect((wrapper.vm as unknown as { value: string }).value).toBe('Atlas')
    expect(sources).toEqual(['agent'])
    expect(wrapper.find('input').element.value).toBe('Atlas')
  })

  it('takes back the agent\'s change with the history', async () => {
    const agent = createAgent()
    const history = createHistory(agent)
    wrapper = await mountSuspended({
      components: { UInput: Input },
      data: () => ({ value: 'Apollo' }),
      template: '<UInput v-model="value" aria-label="Project name" />'
    }, { attachTo: document.body })

    await agent.act({ steps: [{ ref: 'Project name', action: 'setValue', args: ['Atlas'] }] })
    await nextTick()
    expect((wrapper.vm as unknown as { value: string }).value).toBe('Atlas')

    expect(await history.undoSource('agent')).toEqual([])
    await nextTick()
    expect((wrapper.vm as unknown as { value: string }).value).toBe('Apollo')
  })
})
