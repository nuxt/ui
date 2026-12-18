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
    blogPost: {
      link: 'Link op de Bäitrag'
    },
    breadcrumb: {
      label: 'Navigatiounswee'
    },
    button: {
      pending: 'Lueden'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Link op d\'Versioun'
    },
    chart: {
      label: 'Diagramm'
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
      label: 'Faarfmodus',
      light: 'Hell',
      switchToDark: 'Op de Donkelmodus wiesselen',
      switchToLight: 'Op den hellen Modus wiesselen',
      system: 'System'
    },
    colorPicker: {
      alpha: 'Alpha',
      blue: 'Blo',
      brightness: 'Hellwäert',
      chroma: 'Chroma',
      chromaLightness: 'Chroma an Hellegkeet',
      green: 'Gréng',
      hue: 'Faarftoun',
      lightness: 'Hellegkeet',
      red: 'Rout',
      redGreen: 'Rout a Gréng',
      saturation: 'Sättegung',
      saturationBrightness: 'Sättegung a Hellwäert',
      saturationLightness: 'Sättegung an Hellegkeet'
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
    pageCard: {
      link: 'Link op d\'Kaart'
    },
    pageFeature: {
      link: 'Link op d\'Funktioun'
    },
    pageToc: {
      title: 'Op dëser Säit'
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
    editorDragHandle: {
      label: 'Zéien fir ze réckelen'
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
    datePicker: {
      clear: 'Datum läschen',
      trigger: 'Datum auswielen',
      triggerRange: 'Zäitraum auswielen'
    },
    combobox: {
      clear: 'Läschen',
      create: '"{label}" erstellen',
      filterPlaceholder: 'Sichen…',
      loading: 'Lueden',
      noData: 'Keng Donnéeën',
      noMatch: 'Keng entspriechend Donnéeën',
      remove: '{label} ewechhuelen',
      removed: '{label} ewechgeholl',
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
      rate: '{value} vu {length} bewäerten',
      rated: 'Mat {value} vu {length} bewäert'
    },
    resizable: {
      resize: 'Gréisst änneren'
    },
    menu: {
      pending: 'Lueden'
    },
    navigationMenu: {
      more: 'Méi Säite vun {label}'
    },
    listbox: {
      noData: 'Keng Donnéeën'
    },
    localeSelect: {
      label: 'Sprooch'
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
    passwordInput: {
      show: 'Passwuert uweisen'
    },
    pricingTable: {
      caption: 'Vergläich vun de Präispläng',
      included: 'Abegraff',
      notIncluded: 'Net abegraff'
    },
    prose: {
      card: {
        link: 'Link op d\'Kaart'
      },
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
      field: {
        required: 'obligatoresch'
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
      title: 'Navigatioun',
      toggle: 'Ëmschalten'
    },
    select: {
      clear: 'Läschen',
      filterPlaceholder: 'Sichen…',
      loading: 'Lueden',
      more: '{count} weider',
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
      region: 'Notifikatiounen',
      viewport: 'Notifikatiounen ({hotkey})'
    },
    tree: {
      collapsed: 'Zougeklappt',
      expanded: 'Opgeklappt',
      loadFailed: '{label} konnt net geluede ginn.',
      loading: 'Lueden',
      pending: 'Lueden'
    },
    triggerMenu: {
      loading: 'Lueden',
      noMatch: 'Keng entspriechend Donnéeën',
      pending: 'Lueden',
      results: '{count} Resultater'
    }
  }
})
