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
      hidePassword: 'Sakrij lozinku',
      showPassword: 'Prikaži lozinku',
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
    breadcrumb: {
      label: 'navigacijski put'
    },
    button: {
      pending: 'Učitavanje'
    },
    calendar: {
      label: 'Datum događaja',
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
      light: 'Svijetlo',
      switchToDark: 'Prebaci na tamni način rada',
      switchToLight: 'Prebaci na svijetli način rada',
      system: 'Sustav'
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
    pageToc: {
      title: 'Na ovoj stranici'
    },
    dropdownMenu: {
      filterPlaceholder: 'Pretraživanje…',
      noMatch: 'Nema odgovarajućih podataka'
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
    dateInput: {
      day: 'dan',
      dayPeriod: 'AM/PM',
      empty: 'Prazno',
      era: 'era',
      hour: 'sat',
      minute: 'minuta',
      month: 'mjesec',
      second: 'sekunda',
      timeZoneName: 'vremenska zona',
      year: 'godina'
    },
    combobox: {
      clear: 'Očisti',
      create: 'Stvori "{label}"',
      filterPlaceholder: 'Pretraživanje…',
      loading: 'Učitavanje',
      noData: 'Nema podataka',
      noMatch: 'Nema odgovarajućih podataka',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Ocijeni {value} od {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'sat',
      minute: 'minuta',
      second: 'sekunda',
      timeZoneName: 'vremenska zona'
    },
    menu: {
      pending: 'Učitavanje'
    },
    listbox: {
      noData: 'Nema podataka'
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
    otpInput: {
      input: 'PIN kod, znak {index} od {length}'
    },
    pricingTable: {
      caption: 'Usporedba cjenovnih planova'
    },
    prose: {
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
      toggle: 'Prebaci'
    },
    select: {
      clear: 'Očisti',
      filterPlaceholder: 'Pretraživanje…',
      loading: 'Učitavanje',
      more: '{count} more',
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
      label: 'Obavijest',
      viewport: 'Obavijesti ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Učitavanje',
      pending: 'Učitavanje'
    }
  }
})
