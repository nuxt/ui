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
    hidePassword: string
    showPassword: string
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
  breadcrumb: {
    label: string
  }
  button: {
    pending: string
  }
  calendar: {
    label: string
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
    light: string
    switchToDark: string
    switchToLight: string
    system: string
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
  pageToc: {
    title: string
  }
  dropdownMenu: {
    filterPlaceholder: string
    noMatch: string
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
  dateInput: {
    day: string
    dayPeriod: string
    empty: string
    era: string
    hour: string
    minute: string
    month: string
    second: string
    timeZoneName: string
    year: string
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
  }
  timeInput: {
    dayPeriod: string
    hour: string
    minute: string
    second: string
    timeZoneName: string
  }
  menu: {
    pending: string
  }
  listbox: {
    noData: string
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
  otpInput: {
    input: string
  }
  pricingTable: {
    caption: string
  }
  prose: {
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
    label: string
    viewport: string
  }
  tree: {
    collapsed: string
    expanded: string
    loadFailed: string
    loading: string
    pending: string
  }
}

export type Direction = 'ltr' | 'rtl'

export type Locale<M> = {
  name: string
  code: string
  dir: Direction
  messages: M
}
