import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Slovenščina',
  code: 'sl',
  messages: {
    alert: {
      close: 'Zapri'
    },
    alertDialog: {
      cancel: 'Prekliči',
      confirm: 'Nadaljuj',
      pending: 'Nalaganje'
    },
    authForm: {
      submit: 'Nadaljuj'
    },
    autocomplete: {
      clear: 'Počisti',
      loading: 'Nalaganje',
      noData: 'Ni podatkov',
      noMatch: 'Ni ujemanj',
      results: 'Rezultati: {count}',
      trigger: 'Prikaži možnosti'
    },
    banner: {
      close: 'Zapri'
    },
    blogPost: {
      link: 'Povezava do objave'
    },
    breadcrumb: {
      label: 'drobtinice'
    },
    button: {
      pending: 'Nalaganje'
    },
    calendar: {
      monthPicker: 'Izbira meseca',
      nextMonth: 'Naslednji mesec',
      nextYear: 'Naslednje leto',
      prevMonth: 'Prejšnji mesec',
      prevYear: 'Prejšnje leto',
      yearPicker: 'Izbira leta'
    },
    carousel: {
      dots: 'Izberite diapozitiv za prikaz',
      next: 'Naprej',
      prev: 'Nazaj',
      roledescription: 'vrtiljak',
      slide: 'diapozitiv',
      slideLabel: '{slide} od {total}'
    },
    changelogVersion: {
      link: 'Povezava do različice'
    },
    chart: {
      label: 'Grafikon'
    },
    chatAttachment: {
      uploading: 'Nalaganje',
      error: 'Nalaganje ni uspelo'
    },
    chatMessages: {
      autoScroll: 'Pomakni na dno'
    },
    chatPrompt: {
      placeholder: 'Tukaj napišite svoje sporočilo…',
      queue: 'Sporočila v čakalni vrsti',
      sendNow: 'Pošlji zdaj',
      edit: 'Uredi',
      remove: 'Odstrani'
    },
    chatPromptSubmit: {
      label: 'Pošlji sporočilo',
      reload: 'Poskusi znova',
      stop: 'Ustavi generiranje'
    },
    chatReasoning: {
      thinking: 'Razmišlja…',
      thought: 'Razmislil',
      thoughtFor: 'Razmišljal {duration}'
    },
    checkboxGroup: {
      selectAll: 'Izberi vse'
    },
    colorMode: {
      dark: 'Temno',
      label: 'Barvni način',
      light: 'Svetlo',
      switchToDark: 'Preklopi na temni način',
      switchToLight: 'Preklopi na svetli način',
      system: 'Sistem'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Modra',
      brightness: 'Sij',
      chroma: 'Kroma',
      chromaLightness: 'Kroma in svetlost',
      green: 'Zelena',
      hue: 'Odtenek',
      lightness: 'Svetlost',
      red: 'Rdeča',
      redGreen: 'Rdeča in zelena',
      saturation: 'Nasičenost',
      saturationBrightness: 'Nasičenost in sij',
      saturationLightness: 'Nasičenost in svetlost'
    },
    command: {
      back: 'Nazaj',
      close: 'Zapri',
      filterPlaceholder: 'Vpiši ukaz ali išči…',
      loading: 'Nalaganje',
      noData: 'Ni podatkov',
      noMatch: 'Ni ujemanj',
      pending: 'Nalaganje',
      results: 'Rezultati: {count}'
    },
    contentSearch: {
      links: 'Povezave',
      search: 'Rezultati',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Išči…'
    },
    pageCard: {
      link: 'Povezava do kartice'
    },
    pageFeature: {
      link: 'Povezava do funkcije'
    },
    pageToc: {
      title: 'Na tej strani'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Išči…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Strni stransko vrstico',
      expand: 'Razširi stransko vrstico'
    },
    dashboardSidebarToggle: {
      close: 'Zapri stransko vrstico',
      open: 'Odpri stransko vrstico'
    },
    drawer: {
      close: 'Zapri',
      pending: 'Nalaganje',
      resize: 'Spremeni velikost'
    },
    editorDragHandle: {
      label: 'Povlecite za premik'
    },
    editorEmojiMenu: {
      label: 'Čustvenčki'
    },
    editorMentionMenu: {
      label: 'Omembe'
    },
    editorSuggestionMenu: {
      label: 'Predlogi'
    },
    error: {
      clear: 'Nazaj na domačo stran'
    },
    fileInput: {
      removeFile: 'Odstrani {filename}'
    },
    header: {
      close: 'Zapri meni',
      open: 'Odpri meni'
    },
    datePicker: {
      clear: 'Počisti datum',
      trigger: 'Izberi datum',
      triggerRange: 'Izberi datume'
    },
    combobox: {
      clear: 'Počisti',
      create: 'Ustvari "{label}"',
      filterPlaceholder: 'Išči…',
      loading: 'Nalaganje',
      noData: 'Ni podatkov',
      noMatch: 'Ni ujemanj',
      remove: 'Odstrani {label}',
      removed: 'Odstranjeno: {label}',
      results: 'Rezultati: {count}',
      selectAll: 'Izberi vse',
      trigger: 'Prikaži možnosti'
    },
    input: {
      clear: 'Počisti'
    },
    numberInput: {
      decrement: 'Zmanjšaj',
      increment: 'Povišaj',
      roledescription: 'številsko polje'
    },
    rating: {
      rate: 'Oceni z {value} od {length}',
      rated: 'Ocenjeno z {value} od {length}'
    },
    resizable: {
      resize: 'Spremeni velikost'
    },
    menu: {
      pending: 'Nalaganje'
    },
    navigationMenu: {
      more: 'Več strani: {label}'
    },
    listbox: {
      noData: 'Ni podatkov'
    },
    localeSelect: {
      label: 'Jezik'
    },
    dialog: {
      close: 'Zapri',
      pending: 'Nalaganje'
    },
    pagination: {
      first: 'Prva stran',
      label: 'paginacija',
      last: 'Zadnja stran',
      next: 'Naslednja stran',
      page: 'Stran {page}',
      prev: 'Prejšnja stran'
    },
    passwordInput: {
      show: 'Prikaži geslo'
    },
    pricingTable: {
      caption: 'Primerjava cenovnih načrtov',
      included: 'Vključeno',
      notIncluded: 'Ni vključeno'
    },
    prose: {
      card: {
        link: 'Povezava do kartice'
      },
      codeCollapse: {
        closeText: 'Strni',
        label: '{text} {name}',
        name: 'kodo',
        openText: 'Razširi'
      },
      collapsible: {
        closeText: 'Skrij',
        label: '{text} {name}',
        name: 'lastnosti',
        openText: 'Prikaži'
      },
      field: {
        required: 'obvezno'
      },
      pre: {
        copy: 'Kopiraj kodo v odložišče'
      },
      prompt: {
        copy: 'Kopiraj poziv',
        openIn: 'Odpri v {name}'
      }
    },
    sidebar: {
      close: 'Zapri',
      title: 'Navigacija',
      toggle: 'Preklopi'
    },
    select: {
      clear: 'Počisti',
      filterPlaceholder: 'Išči…',
      loading: 'Nalaganje',
      more: 'Še {count}',
      noData: 'Ni podatkov',
      noMatch: 'Ni ujemanj',
      results: 'Rezultati: {count}',
      selectAll: 'Izberi vse'
    },
    skeleton: {
      label: 'nalaganje'
    },
    slider: {
      max: 'Maksimum',
      min: 'Minimum',
      thumb: 'Drsnik',
      value: 'Vrednost {index} od {total}'
    },
    stepper: {
      announcement: 'Korak {step} od {total}',
      label: 'napredek'
    },
    table: {
      noData: 'Ni podatkov'
    },
    toast: {
      close: 'Zapri'
    },
    toaster: {
      region: 'Obvestila',
      viewport: 'Obvestila ({hotkey})'
    },
    tree: {
      collapsed: 'Strnjeno',
      expanded: 'Razširjeno',
      loadFailed: '{label} ni bilo mogoče naložiti.',
      loading: 'Nalaganje',
      pending: 'Nalaganje'
    },
    triggerMenu: {
      loading: 'Nalaganje',
      noMatch: 'Ni ujemanj',
      pending: 'Nalaganje',
      results: 'Rezultati: {count}'
    }
  }
})
