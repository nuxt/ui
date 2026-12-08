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
      hidePassword: 'Hide password',
      showPassword: 'Show password',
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
    breadcrumb: {
      label: 'breadcrumb'
    },
    button: {
      pending: 'Loading'
    },
    calendar: {
      label: 'Event date',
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
      light: 'Light',
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
      system: 'System'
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
    pageToc: {
      title: 'On this page'
    },
    dropdownMenu: {
      filterPlaceholder: 'Search…',
      noMatch: 'No matching data'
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
    dateInput: {
      day: 'day',
      dayPeriod: 'AM/PM',
      empty: 'Empty',
      era: 'era',
      hour: 'hour',
      minute: 'minute',
      month: 'month',
      second: 'second',
      timeZoneName: 'timezone',
      year: 'year'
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
      rate: 'Rate {value} out of {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'hour',
      minute: 'minute',
      second: 'second',
      timeZoneName: 'timezone'
    },
    menu: {
      pending: 'Loading'
    },
    listbox: {
      noData: 'No data'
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
    otpInput: {
      input: 'pin input {index} of {length}'
    },
    pricingTable: {
      caption: 'Pricing plan comparison'
    },
    prose: {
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
      label: 'Notification',
      viewport: 'Notifications ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Loading',
      pending: 'Loading'
    }
  }
})
