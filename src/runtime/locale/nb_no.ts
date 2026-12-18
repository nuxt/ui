import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Norsk Bokmål',
  code: 'nb-NO',
  messages: {
    alert: {
      close: 'Lukk'
    },
    alertDialog: {
      cancel: 'Avbryt',
      confirm: 'Fortsett',
      pending: 'Laster inn'
    },
    authForm: {
      submit: 'Fortsett'
    },
    autocomplete: {
      clear: 'Tøm',
      loading: 'Laster inn',
      noData: 'Ingen data',
      noMatch: 'Ingen samsvarende data',
      results: '{count} resultater',
      trigger: 'Vis alternativer'
    },
    banner: {
      close: 'Lukk'
    },
    blogPost: {
      link: 'Lenke til innlegg'
    },
    breadcrumb: {
      label: 'brødsmulesti'
    },
    button: {
      pending: 'Laster inn'
    },
    calendar: {
      monthPicker: 'Månedsvelger',
      nextMonth: 'Neste måned',
      nextYear: 'Neste år',
      prevMonth: 'Forrige måned',
      prevYear: 'Forrige år',
      yearPicker: 'Årsvelger'
    },
    carousel: {
      dots: 'Velg lysbilde som skal vises',
      next: 'Neste',
      prev: 'Forrige',
      roledescription: 'karusell',
      slide: 'lysbilde',
      slideLabel: '{slide} av {total}'
    },
    changelogVersion: {
      link: 'Lenke til versjon'
    },
    chart: {
      label: 'Diagram'
    },
    chatAttachment: {
      uploading: 'Laster opp',
      error: 'Opplasting mislyktes'
    },
    chatMessages: {
      autoScroll: 'Rull til bunnen'
    },
    chatPrompt: {
      placeholder: 'Skriv din melding her…',
      queue: 'Meldinger i kø',
      sendNow: 'Send nå',
      edit: 'Rediger',
      remove: 'Fjern'
    },
    chatPromptSubmit: {
      label: 'Send',
      reload: 'Prøv igjen',
      stop: 'Stopp generering'
    },
    chatReasoning: {
      thinking: 'Tenker…',
      thought: 'Tenkte',
      thoughtFor: 'Tenkte i {duration}'
    },
    checkboxGroup: {
      selectAll: 'Velg alle'
    },
    colorMode: {
      dark: 'Mørk',
      label: 'Fargemodus',
      light: 'Lys',
      switchToDark: 'Bytt til mørk modus',
      switchToLight: 'Bytt til lys modus',
      system: 'System'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Blå',
      brightness: 'Lysstyrke',
      chroma: 'Kroma',
      chromaLightness: 'Kroma og lyshet',
      green: 'Grønn',
      hue: 'Fargetone',
      lightness: 'Lyshet',
      red: 'Rød',
      redGreen: 'Rød og grønn',
      saturation: 'Metning',
      saturationBrightness: 'Metning og lysstyrke',
      saturationLightness: 'Metning og lyshet'
    },
    command: {
      back: 'Tilbake',
      close: 'Lukk',
      filterPlaceholder: 'Skriv inn en kommando eller søk…',
      loading: 'Laster inn',
      noData: 'Ingen data',
      noMatch: 'Ingen samsvarende data',
      pending: 'Laster inn',
      results: '{count} resultater'
    },
    contentSearch: {
      links: 'Lenker',
      search: 'Resultater',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Søk…'
    },
    pageCard: {
      link: 'Lenke til kort'
    },
    pageFeature: {
      link: 'Lenke til funksjon'
    },
    pageToc: {
      title: 'På denne siden'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Søk…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Skjul sidepanel',
      expand: 'Utvid sidepanel'
    },
    dashboardSidebarToggle: {
      close: 'Lukk sidepanel',
      open: 'Åpne sidepanel'
    },
    drawer: {
      close: 'Lukk',
      pending: 'Laster inn',
      resize: 'Endre størrelse'
    },
    editorDragHandle: {
      label: 'Dra for å flytte'
    },
    editorEmojiMenu: {
      label: 'Emojier'
    },
    editorMentionMenu: {
      label: 'Omtaler'
    },
    editorSuggestionMenu: {
      label: 'Forslag'
    },
    error: {
      clear: 'Tilbake til forsiden'
    },
    fileInput: {
      removeFile: 'Fjern {filename}'
    },
    header: {
      close: 'Lukk meny',
      open: 'Åpne meny'
    },
    datePicker: {
      clear: 'Clear date',
      trigger: 'Choose date',
      triggerRange: 'Choose dates'
    },
    combobox: {
      clear: 'Tøm',
      create: 'Opprett "{label}"',
      filterPlaceholder: 'Søk…',
      loading: 'Laster inn',
      noData: 'Ingen data',
      noMatch: 'Ingen samsvarende data',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} resultater',
      selectAll: 'Velg alle',
      trigger: 'Vis alternativer'
    },
    input: {
      clear: 'Tøm'
    },
    numberInput: {
      decrement: 'Reduser',
      increment: 'Øk',
      roledescription: 'tallfelt'
    },
    rating: {
      rate: 'Gi {value} av {length}',
      rated: 'Vurdert {value} av {length}'
    },
    resizable: {
      resize: 'Endre størrelse'
    },
    menu: {
      pending: 'Laster inn'
    },
    navigationMenu: {
      more: 'Flere sider under {label}'
    },
    listbox: {
      noData: 'Ingen data'
    },
    localeSelect: {
      label: 'Språk'
    },
    dialog: {
      close: 'Lukk',
      pending: 'Laster inn'
    },
    pagination: {
      first: 'Første side',
      label: 'sidenavigasjon',
      last: 'Siste side',
      next: 'Neste side',
      page: 'Side {page}',
      prev: 'Forrige side'
    },
    passwordInput: {
      show: 'Vis passord'
    },
    pricingTable: {
      caption: 'Sammenligning av prisplaner',
      included: 'Inkludert',
      notIncluded: 'Ikke inkludert'
    },
    prose: {
      card: {
        link: 'Lenke til kort'
      },
      codeCollapse: {
        closeText: 'Skjul',
        label: '{text} {name}',
        name: 'kode',
        openText: 'Utvid'
      },
      collapsible: {
        closeText: 'Skjul',
        label: '{text} {name}',
        name: 'egenskaper',
        openText: 'Vis'
      },
      field: {
        required: 'påkrevd'
      },
      pre: {
        copy: 'Kopier kode til utklippstavle'
      },
      prompt: {
        copy: 'Kopier ledetekst',
        openIn: 'Åpne i {name}'
      }
    },
    sidebar: {
      close: 'Lukk',
      title: 'Navigasjon',
      toggle: 'Veksle'
    },
    select: {
      clear: 'Tøm',
      filterPlaceholder: 'Søk…',
      loading: 'Laster inn',
      more: '{count} more',
      noData: 'Ingen data',
      noMatch: 'Ingen samsvarende data',
      results: '{count} resultater',
      selectAll: 'Velg alle'
    },
    skeleton: {
      label: 'laster inn'
    },
    slider: {
      max: 'Maksimum',
      min: 'Minimum',
      thumb: 'Glidebryter',
      value: 'Verdi {index} av {total}'
    },
    stepper: {
      announcement: 'Trinn {step} av {total}',
      label: 'fremdrift'
    },
    table: {
      noData: 'Ingen data'
    },
    toast: {
      close: 'Lukk'
    },
    toaster: {
      region: 'Varsler',
      viewport: 'Varsler ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Laster inn',
      pending: 'Laster inn'
    },
    triggerMenu: {
      loading: 'Laster inn',
      noMatch: 'Ingen samsvarende data',
      pending: 'Laster inn',
      results: '{count} resultater'
    }
  }
})
