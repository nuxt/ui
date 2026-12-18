export type Messages = {
  alert: {
    close: string
  }
  alertDialog: {
    cancel: string
    confirm: string
    pending: string
  }
  authForm: {
    submit: string
  }
  autocomplete: {
    clear: string
    loading: string
    noData: string
    noMatch: string
    results: string
    trigger: string
  }
  banner: {
    close: string
  }
  blogPost: {
    link: string
  }
  breadcrumb: {
    label: string
  }
  button: {
    pending: string
  }
  calendar: {
    monthPicker: string
    nextMonth: string
    nextYear: string
    prevMonth: string
    prevYear: string
    yearPicker: string
  }
  carousel: {
    dots: string
    next: string
    prev: string
    roledescription: string
    slide: string
    slideLabel: string
  }
  changelogVersion: {
    link: string
  }
  chart: {
    label: string
  }
  chatAttachment: {
    uploading: string
    error: string
  }
  chatMessages: {
    autoScroll: string
  }
  chatPrompt: {
    placeholder: string
    queue: string
    sendNow: string
    edit: string
    remove: string
  }
  chatPromptSubmit: {
    label: string
    reload: string
    stop: string
  }
  checkboxGroup: {
    selectAll: string
  }
  colorMode: {
    dark: string
    label: string
    light: string
    switchToDark: string
    switchToLight: string
    system: string
  }
  colorPicker: {
    alpha: string
    blue: string
    brightness: string
    chroma: string
    chromaLightness: string
    green: string
    hue: string
    lightness: string
    red: string
    redGreen: string
    saturation: string
    saturationBrightness: string
    saturationLightness: string
  }
  command: {
    back: string
    close: string
    filterPlaceholder: string
    loading: string
    noData: string
    noMatch: string
    pending: string
    results: string
  }
  contentSearch: {
    description?: string
    links: string
    search: string
    theme: string
    title?: string
  }
  contentSearchButton: {
    label: string
  }
  pageCard: {
    link: string
  }
  pageFeature: {
    link: string
  }
  pageToc: {
    title: string
  }
  dashboardSearch: {
    description?: string
    theme: string
    title?: string
  }
  dashboardSearchButton: {
    label: string
  }
  dashboardSidebar?: {
    description?: string
    title?: string
  }
  dashboardSidebarCollapse: {
    collapse: string
    expand: string
  }
  dashboardSidebarToggle: {
    close: string
    open: string
  }
  drawer: {
    close: string
    pending: string
    resize: string
  }
  editorDragHandle: {
    label: string
  }
  editorEmojiMenu: {
    label: string
  }
  editorMentionMenu: {
    label: string
  }
  editorSuggestionMenu: {
    label: string
  }
  error: {
    clear: string
  }
  fileInput: {
    removeFile: string
  }
  header: {
    close: string
    description?: string
    open: string
    title?: string
  }
  datePicker: {
    clear: string
    trigger: string
    triggerRange: string
  }
  combobox: {
    clear: string
    create: string
    filterPlaceholder: string
    loading: string
    noData: string
    noMatch: string
    remove: string
    removed: string
    results: string
    selectAll: string
    trigger: string
  }
  input: {
    clear: string
  }
  numberInput: {
    decrement: string
    increment: string
    roledescription: string
  }
  rating: {
    rate: string
    rated: string
  }
  resizable: {
    resize: string
  }
  menu: {
    pending: string
  }
  navigationMenu: {
    more: string
  }
  listbox: {
    noData: string
  }
  localeSelect: {
    label: string
  }
  dialog: {
    close: string
    pending: string
  }
  pagination: {
    first: string
    label: string
    last: string
    next: string
    page: string
    prev: string
  }
  passwordInput: {
    show: string
  }
  pricingTable: {
    caption: string
    included: string
    notIncluded: string
  }
  prose: {
    card: {
      link: string
    }
    codeCollapse: {
      closeText: string
      label: string
      name: string
      openText: string
    }
    collapsible: {
      closeText: string
      label: string
      name: string
      openText: string
    }
    field: {
      required: string
    }
    pre: {
      copy: string
    }
    prompt: {
      copy: string
      openIn: string
    }
  }
  chatReasoning: {
    thinking: string
    thought: string
    thoughtFor: string
  }
  sidebar: {
    close: string
    title: string
    toggle: string
  }
  select: {
    clear: string
    filterPlaceholder: string
    loading: string
    more: string
    noData: string
    noMatch: string
    results: string
    selectAll: string
  }
  skeleton: {
    label: string
  }
  slider: {
    max: string
    min: string
    thumb: string
    value: string
  }
  stepper: {
    announcement: string
    label: string
  }
  table: {
    noData: string
  }
  toast: {
    close: string
  }
  toaster: {
    region: string
    viewport: string
  }
  tree: {
    collapsed: string
    expanded: string
    loadFailed: string
    loading: string
    pending: string
  }
  triggerMenu: {
    loading: string
    noMatch: string
    pending: string
    results: string
  }
}

export type Direction = 'ltr' | 'rtl'

export type Locale<M> = {
  name: string
  code: string
  dir: Direction
  messages: M
}
