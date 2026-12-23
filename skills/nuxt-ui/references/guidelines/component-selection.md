# Component Selection

Decision matrices for choosing the right component. When in doubt, use the MCP `search-components` tool.

## Overlays

| Need | Component | Why |
|---|---|---|
| Focused task, form | `UDialog` | Blocks page interaction, centered, draws focus |
| Confirmation ("Are you sure?") | `UAlertDialog` | Cancel and confirm buttons, an async confirm keeps it open |
| Detail panel, settings, secondary content | `UDrawer` with `side="end"` | Slides from the edge, less interruptive than a dialog |
| Mobile-first bottom sheet | `UDrawer` | Natural mobile pattern, swipe to dismiss, snap points |
| Contextual info attached to a trigger | `UPopover` | No backdrop, positioned relative to trigger |
| Preview on hover | `UHoverCard` | Opens on hover or focus, for a link preview |
| Simple hover hint | `UTooltip` | Non-interactive, hover/focus only |

### Rules
- Use `UAlertDialog` for destructive confirmations, with `:confirm="{ label: 'Delete', color: 'error', onClick }"`
- Use `UDrawer side="end" size="sm" close` for detail views in dashboards (email preview, user profile)
- Use `UDrawer` for mobile navigation or action sheets
- `USidebar` opens a drawer on mobile by default (`mode="drawer"`), `mode="dialog"` opens a dialog
- For programmatic overlays, use `useOverlay()` instead of `v-model:open`, or the `controller` of the overlay to open it from anywhere
- Popups render in place, in the browser's top layer: no portal and no `z-index` to manage
- Never put interactive content (buttons, links) inside `UTooltip`

## Navigation

| Need | Component | Why |
|---|---|---|
| Primary site/app navigation | `UNavigationMenu` | Horizontal (header) or vertical (sidebar), children open in a panel |
| Docs sidebar with nested sections | `UNavigationAccordion` | Children expand inline below their parent |
| Switch between views on same page | `UTabs` | Content stays on page, no route change needed |
| Show current location in hierarchy | `UBreadcrumb` | Nested page structures |
| Search + keyboard-driven navigation | `UCommand` | Power users, global search |
| Contextual actions on a trigger element | `UMenu` | Action buttons, and right-click menus with its `#context` slot |
| Step-by-step process | `UStepper` | Multi-step forms, wizards |

### Rules
- Use `UNavigationMenu` with `orientation="vertical"` in sidebars, default horizontal in headers
- Use `UNavigationAccordion` for long nested trees like a docs sidebar
- Use `UTabs` when switching views that don't need their own URL
- Use route-based navigation (`to` prop) when views should have shareable URLs
- `UCommand` is typically opened via `Cmd+K` shortcut — use `defineShortcuts` to wire it up

## Inputs

| Need | Component | Why |
|---|---|---|
| Pick from a list | `USelect` | Add `input` for a search field, `multiple` for several values |
| Type to filter and pick from a list | `UCombobox` | The input filters the list, `create` adds a missing value |
| Free text with suggestions | `UAutocomplete` | The text is the value, suggestions fill it |
| Free text entry | `UInput` | Plain text, email, search |
| Password | `UPasswordInput` | Input with a show/hide button |
| Multi-line text | `UTextarea` | With `auto-resize` and `maxrows` |
| Numeric value with +/- controls | `UNumberInput` | Min/max/step constraints, `format` for currency |
| Date selection | `UDatePicker` | Typed input with a calendar popup, `mode="range"` for ranges |
| Inline calendar | `UCalendar` | Always visible, ISO date strings |
| Date or time typed in segments | `UDateInput`, `UTimeInput` | Keyboard-first segments |
| Tags / multi-value free text | `UCombobox` | `multiple` + `allow-custom-value` |
| Verification code | `UOtpInput` | Fixed-length code entry, one string value |
| Boolean toggle | `USwitch` | On/off, enable/disable |
| Boolean checkbox | `UCheckbox` | Single option with label |
| Multiple choices from a list | `UCheckboxGroup` | Multiple selection, vertical or horizontal |
| Single choice from a list (visible) | `URadioGroup` | All options visible, one selected |
| Single choice as buttons | `USegmentedControl` | Two to five short options in a row |
| Range value | `USlider` | Min/max with visual track |
| Rating | `URating` | Stars, `max` sets the count |
| Color value | `UColorPicker` | Hex/RGB/HSL picker |
| File upload | `UFileInput` | Button or drop area, the value is always a `File[]` |

### Rules
- Use `UAuthForm` for login/signup pages — handles fields, social providers, validation, and layout out of the box
- Use `USelect` for short, known lists (country, status, role), and `input` when the list is long
- Use `UCombobox` when the user types to filter, `UAutocomplete` when any text is a valid value
- Items are flat: `{ type: 'group', label, items }` for groups and `{ type: 'separator' }` between them. They use `value` and `label`, map other field names first
- Wrap all form inputs in `UField` for labels, descriptions, hints, and validation errors. Put `required` on the input, not the field
- Group related inline inputs with `UButtonGroup`

## Feedback

| Need | Component | Why |
|---|---|---|
| Ephemeral notification after action | `useToast()` | Auto-dismisses, stacks, non-blocking |
| Inline persistent message | `UAlert` | Stays visible, in-page context |
| App-wide announcement | `UBanner` | Sticky top bar, dismissible |
| Loading state | `USkeleton` | Placeholder shimmer while loading |
| Progress indicator | `UProgress` | Determinate or indeterminate progress |
| Reading in a range | `UMeter` | Storage used, a quota or a battery level |
| Breakdown of a total | `UMeterGroup` | One bar split into colored segments that add up to `max` |

### Rules
- Use `useToast()` for action feedback: "Item saved", "Email sent", "Error occurred"
- Use `UAlert` for contextual warnings in forms or sections
- Use `UBanner` for site-wide messages (maintenance, new feature)
- Never use a toast for information the user needs to act on — use an alert or dialog instead

## Markdown

When rendering Markdown (for instance with Comark), **prefer Prose components** — they are styled and tuned for Markdown contexts. Generic Nuxt UI components can also be used. `<Markdown>` from `@comark/vue` renders `ProseX` components when you pass `@nuxt/ui/components/prose` to its `components` prop. In Markdown, the `Prose` prefix can be omitted (`::callout`, `::steps`, etc.).

| Need | Use | Not |
|---|---|---|
| Note / warning / tip | `Callout` | `UAlert` |
| Tabbed content | `Tabs` + `TabsItem` | `UTabs` |
| Step-by-step list | `Steps` | custom list |
| Content card grid | `Card` + `CardGroup` | `UCard` |
| Collapsible section | `Collapsible` / `Accordion` | `UCollapsible` / `UAccordion` |
| Tabbed code blocks | `CodeGroup` | manual tabs |

### Rules
- Prose components use native Vue slots — Comark maps named `#slot` blocks directly to `<slot name="..." />`
- Theme via `appConfig.ui.prose.<name>` using the same override pattern as other Nuxt UI components
- `Callout` colors: `neutral` (default), `primary`, `secondary`, `info`, `success`, `warning`, `error`

## Layout containers

| Need | Component | Why |
|---|---|---|
| Grouped content with header/body/footer | `UCard` | Bordered/shadow container with slots |
| Rich content card with icon, badge, links | `UPageCard` | Extended card for grids — supports icon, badge, highlight, links |
| Marketing page section | `UPageSection` | Full-width section with headline, title, features |
| Page hero | `UPageHero` | Title + description + links + optional media |
| Call to action | `UPageCTA` | Highlighted section with action links |
| Feature grid | `UPageCard` in a `grid` element | Multi-column card grid |
| Centered content wrapper | `UContainer` | Max-width container |
| Collapsible section | `UCollapsible` | Animated expand/collapse |
| Accordion (multiple collapsibles) | `UAccordion` | FAQ, grouped collapsible content |
| Resizable side-by-side panes | `UResizable` | IDE-style layouts, resizable sidebars |

### Rules
- Don't overuse `UCard` — plain content with spacing is often better than wrapping everything in cards
- Use `UPageCard` instead of `UCard` when you need icon, badge, highlight, or links — it's designed for feature grids and landing pages
- Use `UPageSection` for marketing/landing page sections, not for app UI
- Use `UContainer` inside the scrolling body of a dashboard page for consistent content width
