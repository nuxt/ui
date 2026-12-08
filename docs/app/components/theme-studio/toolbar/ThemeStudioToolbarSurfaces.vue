<script setup lang="ts">
import { SHADE_LADDER, SURFACE_GROUPS, TINT_ROLES } from '../../../utils/theme/engine'
import type { WritableComputedRef } from 'vue'
import type { TintRole } from '../../../utils/theme/engine/extras'
import { keepPanelsOpen, paletteShade, toolbarPanelClass } from '../../../utils/theme/studio'

/**
 * The background, text and border shades the page takes from the neutral
 * ramp, and how much of its 400 each fill and border takes, one section per
 * group with its own reset. The tint of the colors closes it: the same fills
 * and borders on every other color.
 */
const props = defineProps<{
  /** Stacked in the mobile menu: the panel takes the trigger's width, like a select. */
  vertical?: boolean
}>()

const { rampChip } = useThemeStudio()
const { sections } = useTokenShades('neutral')
const { sections: opacitySections } = useTokenOpacities()
const { groupDirtyFlags } = useThemeStudioToolbar()
const studioIcons = useStudioIcons()

const groups = SURFACE_GROUPS.map((group) => {
  const groupSections = sections.filter(section => section.group === group.key)
  const groupOpacities = opacitySections.filter(section => section.group === group.key)
  const sliders = [...groupSections, ...groupOpacities].flatMap(section => Object.values(section.sliders))
  return {
    ...group,
    sections: groupSections,
    opacities: groupOpacities,
    dirty: computed(() => sliders.some(slider => slider.dirty.value)),
    reset: () => sliders.forEach(slider => slider.reset())
  }
})

// The shade a neutral token sits on in a mode, as a color
function shadeColor(token: string, mode: 'light' | 'dark') {
  const stop = SHADE_LADDER[sections.find(section => section.token === token)?.sliders[mode].model.value ?? 0]!
  return stop === 'white' || stop === 'black' ? stop : paletteShade(rampChip('neutral'), stop)
}

// What an opacity paints on the page of its mode: shade 400 mixed on the page color,
// in sRGB like the browser composites the translucent token
const swatches = computed(() => Object.fromEntries(opacitySections.map(section => [section.token, Object.fromEntries((['light', 'dark'] as const).map(mode => [
  mode,
  `color-mix(in srgb, ${shadeColor('--ui-bg-default', mode)}, ${paletteShade(rampChip('neutral'), 400)} ${section.sliders[mode].model.value}%)`
]))])))

const { layout, setLayout } = useTheme()

// The opacity of every color's fills and borders, the `soft`, `subtle` and
// `outline` variants, one slider per role for every color at once, except
// neutral and a color on a gray palette, which keep the neutral surfaces. Back on
// the library's recipe, the role leaves the layout
const tintRows: Array<{ role: TintRole, label: string }> = [
  { role: 'bg-soft', label: 'Soft' },
  { role: 'bg-strong', label: 'Strong' },
  { role: 'border-default', label: 'Border' },
  { role: 'border-strong', label: 'Ring' }
]
const tint = Object.fromEntries(tintRows.map(({ role }) => [role, computed({
  get: () => layout.value.tint?.[role] ?? TINT_ROLES[role],
  set: (value: number) => {
    const next = { ...layout.value.tint, [role]: value }
    if (value === TINT_ROLES[role]) Reflect.deleteProperty(next, role)
    setLayout({ ...layout.value, tint: Object.keys(next).length ? next : undefined })
  }
})])) as Record<TintRole, WritableComputedRef<number>>

const open = ref(false)
const dirty = groupDirtyFlags.surfaces

const content = computed(() => [...toolbarPanelClass(props.vertical), 'divide-y divide-default *:p-3'])
</script>

<template>
  <UPopover v-model:open="open" :content="{ align: 'center' }" :ui="{ content }" @open-change="keepPanelsOpen">
    <ThemeStudioToolbarTrigger
      label="Surfaces"
      :icon="studioIcons.layers"
      :dirty="dirty"
      :open="open"
      :class="vertical ? 'w-full' : 'w-38'"
      aria-label="Surfaces"
    />

    <template #content>
      <ThemeStudioSection
        v-for="group in groups"
        :key="group.key"
        :label="group.label"
        resettable
        :reset-dirty="group.dirty.value"
        @reset="group.reset"
      >
        <div class="flex flex-col gap-2">
          <ThemeStudioColorShadeGroup
            v-for="section in group.sections"
            :key="section.token"
            :label="section.label"
            :sliders="section.sliders"
            :chip="rampChip(section.ramp)"
          />

          <ThemeStudioColorShadeGroup
            v-for="section in group.opacities"
            :key="section.token"
            :label="section.label"
            :sliders="section.sliders"
            :swatches="swatches[section.token]"
            percent
          />
        </div>
      </ThemeStudioSection>

      <ThemeStudioSection label="Colors" section-key="tint">
        <div class="flex flex-col gap-2">
          <ThemeStudioRow
            v-for="row in tintRows"
            :key="row.role"
            v-model="tint[row.role].value"
            control="slider"
            :label="row.label"
            :max="100"
            unit="%"
            :aria-label="`${row.label} of the colors`"
          />
        </div>
      </ThemeStudioSection>
    </template>
  </UPopover>
</template>
