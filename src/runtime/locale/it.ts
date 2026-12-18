import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Italiano',
  code: 'it',
  messages: {
    alert: {
      close: 'Chiudi'
    },
    alertDialog: {
      cancel: 'Annulla',
      confirm: 'Continua',
      pending: 'Caricamento'
    },
    authForm: {
      submit: 'Continua'
    },
    autocomplete: {
      clear: 'Cancella',
      loading: 'Caricamento',
      noData: 'Nessun dato',
      noMatch: 'Nessun dato corrispondente',
      results: '{count} risultati',
      trigger: 'Mostra opzioni'
    },
    banner: {
      close: 'Chiudi'
    },
    blogPost: {
      link: 'Link al post'
    },
    breadcrumb: {
      label: 'percorso di navigazione'
    },
    button: {
      pending: 'Caricamento'
    },
    calendar: {
      monthPicker: 'Selettore del mese',
      nextMonth: 'Mese successivo',
      nextYear: 'Anno successivo',
      prevMonth: 'Mese precedente',
      prevYear: 'Anno precedente',
      yearPicker: 'Selettore dell\'anno'
    },
    carousel: {
      dots: 'Scegli diapositiva da visualizzare',
      next: 'Successiva',
      prev: 'Precedente',
      roledescription: 'carosello',
      slide: 'diapositiva',
      slideLabel: '{slide} di {total}'
    },
    changelogVersion: {
      link: 'Link alla versione'
    },
    chart: {
      label: 'Grafico'
    },
    chatAttachment: {
      uploading: 'Caricamento',
      error: 'Caricamento non riuscito'
    },
    chatMessages: {
      autoScroll: 'Scorri in fondo'
    },
    chatPrompt: {
      placeholder: 'Scrivi il tuo messaggio qui…',
      queue: 'Messaggi in coda',
      sendNow: 'Invia ora',
      edit: 'Modifica',
      remove: 'Rimuovi'
    },
    chatPromptSubmit: {
      label: 'Invia',
      reload: 'Riprova',
      stop: 'Interrompi generazione'
    },
    chatReasoning: {
      thinking: 'Sto pensando…',
      thought: 'Ha pensato',
      thoughtFor: 'Ha pensato per {duration}'
    },
    checkboxGroup: {
      selectAll: 'Seleziona tutto'
    },
    colorMode: {
      dark: 'Scuro',
      label: 'Modalità colore',
      light: 'Chiaro',
      switchToDark: 'Passa alla modalità scura',
      switchToLight: 'Passa alla modalità chiara',
      system: 'Sistema'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Blu',
      brightness: 'Luminosità',
      chroma: 'Croma',
      chromaLightness: 'Croma e luminosità',
      green: 'Verde',
      hue: 'Tonalità',
      lightness: 'Chiarezza',
      red: 'Rosso',
      redGreen: 'Rosso e verde',
      saturation: 'Saturazione',
      saturationBrightness: 'Saturazione e luminosità',
      saturationLightness: 'Saturazione e chiarezza'
    },
    command: {
      back: 'Indietro',
      close: 'Chiudi',
      filterPlaceholder: 'Digita un comando o cerca…',
      loading: 'Caricamento',
      noData: 'Nessun dato',
      noMatch: 'Nessun dato corrispondente',
      pending: 'Caricamento',
      results: '{count} risultati'
    },
    contentSearch: {
      links: 'Collegamenti',
      search: 'Risultati',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Cerca…'
    },
    pageCard: {
      link: 'Link alla scheda'
    },
    pageFeature: {
      link: 'Link alla funzionalità'
    },
    pageToc: {
      title: 'In questa pagina'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Cerca…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Comprimi barra laterale',
      expand: 'Espandi barra laterale'
    },
    dashboardSidebarToggle: {
      close: 'Chiudi barra laterale',
      open: 'Apri barra laterale'
    },
    drawer: {
      close: 'Chiudi',
      pending: 'Caricamento',
      resize: 'Ridimensiona'
    },
    editorDragHandle: {
      label: 'Trascina per spostare'
    },
    editorEmojiMenu: {
      label: 'Emoji'
    },
    editorMentionMenu: {
      label: 'Menzioni'
    },
    editorSuggestionMenu: {
      label: 'Suggerimenti'
    },
    error: {
      clear: 'Torna alla home'
    },
    fileInput: {
      removeFile: 'Rimuovi {filename}'
    },
    header: {
      close: 'Chiudi menu',
      open: 'Apri menu'
    },
    datePicker: {
      clear: 'Cancella data',
      trigger: 'Scegli data',
      triggerRange: 'Scegli date'
    },
    combobox: {
      clear: 'Cancella',
      create: 'Crea "{label}"',
      filterPlaceholder: 'Cerca…',
      loading: 'Caricamento',
      noData: 'Nessun dato',
      noMatch: 'Nessun dato corrispondente',
      remove: 'Rimuovi {label}',
      removed: 'Rimosso: {label}',
      results: '{count} risultati',
      selectAll: 'Seleziona tutto',
      trigger: 'Mostra opzioni'
    },
    input: {
      clear: 'Cancella'
    },
    numberInput: {
      decrement: 'Diminuisci',
      increment: 'Aumenta',
      roledescription: 'campo numerico'
    },
    rating: {
      rate: 'Valuta {value} su {length}',
      rated: 'Valutato {value} su {length}'
    },
    resizable: {
      resize: 'Ridimensiona'
    },
    menu: {
      pending: 'Caricamento'
    },
    navigationMenu: {
      more: 'Altre pagine di {label}'
    },
    listbox: {
      noData: 'Nessun dato'
    },
    localeSelect: {
      label: 'Lingua'
    },
    dialog: {
      close: 'Chiudi',
      pending: 'Caricamento'
    },
    pagination: {
      first: 'Prima pagina',
      label: 'paginazione',
      last: 'Ultima pagina',
      next: 'Pagina seguente',
      page: 'Pagina {page}',
      prev: 'Pagina precedente'
    },
    passwordInput: {
      show: 'Mostra password'
    },
    pricingTable: {
      caption: 'Confronto dei piani di prezzo',
      included: 'Incluso',
      notIncluded: 'Non incluso'
    },
    prose: {
      card: {
        link: 'Link alla scheda'
      },
      codeCollapse: {
        closeText: 'Comprimi',
        label: '{text} {name}',
        name: 'codice',
        openText: 'Espandi'
      },
      collapsible: {
        closeText: 'Nascondi',
        label: '{text} {name}',
        name: 'proprietà',
        openText: 'Mostra'
      },
      field: {
        required: 'obbligatorio'
      },
      pre: {
        copy: 'Copia codice negli appunti'
      },
      prompt: {
        copy: 'Copia prompt',
        openIn: 'Apri in {name}'
      }
    },
    sidebar: {
      close: 'Chiudi',
      title: 'Navigazione',
      toggle: 'Alterna'
    },
    select: {
      clear: 'Cancella',
      filterPlaceholder: 'Cerca…',
      loading: 'Caricamento',
      more: 'altri {count}',
      noData: 'Nessun dato',
      noMatch: 'Nessun dato corrispondente',
      results: '{count} risultati',
      selectAll: 'Seleziona tutto'
    },
    skeleton: {
      label: 'caricamento'
    },
    slider: {
      max: 'Massimo',
      min: 'Minimo',
      thumb: 'Cursore',
      value: 'Valore {index} di {total}'
    },
    stepper: {
      announcement: 'Passaggio {step} di {total}',
      label: 'avanzamento'
    },
    table: {
      noData: 'Nessun dato'
    },
    toast: {
      close: 'Chiudi'
    },
    toaster: {
      region: 'Notifiche',
      viewport: 'Notifiche ({hotkey})'
    },
    tree: {
      collapsed: 'Compresso',
      expanded: 'Espanso',
      loadFailed: 'Impossibile caricare {label}.',
      loading: 'Caricamento',
      pending: 'Caricamento'
    },
    triggerMenu: {
      loading: 'Caricamento',
      noMatch: 'Nessun dato corrispondente',
      pending: 'Caricamento',
      results: '{count} risultati'
    }
  }
})
