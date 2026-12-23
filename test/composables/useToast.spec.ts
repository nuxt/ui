import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createSSRApp, defineComponent, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { toast as uiToast } from '@ui-sdk/vue/toast'
import { useToast, useToastStore } from '../../src/runtime/composables/useToast'

// `useToast` maps our toasts onto UI SDK's queue: the fields it knows go to it, the rest to `data`
describe('useToast', () => {
  let toast: ReturnType<typeof useToast>

  const queue = () => useToastStore().toasters.get('default')!.toasts()
  const find = (id: string | number) => queue().find(item => item.id === String(id))

  beforeEach(() => {
    toast = useToast()
    toast.clear()
  })

  describe('add', () => {
    it('queues the toast and returns its id', () => {
      const added = toast.add({ title: 'Hello', icon: 'i-lucide-check', color: 'success' })

      const item = find(added.id)
      expect(item?.title).toBe('Hello')
      expect(item?.data).toMatchObject({ icon: 'i-lucide-check', color: 'success' })
    })

    it('keeps an explicit id', () => {
      expect(toast.add({ id: 'explicit', title: 'Hello' }).id).toBe('explicit')
      expect(find('explicit')).toBeTruthy()
    })

    it('keeps a toast with `duration: 0` until dismissed', () => {
      const { id } = toast.add({ title: 'Sticky', duration: 0 })

      expect(find(id)?.duration).toBe(Infinity)
    })

    it('passes `dismissible` to UI SDK, not to the data', () => {
      const item = find(toast.add({ title: 'Session', dismissible: false }).id)

      expect(item?.dismissible).toBe(false)
      expect(item?.data).not.toHaveProperty('dismissible')
    })

    it('keeps the `data` of the toast for custom rendering', () => {
      const { id } = toast.add({ title: 'Hollis Grant', data: { initials: 'HG' } })

      expect(find(id)?.data).toMatchObject({ data: { initials: 'HG' } })

      toast.update(id, { description: 'Can you review the draft?' })
      expect(find(id)?.data).toMatchObject({ data: { initials: 'HG' } })
    })

    it('passes the type and the priority to UI SDK', () => {
      expect(find(toast.add({ title: 'A', type: 'error' }).id)?.type).toBe('error')
      expect(find(toast.error('B').id)?.type).toBe('error')
      expect(find(toast.add({ title: 'C', priority: 'polite' }).id)?.priority).toBe('polite')
    })
  })

  describe('position', () => {
    it('queues a toast with a position on its own toaster, a default one on the default toaster', async () => {
      const { toasters } = useToastStore()
      const top = useToast({ position: 'top-center' })

      const own = top.add({ title: 'Top' })
      const overridden = top.add({ title: 'Start', position: 'bottom-start' })
      const shared = toast.add({ title: 'Default' })

      expect(toasters.get('top-center')?.toasts().some(item => item.id === own.id)).toBe(true)
      expect(toasters.get('bottom-start')?.toasts().some(item => item.id === overridden.id)).toBe(true)
      expect(find(shared.id)).toBeTruthy()

      top.remove(own.id)
      top.clear()
    })

    it('queues a toast at the position of the Toaster on the default toaster', () => {
      const { toasters, defaults } = useToastStore()
      defaults.position = 'top-center'

      const { id } = toast.add({ title: 'Here', position: 'top-center' })

      expect(find(id)).toBeTruthy()
      expect(toasters.get('top-center')?.toasts().some(item => item.id === id)).toBeFalsy()

      defaults.position = undefined
    })
  })

  describe('update', () => {
    it('updates the fields and keeps the rest of the data', () => {
      const { id } = toast.add({ title: 'Before', icon: 'i-lucide-check' })

      toast.update(id, { title: 'After', color: 'error' })

      expect(find(id)?.title).toBe('After')
      expect(find(id)?.data).toMatchObject({ icon: 'i-lucide-check', color: 'error' })
    })

    it('keeps the type when the update has none', () => {
      const { id } = toast.loading('Uploading 0%')

      toast.update(id, { title: 'Uploading 20%' })

      expect(find(id)?.data).toMatchObject({ type: 'loading' })
    })

    it('returns whether the toast was still showing', () => {
      const { id } = toast.add({ title: 'Uploading' })

      expect(toast.update(id, { title: 'Uploaded' })).toBe(true)

      toast.remove(id)
      expect(toast.update(id, { title: 'Too late' })).toBe(false)
      expect(toast.update('unknown', { title: 'Nothing' })).toBe(false)
    })

    it('replaces or clears the dismiss callback when the update passes one', () => {
      const calls: string[] = []
      const { id } = toast.add({ 'title': 'A', 'onUpdate:open': () => calls.push('first') })

      toast.update(id, { 'title': 'B', 'onUpdate:open': undefined })
      toast.remove(id)

      expect(calls).toEqual([])
    })
  })

  describe('duration', () => {
    it('gives the Toaster duration to new toasts and to settled ones, not to loading toasts', async () => {
      const { defaults } = useToastStore()
      defaults.duration = 2000

      const loading = toast.loading('Saving')
      expect(find(loading.id)?.duration).toBe(Infinity)

      toast.update(loading.id, { title: 'Still saving' })
      expect(find(loading.id)?.duration).toBe(Infinity)

      toast.update(loading.id, { title: 'Saved', type: 'success' })
      expect(find(loading.id)?.duration).toBe(2000)

      expect(find(toast.add({ title: 'Plain' }).id)?.duration).toBe(2000)

      defaults.duration = undefined
    })

    it('keeps toasts open with a Toaster duration of `0`, unless they set their own', () => {
      const { defaults } = useToastStore()
      defaults.duration = 0

      expect(find(toast.add({ title: 'Sticky' }).id)?.duration).toBe(Infinity)
      expect(find(toast.add({ title: 'Timed', duration: 3000 }).id)?.duration).toBe(3000)

      const loading = toast.loading('Saving')
      toast.update(loading.id, { title: 'Saved', type: 'success' })
      expect(find(loading.id)?.duration).toBe(Infinity)

      defaults.duration = undefined
    })

    it('keeps an open toast updated to `duration: 0`, and times it again with a new duration', () => {
      const { id } = toast.add({ title: 'Timed', duration: 3000 })

      toast.update(id, { duration: 0 })
      expect(find(id)?.duration).toBe(Infinity)

      toast.update(id, { duration: 1000 })
      expect(find(id)?.duration).toBe(1000)
    })
  })

  describe('queue', () => {
    it('keeps its toasts off UI SDK\'s shared toast', () => {
      const { id } = toast.add({ title: 'Ours' })

      expect(find(id)).toBeTruthy()
      expect(uiToast.toasts().some(item => item.id === String(id))).toBe(false)
    })

    it('forgets a toast once it leaves its queue', async () => {
      const { owners, toasters } = useToastStore()
      const id = String(toast.add({ title: 'Gone' }).id)
      expect(owners.has(id)).toBe(true)

      toasters.get('default')!.dismiss(id)
      await vi.waitFor(() => expect(find(id)).toBeUndefined())

      expect(owners.has(id)).toBe(false)
    })

    it('gives each app its own toasts, like each request on the server', async () => {
      const render = (title: string) => {
        const app = createSSRApp(defineComponent({
          setup() {
            const { add, toasts } = useToast()
            add({ title })
            return () => h('p', toasts.value.map(item => item.title).join(','))
          }
        }))
        return renderToString(app)
      }

      expect(await render('First')).toBe('<p>First</p>')
      expect(await render('Second')).toBe('<p>Second</p>')
    })
  })

  describe('promise', () => {
    it('shows a loading toast that stays, then the resolved state', async () => {
      let resolve!: (value: string) => void
      const pending = new Promise<string>(r => (resolve = r))

      toast.promise(pending, { loading: 'Saving', success: value => `Saved ${value}` })

      const loading = queue().find(item => item.title === 'Saving')
      expect(loading?.duration).toBe(Infinity)

      resolve('file')
      await pending

      expect(find(loading!.id)?.title).toBe('Saved file')
      expect(find(loading!.id)?.duration).not.toBe(Infinity)
    })

    it('types the toast from how the promise settled, with one formatter for both', async () => {
      const format = (value: unknown) => `Done: ${value}`

      await toast.promise(Promise.resolve('ok'), { loading: 'Resolving', success: format, error: format })
      expect(queue().find(item => item.title === 'Done: ok')?.type).toBe('success')

      await toast.promise(Promise.reject('no'), { loading: 'Rejecting', success: format, error: format }).catch(() => {})
      await Promise.resolve()
      expect(queue().find(item => item.title === 'Done: no')?.type).toBe('error')
    })

    it('takes a function that returns the promise, and calls it once', async () => {
      const upload = vi.fn(() => Promise.resolve('report.pdf'))

      const result = toast.promise(upload, { loading: 'Uploading', success: value => `Uploaded ${value}` })

      expect(upload).toHaveBeenCalledTimes(1)
      const loading = queue().find(item => item.title === 'Uploading')
      expect(loading).toBeTruthy()

      expect(await result).toBe('report.pdf')
      expect(find(loading!.id)?.title).toBe('Uploaded report.pdf')
    })

    it('settles without what only the loading state set', async () => {
      const pending = Promise.resolve('ok')
      toast.promise(pending, {
        loading: { title: 'Uploading', description: 'Please wait', actions: [{ label: 'Cancel' }], color: 'neutral', ui: { title: 'font-bold' } },
        success: { title: 'Uploaded', icon: 'i-lucide-check' }
      })
      const { id } = queue().find(item => item.title === 'Uploading')!

      await pending
      const item = find(id)!
      expect(item.title).toBe('Uploaded')
      expect(item.description).toBeUndefined()
      expect(item.data).toMatchObject({ icon: 'i-lucide-check', ui: { title: 'font-bold' } })
      expect((item.data as Record<string, unknown>).actions).toBeUndefined()
      expect((item.data as Record<string, unknown>).color).toBeUndefined()
    })

    it('closes the loading toast and throws when a formatter throws', () => {
      const failure = new Error('Formatter failed')
      let thrown: unknown
      // A promise that settles at once and keeps what its handler throws, which would otherwise surface unhandled
      const settled = { then: (onFulfilled: (value: string) => void) => {
        try {
          onFulfilled('ok')
        } catch (error) {
          thrown = error
        }
      } } as unknown as Promise<string>

      const before = queue().length
      toast.promise(settled, { loading: 'Loading', success: () => {
        throw failure
      } })

      expect(thrown).toBe(failure)
      expect(queue()).toHaveLength(before)
    })
  })

  it('keeps a render function as the title, for `UToast` to call when it renders', () => {
    const title = () => h('span', 'Retrying')
    const { id } = toast.add({ title, description: title })

    expect(find(id)?.title).toBe(title)
    expect(find(id)?.description).toBe(title)

    toast.update(id, { title: 'Retried', description: undefined })
    expect(find(id)?.title).toBe('Retried')
    expect(find(id)?.description).toBeUndefined()
  })
})
