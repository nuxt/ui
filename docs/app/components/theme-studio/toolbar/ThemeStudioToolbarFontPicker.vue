<script setup lang="ts">
/**
 * A font family picker: the curated shortlist grouped by category up front,
 * with a search box over the full Google Fonts catalog (fetched lazily on
 * first open). Rows render themselves in their own face, and each result
 * batch loads its preview faces, debounced so keystrokes don't fan out into
 * stylesheet requests.
 *
 * Every instance offers all three categories. The stacks are independent, so
 * the slot a picker fills says nothing about which face belongs in it.
 */
import { watchDebounced } from '@vueuse/core'
import { loadFontPreviews, keepPanels } from '../../../utils/theme/studio'
import type { FontCategory } from '../../../utils/theme/studio'

const props = defineProps<{
  /** The shortlist offered before the user searches. */
  curated: Array<{ name: string, category: FontCategory }>
  /** The value that wears the (Default) tag. */
  defaultValue?: string
  /** Prepend an "Inherit" option, for the stacks that may follow the body. */
  inherit?: boolean
  ariaLabel?: string
  modelValue: string
}>()

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

// A plain prop and emit, not defineModel: a preview writes the value and
// the pick's restore puts the old one back outside the model, so the model's
// local copy still holds the previewed value and would swallow the pick.
const update = (value: string) => emit('update:modelValue', value)

const { status, load, search } = useGoogleFonts()
// the studio chrome skins to the applied pack, the search glyph included
const appConfig = useAppConfig()

const open = ref(false)
const query = ref('')

// Hovering a face previews it on the page, picking it applies it. The
// trigger and the check stay on the applied face meanwhile.
const { show, cancel, commit, onPointermove, onKeydown } = useThemePreview({ intent: true })
const applied = useHeldDuringPreview(() => props.modelValue)
const selected = computed({
  get: () => applied.value,
  set: (value: string) => commit(() => update(value))
})

// The pointer and key listeners aren't content props, they fall through to
// the panel element (the search input sits inside it). Capture phase, so the
// move or key that highlights a row arms the preview before the row reports.
const content = {
  sideOffset: 5,
  ...({ onPointermoveCapture: onPointermove, onKeydownCapture: onKeydown, onPointerleave: () => show() } as object)
}

function onHighlight(value: string | null) {
  show(!value || value === applied.value ? undefined : () => update(value))
}

// A press inside another studio panel keeps the list open
function onOpenChange(value: boolean, details: { event?: Event, cancel: () => void }) {
  if (!value && details.event) {
    keepPanels(details.event)
    if (details.event.defaultPrevented) {
      details.cancel()
    }
  }
}

// A stale query would flash old results on reopen; the catalog fetch only
// starts once someone actually reaches for the picker.
watch(open, (value) => {
  if (value) {
    query.value = ''
    load()
  } else {
    cancel()
  }
})

const results = computed(() => open.value ? search(query.value) : [])

/**
 * The metadata endpoint reports `Sans Serif` / `Serif` / `Monospace` /
 * `Display` / `Handwriting`, the developer API the same in lowercase.
 */
function categoryOf(raw: string): FontCategory {
  const category = raw.toLowerCase()
  if (category.startsWith('mono')) return 'Mono'
  if (category === 'serif') return 'Serif'
  return 'Sans'
}

type FontItem = { label: string, value: string }
type FontEntry = FontItem | { type: 'group', label: string, items: FontItem[] }

/** One group per category, named by its category. */
function group(entries: Array<{ name: string, category: FontCategory }>): FontEntry[] {
  return (['Sans', 'Serif', 'Mono'] as const)
    .map(category => ({ category, entries: entries.filter(entry => entry.category === category) }))
    .filter(({ entries }) => entries.length)
    .map(({ category, entries }) => ({
      type: 'group' as const,
      label: category,
      items: entries.map(entry => ({ label: entry.name, value: entry.name }))
    }))
}

const items = computed<FontEntry[]>(() => {
  if (query.value.trim()) {
    return group(results.value.map(font => ({ name: font.name, category: categoryOf(font.category) })))
  }
  const curated = [...props.curated]
  // A searched pick isn't in the shortlist, pin it on top so the selection
  // stays visible (and deselectable) on reopen.
  if (applied.value !== 'inherit' && !curated.some(entry => entry.name === applied.value)) {
    curated.unshift({ name: applied.value, category: 'Sans' })
  }
  return [
    ...(props.inherit ? [{ label: 'Inherit', value: 'inherit' }] : []),
    ...group(curated)
  ]
})

watchDebounced(results, value => loadFontPreviews(value.map(font => font.name)), { debounce: 250 })

const empty = computed(() => {
  if (status.value === 'loading') return 'Loading the Google Fonts catalog…'
  if (status.value === 'error') return 'Couldn’t load the Google Fonts catalog'
  return 'No fonts match your search'
})

/** Rows preview themselves; `inherit` has no face of its own to show. */
function faceOf(value?: string) {
  return !value || value === 'inherit' ? undefined : { fontFamily: `'${value}', sans-serif` }
}
</script>

<template>
  <USelect
    v-model:open="open"
    v-model:query="query"
    :model-value="selected"
    :items="items"
    :filter="false"
    :content="content"
    :input="{ placeholder: 'Search Google Fonts…', icon: appConfig.ui.icons.search }"
    :aria-label="ariaLabel"
    size="sm"
    class="w-full"
    :ui="{ content: 'w-(--anchor-width)' }"
    @update:model-value="value => value && (selected = value)"
    @highlight="onHighlight"
    @open-change="onOpenChange"
  >
    <!-- No inline face on the trigger: the panel already renders in the body
         font, so the name inherits it. -->
    <template #default>
      <span class="truncate">{{ applied === 'inherit' ? 'Inherit' : applied }}</span>
    </template>

    <template #item-label="{ item }">
      <span :style="faceOf(item.value)">{{ item.label }}</span><span v-if="item.value && item.value === defaultValue" class="text-faint">&nbsp;(Default)</span>
    </template>

    <template #item-description="{ item }">
      <span
        v-if="item.value && item.value !== 'inherit'"
        class="text-xs text-muted truncate"
        :style="faceOf(item.value)"
      >Grumpy wizards make toxic brew</span>
    </template>

    <template #empty>
      {{ empty }}
    </template>
  </USelect>
</template>
