import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { defineComponent, h, nextTick, provide, ref } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import Toaster from '../../src/runtime/components/Toaster.vue'
import { useToast, toastMaxInjectionKey } from '../../src/runtime/composables/useToast'
import type { Toast } from '../../src/runtime/composables/useToast'

describe('useToast', () => {
  let toast: ReturnType<typeof useToast>

  beforeEach(() => {
    toast = useToast()
    toast.clear()
  })

  afterEach(() => {
    toast.clear()
  })

  describe('add', () => {
    // Only `Date` is faked so the animation window does not depend on how long the test takes.
    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['Date'] })
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('returns a toast with a generated id and open state', () => {
      const body = toast.add({ title: 'Hello' })

      expect(body.id).toBeDefined()
      expect(body.open).toBe(true)
      expect(body.title).toBe('Hello')
    })

    it('keeps an explicit id', () => {
      const body = toast.add({ id: 'custom', title: 'Hello' })

      expect(body.id).toBe('custom')
    })

    it('pushes the toast to the list after the queue drains', async () => {
      toast.add({ id: 'a', title: 'A' })

      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))
      expect(toast.toasts.value[0]!.id).toBe('a')
    })

    it('increments _duplicate instead of adding a toast with an existing id', async () => {
      toast.add({ id: 'dup', title: 'First' })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))
      vi.setSystemTime(Date.now() + 200)

      toast.add({ id: 'dup', title: 'Second' })

      expect(toast.toasts.value).toHaveLength(1)
      expect(toast.toasts.value[0]!.title).toBe('Second')
      expect(toast.toasts.value[0]!._duplicate).toBe(1)
    })

    it('does not increment _duplicate while the toast is still entering', async () => {
      toast.add({ id: 'dup', title: 'First' })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      toast.add({ id: 'dup', title: 'Second' })

      expect(toast.toasts.value).toHaveLength(1)
      expect(toast.toasts.value[0]!.title).toBe('Second')
      expect(toast.toasts.value[0]!._duplicate).toBeUndefined()
    })

    it('increments _duplicate once for a toast added twice in the same tick', async () => {
      toast.add({ id: 'dup', title: 'First' })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))
      vi.setSystemTime(Date.now() + 200)

      // An even count would leave `data-pulsing` unchanged and the pulse would not replay.
      toast.add({ id: 'dup', title: 'Second' })
      toast.add({ id: 'dup', title: 'Third' })

      expect(toast.toasts.value[0]!.title).toBe('Third')
      expect(toast.toasts.value[0]!._duplicate).toBe(1)
    })

    it('does not duplicate a toast added twice with the same id in the same tick', async () => {
      // Both adds land before the queue drains, so dedup must happen at display time.
      toast.add({ id: 'dup', title: 'First' })
      toast.add({ id: 'dup', title: 'Second' })

      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))
      await new Promise(resolve => setTimeout(resolve, 20))

      expect(toast.toasts.value).toHaveLength(1)
      expect(toast.toasts.value[0]!.title).toBe('Second')
      expect(toast.toasts.value[0]!._duplicate).toBeUndefined()
    })

    it('does not duplicate a toast added from two useToast instances in the same tick', async () => {
      // Each instance has its own queue, only `toasts` is shared, so the queues can't see each other.
      const other = useToast()

      toast.add({ id: 'cross-dup', title: 'First' })
      other.add({ id: 'cross-dup', title: 'Second' })

      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))
      await new Promise(resolve => setTimeout(resolve, 20))

      expect(toast.toasts.value).toHaveLength(1)
      expect(toast.toasts.value[0]!.title).toBe('Second')
      expect(toast.toasts.value[0]!._duplicate).toBeUndefined()
    })
  })

  describe('max', () => {
    it('keeps at most 5 toasts by default', async () => {
      for (let i = 0; i < 7; i++) {
        toast.add({ id: `t${i}`, title: `T${i}` })
      }

      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(5))
      // Oldest are dropped, keeping the last 5.
      expect(toast.toasts.value.map((t: Toast) => t.id)).toEqual(['t2', 't3', 't4', 't5', 't6'])
    })

    // `max` is injected, so it must be provided by an ancestor, not the same setup.
    async function mountWithMax(maxValue: number) {
      let scoped!: ReturnType<typeof useToast>
      const Child = defineComponent({
        setup() {
          scoped = useToast()
          return () => null
        }
      })
      const Parent = defineComponent({
        setup() {
          provide(toastMaxInjectionKey, ref(maxValue))
          return () => h(Child)
        }
      })
      const wrapper = await mountSuspended(Parent)
      scoped.clear()
      return { scoped, wrapper }
    }

    it('respects a provided max', async () => {
      const { scoped, wrapper } = await mountWithMax(2)

      for (let i = 0; i < 4; i++) {
        scoped.add({ id: `m${i}`, title: `M${i}` })
      }

      await vi.waitFor(() => expect(scoped.toasts.value).toHaveLength(2))
      expect(scoped.toasts.value.map((t: Toast) => t.id)).toEqual(['m2', 'm3'])

      wrapper.unmount()
    })

    it('displays no toasts when max is 0', async () => {
      const { scoped, wrapper } = await mountWithMax(0)

      scoped.add({ id: 'a' })
      scoped.add({ id: 'b' })

      await new Promise(resolve => setTimeout(resolve, 50))

      expect(scoped.toasts.value).toHaveLength(0)

      wrapper.unmount()
    })
  })

  describe('update', () => {
    it('updates the fields of an existing toast', async () => {
      toast.add({ id: 'u', title: 'Before' })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      toast.update('u', { title: 'After' })

      expect(toast.toasts.value[0]!.title).toBe('After')
      expect(toast.toasts.value[0]!.open).toBe(true)
    })

    it('does nothing for an unknown id', async () => {
      toast.add({ id: 'u', title: 'Before' })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      toast.update('missing', { title: 'After' })

      expect(toast.toasts.value[0]!.title).toBe('Before')
    })
  })

  describe('remove', () => {
    it('closes then removes the toast after the exit delay', async () => {
      toast.add({ id: 'r', title: 'Bye' })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      toast.remove('r')

      // Closed immediately so the exit transition can play...
      expect(toast.toasts.value[0]!.open).toBe(false)
      // ...then dropped from the list once the transition is done.
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(0))
    })

    it('does not remove a toast that was just updated', async () => {
      toast.add({ id: 'g', title: 'Keep' })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      // `update` flags the toast as `_updated` for the current tick.
      toast.update('g', { title: 'Updated' })
      toast.remove('g')

      // The remove is ignored while the toast is flagged as updated.
      expect(toast.toasts.value).toHaveLength(1)
      expect(toast.toasts.value[0]!.open).toBe(true)
    })

    it('does nothing for an unknown id', async () => {
      toast.add({ id: 'r', title: 'Bye' })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      expect(() => toast.remove('missing')).not.toThrow()
      expect(toast.toasts.value).toHaveLength(1)
    })

    it('keeps a reopened toast visible in the mounted Toaster after the exit delay', async () => {
      const other = useToast()
      const wrapper = await mountSuspended(Toaster, { props: { portal: false, duration: 2 ** 31 - 1 } })

      try {
        vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
        toast.add({ id: 'save', title: 'Saving' })
        await vi.waitFor(() => expect(wrapper.find('[data-slot="base"]').exists()).toBe(true), { timeout: 4000 })

        other.remove('save')
        await vi.advanceTimersByTimeAsync(50)
        toast.add({ id: 'save', title: 'Saved' })
        await vi.advanceTimersByTimeAsync(250)

        const base = wrapper.get('[data-slot="base"]')
        expect(base.attributes('data-state')).toBe('open')
        expect(base.text()).toContain('Saved')
      } finally {
        wrapper.unmount()
        vi.clearAllTimers()
        vi.useRealTimers()
      }
    })
  })

  describe('pending removals', () => {
    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it.each(['add', 'update'])('keeps a toast reopened by %s from another instance', async (method) => {
      const other = useToast()
      toast.add({ id: 'save', title: 'Saving' })
      await nextTick()

      toast.remove('save')
      if (method === 'add') {
        other.add({ id: 'save', title: 'Saved' })
      } else {
        other.update('save', { title: 'Saved' })
      }
      await nextTick()

      const current = toast.toasts.value
      vi.advanceTimersByTime(200)
      expect(toast.toasts.value).toMatchObject([{ id: 'save', title: 'Saved', open: true }])
      expect(toast.toasts.value).toBe(current)
    })

    it('removes a toast that stays closed when merged during the exit delay', async () => {
      toast.add({ id: 'x' })
      await nextTick()

      toast.remove('x')
      vi.advanceTimersByTime(100)
      toast.add({ id: 'x', open: false, title: 'X2' })
      expect(toast.toasts.value).toMatchObject([{ id: 'x', title: 'X2', open: false }])

      vi.advanceTimersByTime(100)
      expect(toast.toasts.value).toHaveLength(0)
    })

    it('reuses the original exit timer when removing a merged closed toast again', async () => {
      toast.add({ id: 'x' })
      await nextTick()

      toast.remove('x')
      vi.advanceTimersByTime(100)
      toast.add({ id: 'x', open: false, title: 'X2' })
      toast.remove('x')

      expect(vi.getTimerCount()).toBe(1)
      vi.advanceTimersByTime(99)
      expect(toast.toasts.value).toMatchObject([{ id: 'x', title: 'X2', open: false }])
      vi.advanceTimersByTime(1)
      expect(toast.toasts.value).toHaveLength(0)
    })

    it('keeps a toast reopened after merging a closed duplicate', async () => {
      toast.add({ id: 'x' })
      await nextTick()

      toast.remove('x')
      toast.add({ id: 'x', open: false, title: 'X2' })
      toast.add({ id: 'x', title: 'Reopened' })

      vi.advanceTimersByTime(200)
      expect(toast.toasts.value).toMatchObject([{ id: 'x', title: 'Reopened', open: true }])
    })

    it('keeps a toast added with the same id after clearing', async () => {
      toast.add({ id: 'save' })
      await nextTick()

      toast.remove('save')
      toast.clear()
      toast.add({ id: 'save', title: 'New' })
      await nextTick()

      vi.advanceTimersByTime(200)
      expect(toast.toasts.value).toMatchObject([{ id: 'save', title: 'New', open: true }])
    })

    it('keeps a closed toast added with the same id after clearing', async () => {
      toast.add({ id: 'x' })
      await nextTick()

      toast.remove('x')
      toast.clear()
      toast.add({ id: 'x', open: false, title: 'After clear' })
      await nextTick()

      vi.advanceTimersByTime(200)
      expect(toast.toasts.value).toMatchObject([{ id: 'x', title: 'After clear', open: false }])
    })

    it('gives a reopened toast the full exit delay when closed again', async () => {
      toast.add({ id: 'save' })
      await nextTick()

      toast.remove('save')
      vi.advanceTimersByTime(100)
      toast.add({ id: 'save' })
      toast.remove('save')

      vi.advanceTimersByTime(199)
      expect(toast.toasts.value).toMatchObject([{ id: 'save', open: false }])
      vi.advanceTimersByTime(1)
      expect(toast.toasts.value).toHaveLength(0)
    })

    it('shares the original exit timer across repeated removals from different instances', async () => {
      const other = useToast()
      toast.add({ id: 'save' })
      await nextTick()

      toast.remove('save')
      vi.advanceTimersByTime(100)
      other.remove('save')

      expect(vi.getTimerCount()).toBe(1)
      vi.advanceTimersByTime(100)
      expect(toast.toasts.value).toHaveLength(0)
    })

    it('removes a toast added with open set to false', async () => {
      toast.add({ id: 'closed', open: false })
      await nextTick()
      expect(toast.toasts.value).toMatchObject([{ id: 'closed', open: false }])

      toast.remove('closed')
      vi.advanceTimersByTime(200)
      expect(toast.toasts.value).toHaveLength(0)
    })

    it('does not schedule removal for an id added later', async () => {
      toast.remove('missing')
      toast.add({ id: 'missing' })
      await nextTick()

      expect(vi.getTimerCount()).toBe(0)
      vi.advanceTimersByTime(200)
      expect(toast.toasts.value).toMatchObject([{ id: 'missing', open: true }])
    })

    it('drops queued duplicates when removing a displayed toast', async () => {
      toast.add({ id: 'a', title: 'First' })
      toast.add({ id: 'a', title: 'Second' })
      await nextTick()

      toast.remove('a')
      await nextTick()

      expect(toast.toasts.value).toMatchObject([{ id: 'a', title: 'First', open: false }])
      vi.advanceTimersByTime(200)
      expect(toast.toasts.value).toHaveLength(0)
    })
  })

  describe('queue', () => {
    it('clears toasts before they are displayed', async () => {
      toast.add({ id: 'a' })
      toast.clear()
      await nextTick()

      expect(toast.toasts.value).toHaveLength(0)
    })

    it('shows a toast added in the same tick after clearing the queue', async () => {
      toast.add({ id: 'a' })
      toast.clear()
      toast.add({ id: 'b' })
      await nextTick()

      expect(toast.toasts.value).toMatchObject([{ id: 'b' }])
    })

    it('removes all queued toasts with the given id', async () => {
      toast.add({ id: 'a' })
      toast.add({ id: 'a' })
      toast.add({ id: 'b' })
      toast.remove('a')
      await nextTick()

      expect(toast.toasts.value).toMatchObject([{ id: 'b' }])
    })

    it('preserves an update to a displayed toast when a queued duplicate is merged', async () => {
      toast.add({ id: 'a', title: 'First' })
      toast.add({ id: 'a', title: 'Second' })
      await nextTick()
      expect(toast.toasts.value).toMatchObject([{ id: 'a', title: 'First' }])

      toast.update('a', { title: 'Saved' })
      expect(toast.toasts.value[0]!.title).toBe('Saved')
      await nextTick()

      expect(toast.toasts.value).toMatchObject([{ id: 'a', title: 'Saved' }])
    })

    it('updates the last queued toast with the given id before display', async () => {
      toast.add({ id: 'save', title: 'First' })
      toast.add({ id: 'save', title: 'Saving', description: 'File', duration: 0, open: false })
      toast.update('save', { title: 'Saved' })

      await nextTick()
      expect(toast.toasts.value).toMatchObject([{ id: 'save', title: 'First' }])
      await nextTick()

      expect(toast.toasts.value).toMatchObject([{ id: 'save', title: 'Saved', description: 'File', duration: undefined, open: true }])
    })
  })

  describe('promise', () => {
    function deferred<T>() {
      let resolve!: (value: T) => void
      let reject!: (error: unknown) => void
      const promise = new Promise<T>((res, rej) => {
        resolve = res
        reject = rej
      })
      return { promise, resolve, reject }
    }

    it('shows a loading toast that stays open', async () => {
      const { promise } = deferred<undefined>()
      toast.promise(promise, { loading: 'Saving' })

      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))
      expect(toast.toasts.value[0]).toMatchObject({ title: 'Saving', icon: 'i-lucide-loader-circle', duration: 0 })
      expect(toast.toasts.value[0]!.ui?.icon).toContain('animate-spin')
    })

    it('updates the toast with the resolved value', async () => {
      const { promise, resolve } = deferred<string>()
      toast.promise(promise, { loading: 'Saving', success: name => ({ title: `Saved ${name}`, color: 'success' }) })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      resolve('file')
      await promise

      expect(toast.toasts.value[0]).toMatchObject({ title: 'Saved file', color: 'success', icon: undefined, duration: undefined })
      expect(toast.toasts.value[0]!.ui?.icon).toBeUndefined()
    })

    it('updates the toast with the error and returns the rejected promise', async () => {
      const { promise, reject } = deferred<undefined>()
      const result = toast.promise(promise, { loading: 'Saving', error: (error: any) => error.message })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      reject(new Error('Failed'))

      await expect(result).rejects.toThrow('Failed')
      expect(toast.toasts.value[0]!.title).toBe('Failed')
    })

    it('resets the fields set by the loading state when the promise resolves', async () => {
      const { promise, resolve } = deferred<undefined>()
      toast.promise(promise, {
        loading: { id: 'p', title: 'Uploading', description: 'Uploading 3 files', close: false, actions: [{ label: 'Cancel' }] },
        success: 'Uploaded'
      })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      resolve(undefined)
      await promise

      expect(toast.toasts.value[0]).toMatchObject({ id: 'p', title: 'Uploaded', description: undefined, close: undefined, actions: undefined, open: true })
    })

    it('resets the fields set by the loading state when the promise rejects', async () => {
      const { promise, reject } = deferred<undefined>()
      const result = toast.promise(promise, {
        loading: { title: 'Uploading', description: 'Uploading 3 files', close: false, actions: [{ label: 'Cancel' }] },
        error: { title: 'Upload failed', color: 'error' }
      })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      reject(new Error('Failed'))
      await expect(result).rejects.toThrow('Failed')

      expect(toast.toasts.value[0]).toMatchObject({ title: 'Upload failed', color: 'error', description: undefined, close: undefined, actions: undefined })
    })

    it('resets the fields set by the loading state when the promise settles before the toast is displayed', async () => {
      toast.promise(Promise.resolve(), {
        loading: { id: 'p', title: 'Uploading', description: 'Uploading 3 files', close: false, actions: [{ label: 'Cancel' }] },
        success: 'Uploaded'
      })

      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))
      expect(toast.toasts.value[0]).toMatchObject({ id: 'p', title: 'Uploaded', description: undefined, close: undefined, actions: undefined, open: true })
    })

    it('applies the settled state when the promise settles before the toast is displayed', async () => {
      toast.promise(Promise.resolve(), { loading: 'Saving', success: 'Saved' })

      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))
      expect(toast.toasts.value[0]).toMatchObject({ title: 'Saved', icon: undefined })
    })

    it('closes the toast when the settled state is omitted', async () => {
      const { promise, resolve } = deferred<undefined>()
      toast.promise(promise, { loading: 'Saving' })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      resolve(undefined)
      await promise

      expect(toast.toasts.value[0]!.open).toBe(false)
    })

    it('keeps the queue running when a queued toast is closed before it is displayed', async () => {
      toast.add({ id: 'a', title: 'A' })
      // Queued behind `a`, then dropped from the queue when the promise settles while the queue waits for the next tick.
      toast.promise(Promise.resolve(), { loading: 'Saving' })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      toast.add({ id: 'b', title: 'B' })

      await vi.waitFor(() => expect(toast.toasts.value.map(t => t.id)).toEqual(['a', 'b']))
    })

    it('does not reopen a toast dismissed while loading', async () => {
      const { promise, resolve } = deferred<undefined>()
      toast.promise(promise, { loading: { id: 'p', title: 'Saving' }, success: 'Saved' })
      await vi.waitFor(() => expect(toast.toasts.value).toHaveLength(1))

      toast.remove('p')
      resolve(undefined)
      await promise

      expect(toast.toasts.value[0]).toMatchObject({ title: 'Saving', open: false })
    })
  })

  describe('clear', () => {
    it('removes all toasts', async () => {
      toast.add({ id: 'a' })
      toast.add({ id: 'b' })
      await vi.waitFor(() => expect(toast.toasts.value.length).toBeGreaterThan(0))

      toast.clear()

      expect(toast.toasts.value).toHaveLength(0)
    })
  })
})
