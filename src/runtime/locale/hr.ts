import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Hrvatski',
  code: 'hr',
  messages: {
    alert: {
      close: 'Zatvori'
    },
    alertDialog: {
      cancel: 'Odustani',
      confirm: 'Nastavi',
      pending: 'Učitavanje'
    },
    authForm: {
      submit: 'Nastavi'
    },
    autocomplete: {
      clear: 'Očisti',
      loading: 'Učitavanje',
      noData: 'Nema podataka',
      noMatch: 'Nema odgovarajućih podataka',
      results: 'Rezultati: {count}',
      trigger: 'Prikaži opcije'
    },
    banner: {
      close: 'Zatvori'
    },
    blogPost: {
      link: 'Poveznica na objavu'
    },
    breadcrumb: {
      label: 'navigacijski put'
    },
    button: {
      pending: 'Učitavanje'
    },
    calendar: {
      monthPicker: 'Odabir mjeseca',
      nextMonth: 'Sljedeći mjesec',
      nextYear: 'Sljedeća godina',
      prevMonth: 'Prethodni mjesec',
      prevYear: 'Prethodna godina',
      yearPicker: 'Odabir godine'
    },
    carousel: {
      dots: 'Odaberite slajd za prikaz',
      next: 'Sljedeći',
      prev: 'Prethodni',
      roledescription: 'vrtuljak',
      slide: 'slajd',
      slideLabel: '{slide} od {total}'
    },
    changelogVersion: {
      link: 'Poveznica na verziju'
    },
    chart: {
      label: 'Grafikon'
    },
    chatAttachment: {
      uploading: 'Prijenos',
      error: 'Prijenos nije uspio'
    },
    chatMessages: {
      autoScroll: 'Pomakni na dno'
    },
    chatPrompt: {
      placeholder: 'Upišite svoju poruku ovdje…',
      queue: 'Poruke u redu čekanja',
      sendNow: 'Pošalji sada',
      edit: 'Uredi',
      remove: 'Ukloni'
    },
    chatPromptSubmit: {
      label: 'Pošalji upit',
      reload: 'Pokušaj ponovno',
      stop: 'Zaustavi generiranje'
    },
    chatReasoning: {
      thinking: 'Razmišlja…',
      thought: 'Razmislio',
      thoughtFor: 'Razmišljao {duration}'
    },
    checkboxGroup: {
      selectAll: 'Odaberi sve'
    },
    colorMode: {
      dark: 'Tamno',
      label: 'Način boja',
      light: 'Svijetlo',
      switchToDark: 'Prebaci na tamni način rada',
      switchToLight: 'Prebaci na svijetli način rada',
      system: 'Sustav'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Plava',
      brightness: 'Sjajnost',
      chroma: 'Kroma',
      chromaLightness: 'Kroma i svjetlina',
      green: 'Zelena',
      hue: 'Nijansa',
      lightness: 'Svjetlina',
      red: 'Crvena',
      redGreen: 'Crvena i zelena',
      saturation: 'Zasićenost',
      saturationBrightness: 'Zasićenost i sjajnost',
      saturationLightness: 'Zasićenost i svjetlina'
    },
    command: {
      back: 'Natrag',
      close: 'Zatvori',
      filterPlaceholder: 'Upišite naredbu ili pretraživanje…',
      loading: 'Učitavanje',
      noData: 'Nema podataka',
      noMatch: 'Nema odgovarajućih podataka',
      pending: 'Učitavanje',
      results: 'Rezultati: {count}'
    },
    contentSearch: {
      links: 'Poveznice',
      search: 'Rezultati',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Pretraživanje…'
    },
    pageCard: {
      link: 'Poveznica na karticu'
    },
    pageFeature: {
      link: 'Poveznica na značajku'
    },
    pageToc: {
      title: 'Na ovoj stranici'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Pretraživanje…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Smanji bočnu traku',
      expand: 'Proširi bočnu traku'
    },
    dashboardSidebarToggle: {
      close: 'Zatvori bočnu traku',
      open: 'Otvori bočnu traku'
    },
    drawer: {
      close: 'Zatvori',
      pending: 'Učitavanje',
      resize: 'Promijeni veličinu'
    },
    editorDragHandle: {
      label: 'Povucite za premještanje'
    },
    editorEmojiMenu: {
      label: 'Emojiji'
    },
    editorMentionMenu: {
      label: 'Spominjanja'
    },
    editorSuggestionMenu: {
      label: 'Prijedlozi'
    },
    error: {
      clear: 'Natrag na početnu'
    },
    fileInput: {
      removeFile: 'Ukloni {filename}'
    },
    header: {
      close: 'Zatvori izbornik',
      open: 'Otvori izbornik'
    },
    datePicker: {
      clear: 'Očisti datum',
      trigger: 'Odaberi datum',
      triggerRange: 'Odaberi datume'
    },
    combobox: {
      clear: 'Očisti',
      create: 'Stvori "{label}"',
      filterPlaceholder: 'Pretraživanje…',
      loading: 'Učitavanje',
      noData: 'Nema podataka',
      noMatch: 'Nema odgovarajućih podataka',
      remove: 'Ukloni {label}',
      removed: 'Uklonjeno: {label}',
      results: 'Rezultati: {count}',
      selectAll: 'Odaberi sve',
      trigger: 'Prikaži opcije'
    },
    input: {
      clear: 'Očisti'
    },
    numberInput: {
      decrement: 'Smanji',
      increment: 'Povećaj',
      roledescription: 'brojčano polje'
    },
    rating: {
      rate: 'Ocijeni {value} od {length}',
      rated: 'Ocijenjeno s {value} od {length}'
    },
    resizable: {
      resize: 'Promijeni veličinu'
    },
    menu: {
      pending: 'Učitavanje'
    },
    navigationMenu: {
      more: 'Više stranica: {label}'
    },
    listbox: {
      noData: 'Nema podataka'
    },
    localeSelect: {
      label: 'Jezik'
    },
    dialog: {
      close: 'Zatvori',
      pending: 'Učitavanje'
    },
    pagination: {
      first: 'Prva stranica',
      label: 'straničenje',
      last: 'Posljednja stranica',
      next: 'Sljedeća stranica',
      page: 'Stranica {page}',
      prev: 'Prethodna stranica'
    },
    passwordInput: {
      show: 'Prikaži lozinku'
    },
    pricingTable: {
      caption: 'Usporedba cjenovnih planova',
      included: 'Uključeno',
      notIncluded: 'Nije uključeno'
    },
    prose: {
      card: {
        link: 'Poveznica na karticu'
      },
      codeCollapse: {
        closeText: 'Sažmi',
        label: '{text} {name}',
        name: 'kod',
        openText: 'Proširi'
      },
      collapsible: {
        closeText: 'Sakrij',
        label: '{text} {name}',
        name: 'svojstva',
        openText: 'Prikaži'
      },
      field: {
        required: 'obavezno'
      },
      pre: {
        copy: 'Kopiraj kod u međuspremnik'
      },
      prompt: {
        copy: 'Kopiraj prompt',
        openIn: 'Otvori u {name}'
      }
    },
    sidebar: {
      close: 'Zatvori',
      title: 'Navigacija',
      toggle: 'Prebaci'
    },
    select: {
      clear: 'Očisti',
      filterPlaceholder: 'Pretraživanje…',
      loading: 'Učitavanje',
      more: 'Još {count}',
      noData: 'Nema podataka',
      noMatch: 'Nema odgovarajućih podataka',
      results: 'Rezultati: {count}',
      selectAll: 'Odaberi sve'
    },
    skeleton: {
      label: 'učitavanje'
    },
    slider: {
      max: 'Maksimum',
      min: 'Minimum',
      thumb: 'Klizač',
      value: 'Vrijednost {index} od {total}'
    },
    stepper: {
      announcement: 'Korak {step} od {total}',
      label: 'napredak'
    },
    table: {
      noData: 'Nema podataka'
    },
    toast: {
      close: 'Zatvori'
    },
    toaster: {
      region: 'Obavijesti',
      viewport: 'Obavijesti ({hotkey})'
    },
    tree: {
      collapsed: 'Sažeto',
      expanded: 'Prošireno',
      loadFailed: 'Nije moguće učitati {label}.',
      loading: 'Učitavanje',
      pending: 'Učitavanje'
    },
    triggerMenu: {
      loading: 'Učitavanje',
      noMatch: 'Nema odgovarajućih podataka',
      pending: 'Učitavanje',
      results: 'Rezultati: {count}'
    }
  }
})
