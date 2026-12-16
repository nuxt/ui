import { describe, it, expect, vi, test, expectTypeOf } from 'vitest'
import { axe } from 'vitest-axe'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { renderEach } from '../component-render'
import { flushPromises, mount } from '@vue/test-utils'
import { h } from 'vue'
import Avatar from '../../src/runtime/components/Avatar.vue'
import FileInput from '../../src/runtime/components/FileInput.vue'
import type { FileInputEmits, FileInputSlots } from '../../src/runtime/components/FileInput.vue'
import type { FormInputEvents } from '../../src/module'
import { renderForm } from '../utils/form'
import theme from '#build/ui/file-input'

// Mock URL.createObjectURL to return deterministic blob URLs
URL.createObjectURL = vi.fn((file: File | Blob) => {
  if (file instanceof File) {
    return `blob:mock-url-${file.name}`
  }
  return 'blob:mock-url-blob'
})
URL.revokeObjectURL = vi.fn()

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
  test('types the value as files', () => {
    expectTypeOf<FileInputEmits['update:modelValue']>().toEqualTypeOf<[value: File[]]>()
    expectTypeOf<Parameters<NonNullable<FileInputSlots['file']>>[0]>().branded.toEqualTypeOf<{
      file: File
      index: number
      removeFile: (file?: File) => void
    }>()
  })

  const layouts = Object.keys(theme.variants.layout) as any
  const positions = Object.keys(theme.variants.position) as any

  const modelValue = [new File([], 'file.png', { type: 'image/png' })]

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
    ...layouts.map((layout: string) => [`with layout ${layout}`, { props: { ...props, layout } }]),
    ...layouts.map((layout: string) => [`with layout ${layout} multiple`, { props: { ...props, layout, multiple: true } }]),
    ...positions.map((position: string) => [`with position ${position}`, { props: { ...props, position } }]),
    ...positions.map((position: string) => [`with position ${position} multiple`, { props: { ...props, position, multiple: true } }]),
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
    ['without fileImage', { props: { ...props, fileImage: false } }],
    ['without fileDelete', { props: { ...props, fileDelete: false } }],
    ['with ariaLabel', { attrs: { 'aria-label': 'Aria label' } }],
    ['with class', { props: { class: 'w-full gap-4' } }],
    ['with ui', { props: { ui: { dropzone: 'rounded-xl' } } }],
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

  it('previews image files only, and revokes a preview once its file is removed', async () => {
    const image = new File(['a'], 'photo.png', { type: 'image/png' })
    const text = new File(['b'], 'notes.txt', { type: 'text/plain' })
    const wrapper = await mountSuspended(FileInput, { props: { modelValue: [image, text], multiple: true, layout: 'list' } })

    const avatars = wrapper.findAll('[data-slot="file-input-file-leading-avatar"]')
    expect(avatars[0]!.find('img').attributes('src')).toBe('blob:mock-url-photo.png')
    expect(avatars[1]!.find('img').exists()).toBe(false)

    await wrapper.setProps({ modelValue: [text] })
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:mock-url-photo.png')
  })

  it('hides previews when fileImage is false', async () => {
    const wrapper = await mountSuspended(FileInput, { props: { modelValue, fileImage: false, fileIcon: 'i-lucide-file-text' } })

    const fileAvatar = wrapper.findAllComponents(Avatar).find(component => component.attributes('data-slot') === 'file-input-file-leading-avatar')

    expect(wrapper.find('[data-slot="file-input-file-leading-avatar"] img').exists()).toBe(false)
    expect(fileAvatar?.props('icon')).toBe('i-lucide-file-text')
  })

  it('names the trigger with the label and the remove buttons with their file', async () => {
    const wrapper = await mountSuspended(FileInput, { props: { modelValue, label: 'Drop your image here' } })

    expect(wrapper.get('[data-slot="file-input-trigger"]').text()).toBe('Drop your image here')
    expect(wrapper.get('[data-slot="file-input-item-remove"]').attributes('aria-label')).toBe('Remove file.png')
  })

  it('names the trigger with the label slot', async () => {
    const wrapper = await mountSuspended(FileInput, { slots: { label: () => 'Slot label' } })
    const trigger = wrapper.get('[data-slot="file-input-trigger"]')

    expect(wrapper.get(`[id="${trigger.attributes('aria-labelledby')}"]`).text()).toBe('Slot label')

    const button = await mountSuspended(FileInput, { props: { variant: 'button' }, slots: { label: () => 'Slot label' } })
    expect(button.get('[data-slot="file-input-trigger"]').text()).toBe('Slot label')
  })

  it('renders no trigger without interactive', async () => {
    const wrapper = await mountSuspended(FileInput, { props: { interactive: false } })

    expect(wrapper.find('[data-slot="file-input-trigger"]').exists()).toBe(false)
  })

  it('keeps its attributes without interactive', async () => {
    const wrapper = await mountSuspended(FileInput, { props: { interactive: false }, attrs: { 'data-testid': 'upload' } })

    expect(wrapper.find('[data-testid="upload"]').exists()).toBe(true)
  })

  it('opens the picker and removes files from the slots', async () => {
    const first = new File(['a'], 'first.txt', { type: 'text/plain' })
    const second = new File(['b'], 'second.txt', { type: 'text/plain' })
    const wrapper = mount(FileInput, {
      props: { defaultValue: [first, second], multiple: true, layout: 'list', interactive: false },
      slots: {
        'actions': ({ open }: { open: () => boolean }) => h('button', { 'data-test': 'open', 'onClick': () => open() }),
        'files-bottom': ({ removeFile }: { removeFile: (file?: File) => void }) => [
          h('button', { 'data-test': 'remove-first', 'onClick': () => removeFile(first) }),
          h('button', { 'data-test': 'clear', 'onClick': () => removeFile() })
        ]
      },
      attachTo: document.body
    })
    const click = vi.spyOn(HTMLInputElement.prototype, 'click').mockImplementation(() => {})

    await wrapper.get('[data-test="open"]').trigger('click')
    expect(click).toHaveBeenCalled()

    await wrapper.get('[data-test="remove-first"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([second])

    await wrapper.get('[data-test="clear"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([])

    click.mockRestore()
    wrapper.unmount()
  })

  it('exposes the controller', async () => {
    const file = new File(['a'], 'file.txt', { type: 'text/plain' })
    const wrapper = await mountSuspended(FileInput, { props: { multiple: true } })
    const { controller } = wrapper.vm as unknown as { controller: { addFiles: (files: File[]) => boolean, getValue: () => readonly File[] } }

    controller.addFiles([file])
    await flushPromises()

    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([file])
    expect(wrapper.findAll('[data-slot="file-input-item"]')).toHaveLength(1)
  })

  it('keeps the value when a change is canceled', async () => {
    const file = new File(['a'], 'file.txt', { type: 'text/plain' })
    const wrapper = mount(FileInput, {
      props: { onValueChange: (_value: File[], details: { cancel: () => void }) => details.cancel() }
    })

    await setFilesOnInput(wrapper.find('input[type="file"]'), [file])

    expect(wrapper.emitted('valueChange')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  describe('dropzone', () => {
    const file = new File(['foo'], 'file.txt', { type: 'text/plain' })

    async function drag(wrapper: Awaited<ReturnType<typeof mountSuspended>>, types: string[]) {
      const data = new DataTransfer()
      data.items.add(file)
      const base = wrapper.find('[data-slot="file-input-dropzone"]').element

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

    it('takes a null model as no files', async () => {
      const wrapper = await mountSuspended(FileInput, { props: { modelValue: [file] } })
      expect(wrapper.findAll('[data-slot="file-input-item"]')).toHaveLength(1)

      await wrapper.setProps({ modelValue: null })
      expect(wrapper.findAll('[data-slot="file-input-item"]')).toHaveLength(0)

      await drag(wrapper, ['dragenter', 'drop'])
      expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([file])
    })

    it('ignores drops once dropzone is disabled', async () => {
      const wrapper = await mountSuspended(FileInput, { props: { dropzone: true } })

      await wrapper.setProps({ dropzone: false })
      await drag(wrapper, ['dragenter', 'drop'])

      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    it('takes the files dropped anywhere on the page with `target: \'document\'`', async () => {
      const wrapper = await mountSuspended(FileInput, { props: { dropzone: { target: 'document' } }, attachTo: document.body })
      const data = new DataTransfer()
      data.items.add(file)

      for (const type of ['dragenter', 'drop']) {
        const event = new Event(type, { bubbles: true, cancelable: true })
        Object.defineProperty(event, 'dataTransfer', { value: data })
        document.body.dispatchEvent(event)
      }
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([file])
      wrapper.unmount()
    })

    it('takes the files pasted in its `pasteTarget`', async () => {
      const prompt = document.createElement('textarea')
      prompt.id = 'prompt'
      document.body.appendChild(prompt)
      const wrapper = await mountSuspended(FileInput, { props: { dropzone: { pasteTarget: '#prompt' } }, attachTo: document.body })
      await flushPromises()

      const event = new Event('paste', { bubbles: true, cancelable: true })
      Object.defineProperty(event, 'clipboardData', { value: { files: [file], items: [], getData: () => '' } })
      prompt.dispatchEvent(event)
      await flushPromises()

      expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([file])
      wrapper.unmount()
      prompt.remove()
    })

    it('clears the drag state when dropzone is disabled mid-drag', async () => {
      const wrapper = await mountSuspended(FileInput, { props: { dropzone: true } })
      const dropzone = () => wrapper.find('[data-slot="file-input-dropzone"]')

      await drag(wrapper, ['dragenter'])
      expect(dropzone().attributes('data-dragging')).toBe('')

      await wrapper.setProps({ dropzone: false })
      expect(dropzone().attributes('data-dragging')).toBeUndefined()

      await wrapper.setProps({ dropzone: true })
      await drag(wrapper, ['dragenter', 'dragleave'])
      expect(dropzone().attributes('data-dragging')).toBeUndefined()
    })
  })

  describe('emits', () => {
    test('update:modelValue event', async () => {
      const wrapper = mount(FileInput, { props: { multiple: true } })
      const file1 = new File(['foo'], 'file1.txt', { type: 'text/plain' })
      const file2 = new File(['bar'], 'file2.txt', { type: 'text/plain' })
      await setFilesOnInput(wrapper.find('input[type="file"]'), [file1, file2])
      expect(wrapper.emitted('update:modelValue')).toEqual([[[file1, file2]]])
    })

    test('update:modelValue emits no files when removing a single file', async () => {
      const wrapper = mount(FileInput, { props })
      await wrapper.find('[data-slot="file-input-item-remove"]').trigger('click')
      expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([])
    })

    test('valueChange event', async () => {
      const wrapper = mount(FileInput)
      const file = new File(['foo'], 'file.txt', { type: 'text/plain' })
      await setFilesOnInput(wrapper.find('input[type="file"]'), [file])
      expect(wrapper.emitted('valueChange')?.[0]?.[0]).toEqual([file])
      expect(wrapper.emitted('valueChange')?.[0]?.[1]).toMatchObject({ reason: 'picker', added: [file] })
    })

    test('change event when a file is removed', async () => {
      const wrapper = mount(FileInput, { props })
      await wrapper.find('[data-slot="file-input-item-remove"]').trigger('click')
      expect(wrapper.emitted('change')).toHaveLength(1)
      expect(wrapper.emitted('change')?.[0]?.[0]).toMatchObject({ type: 'change' })
    })

    test('reject event', async () => {
      const wrapper = mount(FileInput, { props: { accept: 'image/*' }, attachTo: document.body })
      const file = new File(['foo'], 'file.pdf', { type: 'application/pdf' })
      await setFilesOnInput(wrapper.find('input[type="file"]'), [file])
      expect(wrapper.emitted('reject')?.[0]?.[0]).toEqual([{ file, reasons: ['file-type'] }])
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
            const files: File[] = state.value ?? []
            if (!files.length || files.some(file => file.name !== 'valid')) {
              return [{ name: 'value', message: 'Error message' }]
            }

            return []
          }
        },
        slotTemplate: `
        <UField name="value">
          <UFileInput v-model="state.value" id="input" />
        </UField>
        `
      })
      const input = wrapper.find('input[type="file"]')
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
