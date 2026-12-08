import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'ئۇيغۇرچە',
  code: 'ug-CN',
  dir: 'rtl',
  messages: {
    alert: {
      close: 'تاقاش'
    },
    alertDialog: {
      cancel: 'بىكار قىلىش',
      confirm: 'دەۋام قىلىش',
      pending: 'يۈكلىنىۋاتىدۇ'
    },
    authForm: {
      hidePassword: 'پارولنى يوشۇرۇش',
      showPassword: 'پارولنى كۆرسىتىش',
      submit: 'دەۋام قىلىش'
    },
    autocomplete: {
      clear: 'تازىلاش',
      loading: 'يۈكلىنىۋاتىدۇ',
      noData: 'سانلىق مەلۇمات يوق',
      noMatch: 'ماس كېلىدىغان سانلىق مەلۇمات يوق',
      results: '{count} نەتىجە',
      trigger: 'تاللانمىلارنى كۆرسىتىش'
    },
    banner: {
      close: 'تاقاش'
    },
    breadcrumb: {
      label: 'يېتەكلەش يولى'
    },
    button: {
      pending: 'يۈكلىنىۋاتىدۇ'
    },
    calendar: {
      label: 'پائالىيەت چېسلاسى',
      monthPicker: 'ئاي تاللىغۇچ',
      nextMonth: 'كېلەر ئاي',
      nextYear: 'كېلەر يىل',
      prevMonth: 'ئالدىنقى ئاي',
      prevYear: 'ئالدىنقى يىل',
      yearPicker: 'يىل تاللىغۇچ'
    },
    carousel: {
      dots: 'كۆرسىتىدىغان سلايدنى تاللاڭ',
      next: 'كېيىنكى',
      prev: 'ئالدىنقى',
      roledescription: 'ئايلانما كۆرسەتكۈچ',
      slide: 'سلايد',
      slideLabel: '{slide} / {total}'
    },
    chatAttachment: {
      uploading: 'يۈكلەۋاتىدۇ',
      error: 'يۈكلەش مەغلۇپ بولدى'
    },
    chatMessages: {
      autoScroll: 'ئاستىغا سۈرۈش'
    },
    chatPrompt: {
      placeholder: 'خەت كىرگۈزۈڭ…',
      queue: 'ئۆچىرەتتىكى ئۇچۇرلار',
      sendNow: 'ھازىرلا يوللاش',
      edit: 'تەھرىرلەش',
      remove: 'چىقىرىۋېتىش'
    },
    chatPromptSubmit: {
      label: 'يوللاش',
      reload: 'قايتا سىناش',
      stop: 'ھاسىل قىلىشنى توختىتىش'
    },
    chatReasoning: {
      thinking: 'ئويلاۋاتىدۇ…',
      thought: 'ئويلاندى',
      thoughtFor: '{duration} ئويلاندى'
    },
    checkboxGroup: {
      selectAll: 'ھەممىنى تاللاش'
    },
    colorMode: {
      dark: 'قاراڭغۇ',
      light: 'يورۇق',
      switchToDark: 'قاراڭغۇ ھالەتكە ئالماشتۇرۇش',
      switchToLight: 'يورۇق ھالەتكە ئالماشتۇرۇش',
      system: 'سىستېما'
    },
    command: {
      back: 'قايتىش',
      close: 'تاقاش',
      filterPlaceholder: 'بۇيرۇق كىرگۈزۈڭ ياكى ئىزدەڭ…',
      loading: 'يۈكلىنىۋاتىدۇ',
      noData: 'سانلىق مەلۇمات يوق',
      noMatch: 'ماس كېلىدىغان سانلىق مەلۇمات يوق',
      pending: 'يۈكلىنىۋاتىدۇ',
      results: '{count} نەتىجە'
    },
    contentSearch: {
      links: 'ئۇلانمىلار',
      search: 'نەتىجىلەر',
      theme: 'تېما'
    },
    contentSearchButton: {
      label: 'ئىزدەش…'
    },
    pageToc: {
      title: 'مەزمۇن'
    },
    dropdownMenu: {
      filterPlaceholder: 'ئىزدەش…',
      noMatch: 'ماس كېلىدىغان سانلىق مەلۇمات يوق'
    },
    dashboardSearch: {
      theme: 'تېما'
    },
    dashboardSearchButton: {
      label: 'ئىزدەش…'
    },
    dashboardSidebarCollapse: {
      collapse: 'تارايتىش',
      expand: 'كېڭەيتىش'
    },
    dashboardSidebarToggle: {
      close: 'تاقاش',
      open: 'ئېچىش'
    },
    drawer: {
      close: 'تاقاش',
      pending: 'يۈكلىنىۋاتىدۇ',
      resize: 'چوڭلۇقىنى ئۆزگەرتىش'
    },
    editorEmojiMenu: {
      label: 'ئىموجىلار'
    },
    editorMentionMenu: {
      label: 'تىلغا ئېلىشلار'
    },
    editorSuggestionMenu: {
      label: 'تەكلىپلەر'
    },
    error: {
      clear: 'باش بەتكە قايتىش'
    },
    fileInput: {
      removeFile: '{filename} نى ئۆچۈرۈش'
    },
    header: {
      close: 'تاقاش',
      open: 'ئېچىش'
    },
    dateInput: {
      day: 'كۈن',
      dayPeriod: 'AM/PM',
      empty: 'بوش',
      era: 'دەۋر',
      hour: 'سائەت',
      minute: 'مىنۇت',
      month: 'ئاي',
      second: 'سېكۇنت',
      timeZoneName: 'ۋاقىت رايونى',
      year: 'يىل'
    },
    combobox: {
      clear: 'تازىلاش',
      create: '"{label}" نى قۇرۇش',
      filterPlaceholder: 'ئىزدەش…',
      loading: 'يۈكلىنىۋاتىدۇ',
      noData: 'سانلىق مەلۇمات يوق',
      noMatch: 'ماس كېلىدىغان سانلىق مەلۇمات يوق',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} نەتىجە',
      selectAll: 'ھەممىنى تاللاش',
      trigger: 'تاللانمىلارنى كۆرسىتىش'
    },
    input: {
      clear: 'تازىلاش'
    },
    numberInput: {
      decrement: 'ئازايتىش',
      increment: 'كۆپەيتىش',
      roledescription: 'سان بۆلىكى'
    },
    rating: {
      rate: '{value} نومۇر بېرىش، جەمئىي {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'سائەت',
      minute: 'مىنۇت',
      second: 'سېكۇنت',
      timeZoneName: 'ۋاقىت رايونى'
    },
    menu: {
      pending: 'يۈكلىنىۋاتىدۇ'
    },
    listbox: {
      noData: 'سانلىق مەلۇمات يوق'
    },
    dialog: {
      close: 'تاقاش',
      pending: 'يۈكلىنىۋاتىدۇ'
    },
    pagination: {
      first: 'بىرىنچى بەت',
      label: 'بەتلەش',
      last: 'ئاخىرقى بەت',
      next: 'كېيىنكى بەت',
      page: '{page}-بەت',
      prev: 'ئالدىنقى بەت'
    },
    otpInput: {
      input: 'PIN كودى، {index}-ھەرپ، جەمئىي {length}'
    },
    pricingTable: {
      caption: 'باھا جەدۋىلى'
    },
    prose: {
      codeCollapse: {
        closeText: 'تارايتىش',
        label: '{name} {text}',
        name: 'كودنى',
        openText: 'كېڭەيتىش'
      },
      collapsible: {
        closeText: 'يوشۇرۇش',
        label: '{name} {text}',
        name: 'خاسلىقلارنى',
        openText: 'كۆرسىتىش'
      },
      pre: {
        copy: 'كۆچۈرۈش'
      },
      prompt: {
        copy: 'كۆچۈرۈش',
        openIn: '{name} دا ئېچىش'
      }
    },
    sidebar: {
      close: 'تاقاش',
      toggle: 'ئالماشتۇرۇش'
    },
    select: {
      clear: 'تازىلاش',
      filterPlaceholder: 'ئىزدەش…',
      loading: 'يۈكلىنىۋاتىدۇ',
      more: '{count} more',
      noData: 'سانلىق مەلۇمات يوق',
      noMatch: 'ماس كېلىدىغان سانلىق مەلۇمات يوق',
      results: '{count} نەتىجە',
      selectAll: 'ھەممىنى تاللاش'
    },
    skeleton: {
      label: 'يۈكلىنىۋاتىدۇ'
    },
    slider: {
      max: 'ئەڭ چوڭ',
      min: 'ئەڭ كىچىك',
      thumb: 'سىيرىغۇچ',
      value: '{index}-قىممەت، جەمئىي {total}'
    },
    stepper: {
      announcement: '{step}-قەدەم، جەمئىي {total}',
      label: 'ئىلگىرىلەش'
    },
    table: {
      noData: 'سانلىق مەلۇمات يوق'
    },
    toast: {
      close: 'تاقاش'
    },
    toaster: {
      label: 'ئۇقتۇرۇش',
      viewport: 'ئۇقتۇرۇشلار ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'يۈكلىنىۋاتىدۇ',
      pending: 'يۈكلىنىۋاتىدۇ'
    }
  }
})
