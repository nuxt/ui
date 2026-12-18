import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'English',
  code: 'en',
  messages: {
    alert: {
      close: 'Close'
    },
    alertDialog: {
      cancel: 'Cancel',
      confirm: 'Continue',
      pending: 'Loading'
    },
    authForm: {
      submit: 'Continue'
    },
    autocomplete: {
      clear: 'Clear',
      loading: 'Loading',
      noData: 'No data',
      noMatch: 'No matching data',
      results: '{count} results',
      trigger: 'Show options'
    },
    banner: {
      close: 'Close'
    },
    blogPost: {
      link: 'Post link'
    },
    breadcrumb: {
      label: 'breadcrumb'
    },
    button: {
      pending: 'Loading'
    },
    calendar: {
      monthPicker: 'Month picker',
      nextMonth: 'Next month',
      nextYear: 'Next year',
      prevMonth: 'Previous month',
      prevYear: 'Previous year',
      yearPicker: 'Year picker'
    },
    carousel: {
      dots: 'Choose slide to display',
      next: 'Next',
      prev: 'Prev',
      roledescription: 'carousel',
      slide: 'slide',
      slideLabel: '{slide} of {total}'
    },
    changelogVersion: {
      link: 'Version link'
    },
    chart: {
      label: 'Chart'
    },
    chatAttachment: {
      uploading: 'Uploading',
      error: 'Upload failed'
    },
    chatMessages: {
      autoScroll: 'Scroll to bottom'
    },
    chatPrompt: {
      placeholder: 'Type your message here…',
      queue: 'Queued messages',
      sendNow: 'Send now',
      edit: 'Edit',
      remove: 'Remove'
    },
    chatPromptSubmit: {
      label: 'Send prompt',
      reload: 'Retry',
      stop: 'Stop generating'
    },
    checkboxGroup: {
      selectAll: 'Select all'
    },
    colorMode: {
      dark: 'Dark',
      label: 'Color mode',
      light: 'Light',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
      system: 'System'
    },
    colorPicker: {
      alpha: 'Alpha',
      blue: 'Blue',
      brightness: 'Brightness',
      chroma: 'Chroma',
      chromaLightness: 'Chroma and lightness',
      green: 'Green',
      hue: 'Hue',
      lightness: 'Lightness',
      red: 'Red',
      redGreen: 'Red and green',
      saturation: 'Saturation',
      saturationBrightness: 'Saturation and brightness',
      saturationLightness: 'Saturation and lightness'
    },
    command: {
      back: 'Back',
      close: 'Close',
      filterPlaceholder: 'Type a command or search…',
      loading: 'Loading',
      noData: 'No data',
      noMatch: 'No matching data',
      pending: 'Loading',
      results: '{count} results'
    },
    contentSearch: {
      links: 'Links',
      search: 'Results',
      theme: 'Theme'
    },
    contentSearchButton: {
      label: 'Search…'
    },
    pageCard: {
      link: 'Card link'
    },
    pageFeature: {
      link: 'Feature link'
    },
    pageToc: {
      title: 'On this page'
    },
    dashboardSearch: {
      theme: 'Theme'
    },
    dashboardSearchButton: {
      label: 'Search…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Collapse sidebar',
      expand: 'Expand sidebar'
    },
    dashboardSidebarToggle: {
      close: 'Close sidebar',
      open: 'Open sidebar'
    },
    drawer: {
      close: 'Close',
      pending: 'Loading',
      resize: 'Resize'
    },
    editorDragHandle: {
      label: 'Drag to move'
    },
    editorEmojiMenu: {
      label: 'Emojis'
    },
    editorMentionMenu: {
      label: 'Mentions'
    },
    editorSuggestionMenu: {
      label: 'Suggestions'
    },
    error: {
      clear: 'Back to home'
    },
    fileInput: {
      removeFile: 'Remove {filename}'
    },
    header: {
      close: 'Close menu',
      open: 'Open menu'
    },
    datePicker: {
      clear: 'Clear date',
      trigger: 'Choose date',
      triggerRange: 'Choose dates'
    },
    combobox: {
      clear: 'Clear',
      create: 'Create "{label}"',
      filterPlaceholder: 'Search…',
      loading: 'Loading',
      noData: 'No data',
      noMatch: 'No matching data',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} results',
      selectAll: 'Select all',
      trigger: 'Show options'
    },
    input: {
      clear: 'Clear'
    },
    numberInput: {
      decrement: 'Decrement',
      increment: 'Increment',
      roledescription: 'number field'
    },
    rating: {
      rate: 'Rate {value} out of {length}',
      rated: 'Rated {value} out of {length}'
    },
    resizable: {
      resize: 'Resize'
    },
    menu: {
      pending: 'Loading'
    },
    navigationMenu: {
      more: 'More {label} pages'
    },
    listbox: {
      noData: 'No data'
    },
    localeSelect: {
      label: 'Language'
    },
    dialog: {
      close: 'Close',
      pending: 'Loading'
    },
    pagination: {
      first: 'First page',
      label: 'pagination',
      last: 'Last page',
      next: 'Next page',
      page: 'Page {page}',
      prev: 'Previous page'
    },
    passwordInput: {
      show: 'Show password'
    },
    pricingTable: {
      caption: 'Pricing plan comparison',
      included: 'Included',
      notIncluded: 'Not included'
    },
    prose: {
      card: {
        link: 'Card link'
      },
      codeCollapse: {
        closeText: 'Collapse',
        label: '{text} {name}',
        name: 'code',
        openText: 'Expand'
      },
      collapsible: {
        closeText: 'Hide',
        label: '{text} {name}',
        name: 'properties',
        openText: 'Show'
      },
      field: {
        required: 'required'
      },
      pre: {
        copy: 'Copy code to clipboard'
      },
      prompt: {
        copy: 'Copy prompt',
        openIn: 'Open in {name}'
      }
    },
    chatReasoning: {
      thinking: 'Thinking…',
      thought: 'Thought',
      thoughtFor: 'Thought for {duration}'
    },
    sidebar: {
      close: 'Close',
      title: 'Navigation',
      toggle: 'Toggle'
    },
    select: {
      clear: 'Clear',
      filterPlaceholder: 'Search…',
      loading: 'Loading',
      more: '{count} more',
      noData: 'No data',
      noMatch: 'No matching data',
      results: '{count} results',
      selectAll: 'Select all'
    },
    skeleton: {
      label: 'loading'
    },
    slider: {
      max: 'Maximum',
      min: 'Minimum',
      thumb: 'Thumb',
      value: 'Value {index} of {total}'
    },
    stepper: {
      announcement: 'Step {step} of {total}',
      label: 'progress'
    },
    table: {
      noData: 'No data'
    },
    toast: {
      close: 'Close'
    },
    toaster: {
      region: 'Notifications',
      viewport: 'Notifications ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Loading',
      pending: 'Loading'
    },
    triggerMenu: {
      loading: 'Loading',
      noMatch: 'No matching data',
      pending: 'Loading',
      results: '{count} results'
    }
  }
})
