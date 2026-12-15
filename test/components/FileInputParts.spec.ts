import { describe, it, expect, expectTypeOf } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import type { ComponentProps } from 'vue-component-type-helpers'
import UFileInput from '../../src/runtime/components/FileInput.vue'
import { FileInput, FileInputTrigger, FileInputDropzone, FileInputList, FileInputItem, FileInputItemRemove, unstyled } from '../../src/runtime/parts/file-input'

describe('FileInput parts', () => {
  const file = new File(['a'], 'notes.txt', { type: 'text/plain' })

  const Composed = defineComponent({
    props: { root: { type: Object, default: () => ({}) } },
    setup: props => () => h(FileInput, { defaultValue: [file], layout: 'list', ...props.root }, () => [
      h(FileInputDropzone, null, () => h(FileInputTrigger, { label: 'Browse' })),
      h(FileInputList, null, () => h(FileInputItem, null, {
        default: ({ state }: { state: { file: File } }) => [state.file.name, h(FileInputItemRemove)]
      }))
    ])
  })

  const classes = (wrapper: { find: (selector: string) => { classes: () => string[] } }, slot: string) => wrapper.find(`[data-slot="${slot}"]`).classes().sort()

  it('renders the DOM the app arranges', async () => {
    const wrapper = await mountSuspended(Composed)

    expect(wrapper.find('[data-slot="file-input"] > [data-slot="file-input-dropzone"] > [data-slot="file-input-trigger"]').exists()).toBe(true)
    expect(wrapper.find('[data-slot="file-input-item"]').text()).toBe('notes.txt')
    expect(wrapper.html()).toMatchSnapshot()
  })

  it('gives each part the classes UFileInput gives it', async () => {
    const parts = await mountSuspended(Composed)
    const input = await mountSuspended(UFileInput, { props: { defaultValue: [file], layout: 'list' } })

    for (const slot of ['file-input', 'file-input-dropzone', 'file-input-list', 'file-input-item']) {
      expect(classes(parts, slot), slot).toEqual(classes(input, slot))
    }
  })

  it('renders the trigger as a Button that opens the picker, where UFileInput stretches it over the box', async () => {
    const parts = await mountSuspended(Composed)
    const input = await mountSuspended(UFileInput, { props: { defaultValue: [file], layout: 'list' } })
    const trigger = parts.find('[data-slot="file-input-trigger"]')

    expect(trigger.element.tagName).toBe('BUTTON')
    expect(trigger.text()).toBe('Browse')
    expect(trigger.classes()).toEqual(expect.arrayContaining(['inline-flex', 'ring-accent-strong', '[--ui-accent:var(--ui-neutral)]']))
    expect(trigger.classes()).not.toContain('absolute')
    expect(input.find('[data-slot="file-input-trigger"]').classes()).toEqual(expect.arrayContaining(['absolute', 'inset-0']))
  })

  it('removes a file with the remove button, named for its file', async () => {
    const wrapper = await mountSuspended(Composed)
    const remove = wrapper.find('[data-slot="file-input-item-remove"]')

    expect(remove.attributes('aria-label')).toBe('Remove notes.txt')
    await remove.trigger('click')
    expect(wrapper.find('[data-slot="file-input-item"]').exists()).toBe(false)
  })

  it('takes `ui` and `class` on the root, and a `class` on each part', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(FileInput, { class: 'w-96', ui: { dropzone: 'rounded-xl' } }, () => h(FileInputDropzone, { class: 'min-h-48' }))
    }))

    expect(wrapper.find('[data-slot="file-input"]').classes()).toContain('w-96')
    expect(wrapper.find('[data-slot="file-input-dropzone"]').classes()).toEqual(expect.arrayContaining(['rounded-xl', 'min-h-48']))
  })

  it('exports the parts without a class too', async () => {
    const wrapper = await mountSuspended(defineComponent({
      setup: () => () => h(unstyled.Root, null, () => h(unstyled.Trigger, null, () => 'Browse'))
    }))

    expect(wrapper.find('[data-slot="file-input-trigger"]').attributes('class')).toBeUndefined()
    expect(wrapper.find('[data-slot="file-input-trigger"]').text()).toBe('Browse')
  })

  it('types the root with the options of UI SDK, and the remove button with the props of the Button', () => {
    type RootProps = ComponentProps<typeof FileInput>

    expectTypeOf<RootProps>().toHaveProperty('maxFiles')
    expectTypeOf<RootProps>().toHaveProperty('accept')
    expectTypeOf<RootProps>().toHaveProperty('ui')
    expectTypeOf<ComponentProps<typeof FileInputItemRemove>>().toHaveProperty('icon')
  })
})
