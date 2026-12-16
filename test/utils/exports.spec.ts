import { describe, it, expect, expectTypeOf } from 'vitest'
import * as date from '@ui-sdk/vue/date'
import * as color from '@ui-sdk/vue/color'
// The `@nuxt/ui` type entry
import type {
  AvatarEmits,
  AvatarLoadingStatus,
  ChangeDetails,
  CheckboxCheckedChangeReason,
  CheckboxEmits,
  CheckedState,
  CommitDetails,
  DialogOpenChangeDetails,
  DrawerEmits,
  DrawerOpenChangeReason,
  DrawerProps,
  NumberInputEmits,
  NumberInputValueChangeReason,
  PopoverEmits,
  PopoverOpenChangeReason,
  PopoverController,
  SliderEmits,
  SliderValueChangeDetails,
  SnapPoint,
  TimelineController,
  TimelineStatus,
  TimelineItem,
  TextEditorAdapter,
  TriggerMenuProps
} from '../../src/runtime/types'
import * as calendarParts from '../../src/runtime/parts/calendar'
import * as colorPickerParts from '../../src/runtime/parts/color-picker'
import * as drawerParts from '../../src/runtime/parts/drawer'
import * as fileInputParts from '../../src/runtime/parts/file-input'
import * as triggerMenuParts from '../../src/runtime/parts/trigger-menu'
import * as composables from '../../src/runtime/composables'
import * as agent from '../../src/runtime/composables/agent'
import type { PopoverController as ComposablesPopoverController, TimelineController as ComposablesTimelineController } from '../../src/runtime/composables/controllers'

describe('type exports', () => {
  it('types an event handler without `@ui-sdk/*`', () => {
    expectTypeOf<CheckboxEmits['checkedChange']>().toEqualTypeOf<[value: CheckedState, details: ChangeDetails<CheckboxCheckedChangeReason>]>()
    expectTypeOf<PopoverEmits['openChange'][1]>().toEqualTypeOf<ChangeDetails<PopoverOpenChangeReason>>()
    expectTypeOf<DrawerEmits['openChange'][1]>().toEqualTypeOf<DialogOpenChangeDetails<DrawerOpenChangeReason>>()
    expectTypeOf<SliderEmits['valueChange'][1]>().toEqualTypeOf<SliderValueChangeDetails>()
    expectTypeOf<NumberInputEmits['valueCommit'][1]>().toEqualTypeOf<CommitDetails<NumberInputValueChangeReason>>()
    expectTypeOf<AvatarEmits['loadingStatusChange'][0]>().toEqualTypeOf<AvatarLoadingStatus>()
  })

  it('types a prop value without `@ui-sdk/*`', () => {
    expectTypeOf<NonNullable<DrawerProps['snapPoint']>>().toEqualTypeOf<SnapPoint>()
    expectTypeOf<NonNullable<TriggerMenuProps['editor']>>().toEqualTypeOf<TextEditorAdapter>()
    expectTypeOf<NonNullable<TimelineItem['status']>>().toEqualTypeOf<TimelineStatus>()
  })

  it('exports the controller types', () => {
    expectTypeOf<PopoverController>().toEqualTypeOf<ComposablesPopoverController>()
    expectTypeOf<TimelineController>().toEqualTypeOf<ComposablesTimelineController>()
  })
})

describe('helper exports', () => {
  it('re-exports every date helper from `@nuxt/ui/calendar`', () => {
    for (const name of Object.keys(date)) {
      expect(calendarParts, name).toHaveProperty(name, date[name as keyof typeof date])
    }
  })

  it('re-exports every color helper from `@nuxt/ui/color-picker`', () => {
    for (const name of Object.keys(color)) {
      expect(colorPickerParts, name).toHaveProperty(name, color[name as keyof typeof color])
    }
  })

  it('re-exports the Drawer, TriggerMenu and FileInput helpers', () => {
    expect(drawerParts.sheetPhysics.ios).toBeTypeOf('object')
    expect(drawerParts.matchesSheet()).toBeTypeOf('boolean')
    expect(triggerMenuParts.textFieldAdapter).toBeTypeOf('function')
    expect(fileInputParts.formatFileSize(1536, 'en')).toBe('1.5 kB')
    expect(fileInputParts.relativePath(new File([], 'a.png'))).toBe('a.png')
  })

  it('re-exports `bindPersistentLayer` from `@nuxt/ui/composables`', () => {
    expect(composables.bindPersistentLayer).toBeTypeOf('function')
  })

  it('re-exports the agent bridge from `@nuxt/ui/agent` and `@nuxt/ui/composables`', () => {
    expect(agent.createAgent).toBeTypeOf('function')
    expect(agent.registerTools).toBeTypeOf('function')
    expect(agent.agentTools.map(tool => tool.name)).toEqual(['act', 'query', 'snapshot'])
    expect(composables.createAgent).toBe(agent.createAgent)
    expect(composables.registerTools).toBe(agent.registerTools)
    expect(composables.agentTools).toBe(agent.agentTools)
  })

  it('re-exports the observe and history helpers from `@nuxt/ui/agent`', () => {
    for (const name of ['observe', 'elementOf', 'withSource', 'createHistory', 'describeEntry', 'stageChanges'] as const) {
      expect(agent[name], name).toBeTypeOf('function')
      expect(composables[name], name).toBe(agent[name])
    }
  })
})
