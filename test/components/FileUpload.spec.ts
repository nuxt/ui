import { afterEach, beforeEach, describe, it, expect, vi, test } from 'vitest'
import type { MockInstance } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { flushPromises, mount } from '@vue/test-utils'
import type { VueWrapper } from '@vue/test-utils'
import { h, markRaw, nextTick, reactive } from 'vue'
import Avatar from '../../src/runtime/components/Avatar.vue'
import FileUpload from '../../src/runtime/components/FileUpload.vue'
import type { FileUploadItem } from '../../src/runtime/components/FileUpload.vue'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import { expectEmitPayloadType, expectSlotProps } from '../utils/types'
import theme from '#build/ui/file-upload'

interface CustomFileUploadItem extends FileUploadItem {
  id: string
}

// Mock URL.createObjectURL to return deterministic blob URLs
URL.createObjectURL = vi.fn((file: File | Blob) => {
  if (file instanceof File) {
    return `blob:mock-url-${file.name}`
  }
  return 'blob:mock-url-blob'
})

async function setFilesOnInput(input: any, files: File[]) {
  // Create a DataTransfer and add files
  const data = new DataTransfer()
  files.forEach(file => data.items.add(file))
  // Set files property via Object.defineProperty
  Object.defineProperty(input.element, 'files', {
    value: data.files,
    writable: false,
    configurable: true
  })
  // Trigger change event
  await input.trigger('change')
}

describe('FileUpload', () => {
  it('preserves row state when file items are copied and reordered', async () => {
    const first = { name: 'first.png', progress: 0 }
    const second = { name: 'second.png', progress: 0 }
    const wrapper = mount(FileUpload, {
      props: { modelValue: [first, second], multiple: true },
      slots: { file: () => h('input', { 'data-test': 'file-state' }) }
    })

    const inputs = wrapper.findAll<HTMLInputElement>('[data-test="file-state"]')
    await inputs[0]!.setValue('first file')
    await inputs[1]!.setValue('second file')

    await wrapper.setProps({ modelValue: [{ ...second, progress: 50 }, { ...first, progress: 50 }] })

    const updatedInputs = wrapper.findAll<HTMLInputElement>('[data-test="file-state"]')
    expect(updatedInputs.map(input => input.element.value)).toEqual(['second file', 'first file'])
    expect(updatedInputs[0]!.element).toBe(inputs[1]!.element)
    expect(updatedInputs[1]!.element).toBe(inputs[0]!.element)
  })

  test('preserves native file types by default', () => {
    expectEmitPayloadType('update:modelValue', () => FileUpload({})).toEqualTypeOf<[File | null | undefined]>()
    expectEmitPayloadType('update:modelValue', () => FileUpload({ multiple: true })).toEqualTypeOf<[File[] | null | undefined]>()
    expectSlotProps('file', () => FileUpload({})).toEqualTypeOf<{
      file: File
      index: number
      removeFile: (index?: number) => void
    }>()
  })

  test('infers custom item types alongside native files', () => {
    const item: CustomFileUploadItem = { name: 'existing.png', id: 'file-1' }

    expectEmitPayloadType('update:modelValue', () => FileUpload({ modelValue: item })).toEqualTypeOf<[CustomFileUploadItem | File | null | undefined]>()
    expectEmitPayloadType('update:modelValue', () => FileUpload({ modelValue: [item], multiple: true })).toEqualTypeOf<[(CustomFileUploadItem | File)[] | null | undefined]>()
    expectSlotProps('file', () => FileUpload({ modelValue: item })).toEqualTypeOf<{
      file: CustomFileUploadItem | File
      index: number
      removeFile: (index?: number) => void
    }>()
  })

  const sizes = Object.keys(theme.variants.size) as any
  const variants = Object.keys(theme.variants.variant) as any
  const layouts = Object.keys(theme.variants.layout) as any
  const positions = Object.keys(theme.variants.position) as any

  const modelValue = [new File([], 'file.txt', { type: 'text/plain' })]

  const props = { modelValue }

  renderEach(FileUpload, [
    // Props
    ['with modelValue', { props }],
    ['with id', { props: { id: 'id' } }],
    ['with name', { props: { name: 'name' } }],
    ['with icon', { props: { icon: 'i-lucide-image' } }],
    ['with label', { props: { label: 'Drop your image here' } }],
    ['with description', { props: { description: 'SVG, PNG, JPG or GIF (max. 2MB)' } }],
    ['with neutral color', { props: { color: 'neutral' } }],
    ...variants.map((variant: string) => [`with variant ${variant}`, { props: { ...props, variant } }]),
    ...layouts.map((layout: string) => [`with layout ${layout}`, { props: { ...props, layout } }]),
    ...layouts.map((layout: string) => [`with layout ${layout} multiple`, { props: { ...props, layout, multiple: true } }]),
    ...positions.map((position: string) => [`with position ${position}`, { props: { ...props, position } }]),
    ...positions.map((position: string) => [`with position ${position} multiple`, { props: { ...props, position, multiple: true } }]),
    ...sizes.map((size: string) => [`with size ${size}`, { props: { ...props, size } }]),
    ...sizes.map((size: string) => [`with size ${size} variant button`, { props: { ...props, size, variant: 'button' } }]),
    ['with highlight', { props: { highlight: true } }],
    ['with highlight neutral', { props: { highlight: true, color: 'neutral' } }],
    ['with required', { props: { required: true } }],
    ['with disabled', { props: { disabled: true } }],
    ['with disabled variant button', { props: { disabled: true, variant: 'button' } }],
    ['with accept', { props: { accept: 'image/*' } }],
    ['with multiple', { props: { ...props, multiple: true } }],
    ['without dropzone', { props: { dropzone: false } }],
    ['without interactive', { props: { interactive: false } }],
    ['without preview', { props: { ...props, preview: false } }],
    ['without preview with multiple', { props: { ...props, preview: false, multiple: true } }],
    ['with required', { props: { required: true } }],
    ['with disabled', { props: { disabled: true } }],
    ['with fileIcon', { props: { ...props, fileIcon: 'i-lucide-house' } }],
    ['with fileDelete', { props: { ...props, fileDelete: { color: 'primary' } } }],
    ['with fileDeleteIcon', { props: { ...props, fileDeleteIcon: 'i-lucide-trash' } }],
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with as', { props: { as: 'section' } }],
    ['with class', { props: { class: 'w-full gap-4' } }],
    ['with ui', { props: { ui: { base: 'rounded-xl' } } }],
    // Slots
    ['with default slot', { props, slots: { default: () => 'Default slot' } }],
    ['with leading slot', { props, slots: { leading: () => 'Leading slot' } }],
    ['with label slot', { props, slots: { label: () => 'Label slot' } }],
    ['with description slot', { props, slots: { description: () => 'Description slot' } }],
    ['with actions slot', { props, slots: { actions: () => 'Actions slot' } }],
    ['with files slot', { props, slots: { files: () => 'Files slot' } }],
    ['with files-top slot', { props, slots: { 'files-top': () => 'Files top slot' } }],
    ['with files-bottom slot', { props, slots: { 'files-bottom': () => 'Files bottom slot' } }],
    ['with file slot', { props, slots: { file: () => 'File slot' } }],
    ['with file-leading slot', { props, slots: { 'file-leading': () => 'File leading slot' } }],
    ['with file-name slot', { props, slots: { 'file-name': () => 'File name slot' } }],
    ['with file-size slot', { props, slots: { 'file-size': () => 'File size slot' } }],
    ['with file-trailing slot', { props, slots: { 'file-trailing': () => 'File trailing slot' } }]
  ])

  it('hides the icon when icon is false', async () => {
    const withIcon = await mountSuspended(FileUpload)
    expect(withIcon.find('[data-slot="icon"]').exists()).toBe(true)

    const withoutIcon = await mountSuspended(FileUpload, { props: { icon: false } })
    expect(withoutIcon.find('[data-slot="icon"]').exists()).toBe(false)
  })

  it('hides the icon when icon is false with variant button', async () => {
    const withIcon = await mountSuspended(FileUpload, { props: { variant: 'button' } })
    expect(withIcon.find('[data-slot="icon"]').exists()).toBe(true)

    const withoutIcon = await mountSuspended(FileUpload, { props: { variant: 'button', icon: false } })
    expect(withoutIcon.find('[data-slot="icon"]').exists()).toBe(false)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(FileUpload, {
      props: {
        label: 'Upload files',
        description: 'Select files to upload',
        required: true
      },
      attrs: {
        'aria-label': 'Choose a file'
      }
    })

    expect(await axe(wrapper.element)).toHaveNoViolations()
  })

  it('reactively changes multiple and accept attributes', async () => {
    const wrapper = await mountSuspended(FileUpload, {
      props: {
        multiple: false,
        accept: 'image/*'
      }
    })

    const input = wrapper.find('input[type="file"]')

    expect(input.attributes('accept')).toBe('image/*')
    expect(input.attributes('multiple')).toBeUndefined()

    await wrapper.setProps({ multiple: true, accept: 'application/pdf' })

    expect(input.attributes('accept')).toBe('application/pdf')
    expect(input.attributes('multiple')).toBe('')
  })

  it('renders a custom file item', async () => {
    const item: FileUploadItem = {
      name: 'avatar.png',
      avatar: {
        src: 'https://example.com/avatar.png',
        alt: 'User avatar'
      }
    }
    const wrapper = await mountSuspended(FileUpload, {
      props: { modelValue: item }
    })

    expect(wrapper.get('[data-slot="fileName"]').text()).toBe(item.name)
    expect(wrapper.get('[data-slot="fileLeadingAvatar"] img').attributes()).toMatchObject({
      src: item.avatar?.src,
      alt: item.avatar?.alt
    })
  })

  it('uses the file name as preview alt text', async () => {
    const wrapper = await mountSuspended(FileUpload, {
      props: {
        modelValue: {
          name: 'avatar.png',
          avatar: { src: 'https://example.com/avatar.png' }
        }
      }
    })

    expect(wrapper.get('[data-slot="fileLeadingAvatar"] img').attributes('alt')).toBe('avatar.png')
  })

  it('hides custom item previews when fileImage is false', async () => {
    const wrapper = await mountSuspended(FileUpload, {
      props: {
        modelValue: {
          name: 'avatar.png',
          avatar: {
            src: 'https://example.com/avatar.png',
            icon: 'i-lucide-user',
            text: 'UA'
          }
        },
        fileImage: false,
        fileIcon: 'i-lucide-file-text'
      }
    })

    const fileAvatar = wrapper.findAllComponents(Avatar).find(component => component.attributes('data-slot') === 'fileLeadingAvatar')

    expect(wrapper.find('[data-slot="fileLeadingAvatar"] img').exists()).toBe(false)
    expect(fileAvatar?.props('icon')).toBe('i-lucide-file-text')
    expect(wrapper.text()).not.toContain('UA')
  })

  it('preserves custom file items when adding files', async () => {
    const item: CustomFileUploadItem = {
      id: 'file-1',
      name: 'existing.png',
      avatar: { src: 'https://example.com/existing.png' }
    }
    const wrapper = mount(FileUpload, {
      props: {
        modelValue: [item],
        multiple: true
      }
    })
    const file = new File(['foo'], 'new.txt', { type: 'text/plain' })

    await setFilesOnInput(wrapper.find('input'), [file])

    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([item, file])
  })

  describe('file previews', () => {
    let revokeObjectURL: MockInstance<typeof URL.revokeObjectURL>

    beforeEach(() => {
      // Browsers return a new URL on every call, even for the same file
      let id = 0
      vi.spyOn(URL, 'createObjectURL').mockImplementation(() => `blob:preview-${++id}`)
      revokeObjectURL = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {})
    })

    afterEach(() => {
      vi.restoreAllMocks()
    })

    // Vue never proxies a browser `File`, but it does proxy the one from happy-dom
    const first = markRaw(new File([], 'first.png', { type: 'image/png' }))
    const second = markRaw(new File([], 'second.png', { type: 'image/png' }))

    const getPreviews = (wrapper: VueWrapper<any>) => wrapper.findAll('[data-slot="file"] img').map(img => img.attributes('src'))

    it('keeps the preview of a file between renders', async () => {
      const wrapper = await mountSuspended(FileUpload, { props: { modelValue: [first], multiple: true } })
      expect(getPreviews(wrapper)).toEqual(['blob:preview-1'])

      await wrapper.setProps({ disabled: true })
      expect(getPreviews(wrapper)).toEqual(['blob:preview-1'])

      await wrapper.setProps({ modelValue: [first, second] })
      expect(getPreviews(wrapper)).toEqual(['blob:preview-1', 'blob:preview-2'])
      expect(revokeObjectURL).not.toHaveBeenCalled()
    })

    it('revokes the preview of a removed file', async () => {
      const wrapper = await mountSuspended(FileUpload, { props: { modelValue: [first, second], multiple: true } })

      await wrapper.setProps({ modelValue: [second] })
      expect(getPreviews(wrapper)).toEqual(['blob:preview-2'])
      expect(revokeObjectURL.mock.calls).toEqual([['blob:preview-1']])
    })

    it('revokes the preview of a file removed in place', async () => {
      const files = reactive([first, second])
      const wrapper = await mountSuspended(FileUpload, { props: { modelValue: files, multiple: true } })

      files.splice(0, 1)
      await nextTick()
      expect(getPreviews(wrapper)).toEqual(['blob:preview-2'])
      expect(revokeObjectURL.mock.calls).toEqual([['blob:preview-1']])
    })

    it('revokes the preview of a replaced file', async () => {
      const wrapper = await mountSuspended(FileUpload, { props: { modelValue: first } })

      await wrapper.setProps({ modelValue: second })
      expect(getPreviews(wrapper)).toEqual(['blob:preview-2'])
      expect(revokeObjectURL.mock.calls).toEqual([['blob:preview-1']])
    })

    it('revokes the remaining previews on unmount', async () => {
      const wrapper = await mountSuspended(FileUpload, { props: { modelValue: [first, second], multiple: true } })

      wrapper.unmount()
      expect(revokeObjectURL.mock.calls).toEqual([['blob:preview-1'], ['blob:preview-2']])
    })
  })

  describe('dropzone', () => {
    const file = new File(['foo'], 'file.txt', { type: 'text/plain' })

    async function drag(wrapper: Awaited<ReturnType<typeof mountSuspended>>, types: string[]) {
      const data = new DataTransfer()
      data.items.add(file)
      const base = wrapper.find('[data-slot="base"]').element

      for (const type of types) {
        const event = new Event(type, { bubbles: true, cancelable: true })
        Object.defineProperty(event, 'dataTransfer', { value: data })
        base.dispatchEvent(event)
      }
      await flushPromises()
    }

    it('accepts drops once dropzone is enabled', async () => {
      const wrapper = await mountSuspended(FileUpload, { props: { dropzone: false } })

      await wrapper.setProps({ dropzone: true })
      await drag(wrapper, ['dragenter', 'drop'])

      expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    })

    it('ignores drops once dropzone is disabled', async () => {
      const wrapper = await mountSuspended(FileUpload, { props: { dropzone: true } })

      await wrapper.setProps({ dropzone: false })
      await drag(wrapper, ['dragenter', 'drop'])

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    it('clears the drag state when dropzone is disabled mid-drag', async () => {
      const wrapper = await mountSuspended(FileUpload, { props: { dropzone: true } })
      const base = wrapper.find('[data-slot="base"]')

      await drag(wrapper, ['dragenter'])
      expect(base.attributes('data-dragging')).toBe('true')

      await wrapper.setProps({ dropzone: false })
      expect(base.attributes('data-dragging')).toBe('false')

      await wrapper.setProps({ dropzone: true })
      await drag(wrapper, ['dragenter', 'dragleave'])
      expect(base.attributes('data-dragging')).toBe('false')
    })
  })

  describe('emits', () => {
    test('update:modelValue event', async () => {
      const wrapper = mount(FileUpload)
      const input = wrapper.find('input')
      const file1 = new File(['foo'], 'file1.txt', { type: 'text/plain' })
      const file2 = new File(['bar'], 'file2.txt', { type: 'text/plain' })
      await setFilesOnInput(input, [file1, file2])
      expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    })

    test('update:modelValue emits null when removing a single file', async () => {
      const wrapper = mount(FileUpload, { props })
      await wrapper.find('button').trigger('click')
      expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toBeNull()
    })

    test('change event', async () => {
      const wrapper = mount(FileUpload)
      const input = wrapper.find('input')
      const file1 = new File(['foo'], 'file1.txt', { type: 'text/plain' })
      const file2 = new File(['bar'], 'file2.txt', { type: 'text/plain' })
      await setFilesOnInput(input, [file1, file2])
      expect(wrapper.emitted('change')).toBeTruthy()
    })

    test('reject event', async () => {
      const wrapper = mount(FileUpload, { props: { accept: 'image/*' }, attachTo: document.body })
      const file = new File(['foo'], 'file.pdf', { type: 'application/pdf' })
      const dataTransfer = { items: [{ kind: 'file', type: file.type }], files: [file] }
      await wrapper.find('[data-slot="base"]').trigger('drop', { dataTransfer })
      expect(wrapper.emitted('reject')?.[0]).toEqual([[file]])
      expect(wrapper.emitted('update:modelValue')).toBeFalsy()
      wrapper.unmount()
    })
  })

  describe('form integration', async () => {
    async function createForm(validateOn?: FormInputEvents[]) {
      const wrapper = await renderForm({
        props: {
          validateOn,
          validateOnInputDelay: 0,
          async validate(state: any) {
            const files = Array.isArray(state.value) ? state.value : state.value ? [state.value] : []
            if (!files.length || files.some((f: any) => f.name !== 'valid')) {
              return [{ name: 'value', message: 'Error message' }]
            }

            console.log('valid')
            return []
          }
        },
        slotTemplate: `
        <UFormField name="value">
          <UFileUpload v-model="state.value" id="input" />
        </UFormField>
        `
      })
      const input = wrapper.find('#input')
      return {
        wrapper,
        input
      }
    }

    test('validate on change works', async () => {
      const { input, wrapper } = await createForm(['change'])
      await setFilesOnInput(input, [new File(['foo'], 'invalid.txt', { type: 'text/plain' })])
      expect(wrapper.text()).toContain('Error message')

      await setFilesOnInput(input, [new File(['foo'], 'valid', { type: 'text/plain' })])
      expect(wrapper.text()).not.toContain('Error message')
    })

    test('validate on input works', async () => {
      const { input, wrapper } = await createForm(['input'])
      await setFilesOnInput(input, [new File(['foo'], 'invalid.txt', { type: 'text/plain' })])
      expect(wrapper.text()).toContain('Error message')

      await setFilesOnInput(input, [new File(['foo'], 'valid', { type: 'text/plain' })])
      expect(wrapper.text()).not.toContain('Error message')
    })
  })
})
