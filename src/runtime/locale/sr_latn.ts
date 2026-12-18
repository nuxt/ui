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
    blogPost: {
      link: 'Veza ka objavi'
    },
    breadcrumb: {
      label: 'navigaciona putanja'
    },
    button: {
      pending: 'Učitavanje'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Veza ka verziji'
    },
    chart: {
      label: 'Grafikon'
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
      label: 'Režim boja',
      light: 'Svetlo',
      switchToDark: 'Prebaci na tamni režim',
      switchToLight: 'Prebaci na svetli režim',
      system: 'Sistem'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Plava',
      brightness: 'Osvetljenost',
      chroma: 'Hroma',
      chromaLightness: 'Hroma i svetlina',
      green: 'Zelena',
      hue: 'Nijansa',
      lightness: 'Svetlina',
      red: 'Crvena',
      redGreen: 'Crvena i zelena',
      saturation: 'Zasićenost',
      saturationBrightness: 'Zasićenost i osvetljenost',
      saturationLightness: 'Zasićenost i svetlina'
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
    pageCard: {
      link: 'Veza ka kartici'
    },
    pageFeature: {
      link: 'Veza ka funkciji'
    },
    pageToc: {
      title: 'Na ovoj stranici'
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
    editorDragHandle: {
      label: 'Prevucite da pomerite'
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
    datePicker: {
      clear: 'Obriši datum',
      trigger: 'Izaberi datum',
      triggerRange: 'Izaberi datume'
    },
    combobox: {
      clear: 'Obriši',
      create: 'Kreiraj "{label}"',
      filterPlaceholder: 'Pretraži…',
      loading: 'Učitavanje',
      noData: 'Nema podataka',
      noMatch: 'Nema odgovarajućih podataka',
      remove: 'Ukloni {label}',
      removed: 'Uklonjeno: {label}',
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
      rate: 'Oceni {value} od {length}',
      rated: 'Ocenjeno sa {value} od {length}'
    },
    resizable: {
      resize: 'Promeni veličinu'
    },
    menu: {
      pending: 'Učitavanje'
    },
    navigationMenu: {
      more: 'Još stranica: {label}'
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
      last: 'Poslednja stranica',
      next: 'Sledeća stranica',
      page: 'Stranica {page}',
      prev: 'Prethodna stranica'
    },
    passwordInput: {
      show: 'Prikaži lozinku'
    },
    pricingTable: {
      caption: 'Poređenje cenovnih planova',
      included: 'Uključeno',
      notIncluded: 'Nije uključeno'
    },
    prose: {
      card: {
        link: 'Veza ka kartici'
      },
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
      field: {
        required: 'obavezno'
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
      title: 'Navigacija',
      toggle: 'Prikaži/sakrij'
    },
    select: {
      clear: 'Obriši',
      filterPlaceholder: 'Pretraži…',
      loading: 'Učitavanje',
      more: 'Još {count}',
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
      region: 'Obaveštenja',
      viewport: 'Obaveštenja ({hotkey})'
    },
    tree: {
      collapsed: 'Skupljeno',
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
