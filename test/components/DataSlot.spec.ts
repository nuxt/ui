import { describe, it, expect } from 'vitest'
import type { Component } from 'vue'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { UIcon } from '#components'

declare global {
  interface ImportMeta {
    glob: <T>(pattern: string | string[], options?: { eager?: boolean, import?: string, query?: string }) => Record<string, T>
  }
}

/**
 * Guards the convention documented in
 * `.github/contributing/component-structure.md#data-slot-on-the-root`:
 * a caller-supplied `data-slot` always wins on the component's root element
 * (the component's own name is only a fallback), and it must
 * not leak onto inner elements.
 *
 * Every component is mounted with `data-slot="probe"` and the probe must
 * appear exactly once, on the outermost rendered element.
 *
 * Only top-level components are covered — `content/`, `prose/` and
 * `color-mode/` components require module-specific context.
 */

// Components with no probe-able root by default, with the reason they are skipped.
const skip: Record<string, string> = {
  App: 'provider wrapper, renders slot content only',
  Theme: 'renderless, renders slot content only',
  Dialog: 'closed overlay, renders nothing by default',
  Menu: 'closed overlay, renders nothing by default',
  Popover: 'closed overlay, renders nothing by default',
  AlertDialog: 'closed overlay, renders nothing by default',
  Drawer: 'closed overlay, renders nothing by default',
  HoverCard: 'closed overlay, renders nothing by default',
  Tooltip: 'closed overlay, requires TooltipProvider',
  Toast: 'requires ToastProvider context',
  Toaster: 'teleported toast provider',
  DashboardSearch: 'closed modal, renders nothing by default',
  EditorEmojiMenu: 'renderless, requires editor context',
  EditorMentionMenu: 'renderless, requires editor context',
  EditorSuggestionMenu: 'renderless, requires editor context'
}

// Minimal props for components that cannot render bare.
const options: Record<string, { props?: any, slots?: any }> = {
  Chart: { props: { tooltip: false } },
  ChatReasoning: { props: { text: 'Reasoning' } },
  ChatShimmer: { props: { text: 'Loading' } },
  EditorToolbar: { props: { editor: { registerPlugin: () => {} } } },
  Form: { props: { state: {} } },
  Icon: { props: { name: 'i-lucide-check' } },
  TriggerMenu: { props: { triggers: [] } }
}

// `Icon` is imported through `#components` so each test environment resolves
// its own implementation (the Vue override does not depend on `@nuxt/icon`).
const modules = import.meta.glob<Component>(['../../src/runtime/components/*.vue', '!../../src/runtime/components/Icon.vue'], { eager: true, import: 'default' })

// The component name a root is expected to carry, read from the `../theme/<path>`
// import the same way `nuxt-ui/data-slot-namespace` derives it.
const namespaces: Record<string, string> = Object.fromEntries(
  Object.entries(import.meta.glob<string>('../../src/runtime/components/*.vue', { eager: true, query: '?raw', import: 'default' }))
    .map(([path, source]) => [path.split('/').pop()!.replace('.vue', ''), source.match(/import (?:type )?theme from '(?:\.\.\/)+theme\/([\w/-]+)'/)?.[1]])
    .filter((entry): entry is [string, string] => !!entry[1])
)

const entries = [...Object.entries(modules).map(([path, component]) => [path.split('/').pop()!.replace('.vue', ''), component] as const), ['Icon', UIcon] as const]
  .filter(([name]) => !(name in skip))
  .sort(([a], [b]) => a.localeCompare(b))

// Components on UI SDK parts, which own their `data-slot`: the caller's attributes go to a part, not the root.
const partOwned: Record<string, string> = {
  Accordion: 'the root is UI SDK\'s Accordion part, `data-slot="accordion"`',
  ChatReasoning: 'the root is UI SDK\'s Collapsible part, `data-slot="collapsible"`',
  ChatTool: 'the root is UI SDK\'s Collapsible part, `data-slot="collapsible"`',
  Collapsible: 'the root is UI SDK\'s Collapsible part, `data-slot="collapsible"`',
  Progress: 'the root is UI SDK\'s Progress part, `data-slot="progress"`',
  Meter: 'the root is UI SDK\'s Meter part, `data-slot="meter"`',
  Checkbox: 'the root is UI SDK\'s Field part, `data-slot="field"`, attributes land on the checkbox',
  CheckboxGroup: 'the root is UI SDK\'s CheckboxGroup part, `data-slot="checkbox-group"`',
  RadioGroup: 'the root is UI SDK\'s RadioGroup part, `data-slot="radio-group"`',
  Switch: 'the root is UI SDK\'s Field part, `data-slot="field"`, attributes land on the switch',
  Select: 'attributes land on the trigger, `class` on the root',
  Combobox: 'attributes land on the input, `class` on the root',
  Autocomplete: 'attributes land on the input, `class` on the root',
  Command: 'the root is UI SDK\'s Command part, `data-slot="command"`',
  Button: 'the root is UI SDK\'s Button part, `data-slot="button"`',
  Carousel: 'the root is UI SDK\'s Carousel part, `data-slot="carousel"`',
  Stepper: 'the root is UI SDK\'s Stepper part, `data-slot="stepper"`',
  Tabs: 'the root is UI SDK\'s Tabs part, `data-slot="tabs"`',
  Listbox: 'the root is UI SDK\'s Listbox part, `data-slot="listbox"`',
  Tree: 'the root is UI SDK\'s Tree part, `data-slot="tree"`',
  Pagination: 'the root is UI SDK\'s Pagination part, `data-slot="pagination"`',
  NavigationMenu: 'the root is UI SDK\'s NavigationMenu part, `data-slot="navigation-menu"`',
  ToggleGroup: 'the root is UI SDK\'s ToggleGroup part, `data-slot="toggle-group"`',
  NumberInput: 'the root is UI SDK\'s NumberInput part, `data-slot="number-input"`, attributes land on the input',
  OtpInput: 'the root is UI SDK\'s OTPInput part, `data-slot="otp-input"`, attributes land on the input',
  PasswordInput: 'the root is UI SDK\'s PasswordInput part, `data-slot="password-input"`, attributes land on the input',
  FileInput: 'the root is UI SDK\'s FileInput part, `data-slot="file-input"`, attributes land on the trigger',
  Field: 'the root is UI SDK\'s Field part, `data-slot="field"`',
  Input: 'the root is UI SDK\'s InputGroup part, `data-slot="input-group"`, attributes land on the input',
  Textarea: 'the root is UI SDK\'s InputGroup part, `data-slot="input-group"`, attributes land on the textarea',
  Calendar: 'the root is UI SDK\'s Calendar part, `data-slot="calendar"`',
  DateInput: 'the root is UI SDK\'s DateInput part, `data-slot="date-input"`',
  DatePicker: 'the root is UI SDK\'s DatePicker part, `data-slot="date-picker"`, attributes land on the start input',
  TimeInput: 'the root is UI SDK\'s TimeInput part, `data-slot="time-input"`',
  Slider: 'the root is UI SDK\'s Slider part, `data-slot="slider"`',
  Rating: 'the root is UI SDK\'s Rating part, `data-slot="rating"`',
  SegmentedControl: 'the root is UI SDK\'s SegmentedControl part, `data-slot="segmented-control"`',
  ColorPicker: 'the root is UI SDK\'s ColorPicker part, `data-slot="color-picker"`',
  Timeline: 'the root is UI SDK\'s Timeline part, `data-slot="timeline"`',
  Resizable: 'the root is UI SDK\'s Resizable part, `data-slot="resizable"`',
  Toolbar: 'the root is UI SDK\'s Toolbar part, `data-slot="toolbar"`',
  EditorToolbar: 'renders a UToolbar, `data-slot="toolbar"`',
  TriggerMenu: 'attributes land on the textarea, `class` on the root'
}

// Components whose root is UI SDK's Field part, which names it `field`.
const fieldRoot: Record<string, string> = {
  Checkbox: 'the checkbox and its label in a Field',
  Switch: 'the switch and its label in a Field'
}

// Components whose root is UI SDK's InputGroup part, which names it `input-group`.
const inputGroupRoot: Record<string, string> = {
  Input: 'the input in its group',
  Textarea: 'the textarea in its group'
}

// Components whose root is a `UToolbar`, which UI SDK's Toolbar part names `toolbar`.
const toolbarRoot: Record<string, string> = {
  EditorToolbar: 'renders a UToolbar'
}

// Components whose root is UI SDK's Collapsible part, which names it `collapsible`.
const collapsibleRoot: Record<string, string> = {
  ChatReasoning: 'the trigger and the panel in a Collapsible',
  ChatTool: 'the trigger and the panel in a Collapsible'
}

// Components whose root is a `UButton`, so a UI SDK part names it `button`.
const buttonRoot: Record<string, string> = {
  ChatPromptSubmit: 'renders a UButton',
  DashboardSearchButton: 'renders a UButton',
  DashboardSidebarCollapse: 'renders a UButton',
  DashboardSidebarToggle: 'renders a UButton',
  Toggle: 'renders a UButton'
}

// The first opening tag, read past a `>` inside a quoted attribute, like `has-[>:disabled]` in a class
const openingTag = /<[a-z](?:[^>"]|"[^"]*")*>/i

describe('data-slot', () => {
  it.each(entries.filter(([name]) => !(name in partOwned) && !(name in buttonRoot)))('%s forwards a caller data-slot to its root', async (name, component) => {
    const wrapper = await mountSuspended(component, {
      ...options[name],
      attrs: { 'data-slot': 'probe' }
    })

    const html = wrapper.html()
    expect(html.match(/data-slot="probe"/g), `${name}: caller data-slot must land exactly once`).toHaveLength(1)
    expect(html.match(openingTag)?.[0], `${name}: caller data-slot must land on the outermost element`).toContain('data-slot="probe"')
  })

  // Left to itself, the outermost element is named after the component:
  // `data-slot="card"`, the hook a stylesheet targets it by.
  it.each(entries.filter(([name]) => name in namespaces && !(name in buttonRoot) && !(name in fieldRoot) && !(name in inputGroupRoot) && !(name in toolbarRoot) && !(name in collapsibleRoot)))('%s names its root after the component', async (name, component) => {
    const wrapper = await mountSuspended(component, options[name])

    expect(wrapper.html().match(openingTag)?.[0]).toContain(`data-slot="${namespaces[name]}"`)
  })
})
