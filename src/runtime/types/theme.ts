import type { SlotClass, TVVariants, UIColors } from './tv'
import type * as ui from '#build/ui'
import type icons from '../theme/icons'
import type * as ComponentTypes from './index'

/**
 * The themes of your own components, by the name they're read under, so their
 * `app.config.ui`, `<UTheme :ui>` and `<UTheme :variants>` keys are typed:
 * `declare module '@nuxt/ui' { interface CustomThemes { acmeStat: typeof theme } }`.
 * Their `<UTheme :props>` keys go in `ThemeDefaults`.
 */
export interface CustomThemes {}

type AllThemes = typeof ui & CustomThemes

type ThemeSlotOverrides<T> = T extends { slots: infer S extends Record<string, any> }
  ? { [K in keyof S]?: SlotClass }
  : { [K in keyof T]?: T[K] extends any[] ? SlotClass : T[K] extends Record<string, any> ? ThemeSlotOverrides<T[K]> : SlotClass }

/**
 * Flat slot-class override shape: `{ button: { root: '...' }, modal: {...} }`.
 * Powers the `:ui` prop on `<UTheme>`, which remains the recommended way to
 * scope class overrides without touching component prop defaults.
 */
export type ThemeUI = {
  [K in keyof AllThemes]?: ThemeSlotOverrides<AllThemes[K]>
}

/**
 * Per-component variant values, the `variants` of `app.config.ui.<c>`:
 * `{ button: { variant: { soft: { root: 'rounded-full' } } } }`. Powers the
 * `:variants` prop on `<UTheme>`.
 */
export type ThemeVariants = {
  [K in keyof AllThemes]?: K extends 'prose'
    ? { [P in keyof AllThemes[K]]?: TVVariants<AllThemes[K][P]> }
    : TVVariants<AllThemes[K]>
}

/**
 * Icon names by key, the shape of `app.config.ui.icons`. Powers the `:icons`
 * prop on `<UTheme>`.
 */
export type ThemeIcons = Partial<Record<keyof typeof icons | (string & {}), string>>

/**
 * App-wide defaults for the `'*'` key of `<UTheme :props>` and
 * `app.config.ui.defaultVariants`. They replace the library-wide `primary` and
 * `md`, so a component with its own default color or size keeps it.
 */
export interface ThemeDefaultVariants {
  color?: 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'error' | 'neutral' | Extract<keyof UIColors, string>
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
}

// Its own interface, so the quoted `'*'` key doesn't force quotes on the component keys
interface ThemeGlobalDefaults {
  '*'?: ThemeDefaultVariants
}

/**
 * Strict per-component defaults shape used by `<UTheme :props>`. Authored as
 * a flat interface with literal keys (rather than a mapped type) so editors —
 * Volar in particular — surface key completions inside template inline
 * objects (`:props="{ button: { … } }"`). Volar reliably iterates interface
 * members but not mapped-type members in this position.
 *
 * Keys mirror the theme registry exposed by `#build/ui` (see
 * `src/templates.ts`): every themable component gets one camelCase entry
 * whose value is a `Partial` of that component's `<PascalCase>Props`.
 */
export interface ThemeDefaults extends ThemeGlobalDefaults {
  accordion?: Partial<ComponentTypes.AccordionProps>
  alert?: Partial<ComponentTypes.AlertProps>
  alertDialog?: Partial<ComponentTypes.AlertDialogProps>
  authForm?: Partial<ComponentTypes.AuthFormProps>
  autocomplete?: Partial<ComponentTypes.AutocompleteProps>
  avatar?: Partial<ComponentTypes.AvatarProps>
  avatarGroup?: Partial<ComponentTypes.AvatarGroupProps>
  badge?: Partial<ComponentTypes.BadgeProps>
  banner?: Partial<ComponentTypes.BannerProps>
  blogPost?: Partial<ComponentTypes.BlogPostProps>
  blogPosts?: Partial<ComponentTypes.BlogPostsProps>
  breadcrumb?: Partial<ComponentTypes.BreadcrumbProps>
  button?: Partial<ComponentTypes.ButtonProps>
  calendar?: Partial<ComponentTypes.CalendarProps>
  card?: Partial<ComponentTypes.CardProps>
  carousel?: Partial<ComponentTypes.CarouselProps>
  changelogVersion?: Partial<ComponentTypes.ChangelogVersionProps>
  changelogVersions?: Partial<ComponentTypes.ChangelogVersionsProps>
  chart?: Partial<ComponentTypes.ChartProps>
  chatAttachment?: Partial<ComponentTypes.ChatAttachmentProps>
  chatMessage?: Partial<ComponentTypes.ChatMessageProps>
  chatMessages?: Partial<ComponentTypes.ChatMessagesProps>
  chatPalette?: Partial<ComponentTypes.ChatPaletteProps>
  chatPrompt?: Partial<ComponentTypes.ChatPromptProps>
  chatPromptSubmit?: Partial<ComponentTypes.ChatPromptSubmitProps>
  chatReasoning?: Partial<ComponentTypes.ChatReasoningProps>
  chatShimmer?: Partial<ComponentTypes.ChatShimmerProps>
  chatTool?: Partial<ComponentTypes.ChatToolProps>
  checkbox?: Partial<ComponentTypes.CheckboxProps>
  checkboxGroup?: Partial<ComponentTypes.CheckboxGroupProps>
  chip?: Partial<ComponentTypes.ChipProps>
  collapsible?: Partial<ComponentTypes.CollapsibleProps>
  colorPicker?: Partial<ComponentTypes.ColorPickerProps>
  command?: Partial<ComponentTypes.CommandProps>
  container?: Partial<ComponentTypes.ContainerProps>
  contentNavigation?: Partial<ComponentTypes.ContentNavigationProps>
  contentSearch?: Partial<ComponentTypes.ContentSearchProps>
  contentSearchButton?: Partial<ComponentTypes.ContentSearchButtonProps>
  pageSurround?: Partial<ComponentTypes.PageSurroundProps>
  pageToc?: Partial<ComponentTypes.PageTocProps>
  contextMenu?: Partial<ComponentTypes.ContextMenuProps>
  dashboardGroup?: Partial<ComponentTypes.DashboardGroupProps>
  dashboardNavbar?: Partial<ComponentTypes.DashboardNavbarProps>
  dashboardPanel?: Partial<ComponentTypes.DashboardPanelProps>
  dashboardResizeHandle?: Partial<ComponentTypes.DashboardResizeHandleProps>
  dashboardSearch?: Partial<ComponentTypes.DashboardSearchProps>
  dashboardSearchButton?: Partial<ComponentTypes.DashboardSearchButtonProps>
  dashboardSidebar?: Partial<ComponentTypes.DashboardSidebarProps>
  dashboardSidebarCollapse?: Partial<ComponentTypes.DashboardSidebarCollapseProps>
  dashboardSidebarToggle?: Partial<ComponentTypes.DashboardSidebarToggleProps>
  dashboardToolbar?: Partial<ComponentTypes.DashboardToolbarProps>
  drawer?: Partial<ComponentTypes.DrawerProps>
  dropdownMenu?: Partial<ComponentTypes.DropdownMenuProps>
  editor?: Partial<ComponentTypes.EditorProps>
  editorDragHandle?: Partial<ComponentTypes.EditorDragHandleProps>
  editorEmojiMenu?: Partial<ComponentTypes.EditorEmojiMenuProps>
  editorMentionMenu?: Partial<ComponentTypes.EditorMentionMenuProps>
  editorSuggestionMenu?: Partial<ComponentTypes.EditorSuggestionMenuProps>
  editorToolbar?: Partial<ComponentTypes.EditorToolbarProps>
  empty?: Partial<ComponentTypes.EmptyProps>
  error?: Partial<ComponentTypes.ErrorProps>
  fieldGroup?: Partial<ComponentTypes.FieldGroupProps>
  fileInput?: Partial<ComponentTypes.FileInputProps>
  footer?: Partial<ComponentTypes.FooterProps>
  footerColumns?: Partial<ComponentTypes.FooterColumnsProps>
  // TODO: `FormProps` carries three generics for state, schema, and fields —
  // none of which are themable defaults. Loosened to `any` so this entry stays
  // assignable from any concrete `Form` instance.
  form?: Partial<ComponentTypes.FormProps<any, any, any>>
  field?: Partial<ComponentTypes.FieldProps>
  header?: Partial<ComponentTypes.HeaderProps>
  hoverCard?: Partial<ComponentTypes.HoverCardProps>
  input?: Partial<ComponentTypes.InputProps>
  dateInput?: Partial<ComponentTypes.DateInputProps>
  datePicker?: Partial<ComponentTypes.DatePickerProps>
  combobox?: Partial<ComponentTypes.ComboboxProps>
  numberInput?: Partial<ComponentTypes.NumberInputProps>
  rating?: Partial<ComponentTypes.RatingProps>
  inputTags?: Partial<ComponentTypes.InputTagsProps>
  timeInput?: Partial<ComponentTypes.TimeInputProps>
  kbd?: Partial<ComponentTypes.KbdProps>
  listbox?: Partial<ComponentTypes.ListboxProps>
  main?: Partial<ComponentTypes.MainProps>
  marquee?: Partial<ComponentTypes.MarqueeProps>
  menu?: Partial<ComponentTypes.MenuProps>
  dialog?: Partial<ComponentTypes.DialogProps>
  navigationMenu?: Partial<ComponentTypes.NavigationMenuProps>
  page?: Partial<ComponentTypes.PageProps>
  pageAnchors?: Partial<ComponentTypes.PageAnchorsProps>
  pageAside?: Partial<ComponentTypes.PageAsideProps>
  pageBody?: Partial<ComponentTypes.PageBodyProps>
  pageCTA?: Partial<ComponentTypes.PageCTAProps>
  pageCard?: Partial<ComponentTypes.PageCardProps>
  pageColumns?: Partial<ComponentTypes.PageColumnsProps>
  pageFeature?: Partial<ComponentTypes.PageFeatureProps>
  pageGrid?: Partial<ComponentTypes.PageGridProps>
  pageHeader?: Partial<ComponentTypes.PageHeaderProps>
  pageHero?: Partial<ComponentTypes.PageHeroProps>
  pageLinks?: Partial<ComponentTypes.PageLinksProps>
  pageList?: Partial<ComponentTypes.PageListProps>
  pageLogos?: Partial<ComponentTypes.PageLogosProps>
  pageSection?: Partial<ComponentTypes.PageSectionProps>
  pagination?: Partial<ComponentTypes.PaginationProps>
  otpInput?: Partial<ComponentTypes.OtpInputProps>
  passwordInput?: Partial<ComponentTypes.PasswordInputProps>
  popover?: Partial<ComponentTypes.PopoverProps>
  pricingPlan?: Partial<ComponentTypes.PricingPlanProps>
  pricingPlans?: Partial<ComponentTypes.PricingPlansProps>
  pricingTable?: Partial<ComponentTypes.PricingTableProps>
  progress?: Partial<ComponentTypes.ProgressProps>
  progressGroup?: Partial<ComponentTypes.ProgressGroupProps>
  /**
   * Prose components that expose overridable props, under a `prose` namespace
   * (mirrors `app.config.ui.prose` and `useComponentProps('prose.<tag>', …)`).
   * Set prop defaults per element to scope behavior for a subtree, e.g.
   * `{ prose: { h2: { anchor: true }, img: { zoom: false } } }`. Class-only
   * elements (`p`, `li`, `table`, `em`, …) are omitted — restyle them via `:ui`.
   */
  prose?: {
    a?: Partial<ComponentTypes.ProseAProps>
    accordion?: Partial<ComponentTypes.ProseAccordionProps>
    callout?: Partial<ComponentTypes.ProseCalloutProps>
    card?: Partial<ComponentTypes.ProseCardProps>
    code?: Partial<ComponentTypes.ProseCodeProps>
    codeCollapse?: Partial<ComponentTypes.ProseCodeCollapseProps>
    codeGroup?: Partial<ComponentTypes.ProseCodeGroupProps>
    codeTree?: Partial<ComponentTypes.ProseCodeTreeProps>
    collapsible?: Partial<ComponentTypes.ProseCollapsibleProps>
    field?: Partial<ComponentTypes.ProseFieldProps>
    fieldGroup?: Partial<ComponentTypes.ProseFieldGroupProps>
    h1?: Partial<ComponentTypes.ProseH1Props>
    h2?: Partial<ComponentTypes.ProseH2Props>
    h3?: Partial<ComponentTypes.ProseH3Props>
    h4?: Partial<ComponentTypes.ProseH4Props>
    img?: Partial<ComponentTypes.ProseImgProps>
    pre?: Partial<ComponentTypes.ProsePreProps>
    prompt?: Partial<ComponentTypes.ProsePromptProps>
    steps?: Partial<ComponentTypes.ProseStepsProps>
    tabs?: Partial<ComponentTypes.ProseTabsProps>
    td?: Partial<ComponentTypes.ProseTdProps>
    th?: Partial<ComponentTypes.ProseThProps>
  }
  radioGroup?: Partial<ComponentTypes.RadioGroupProps>
  resizable?: Partial<ComponentTypes.ResizableProps>
  scrollArea?: Partial<ComponentTypes.ScrollAreaProps>
  segmentedControl?: Partial<ComponentTypes.SegmentedControlProps>
  select?: Partial<ComponentTypes.SelectProps>
  separator?: Partial<ComponentTypes.SeparatorProps>
  sidebar?: Partial<ComponentTypes.SidebarProps>
  skeleton?: Partial<ComponentTypes.SkeletonProps>
  slider?: Partial<ComponentTypes.SliderProps>
  stepper?: Partial<ComponentTypes.StepperProps>
  switch?: Partial<ComponentTypes.SwitchProps>
  table?: Partial<ComponentTypes.TableProps>
  tabs?: Partial<ComponentTypes.TabsProps>
  textarea?: Partial<ComponentTypes.TextareaProps>
  timeline?: Partial<ComponentTypes.TimelineProps>
  toast?: Partial<ComponentTypes.ToastProps>
  toaster?: Partial<ComponentTypes.ToasterProps>
  toggle?: Partial<ComponentTypes.ToggleProps>
  toggleGroup?: Partial<ComponentTypes.ToggleGroupProps>
  toolbar?: Partial<ComponentTypes.ToolbarProps>
  tooltip?: Partial<ComponentTypes.TooltipProps>
  tree?: Partial<ComponentTypes.TreeProps>
  user?: Partial<ComponentTypes.UserProps>
}

/**
 * Loose internal shape stored on the injected `ThemeContext`. Allows the
 * `prose` namespace and any unknown keys to flow
 * through without polluting the user-facing `ThemeDefaults` type.
 */
export type ThemeContextDefaults = ThemeDefaults & {
  [name: string]: Record<string, any> | undefined
}
