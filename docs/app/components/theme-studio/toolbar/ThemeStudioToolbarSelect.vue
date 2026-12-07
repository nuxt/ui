<script setup lang="ts">
import { keepPanelsOpen, toolbarPanelClass } from '../../../utils/theme/studio'

/**
 * The toolbar's pick-one controls (preset, icons): the shared trigger
 * opening a plain listbox, the same shape as the popover panels beside them.
 * A select menu is a whole combobox with its own trigger styling; these
 * lists are a dozen rows at most.
 */
const props = defineProps<{
  /** Radius stops are numbers, icon sets are strings. */
  items: { label: string, value: string | number, icon?: string }[]
  /** The trigger's leading glyph. */
  icon?: string
  /** Overrides the dimmed leading glyph while clean (the preset chip stays primary). */
  leadingIconClass?: string
  dirty?: boolean
  /** Trigger text while no item matches the value (preset-less, or pre-mount). */
  placeholder?: string
  /** Stacked in the mobile menu: the list takes the trigger's width. */
  vertical?: boolean
  /** Hovering a row previews it on the page, picking it applies it. */
  preview?: boolean
  modelValue?: string | number
}>()

defineOptions({ inheritAttrs: false })

/** Local unless a caller binds it; drives the chevron rotation. */
const open = defineModel<boolean>('open', { default: false })

const attrs = useAttrs()

/** The selected row picked again, which the deselectable listbox reports as `null`. */
const emit = defineEmits<{
  'reselect': [value: string | number]
  'update:modelValue': [value: string | number]
}>()

// A plain prop and emit, not defineModel: a preview writes the value and
// the pick's restore puts the old one back outside the model, so the model's
// local copy still holds the previewed value and would swallow the pick.
const update = (value: string | number) => emit('update:modelValue', value)

const { show, cancel, commit, onPointermove, onKeydown } = useThemePreview({ intent: true })

// the applied value, held while a preview runs so the label and check stay on it
const applied = useHeldDuringPreview(() => props.modelValue)

const triggerLabel = computed(() => props.items.find(item => item.value === applied.value)?.label ?? props.placeholder)

// The listbox is deselectable so a press on the selected row reports `null`;
// a pick-one control keeps its value and just closes, but still reports the
// re-pick, which the preset control turns into a re-apply.
const selected = computed({
  get: () => applied.value ?? null,
  set: (value: string | number | null) => {
    const current = applied.value
    commit(() => {
      if (value !== null) update(value)
      else if (current !== undefined) emit('reselect', current)
    })
    open.value = false
  }
})

// The applied row previews nothing: a preset previewed over its own edits
// would drop them.
function onHighlight(value: string | number | null) {
  if (!props.preview) return
  show(value === null || value === applied.value ? undefined : () => update(value))
}

watch(open, (isOpen) => {
  if (!isOpen) cancel()
})
</script>

<template>
  <UPopover v-model:open="open" :content="{ align: 'center' }" :ui="{ content: toolbarPanelClass(vertical) }" @open-change="keepPanelsOpen">
    <ThemeStudioToolbarTrigger
      :label="triggerLabel"
      :icon="icon"
      :leading-icon-class="leadingIconClass"
      :dirty="dirty"
      :open="open"
      v-bind="attrs"
    />

    <template #content>
      <!-- the popover already frames the panel, the listbox only fills it;
           the wrapper tells a hover from the listbox's own highlight on open,
           in the capture phase so the move that highlights a row arms it.
           With virtual-focus, a hover moves the highlight like the keys do -->
      <div class="contents" @pointermove.capture="onPointermove" @keydown.capture="onKeydown">
        <UListbox
          v-model="selected"
          :items="items"
          virtual-focus
          deselectable
          :aria-label="(attrs['aria-label'] as string | undefined)"
          :ui="{ root: 'ring-0 focus-visible:outline-0 max-h-106' }"
          @highlight="onHighlight"
          @pointerleave="onHighlight(null)"
        >
          <template v-for="(_, name) in $slots" :key="name" #[name]="scope">
            <slot :name="name" v-bind="scope ?? {}" />
          </template>
        </UListbox>
      </div>
    </template>
  </UPopover>
</template>
