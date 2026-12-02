import { describe, it, expect, vi, test } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { flushPromises, mount } from '@vue/test-utils'
import { h } from 'vue'
import Avatar from '../../src/runtime/components/Avatar.vue'
import FileInput from '../../src/runtime/components/FileInput.vue'
import type { FileInputItem } from '../../src/runtime/components/FileInput.vue'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import { expectEmitPayloadType, expectSlotProps } from '../utils/types'
import theme from '#build/ui/file-input'

interface CustomFileUploadItem extends FileInputItem {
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

describe('FileInput', () => {
  it('preserves row state when file items are copied and reordered', async () => {
    const first = { name: 'first.png', progress: 0 }
    const second = { name: 'second.png', progress: 0 }
    const wrapper = mount(FileInput, {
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
    expectEmitPayloadType('update:modelValue', () => FileInput({})).toEqualTypeOf<[File | null | undefined]>()
    expectEmitPayloadType('update:modelValue', () => FileInput({ multiple: true })).toEqualTypeOf<[File[] | null | undefined]>()
    expectSlotProps('file', () => FileInput({})).toEqualTypeOf<{
      file: File
      index: number
      removeFile: (index?: number) => void
    }>()
  })

  test('infers custom item types alongside native files', () => {
    const item: CustomFileUploadItem = { name: 'existing.png', id: 'file-1' }

    expectEmitPayloadType('update:modelValue', () => FileInput({ modelValue: item })).toEqualTypeOf<[CustomFileUploadItem | File | null | undefined]>()
    expectEmitPayloadType('update:modelValue', () => FileInput({ modelValue: [item], multiple: true })).toEqualTypeOf<[(CustomFileUploadItem | File)[] | null | undefined]>()
    expectSlotProps('file', () => FileInput({ modelValue: item })).toEqualTypeOf<{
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

  renderEach(FileInput, [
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
    const withIcon = await mountSuspended(FileInput)
    expect(withIcon.find('[data-slot="avatar-icon"]').exists()).toBe(true)

    const withoutIcon = await mountSuspended(FileInput, { props: { icon: false } })
    expect(withoutIcon.find('[data-slot="avatar-icon"]').exists()).toBe(false)
  })

  it('hides the icon when icon is false with variant button', async () => {
    const withIcon = await mountSuspended(FileInput, { props: { variant: 'button' } })
    expect(withIcon.find('[data-slot="file-input-icon"]').exists()).toBe(true)

    const withoutIcon = await mountSuspended(FileInput, { props: { variant: 'button', icon: false } })
    expect(withoutIcon.find('[data-slot="file-input-icon"]').exists()).toBe(false)
  })

  it('passes accessibility tests', async () => {
    const wrapper = await mountSuspended(FileInput, {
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
    const wrapper = await mountSuspended(FileInput, {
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
    const item: FileInputItem = {
      name: 'avatar.png',
      avatar: {
        src: 'https://example.com/avatar.png',
        alt: 'User avatar'
      }
    }
    const wrapper = await mountSuspended(FileInput, {
      props: { modelValue: item }
    })

    expect(wrapper.get('[data-slot="file-input-file-name"]').text()).toBe(item.name)
    expect(wrapper.get('[data-slot="file-input-file-leading-avatar"] img').attributes()).toMatchObject({
      src: item.avatar?.src,
      alt: item.avatar?.alt
    })
  })

  it('uses the file name as preview alt text', async () => {
    const wrapper = await mountSuspended(FileInput, {
      props: {
        modelValue: {
          name: 'avatar.png',
          avatar: { src: 'https://example.com/avatar.png' }
        }
      }
    })

    expect(wrapper.get('[data-slot="file-input-file-leading-avatar"] img').attributes('alt')).toBe('avatar.png')
  })

  it('hides custom item previews when fileImage is false', async () => {
    const wrapper = await mountSuspended(FileInput, {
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

    const fileAvatar = wrapper.findAllComponents(Avatar).find(component => component.attributes('data-slot') === 'file-input-file-leading-avatar')

    expect(wrapper.find('[data-slot="file-input-file-leading-avatar"] img').exists()).toBe(false)
    expect(fileAvatar?.props('icon')).toBe('i-lucide-file-text')
    expect(wrapper.text()).not.toContain('UA')
  })

  it('preserves custom file items when adding files', async () => {
    const item: CustomFileUploadItem = {
      id: 'file-1',
      name: 'existing.png',
      avatar: { src: 'https://example.com/existing.png' }
    }
    const wrapper = mount(FileInput, {
      props: {
        modelValue: [item],
        multiple: true
      }
    })
    const file = new File(['foo'], 'new.txt', { type: 'text/plain' })

    await setFilesOnInput(wrapper.find('input'), [file])

    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([item, file])
  })

  describe('dropzone', () => {
    const file = new File(['foo'], 'file.txt', { type: 'text/plain' })

    async function drag(wrapper: Awaited<ReturnType<typeof mountSuspended>>, types: string[]) {
      const data = new DataTransfer()
      data.items.add(file)
      const base = wrapper.find('[data-slot="file-input-base"]').element

      for (const type of types) {
        const event = new Event(type, { bubbles: true, cancelable: true })
        Object.defineProperty(event, 'dataTransfer', { value: data })
        base.dispatchEvent(event)
      }
      await flushPromises()
    }

    it('accepts drops once dropzone is enabled', async () => {
      const wrapper = await mountSuspended(FileInput, { props: { dropzone: false } })

      await wrapper.setProps({ dropzone: true })
      await drag(wrapper, ['dragenter', 'drop'])

      expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    })

    it('ignores drops once dropzone is disabled', async () => {
      const wrapper = await mountSuspended(FileInput, { props: { dropzone: true } })

      await wrapper.setProps({ dropzone: false })
      await drag(wrapper, ['dragenter', 'drop'])

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    it('clears the drag state when dropzone is disabled mid-drag', async () => {
      const wrapper = await mountSuspended(FileInput, { props: { dropzone: true } })
      const base = wrapper.find('[data-slot="file-input-base"]')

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
      const wrapper = mount(FileInput)
      const input = wrapper.find('input')
      const file1 = new File(['foo'], 'file1.txt', { type: 'text/plain' })
      const file2 = new File(['bar'], 'file2.txt', { type: 'text/plain' })
      await setFilesOnInput(input, [file1, file2])
      expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    })

    test('update:modelValue emits null when removing a single file', async () => {
      const wrapper = mount(FileInput, { props })
      await wrapper.find('button').trigger('click')
      expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toBeNull()
    })

    test('change event', async () => {
      const wrapper = mount(FileInput)
      const input = wrapper.find('input')
      const file1 = new File(['foo'], 'file1.txt', { type: 'text/plain' })
      const file2 = new File(['bar'], 'file2.txt', { type: 'text/plain' })
      await setFilesOnInput(input, [file1, file2])
      expect(wrapper.emitted('change')).toBeTruthy()
    })

    test('reject event', async () => {
      const wrapper = mount(FileInput, { props: { accept: 'image/*' }, attachTo: document.body })
      const file = new File(['foo'], 'file.pdf', { type: 'application/pdf' })
      const dataTransfer = { items: [{ kind: 'file', type: file.type }], files: [file] }
      await wrapper.find('[data-slot="file-input-base"]').trigger('drop', { dataTransfer })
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
        <UField name="value">
          <UFileInput v-model="state.value" id="input" />
        </UField>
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
