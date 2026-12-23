<script lang="ts">
import type { VNode } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { CommitDetails } from '@ui-sdk/core'
import type { FileInputOptions, FileInputState, FileInputValueChangeDetails, FileInputValueChangeReason, FileInputDropzoneTarget, FileInputPasteTarget, FileRejection } from '@ui-sdk/vue/file-input'
import theme from '../theme/file-input'
import type { ButtonProps } from './Button.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { ComponentConfig } from '../types/tv'

type FileInput = ComponentConfig<typeof theme, AppConfig, 'fileInput'>

export type { FileRejection, FileRejectionReason, FileInputValueChangeDetails, FileInputValueChangeReason, FileInputChangeOptions, FileInputChange, FileInputDropzoneTarget, FileInputPasteTarget, FileLike, FileRules, FileInputState, FileInputDropzoneState, FileInputItemState, FileInputItemRemoveState } from '@ui-sdk/vue/file-input'

export interface FileInputProps extends Omit<FileInputOptions, 'value' | 'defaultValue' | 'onValueChange' | 'onReject'> {
  /** The id of the button that opens the picker. */
  id?: string
  /**
   * The icon to display. Set to `false` to hide the icon.
   * @defaultValue appConfig.ui.icons.upload
   * @IconifyIcon
   */
  icon?: IconProps['name'] | false
  label?: string
  description?: string
  /**
   * @defaultValue 'primary'
   */
  color?: FileInput['variants']['color']
  /**
   * The `button` variant is only available when `multiple` is `false`.
   * @defaultValue 'area'
   */
  variant?: FileInput['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: FileInput['variants']['size']
  /**
   * The layout of how files are displayed.
   * Only works when `variant` is `area`.
   * @defaultValue 'grid'
   */
  layout?: FileInput['variants']['layout']
  /**
   * The position of the files.
   * Only works when `variant` is `area` and when `layout` is `list`.
   * @defaultValue 'outside'
   */
  position?: FileInput['variants']['position']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  /**
   * Take the files dropped on the box and pasted while focus is inside it.
   * Pass `target: 'document'` to take files dropped anywhere on the page, and `pasteTarget` to take pastes from somewhere else too, like a text area.
   * @defaultValue true
   */
  dropzone?: boolean | { target?: FileInputDropzoneTarget, pasteTarget?: FileInputPasteTarget }
  /**
   * Open the picker on a click anywhere in the box.
   * Without it, open it from a button of your own with `open` in the slots.
   * @defaultValue true
   */
  interactive?: boolean
  /**
   * The icon to display for the file.
   * @defaultValue appConfig.ui.icons.file
   * @IconifyIcon
   */
  fileIcon?: IconProps['name']
  /**
   * Preview the image files. Without it, only `fileIcon` is displayed.
   * @defaultValue true
   */
  fileImage?: boolean
  /**
   * Configure the delete button for the file.
   * When `layout` is `grid`, the default is `{ color: 'neutral', variant: 'solid', size: 'xs' }`{lang="ts-type"}
   * When `layout` is `list`, the default is `{ color: 'neutral', variant: 'ghost', size: 'xs' }`{lang="ts-type"}
   */
  fileDelete?: boolean | Omit<ButtonProps, LinkPropsKeys>
  /**
   * The icon displayed to delete a file.
   * @defaultValue appConfig.ui.icons.close
   * @IconifyIcon
   */
  fileDeleteIcon?: IconProps['name']
  /**
   * Show the file preview/list after upload.
   * @defaultValue true
   */
  preview?: boolean
  /** The files at first, when uncontrolled. A form reset returns to them. */
  defaultValue?: File[]
  /** The files. Can be bound with `v-model`. `null` counts as no files. */
  modelValue?: File[] | null
  class?: any
  ui?: FileInput['slots']
}

export interface FileInputEmits {
  'update:modelValue': [value: File[]]
  'valueChange': [value: File[], details: FileInputValueChangeDetails]
  'change': [event: Event]
  'reject': [rejected: FileRejection[], details: CommitDetails<FileInputValueChangeReason>]
}

type FilesSlotProps = {
  files: File[]
  open: () => boolean
  removeFile: (file?: File) => void
}

type FileSlotProps = {
  file: File
  index: number
}

export interface FileInputSlots {
  'default'?(props: {
    open: () => boolean
    removeFile: (file?: File) => void
    state: FileInputState
    ui: FileInput['ui']
  }): VNode[]
  'leading'?(props: { ui: FileInput['ui'] }): VNode[]
  'label'?(props?: {}): VNode[]
  'description'?(props?: {}): VNode[]
  'actions'?(props: FilesSlotProps): VNode[]
  'files'?(props: Omit<FilesSlotProps, 'open'>): VNode[]
  'files-top'?(props: FilesSlotProps): VNode[]
  'files-bottom'?(props: FilesSlotProps): VNode[]
  'file'?(props: FileSlotProps & { removeFile: (file?: File) => void }): VNode[]
  'file-leading'?(props: FileSlotProps & { ui: FileInput['ui'] }): VNode[]
  'file-name'?(props: FileSlotProps): VNode[]
  'file-size'?(props: FileSlotProps): VNode[]
  'file-trailing'?(props: FileSlotProps & { ui: FileInput['ui'], removeFile: (file?: File) => void }): VNode[]
}
</script>

<script setup lang="ts">
import { computed, onScopeDispose, ref, toRef, useId, useTemplateRef, watch } from 'vue'
import { FileInput as FileInputRoot, FileInputDropzone, FileInputItem as FileInputItemPart, FileInputItemRemove, FileInputList, FileInputTrigger, createFileInputController, formatFileSize } from '@ui-sdk/vue/file-input'
import { createReusableTemplate } from '@vueuse/core'
import { useForwardProps } from '../composables/useForwardProps'
import { useComponentProps, useComponentOverrides, useThemeConfig } from '../composables/useComponentProps'
import { useFormField } from '../composables/useFormField'
import { useLocale } from '../composables/useLocale'
import { usePrefix } from '../composables/usePrefix'
import { omit } from '../utils'
import { useModelValue } from '../utils/field'
import { tv } from '../utils/tv'
import { useFileInputParts } from '../parts/file-input'
import UAvatar from './Avatar.vue'
import UButton from './Button.vue'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<FileInputProps>(), {
  dropzone: true,
  interactive: true,
  fileDelete: true,
  layout: 'grid',
  position: 'outside',
  preview: true,
  fileImage: true
})
const emits = defineEmits<FileInputEmits>()
const slots = defineSlots<FileInputSlots>()

const props = useComponentProps<FileInputProps>('fileInput', _props, theme)

const { t, code } = useLocale()
const prefix = usePrefix()
const appConfig = useThemeConfig() as FileInput['AppConfig']
const overrides = useComponentOverrides((ui: FileInput['AppConfig']['ui']) => ui.fileInput)

const rootProps = useForwardProps(props, ['accept', 'multiple', 'directory', 'capture', 'maxFiles', 'maxSize', 'minSize', 'validate', 'form', 'required', 'announcement', 'debug'])

const [DefineFilesTemplate, ReuseFilesTemplate] = createReusableTemplate()

const { emitFormInput, emitFormChange, name, size: formFieldSize, color: formFieldColor, highlight: formFieldHighlight, disabled: formFieldDisabled } = useFormField<FileInputProps>(_props)

// With `v-model` bound, a model set back to `undefined` or `null` empties the control
const model = useModelValue(() => props.modelValue, () => [])

// The caller's controller or our own, exposed to open the picker and add or remove files from a template ref
const ownController = createFileInputController()
const controller = computed(() => props.controller ?? ownController)

// The files UI SDK holds, for the slots and the previews: `modelValue` when controlled, the last change otherwise
const files = ref<File[]>(model.value ?? props.defaultValue ?? [])
watch(model, (value) => {
  if (value) {
    files.value = value
  }
})

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => formFieldSize.value ?? props.size)

const disabled = computed(() => formFieldDisabled.value ?? props.disabled)
// eslint-disable-next-line vue/no-dupe-keys
const variant = computed(() => props.multiple ? 'area' : props.variant)

// The trigger is named by the label: the visible one when the label slot renders it, a hidden copy otherwise
const labelId = useId()
const labelledBy = computed(() => !!slots.label && variant.value !== 'button' ? labelId : undefined)
// eslint-disable-next-line vue/no-dupe-keys
const layout = computed(() => props.variant === 'button' && !props.multiple ? 'grid' : props.layout)
// eslint-disable-next-line vue/no-dupe-keys
const position = computed(() => {
  if (layout.value === 'grid' && props.multiple) {
    return 'inside'
  }
  if (variant.value === 'button') {
    return 'outside'
  }

  return props.position
})

// eslint-disable-next-line vue/no-dupe-keys
const ui = computed(() => tv(theme, overrides.value)({
  dropzone: !!props.dropzone,
  interactive: props.interactive,
  color: color.value,
  size: size.value,
  variant: variant.value,
  layout: layout.value,
  position: position.value,
  multiple: props.multiple,
  highlight: highlight.value,
  disabled: disabled.value
}))

// The parts take the classes of their theme slot from here
useFileInputParts(ui, () => props.ui, ['dropzone', 'itemRemove'])

const hasFiles = computed(() => props.preview && files.value.length > 0)

// One object URL per image file, revoked once the file leaves the value
const previews = new Map<File, string>()

function getFilePreview(file: File): string | undefined {
  if (!props.fileImage || !file.type.startsWith('image/')) {
    return undefined
  }

  let url = previews.get(file)
  if (!url) {
    url = URL.createObjectURL(file)
    previews.set(file, url)
  }

  return url
}

watch(files, (value) => {
  for (const [file, url] of previews) {
    if (!value.includes(file)) {
      URL.revokeObjectURL(url)
      previews.delete(file)
    }
  }
})

onScopeDispose(() => {
  for (const url of previews.values()) {
    URL.revokeObjectURL(url)
  }
  previews.clear()
})

function open() {
  return controller.value.open()
}

function removeFile(file?: File) {
  if (file) {
    controller.value.removeFile(file)
  } else {
    controller.value.clear()
  }

  controller.value.focus()
}

function onValueChange(value: File[], details: FileInputValueChangeDetails) {
  emits('valueChange', value, details)
  if (details.canceled) {
    return
  }

  files.value = value
  emits('update:modelValue', value)

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  emits('change', new Event('change', { target: { value } }))

  // A form reset hides the errors, it doesn't validate
  if (details.reason !== 'reset') {
    emitFormChange()
    emitFormInput()
  }
}

function onReject(rejected: FileRejection[], details: CommitDetails<FileInputValueChangeReason>) {
  emits('reject', rejected, details)
}

const rootRef = useTemplateRef<{ $el: HTMLElement }>('rootRef')

defineExpose({
  inputRef: toRef(() => rootRef.value?.$el?.querySelector<HTMLInputElement>(':scope > input[type="file"]') ?? undefined),
  /** The controller of the file input: `getValue()`, `setValue(files)`, `addFiles(files)`, `removeFile(file)`, `clear()`, `open()` and `focus()`. */
  controller
})
</script>

<template>
  <DefineFilesTemplate>
    <template v-if="hasFiles">
      <slot name="files-top" :files="files" :open="open" :remove-file="removeFile" />

      <slot name="files" :files="files" :remove-file="removeFile">
        <FileInputList>
          <FileInputItemPart v-slot="{ state: item }">
            <slot name="file" :file="item.file" :index="item.index" :remove-file="removeFile">
              <slot name="file-leading" :file="item.file" :index="item.index" :ui="ui">
                <UAvatar
                  :as="{ img: 'img' }"
                  :alt="item.file.name"
                  :icon="props.fileIcon || appConfig.ui.icons.file"
                  :size="size"
                  :src="getFilePreview(item.file)"
                  data-slot="file-input-file-leading-avatar"
                  :class="ui.fileLeadingAvatar({ class: props.ui?.fileLeadingAvatar })"
                />
              </slot>

              <div data-slot="file-input-file-wrapper" :class="ui.fileWrapper({ class: props.ui?.fileWrapper })">
                <span data-slot="file-input-file-name" :class="ui.fileName({ class: props.ui?.fileName })">
                  <slot name="file-name" :file="item.file" :index="item.index">
                    {{ item.file.name }}
                  </slot>
                </span>

                <span data-slot="file-input-file-size" :class="ui.fileSize({ class: props.ui?.fileSize })">
                  <slot name="file-size" :file="item.file" :index="item.index">
                    {{ formatFileSize(item.file.size, code) }}
                  </slot>
                </span>
              </div>

              <slot name="file-trailing" :file="item.file" :index="item.index" :ui="ui" :remove-file="removeFile">
                <FileInputItemRemove v-if="props.fileDelete">
                  <template #render="{ props: part }">
                    <UButton
                      color="neutral"
                      v-bind="{
                        ...(layout === 'grid' ? {
                          variant: 'solid',
                          size: 'xs'
                        } : {
                          variant: 'ghost',
                          size: 'xs'
                        }),
                        ...(typeof props.fileDelete === 'object' ? omit(props.fileDelete, ['class']) : {}),
                        ...part
                      }"
                      :aria-label="t('fileInput.removeFile', { filename: item.file.name })"
                      :icon="props.fileDeleteIcon || appConfig.ui.icons.close"
                      data-slot="file-input-item-remove"
                      :class="ui.itemRemove({ class: [props.ui?.itemRemove, typeof props.fileDelete === 'object' && props.fileDelete.class] })"
                    />
                  </template>
                </FileInputItemRemove>
              </slot>
            </slot>
          </FileInputItemPart>
        </FileInputList>
      </slot>

      <slot name="files-bottom" :files="files" :open="open" :remove-file="removeFile" />
    </template>
  </DefineFilesTemplate>

  <FileInputRoot
    ref="rootRef"
    v-slot="{ state }"
    v-bind="{ ...rootProps, ...(props.interactive ? {} : $attrs) }"
    :value="model"
    :default-value="props.defaultValue"
    :name="name"
    :disabled="disabled"
    :controller="controller"
    :class="props.class"
    @value-change="onValueChange"
    @reject="onReject"
  >
    <slot :open="open" :remove-file="removeFile" :state="state" :ui="ui">
      <component :is="props.dropzone ? FileInputDropzone : 'div'" v-bind="typeof props.dropzone === 'object' ? props.dropzone : {}" data-slot="file-input-dropzone" :class="ui.dropzone({ class: props.ui?.dropzone })">
        <FileInputTrigger v-if="props.interactive" :id="props.id" :aria-labelledby="labelledBy" v-bind="$attrs" :class="ui.trigger({ class: props.ui?.trigger })">
          <span v-if="!labelledBy && (props.label || !!slots.label)" :class="prefix('sr-only')">
            <slot name="label">{{ props.label }}</slot>
          </span>
        </FileInputTrigger>

        <ReuseFilesTemplate v-if="position === 'inside'" />

        <div v-if="position === 'inside' ? !hasFiles : true" data-slot="file-input-wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
          <slot name="leading" :ui="ui">
            <template v-if="props.icon !== false">
              <UIcon v-if="variant === 'button'" :name="props.icon ?? appConfig.ui.icons.upload" data-slot="file-input-icon" :class="ui.icon({ class: props.ui?.icon })" />
              <UAvatar v-else :icon="props.icon ?? appConfig.ui.icons.upload" :size="size" data-slot="file-input-avatar" :class="ui.avatar({ class: props.ui?.avatar })" />
            </template>
          </slot>

          <template v-if="variant !== 'button'">
            <div v-if="props.label || !!slots.label" :id="labelledBy" data-slot="file-input-label" :class="ui.label({ class: props.ui?.label })">
              <slot name="label">
                {{ props.label }}
              </slot>
            </div>
            <div v-if="props.description || !!slots.description" data-slot="file-input-description" :class="ui.description({ class: props.ui?.description })">
              <slot name="description">
                {{ props.description }}
              </slot>
            </div>

            <div v-if="!!slots.actions" data-slot="file-input-actions" :class="ui.actions({ class: props.ui?.actions })">
              <slot name="actions" :files="files" :open="open" :remove-file="removeFile" />
            </div>
          </template>
        </div>
      </component>

      <ReuseFilesTemplate v-if="position === 'outside'" />
    </slot>
  </FileInputRoot>
</template>
