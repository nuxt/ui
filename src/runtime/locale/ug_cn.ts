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
    blogPost: {
      link: 'يازما ئۇلانمىسى'
    },
    breadcrumb: {
      label: 'يېتەكلەش يولى'
    },
    button: {
      pending: 'يۈكلىنىۋاتىدۇ'
    },
    calendar: {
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
    changelogVersion: {
      link: 'نەشر ئۇلانمىسى'
    },
    chart: {
      label: 'دىئاگرامما'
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
      label: 'رەڭ ھالىتى',
      light: 'يورۇق',
      switchToDark: 'قاراڭغۇ ھالەتكە ئالماشتۇرۇش',
      switchToLight: 'يورۇق ھالەتكە ئالماشتۇرۇش',
      system: 'سىستېما'
    },
    colorPicker: {
      alpha: 'ئالفا',
      blue: 'كۆك',
      brightness: 'پارلاقلىق',
      chroma: 'خروما',
      chromaLightness: 'خروما ۋە يورۇقلۇق',
      green: 'يېشىل',
      hue: 'رەڭ تۈسى',
      lightness: 'يورۇقلۇق',
      red: 'قىزىل',
      redGreen: 'قىزىل ۋە يېشىل',
      saturation: 'تويۇنۇش',
      saturationBrightness: 'تويۇنۇش ۋە پارلاقلىق',
      saturationLightness: 'تويۇنۇش ۋە يورۇقلۇق'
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
    pageCard: {
      link: 'كارتا ئۇلانمىسى'
    },
    pageFeature: {
      link: 'ئىقتىدار ئۇلانمىسى'
    },
    pageToc: {
      title: 'مەزمۇن'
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
    editorDragHandle: {
      label: 'يۆتكەش ئۈچۈن سۆرەڭ'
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
    datePicker: {
      clear: 'چېسلانى تازىلاش',
      trigger: 'چېسلا تاللاش',
      triggerRange: 'چېسلالارنى تاللاش'
    },
    combobox: {
      clear: 'تازىلاش',
      create: '"{label}" نى قۇرۇش',
      filterPlaceholder: 'ئىزدەش…',
      loading: 'يۈكلىنىۋاتىدۇ',
      noData: 'سانلىق مەلۇمات يوق',
      noMatch: 'ماس كېلىدىغان سانلىق مەلۇمات يوق',
      remove: '{label} نى چىقىرىۋېتىش',
      removed: '{label} چىقىرىۋېتىلدى',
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
      rate: '{value} نومۇر بېرىش، جەمئىي {length}',
      rated: '{value} نومۇر بېرىلگەن، جەمئىي {length}'
    },
    resizable: {
      resize: 'چوڭلۇقىنى ئۆزگەرتىش'
    },
    menu: {
      pending: 'يۈكلىنىۋاتىدۇ'
    },
    navigationMenu: {
      more: '{label} نىڭ تېخىمۇ كۆپ بەتلىرى'
    },
    listbox: {
      noData: 'سانلىق مەلۇمات يوق'
    },
    localeSelect: {
      label: 'تىل'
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
    passwordInput: {
      show: 'پارولنى كۆرسىتىش'
    },
    pricingTable: {
      caption: 'باھا جەدۋىلى',
      included: 'ئۆز ئىچىگە ئالىدۇ',
      notIncluded: 'ئۆز ئىچىگە ئالمايدۇ'
    },
    prose: {
      card: {
        link: 'كارتا ئۇلانمىسى'
      },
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
      field: {
        required: 'زۆرۈر'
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
      title: 'يول باشلاش',
      toggle: 'ئالماشتۇرۇش'
    },
    select: {
      clear: 'تازىلاش',
      filterPlaceholder: 'ئىزدەش…',
      loading: 'يۈكلىنىۋاتىدۇ',
      more: 'يەنە {count}',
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
      region: 'ئۇقتۇرۇشلار',
      viewport: 'ئۇقتۇرۇشلار ({hotkey})'
    },
    tree: {
      collapsed: 'تارايتىلدى',
      expanded: 'كېڭەيتىلدى',
      loadFailed: '{label} نى يۈكلىگىلى بولمىدى.',
      loading: 'يۈكلىنىۋاتىدۇ',
      pending: 'يۈكلىنىۋاتىدۇ'
    },
    triggerMenu: {
      loading: 'يۈكلىنىۋاتىدۇ',
      noMatch: 'ماس كېلىدىغان سانلىق مەلۇمات يوق',
      pending: 'يۈكلىنىۋاتىدۇ',
      results: '{count} نەتىجە'
    }
  }
})
