<script lang="ts">
import type { VNode, MaybeRef } from 'vue'
import type { AppConfig } from '@nuxt/schema'
import type { UseFileDialogReturn } from '@vueuse/core'
import theme from '#build/ui/file-upload'
import type { ButtonProps } from './Button.vue'
import type { AvatarProps } from './Avatar.vue'
import type { IconProps } from './Icon.vue'
import type { LinkPropsKeys } from './Link.vue'
import type { InputHTMLAttributes } from '../types/html'
import type { ComponentConfig } from '../types/tv'

type FileUpload = ComponentConfig<typeof theme, AppConfig, 'fileUpload'>

export interface FileUploadItem {
  name: string
  size?: number
  type?: string
  avatar?: AvatarProps
}

export interface FileUploadProps<M extends boolean = false, T extends FileUploadItem = File> extends /** @vue-ignore */ Pick<InputHTMLAttributes, 'form' | 'formaction' | 'formenctype' | 'formmethod' | 'formnovalidate' | 'formtarget'> {
  /**
   * The element or component this component should render as.
   * @defaultValue 'div'
   */
  as?: any
  id?: string
  name?: string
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
  color?: FileUpload['variants']['color']
  /**
   * The `button` variant is only available when `multiple` is `false`.
   * @defaultValue 'area'
   */
  variant?: FileUpload['variants']['variant']
  /**
   * @defaultValue 'md'
   */
  size?: FileUpload['variants']['size']
  /**
   * The layout of how files are displayed.
   * Only works when `variant` is `area`.
   * @defaultValue 'grid'
   */
  layout?: FileUpload['variants']['layout']
  /**
   * The position of the files.
   * Only works when `variant` is `area` and when `layout` is `list`.
   * @defaultValue 'outside'
   */
  position?: FileUpload['variants']['position']
  /** Highlight the ring color like a focus state. */
  highlight?: boolean
  /**
   * Specifies the allowed file types for the input. Provide a comma-separated list of MIME types or file extensions (e.g., "image/png,application/pdf,.jpg").
   * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/accept
   * @defaultValue '*'
   */
  accept?: string
  modelValue?: FileUploadFiles<T, M>
  multiple?: M & boolean
  /**
   * Reset the file input when the dialog is opened.
   * @defaultValue false
   */
  reset?: boolean
  /**
   * Create a zone that allows the user to drop files onto it.
   * @defaultValue true
   */
  dropzone?: boolean
  /**
   * Make the dropzone interactive when the user is clicking on it.
   * @defaultValue true
   */
  interactive?: boolean
  required?: boolean
  disabled?: boolean
  /**
   * The icon to display for the file.
   * @defaultValue appConfig.ui.icons.file
   * @IconifyIcon
   */
  fileIcon?: IconProps['name']
  /**
   * Preview the file (currently only `<img>` is rendered)
   * When set false, only `fileIcon` is displayed
   * @defaultValue true
   */
  fileImage?: boolean
  /**
   * Configure the delete button for the file.
   * When `layout` is `grid`, the default is `{ color: 'neutral', variant: 'solid', size: 'xs' }`{lang="ts-type"}
   * When `layout` is `list`, the default is `{ color: 'neutral', variant: 'link' }`{lang="ts-type"}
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
  class?: any
  ui?: FileUpload['slots']
}

export interface FileUploadEmits {
  change: [event: Event]
  reject: [files: File[]]
}

type FileUploadFiles<T, M> = (M extends true ? T[] : T) | null

export interface FileUploadSlots<M extends boolean = false, T extends FileUploadItem = File> {
  'default'?(props: {
    open: UseFileDialogReturn['open']
    removeFile: (index?: number) => void
    ui: FileUpload['ui']
  }): VNode[]
  'leading'?(props: { ui: FileUpload['ui'] }): VNode[]
  'label'?(props?: {}): VNode[]
  'description'?(props?: {}): VNode[]
  'actions'?(props: { files: FileUploadFiles<T | File, M> | undefined, open: UseFileDialogReturn['open'], removeFile: (index?: number) => void }): VNode[]
  'files'?(props: { files: FileUploadFiles<T | File, M>, removeFile: (index?: number) => void }): VNode[]
  'files-top'?(props: { files: FileUploadFiles<T | File, M>, open: UseFileDialogReturn['open'], removeFile: (index?: number) => void }): VNode[]
  'files-bottom'?(props: { files: FileUploadFiles<T | File, M>, open: UseFileDialogReturn['open'], removeFile: (index?: number) => void }): VNode[]
  'file'?(props: { file: T | File, index: number, removeFile: (index?: number) => void }): VNode[]
  'file-leading'?(props: { file: T | File, index: number, ui: FileUpload['ui'] }): VNode[]
  'file-name'?(props: { file: T | File, index: number }): VNode[]
  'file-size'?(props: { file: T | File, index: number }): VNode[]
  'file-trailing'?(props: { file: T | File, index: number, ui: FileUpload['ui'], removeFile: (index?: number) => void }): VNode[]
}
</script>

<script setup lang="ts" generic="M extends boolean = false, T extends FileUploadItem = File">
import { computed, onUnmounted, toRef, toRefs, watch } from 'vue'
import { Primitive, VisuallyHidden } from 'reka-ui'
import { createReusableTemplate } from '@vueuse/core'
import { useAppConfig } from '#imports'
import { useLocale } from '../composables/useLocale'
import { useComponentProps } from '../composables/useComponentProps'
import { useFormField } from '../composables/useFormField'
import { useFileUpload } from '../composables/useFileUpload'
import { formatFileSize } from '../utils/file'
import { tv } from '../utils/tv'
import UAvatar from './Avatar.vue'
import UButton from './Button.vue'
import UIcon from './Icon.vue'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<FileUploadProps<M, T>>(), {
  accept: '*',
  multiple: false as never,
  reset: false,
  dropzone: true,
  interactive: true,
  fileDelete: true,
  layout: 'grid',
  position: 'outside',
  preview: true,
  fileImage: true
})
const emits = defineEmits<FileUploadEmits>()
const slots = defineSlots<FileUploadSlots<M, T>>()

// eslint-disable-next-line vue/no-dupe-keys
const modelValue = defineModel<FileUploadFiles<T | File, M>>()

const props = useComponentProps<FileUploadProps<M, T>>('fileUpload', _props)

const appConfig = useAppConfig() as FileUpload['AppConfig']

const { t } = useLocale()

const [DefineFilesTemplate, ReuseFilesTemplate] = createReusableTemplate()

const { accept, multiple, reset } = toRefs(_props)

const { isDragging, open, inputRef, dropzoneRef } = useFileUpload({
  accept,
  reset,
  multiple: multiple as MaybeRef<boolean>,
  dropzone: toRef(() => props.dropzone) as MaybeRef<boolean>,
  onUpdate,
  onReject
})
const { emitFormInput, emitFormChange, id, name, size: formFieldSize, color: formFieldColor, highlight: formFieldHighlight, disabled: formFieldDisabled, ariaAttrs } = useFormField<FileUploadProps>(_props)

// eslint-disable-next-line vue/no-dupe-keys
const color = computed(() => formFieldColor.value ?? props.color)
// eslint-disable-next-line vue/no-dupe-keys
const highlight = computed(() => formFieldHighlight.value ?? props.highlight)
// eslint-disable-next-line vue/no-dupe-keys
const size = computed(() => formFieldSize.value ?? props.size)
// eslint-disable-next-line vue/no-dupe-keys
const disabled = computed(() => formFieldDisabled.value ?? props.disabled)
// eslint-disable-next-line vue/no-dupe-keys
const variant = computed(() => props.multiple ? 'area' : props.variant)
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
const ui = computed(() => tv({ extend: theme, ...(appConfig.ui?.fileUpload || {}) })({
  dropzone: props.dropzone,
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

function getFileAvatar(file: FileUploadItem): AvatarProps | undefined {
  return props.fileImage ? file.avatar : undefined
}

// Called on every render, so each file keeps one object URL until it leaves the model
const objectUrls = new Map<File, string>()

function getFilePreview(file: FileUploadItem): string | undefined {
  if (!props.fileImage) return undefined
  if (file.avatar?.src) return file.avatar.src
  if (!(file instanceof File)) return undefined

  let url = objectUrls.get(file)
  if (!url) {
    url = URL.createObjectURL(file)
    objectUrls.set(file, url)
  }

  return url
}

function setModelValue(value: T | File | (T | File)[] | null) {
  modelValue.value = value as FileUploadFiles<T | File, M>
}

function onUpdate(files: (T | File)[], reset = false) {
  // `useDropZone` is registered on mount regardless of state, so a disabled
  // control would still accept dropped files without this guard.
  if (disabled.value) {
    return
  }

  if (props.multiple) {
    const existingFiles = reset ? [] : (modelValue.value as (T | File)[]) || []
    setModelValue([...existingFiles, ...files])
  } else {
    setModelValue(files[0] ?? null)
  }

  // @ts-expect-error - 'target' does not exist in type 'EventInit'
  const event = new Event('change', { target: { value: modelValue.value } })
  emits('change', event)
  emitFormChange()
  emitFormInput()
}

function onReject(files: File[]) {
  if (disabled.value) {
    return
  }

  emits('reject', files)
}

function removeFile(index?: number) {
  if (!modelValue.value) {
    return
  }

  if (!props.multiple || index === undefined) {
    onUpdate([], true)

    dropzoneRef.value?.focus()
    return
  }

  const files = [...modelValue.value as (T | File)[]]
  files.splice(index, 1)

  onUpdate(files, true)

  dropzoneRef.value?.focus()
}

watch(modelValue, (newValue) => {
  const hasModelReset = props.multiple ? !(newValue as (T | File)[])?.length : !newValue

  if (hasModelReset && inputRef.value?.$el) {
    inputRef.value.$el.value = ''
  }
})

function revokeObjectUrls(keep: (T | File)[] = []) {
  for (const [file, url] of objectUrls) {
    if (!keep.includes(file)) {
      URL.revokeObjectURL(url)
      objectUrls.delete(file)
    }
  }
}

// The getter copies the files to also react to an array changed in place
watch(() => [modelValue.value ?? []].flat() as (T | File)[], files => revokeObjectUrls(files), { flush: 'post' })

onUnmounted(() => revokeObjectUrls())

defineExpose({
  inputRef: toRef(() => inputRef.value?.$el as HTMLInputElement),
  dropzoneRef
})
</script>

<template>
  <DefineFilesTemplate>
    <template v-if="props.preview && modelValue && (Array.isArray(modelValue) ? modelValue.length : true)">
      <slot name="files-top" :files="modelValue" :open="open" :remove-file="removeFile" />

      <div data-slot="files" :class="ui.files({ class: props.ui?.files })">
        <slot name="files" :files="modelValue" :remove-file="removeFile">
          <div v-for="(file, index) in Array.isArray(modelValue) ? modelValue : [modelValue]" :key="file.name" data-slot="file" :class="ui.file({ class: props.ui?.file })">
            <slot name="file" :file="file" :index="index" :remove-file="removeFile">
              <slot name="file-leading" :file="file" :index="index" :ui="ui">
                <UAvatar
                  :as="{ img: 'img' }"
                  :alt="file.name"
                  :icon="props.fileIcon || appConfig.ui.icons.file"
                  :size="size"
                  v-bind="getFileAvatar(file)"
                  :src="getFilePreview(file)"
                  data-slot="fileLeadingAvatar"
                  :class="ui.fileLeadingAvatar({ class: props.ui?.fileLeadingAvatar })"
                />
              </slot>

              <div data-slot="fileWrapper" :class="ui.fileWrapper({ class: props.ui?.fileWrapper })">
                <span data-slot="fileName" :class="ui.fileName({ class: props.ui?.fileName })">
                  <slot name="file-name" :file="file" :index="index">
                    {{ file.name }}
                  </slot>
                </span>

                <span data-slot="fileSize" :class="ui.fileSize({ class: props.ui?.fileSize })">
                  <slot name="file-size" :file="file" :index="index">
                    {{ formatFileSize(file.size) }}
                  </slot>
                </span>
              </div>

              <slot name="file-trailing" :file="file" :index="index" :ui="ui" :remove-file="removeFile">
                <UButton
                  v-if="props.fileDelete"
                  color="neutral"
                  v-bind="{
                    ...(layout === 'grid' ? {
                      variant: 'solid',
                      size: 'xs'
                    } : {
                      variant: 'link',
                      size
                    }),
                    ...typeof props.fileDelete === 'object' ? props.fileDelete : undefined
                  }"
                  :aria-label="t('fileUpload.removeFile', { filename: file.name })"
                  :trailing-icon="props.fileDeleteIcon || appConfig.ui.icons.close"
                  data-slot="fileTrailingButton"
                  :class="ui.fileTrailingButton({ class: props.ui?.fileTrailingButton })"
                  @click.stop.prevent="removeFile(index)"
                />
              </slot>
            </slot>
          </div>
        </slot>
      </div>

      <slot name="files-bottom" :files="modelValue" :open="open" :remove-file="removeFile" />
    </template>
  </DefineFilesTemplate>

  <Primitive :as="props.as" :data-slot="($attrs['data-slot'] as string | undefined) ?? 'root'" :class="ui.root({ class: [props.ui?.root, props.class] })">
    <slot :open="open" :remove-file="removeFile" :ui="ui">
      <component
        :is="variant === 'button' ? 'button' : 'div'"
        ref="dropzoneRef"
        :type="variant === 'button' ? 'button' : undefined"
        :role="variant === 'button' ? undefined : 'button'"
        :disabled="variant === 'button' ? disabled : undefined"
        :aria-disabled="variant === 'button' ? undefined : (disabled || undefined)"
        :data-dragging="isDragging"
        data-slot="base"
        :class="ui.base({ class: props.ui?.base })"
        :tabindex="props.interactive && !disabled ? 0 : -1"
        @click="props.interactive && !disabled && open()"
        @keydown.space.prevent
        @keyup.enter.space="props.interactive && !disabled && open()"
      >
        <ReuseFilesTemplate v-if="position === 'inside'" />

        <div v-if="position === 'inside' ? (!props.preview || (multiple ? !(modelValue as (T | File)[])?.length : !modelValue)) : true" data-slot="wrapper" :class="ui.wrapper({ class: props.ui?.wrapper })">
          <slot name="leading" :ui="ui">
            <template v-if="props.icon !== false">
              <UIcon v-if="variant === 'button'" :name="props.icon ?? appConfig.ui.icons.upload" data-slot="icon" :class="ui.icon({ class: props.ui?.icon })" />
              <UAvatar v-else :icon="props.icon ?? appConfig.ui.icons.upload" :size="size" data-slot="avatar" :class="ui.avatar({ class: props.ui?.avatar })" />
            </template>
          </slot>

          <template v-if="variant !== 'button'">
            <div v-if="props.label || !!slots.label" data-slot="label" :class="ui.label({ class: props.ui?.label })">
              <slot name="label">
                {{ props.label }}
              </slot>
            </div>
            <div v-if="props.description || !!slots.description" data-slot="description" :class="ui.description({ class: props.ui?.description })">
              <slot name="description">
                {{ props.description }}
              </slot>
            </div>

            <div v-if="!!slots.actions" data-slot="actions" :class="ui.actions({ class: props.ui?.actions })">
              <slot name="actions" :files="modelValue" :open="open" :remove-file="removeFile" />
            </div>
          </template>
        </div>
      </component>

      <ReuseFilesTemplate v-if="position === 'outside'" />
    </slot>

    <VisuallyHidden
      :id="id"
      ref="inputRef"
      as="input"
      type="file"
      feature="fully-hidden"
      :name="name"
      :accept="accept"
      :multiple="(multiple as boolean)"
      :required="props.required"
      :disabled="disabled"
      v-bind="{ ...$attrs, ...ariaAttrs, 'data-slot': undefined }"
    />
  </Primitive>
</template>
