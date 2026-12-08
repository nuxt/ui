import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Dansk',
  code: 'da',
  messages: {
    alert: {
      close: 'Luk'
    },
    alertDialog: {
      cancel: 'Annuller',
      confirm: 'Fortsæt',
      pending: 'Indlæser'
    },
    authForm: {
      hidePassword: 'Skjul adgangskode',
      showPassword: 'Vis adgangskode',
      submit: 'Fortsæt'
    },
    autocomplete: {
      clear: 'Ryd',
      loading: 'Indlæser',
      noData: 'Ingen data',
      noMatch: 'Ingen matchende data',
      results: '{count} resultater',
      trigger: 'Vis muligheder'
    },
    banner: {
      close: 'Luk'
    },
    breadcrumb: {
      label: 'brødkrummesti'
    },
    button: {
      pending: 'Indlæser'
    },
    calendar: {
      label: 'Begivenhedsdato',
      monthPicker: 'Månedsvælger',
      nextMonth: 'Næste måned',
      nextYear: 'Næste år',
      prevMonth: 'Forrige måned',
      prevYear: 'Forrige år',
      yearPicker: 'Årsvælger'
    },
    carousel: {
      dots: 'Vælg dias til visning',
      next: 'Næste',
      prev: 'Forrige',
      roledescription: 'karrusel',
      slide: 'dias',
      slideLabel: '{slide} af {total}'
    },
    chatAttachment: {
      uploading: 'Uploader',
      error: 'Upload mislykkedes'
    },
    chatMessages: {
      autoScroll: 'Rul til bunden'
    },
    chatPrompt: {
      placeholder: 'Skriv din besked her…',
      queue: 'Beskeder i kø',
      sendNow: 'Send nu',
      edit: 'Rediger',
      remove: 'Fjern'
    },
    chatPromptSubmit: {
      label: 'Send',
      reload: 'Prøv igen',
      stop: 'Stop generering'
    },
    chatReasoning: {
      thinking: 'Tænker…',
      thought: 'Tænkte',
      thoughtFor: 'Tænkte i {duration}'
    },
    checkboxGroup: {
      selectAll: 'Vælg alle'
    },
    colorMode: {
      dark: 'Mørk',
      light: 'Lys',
      switchToDark: 'Skift til mørk tilstand',
      switchToLight: 'Skift til lys tilstand',
      system: 'System'
    },
    command: {
      back: 'Tilbage',
      close: 'Luk',
      filterPlaceholder: 'Skriv en kommando eller søg…',
      loading: 'Indlæser',
      noData: 'Ingen data',
      noMatch: 'Ingen matchende data',
      pending: 'Indlæser',
      results: '{count} resultater'
    },
    contentSearch: {
      links: 'Links',
      search: 'Resultater',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Søg…'
    },
    pageToc: {
      title: 'På denne side'
    },
    dropdownMenu: {
      filterPlaceholder: 'Søg…',
      noMatch: 'Ingen matchende data'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Søg…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Sammenfold sidemenu',
      expand: 'Udvid sidemenu'
    },
    dashboardSidebarToggle: {
      close: 'Luk sidemenu',
      open: 'Åbn sidemenu'
    },
    drawer: {
      close: 'Luk',
      pending: 'Indlæser',
      resize: 'Tilpas størrelse'
    },
    editorEmojiMenu: {
      label: 'Emojis'
    },
    editorMentionMenu: {
      label: 'Omtaler'
    },
    editorSuggestionMenu: {
      label: 'Forslag'
    },
    error: {
      clear: 'Tilbage til forsiden'
    },
    fileInput: {
      removeFile: 'Fjern {filename}'
    },
    header: {
      close: 'Luk menu',
      open: 'Åbn menu'
    },
    dateInput: {
      day: 'dag',
      dayPeriod: 'AM/PM',
      empty: 'Tom',
      era: 'æra',
      hour: 'time',
      minute: 'minut',
      month: 'måned',
      second: 'sekund',
      timeZoneName: 'tidszone',
      year: 'år'
    },
    combobox: {
      clear: 'Ryd',
      create: 'Opret "{label}"',
      filterPlaceholder: 'Søg…',
      loading: 'Indlæser',
      noData: 'Ingen data',
      noMatch: 'Ingen matchende data',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} resultater',
      selectAll: 'Vælg alle',
      trigger: 'Vis muligheder'
    },
    input: {
      clear: 'Ryd'
    },
    numberInput: {
      decrement: 'Reducer',
      increment: 'Øg',
      roledescription: 'talfelt'
    },
    rating: {
      rate: 'Bedøm {value} ud af {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'time',
      minute: 'minut',
      second: 'sekund',
      timeZoneName: 'tidszone'
    },
    menu: {
      pending: 'Indlæser'
    },
    listbox: {
      noData: 'Ingen data'
    },
    dialog: {
      close: 'Luk',
      pending: 'Indlæser'
    },
    pagination: {
      first: 'Første side',
      label: 'sideinddeling',
      last: 'Sidste side',
      next: 'Næste side',
      page: 'Side {page}',
      prev: 'Forrige side'
    },
    otpInput: {
      input: 'pinkode, tegn {index} af {length}'
    },
    pricingTable: {
      caption: 'Sammenligning af prisplaner'
    },
    prose: {
      codeCollapse: {
        closeText: 'Sammenfold',
        label: '{text} {name}',
        name: 'kode',
        openText: 'Udvid'
      },
      collapsible: {
        closeText: 'Skjul',
        label: '{text} {name}',
        name: 'egenskaber',
        openText: 'Vis'
      },
      pre: {
        copy: 'Kopiér kode til udklipsholder'
      },
      prompt: {
        copy: 'Kopiér prompt',
        openIn: 'Åbn i {name}'
      }
    },
    sidebar: {
      close: 'Luk',
      toggle: 'Skift'
    },
    select: {
      clear: 'Ryd',
      filterPlaceholder: 'Søg…',
      loading: 'Indlæser',
      more: '{count} more',
      noData: 'Ingen data',
      noMatch: 'Ingen matchende data',
      results: '{count} resultater',
      selectAll: 'Vælg alle'
    },
    skeleton: {
      label: 'indlæser'
    },
    slider: {
      max: 'Maksimum',
      min: 'Minimum',
      thumb: 'Skyder',
      value: 'Værdi {index} af {total}'
    },
    stepper: {
      announcement: 'Trin {step} af {total}',
      label: 'fremskridt'
    },
    table: {
      noData: 'Ingen data'
    },
    toast: {
      close: 'Luk'
    },
    toaster: {
      label: 'Notifikation',
      viewport: 'Notifikationer ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Indlæser',
      pending: 'Indlæser'
    }
  }
})
