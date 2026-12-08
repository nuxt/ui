import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Srpski (latinica)',
  code: 'sr-Latn',
  messages: {
    alert: {
      close: 'Zatvori'
    },
    alertDialog: {
      cancel: 'Otkaži',
      confirm: 'Nastavi',
      pending: 'Učitavanje'
    },
    authForm: {
      hidePassword: 'Sakrij lozinku',
      showPassword: 'Prikaži lozinku',
      submit: 'Nastavi'
    },
    autocomplete: {
      clear: 'Obriši',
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
      label: 'navigaciona putanja'
    },
    button: {
      pending: 'Učitavanje'
    },
    calendar: {
      label: 'Datum događaja',
      monthPicker: 'Izbor meseca',
      nextMonth: 'Sledeći mesec',
      nextYear: 'Sledeća godina',
      prevMonth: 'Prethodni mesec',
      prevYear: 'Prethodna godina',
      yearPicker: 'Izbor godine'
    },
    carousel: {
      dots: 'Izaberi slajd za prikaz',
      next: 'Sledeći',
      prev: 'Prethodni',
      roledescription: 'karusel',
      slide: 'slajd',
      slideLabel: '{slide} od {total}'
    },
    chatAttachment: {
      uploading: 'Otpremanje',
      error: 'Otpremanje nije uspelo'
    },
    chatMessages: {
      autoScroll: 'Pomeri na dno'
    },
    chatPrompt: {
      placeholder: 'Unesi poruku ovde…',
      queue: 'Poruke na čekanju',
      sendNow: 'Pošalji odmah',
      edit: 'Izmeni',
      remove: 'Ukloni'
    },
    chatPromptSubmit: {
      label: 'Pošalji upit',
      reload: 'Pokušaj ponovo',
      stop: 'Zaustavi generisanje'
    },
    checkboxGroup: {
      selectAll: 'Izaberi sve'
    },
    colorMode: {
      dark: 'Tamno',
      light: 'Svetlo',
      switchToDark: 'Prebaci na tamni režim',
      switchToLight: 'Prebaci na svetli režim',
      system: 'Sistem'
    },
    command: {
      back: 'Nazad',
      close: 'Zatvori',
      filterPlaceholder: 'Unesi komandu ili pretraži…',
      loading: 'Učitavanje',
      noData: 'Nema podataka',
      noMatch: 'Nema odgovarajućih podataka',
      pending: 'Učitavanje',
      results: 'Rezultati: {count}'
    },
    contentSearch: {
      links: 'Linkovi',
      search: 'Rezultati',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Pretraži…'
    },
    pageToc: {
      title: 'Na ovoj stranici'
    },
    dropdownMenu: {
      filterPlaceholder: 'Pretraži…',
      noMatch: 'Nema odgovarajućih podataka'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Pretraži…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Skupi bočnu traku',
      expand: 'Proširi bočnu traku'
    },
    dashboardSidebarToggle: {
      close: 'Zatvori bočnu traku',
      open: 'Otvori bočnu traku'
    },
    drawer: {
      close: 'Zatvori',
      pending: 'Učitavanje',
      resize: 'Promeni veličinu'
    },
    editorEmojiMenu: {
      label: 'Emodžiji'
    },
    editorMentionMenu: {
      label: 'Pominjanja'
    },
    editorSuggestionMenu: {
      label: 'Predlozi'
    },
    error: {
      clear: 'Nazad na početnu'
    },
    fileInput: {
      removeFile: 'Ukloni {filename}'
    },
    header: {
      close: 'Zatvori meni',
      open: 'Otvori meni'
    },
    dateInput: {
      day: 'dan',
      dayPeriod: 'pre podne/po podne',
      empty: 'Prazno',
      era: 'era',
      hour: 'sat',
      minute: 'minut',
      month: 'mesec',
      second: 'sekund',
      timeZoneName: 'vremenska zona',
      year: 'godina'
    },
    combobox: {
      clear: 'Obriši',
      create: 'Kreiraj "{label}"',
      filterPlaceholder: 'Pretraži…',
      loading: 'Učitavanje',
      noData: 'Nema podataka',
      noMatch: 'Nema odgovarajućih podataka',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: 'Rezultati: {count}',
      selectAll: 'Izaberi sve',
      trigger: 'Prikaži opcije'
    },
    input: {
      clear: 'Obriši'
    },
    numberInput: {
      decrement: 'Smanji',
      increment: 'Povećaj',
      roledescription: 'numeričko polje'
    },
    rating: {
      rate: 'Oceni {value} od {length}'
    },
    timeInput: {
      dayPeriod: 'pre podne/po podne',
      hour: 'sat',
      minute: 'minut',
      second: 'sekund',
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
      last: 'Poslednja stranica',
      next: 'Sledeća stranica',
      page: 'Stranica {page}',
      prev: 'Prethodna stranica'
    },
    otpInput: {
      input: 'PIN polje {index} od {length}'
    },
    pricingTable: {
      caption: 'Poređenje cenovnih planova'
    },
    prose: {
      codeCollapse: {
        closeText: 'Skupi',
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
        copy: 'Kopiraj kod u privremenu memoriju'
      },
      prompt: {
        copy: 'Kopiraj upit',
        openIn: 'Otvori u {name}'
      }
    },
    chatReasoning: {
      thinking: 'Razmišljam…',
      thought: 'Razmišljanje',
      thoughtFor: 'Razmišljanje: {duration}'
    },
    sidebar: {
      close: 'Zatvori',
      toggle: 'Prikaži/sakrij'
    },
    select: {
      clear: 'Obriši',
      filterPlaceholder: 'Pretraži…',
      loading: 'Učitavanje',
      more: '{count} more',
      noData: 'Nema podataka',
      noMatch: 'Nema odgovarajućih podataka',
      results: 'Rezultati: {count}',
      selectAll: 'Izaberi sve'
    },
    skeleton: {
      label: 'učitavanje'
    },
    slider: {
      max: 'Maksimum',
      min: 'Minimum',
      thumb: 'Klizač',
      value: 'Vrednost {index} od {total}'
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
      label: 'Obaveštenje',
      viewport: 'Obaveštenja ({hotkey})'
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
