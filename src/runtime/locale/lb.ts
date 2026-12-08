import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Lëtzebuergesch',
  code: 'lb',
  messages: {
    alert: {
      close: 'Zoumaachen'
    },
    alertDialog: {
      cancel: 'Ofbriechen',
      confirm: 'Fortschécken',
      pending: 'Lueden'
    },
    authForm: {
      hidePassword: 'Passwuert verstoppen',
      showPassword: 'Passwuert uweisen',
      submit: 'Fortschécken'
    },
    autocomplete: {
      clear: 'Läschen',
      loading: 'Lueden',
      noData: 'Keng Donnéeën',
      noMatch: 'Keng entspriechend Donnéeën',
      results: '{count} Resultater',
      trigger: 'Optiounen uweisen'
    },
    banner: {
      close: 'Zoumaachen'
    },
    breadcrumb: {
      label: 'Navigatiounswee'
    },
    button: {
      pending: 'Lueden'
    },
    calendar: {
      label: 'Datum vum Evenement',
      monthPicker: 'Mountauswiel',
      nextMonth: 'Nächste Mount',
      nextYear: 'Nächst Joer',
      prevMonth: 'Virege Mount',
      prevYear: 'Viregt Joer',
      yearPicker: 'Joerauswiel'
    },
    carousel: {
      dots: 'Wielt Dia fir ze weisen',
      next: 'Weider',
      prev: 'Zréck',
      roledescription: 'Karussell',
      slide: 'Dia',
      slideLabel: '{slide} vun {total}'
    },
    chatAttachment: {
      uploading: 'Gëtt eropgelueden',
      error: 'Eropluede feelgeschloen'
    },
    chatMessages: {
      autoScroll: 'No ënnen scrollen'
    },
    chatPrompt: {
      placeholder: 'Tippt hei Äre Message…',
      queue: 'Messagen an der Schlaang',
      sendNow: 'Elo schécken',
      edit: 'Änneren',
      remove: 'Ewechhuelen'
    },
    chatPromptSubmit: {
      label: 'Prompt schécken',
      reload: 'Nach eng Kéier probéieren',
      stop: 'Generéieren stoppen'
    },
    chatReasoning: {
      thinking: 'Denkt no…',
      thought: 'Nogeduecht',
      thoughtFor: '{duration} nogeduecht'
    },
    checkboxGroup: {
      selectAll: 'Alles auswielen'
    },
    colorMode: {
      dark: 'Donkel',
      light: 'Hell',
      switchToDark: 'Op de Donkelmodus wiesselen',
      switchToLight: 'Op den hellen Modus wiesselen',
      system: 'System'
    },
    command: {
      back: 'Zréck',
      close: 'Zoumaachen',
      filterPlaceholder: 'Tippt e Befeel oder sicht…',
      loading: 'Lueden',
      noData: 'Keng Donnéeën',
      noMatch: 'Keng entspriechend Donnéeën',
      pending: 'Lueden',
      results: '{count} Resultater'
    },
    contentSearch: {
      links: 'Linken',
      search: 'Resultater',
      theme: 'Thema'
    },
    contentSearchButton: {
      label: 'Sichen…'
    },
    pageToc: {
      title: 'Op dëser Säit'
    },
    dropdownMenu: {
      filterPlaceholder: 'Sichen…',
      noMatch: 'Keng entspriechend Donnéeën'
    },
    dashboardSearch: {
      theme: 'Thema'
    },
    dashboardSearchButton: {
      label: 'Sichen…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Sidebar zouklappen',
      expand: 'Sidebar opklappen'
    },
    dashboardSidebarToggle: {
      close: 'Sidebar zoumaachen',
      open: 'Sidebar opmaachen'
    },
    drawer: {
      close: 'Zoumaachen',
      pending: 'Lueden',
      resize: 'Gréisst änneren'
    },
    editorEmojiMenu: {
      label: 'Emojien'
    },
    editorMentionMenu: {
      label: 'Ernimmungen'
    },
    editorSuggestionMenu: {
      label: 'Virschléi'
    },
    error: {
      clear: 'Zréck op d\'Startsäit'
    },
    fileInput: {
      removeFile: '{filename} ewechhuelen'
    },
    header: {
      close: 'Menü zoumaachen',
      open: 'Menü opmaachen'
    },
    dateInput: {
      day: 'Dag',
      dayPeriod: 'AM/PM',
      empty: 'Eidel',
      era: 'Epoch',
      hour: 'Stonn',
      minute: 'Minutt',
      month: 'Mount',
      second: 'Sekonn',
      timeZoneName: 'Zäitzon',
      year: 'Joer'
    },
    combobox: {
      clear: 'Läschen',
      create: '"{label}" erstellen',
      filterPlaceholder: 'Sichen…',
      loading: 'Lueden',
      noData: 'Keng Donnéeën',
      noMatch: 'Keng entspriechend Donnéeën',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} Resultater',
      selectAll: 'Alles auswielen',
      trigger: 'Optiounen uweisen'
    },
    input: {
      clear: 'Läschen'
    },
    numberInput: {
      decrement: 'Reduzéieren',
      increment: 'Erhéijen',
      roledescription: 'Zuelefeld'
    },
    rating: {
      rate: '{value} vu {length} bewäerten'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'Stonn',
      minute: 'Minutt',
      second: 'Sekonn',
      timeZoneName: 'Zäitzon'
    },
    menu: {
      pending: 'Lueden'
    },
    listbox: {
      noData: 'Keng Donnéeën'
    },
    dialog: {
      close: 'Zoumaachen',
      pending: 'Lueden'
    },
    pagination: {
      first: 'Éischt Säit',
      label: 'Säitennavigatioun',
      last: 'Lescht Säit',
      next: 'Nächst Säit',
      page: 'Säit {page}',
      prev: 'Vireg Säit'
    },
    otpInput: {
      input: 'PIN-Code, Zeechen {index} vu {length}'
    },
    pricingTable: {
      caption: 'Vergläich vun de Präispläng'
    },
    prose: {
      codeCollapse: {
        closeText: 'zouklappen',
        label: '{name} {text}',
        name: 'Code',
        openText: 'opklappen'
      },
      collapsible: {
        closeText: 'verstoppen',
        label: '{name} {text}',
        name: 'Eegenschaften',
        openText: 'uweisen'
      },
      pre: {
        copy: 'Code an d\'Zwëschspäicher kopéieren'
      },
      prompt: {
        copy: 'Prompt kopéieren',
        openIn: 'An {name} opmaachen'
      }
    },
    sidebar: {
      close: 'Zoumaachen',
      toggle: 'Ëmschalten'
    },
    select: {
      clear: 'Läschen',
      filterPlaceholder: 'Sichen…',
      loading: 'Lueden',
      more: '{count} more',
      noData: 'Keng Donnéeën',
      noMatch: 'Keng entspriechend Donnéeën',
      results: '{count} Resultater',
      selectAll: 'Alles auswielen'
    },
    skeleton: {
      label: 'Lueden'
    },
    slider: {
      max: 'Maximum',
      min: 'Minimum',
      thumb: 'Regler',
      value: 'Wäert {index} vu {total}'
    },
    stepper: {
      announcement: 'Schrëtt {step} vu {total}',
      label: 'Fortschrëtt'
    },
    table: {
      noData: 'Keng Donnéeën'
    },
    toast: {
      close: 'Zoumaachen'
    },
    toaster: {
      label: 'Notifikatioun',
      viewport: 'Notifikatiounen ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Lueden',
      pending: 'Lueden'
    }
  }
})
