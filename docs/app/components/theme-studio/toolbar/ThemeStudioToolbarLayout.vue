<script setup lang="ts">
import { upperFirst } from 'scule'
import { keepPanels, toolbarPanelClass } from '../../../utils/theme/studio'
import type { Density, LayoutField, Tint } from '../../../utils/theme/engine/extras'
import { CONTROL_COLUMNS, CONTROL_SIZES, DENSITIES, LAYOUT_FIELDS, TINTS, controlBase, controlVariable } from '../../../utils/theme/engine/extras'

/**
 * The sizes of things and the states of controls. The density moves the
 * padding and gap of the whole control scale at once, and the scale editor
 * beside it opens every cell for the rest. Every value reads in px.
 */
const { layout, setLayout, radius, radiuses } = useTheme()

// `--ui-radius` is a rem length on a fixed ladder, read in px like the rest:
// `.125rem` doesn't fit the readout
const radiusPx = computed({
  get: () => radius.value * 16,
  set: (value: number) => (radius.value = value / 16)
})
// 1px reaches every entry, the list isn't evenly spaced since the `0.3125rem` default
const radiusStep = 1

const densityItems = DENSITIES.map(value => ({ label: upperFirst(value), value, defaultTag: value === 'default' }))

// the stock density is an absence, picking it clears the field
const density = computed({
  get: (): Density => layout.value.density ?? 'default',
  set: (value: Density) => setLayout({ ...layout.value, density: value === 'default' ? undefined : value })
})

const tintItems = TINTS.map(value => ({ label: upperFirst(value), value, defaultTag: value === 'default' }))

// The opacity of every color's fills and borders, the `soft`, `subtle` and
// `outline` variants: one choice writes the five roles of the six colors
const tint = computed({
  get: (): Tint => layout.value.tint ?? 'default',
  set: (value: Tint) => setLayout({ ...layout.value, tint: value === 'default' ? undefined : value })
})

/** Stored in px, read in px or %, the container in rem: four digits don't fit the readout. */
function fieldModel(key: LayoutField, scale: number) {
  return computed({
    get: () => (layout.value[key] ?? LAYOUT_FIELDS[key].default) / scale,
    set: (value: number) => setLayout({ ...layout.value, [key]: value * scale })
  })
}

const fields = (keys: LayoutField[]) => keys.map((key) => {
  const field = LAYOUT_FIELDS[key]
  const scale = key === 'containerWidth' ? 16 : 1
  return {
    key,
    ...field,
    min: field.min / scale,
    max: field.max / scale,
    step: field.step / scale,
    readout: key === 'containerWidth' ? 'rem' : field.unit === '%' ? '%' : 'px',
    model: fieldModel(key, scale)
  }
})

const controlFields = fields(['textStep'])
const pageFields = fields(['gutter', 'containerWidth', 'headerHeight'])
const stateFields = fields(['focusWidth', 'disabledOpacity'])

/** A cell of the scale, the density's value until it is typed over. */
function cellValue(variable: string) {
  return layout.value.scale?.[variable] ?? controlBase(variable, density.value)
}

function setCell(variable: string, input: HTMLInputElement) {
  const value = Number(input.value)
  if (input.value !== '' && Number.isFinite(value)) {
    setLayout({ ...layout.value, scale: { ...layout.value.scale, [variable]: value } })
  }
  // a rejected, clamped or unchanged value doesn't re-render, restate the cell
  input.value = String(cellValue(variable))
}

const rows = CONTROL_SIZES.map(size => ({
  size,
  cells: CONTROL_COLUMNS.map(column => ({ key: column.key, variable: controlVariable(column.key, size) }))
}))

const scaleEdited = computed(() => !!Object.keys(layout.value.scale ?? {}).length)

function clearScale() {
  setLayout({ ...layout.value, scale: undefined })
}

const props = defineProps<{
  /** Stacked in the mobile menu: the panel takes the trigger's width, like a select. */
  vertical?: boolean
}>()

const studioIcons = useStudioIcons()
const { groupDirtyFlags } = useThemeStudioToolbar()

const open = ref(false)
const scaleEditor = ref(false)
const dirty = groupDirtyFlags.layout

const content = computed(() => [...toolbarPanelClass(props.vertical), 'divide-y divide-default *:p-3'])
// beside the panel like the color editors, the grid is wider than it
const editorContent = { side: 'right' as const, align: 'start' as const, alignOffset: -8, collisionPadding: 8 }
</script>

<template>
  <UPopover v-model:open="open" :content="{ align: 'center', onInteractOutside: keepPanels }" :ui="{ content }">
    <ThemeStudioToolbarTrigger
      label="Variables"
      :icon="studioIcons.spacing"
      :dirty="dirty"
      :open="open"
      :class="vertical ? 'w-full' : 'w-38'"
      aria-label="Variables"
    />

    <template #content>
      <ThemeStudioSection label="Shape" section-key="radius">
        <ThemeStudioRow
          v-model="radiusPx"
          control="slider"
          label="Radius"
          aria-label="--ui-radius"
          :min="radiuses[0]! * 16"
          :max="radiuses.at(-1)! * 16"
          :step="radiusStep"
          unit="px"
        />
      </ThemeStudioSection>

      <ThemeStudioSection label="Tint" section-key="tint">
        <ThemeStudioRow
          v-model="tint"
          control="select"
          label="Fills"
          :control-icon="studioIcons.layers"
          :items="tintItems"
          aria-label="Tint of the color fills and borders"
        />
      </ThemeStudioSection>

      <ThemeStudioSection label="Controls" section-key="controls">
        <template #actions>
          <UPopover v-model:open="scaleEditor" :content="editorContent" :ui="{ content: 'max-w-[calc(100vw-2rem)] p-3' }">
            <UTooltip text="Edit scale" ignore-non-keyboard-focus>
              <UButton
                :icon="studioIcons.options"
                color="neutral"
                variant="ghost"
                size="sm"
                :active="scaleEditor"
                active-color="primary"
                active-variant="subtle"
                aria-label="Edit the control scale"
              />
            </UTooltip>

            <template #content>
              <ThemeStudioSection
                label="Control scale (px)"
                resettable
                :reset-dirty="scaleEdited"
                @reset="clearScale"
              >
                <!-- scrolls on a phone, the grid is wider than the viewport there -->
                <div class="grid grid-cols-[auto_repeat(7,3rem)] gap-1 items-center text-xs overflow-x-auto">
                  <span />
                  <span v-for="column in CONTROL_COLUMNS" :key="column.key" class="text-center text-muted">{{ column.label }}</span>

                  <template v-for="row in rows" :key="row.size">
                    <span class="pe-1 font-mono uppercase text-muted">{{ row.size }}</span>
                    <UInput
                      v-for="cell in row.cells"
                      :key="cell.variable"
                      :model-value="cellValue(cell.variable)"
                      type="number"
                      inputmode="decimal"
                      variant="soft"
                      size="xs"
                      :ui="{ base: ['px-1 text-center font-mono', layout.scale?.[cell.variable] !== undefined ? 'text-strong' : 'text-muted'] }"
                      :aria-label="cell.variable"
                      @change="setCell(cell.variable, $event.target as HTMLInputElement)"
                    />
                  </template>
                </div>
              </ThemeStudioSection>
            </template>
          </UPopover>
        </template>

        <ThemeStudioRow
          v-model="density"
          control="select"
          label="Density"
          :control-icon="studioIcons.proportions"
          :items="densityItems"
          aria-label="Control density"
        />

        <ThemeStudioRow
          v-for="field in controlFields"
          :key="field.key"
          v-model="field.model.value"
          control="slider"
          :label="field.label"
          :aria-label="field.variable"
          :min="field.min"
          :max="field.max"
          :step="field.step"
          :unit="field.readout"
        />
      </ThemeStudioSection>

      <ThemeStudioSection label="Page" section-key="page">
        <ThemeStudioRow
          v-for="field in pageFields"
          :key="field.key"
          v-model="field.model.value"
          control="slider"
          :label="field.label"
          :aria-label="field.variable"
          :min="field.min"
          :max="field.max"
          :step="field.step"
          :unit="field.readout"
        />
      </ThemeStudioSection>

      <ThemeStudioSection label="States" section-key="states">
        <ThemeStudioRow
          v-for="field in stateFields"
          :key="field.key"
          v-model="field.model.value"
          control="slider"
          :label="field.label"
          :aria-label="field.variable"
          :min="field.min"
          :max="field.max"
          :step="field.step"
          :unit="field.readout"
        />
      </ThemeStudioSection>
    </template>
  </UPopover>
</template>
