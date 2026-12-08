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
      hidePassword: 'Skrij geslo',
      showPassword: 'Prikaži geslo',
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
    breadcrumb: {
      label: 'drobtinice'
    },
    button: {
      pending: 'Nalaganje'
    },
    calendar: {
      label: 'Datum dogodka',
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
      light: 'Svetlo',
      switchToDark: 'Preklopi na temni način',
      switchToLight: 'Preklopi na svetli način',
      system: 'Sistem'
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
    pageToc: {
      title: 'Na tej strani'
    },
    dropdownMenu: {
      filterPlaceholder: 'Išči…',
      noMatch: 'Ni ujemanj'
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
    dateInput: {
      day: 'dan',
      dayPeriod: 'AM/PM',
      empty: 'Prazno',
      era: 'doba',
      hour: 'ura',
      minute: 'minuta',
      month: 'mesec',
      second: 'sekunda',
      timeZoneName: 'časovni pas',
      year: 'leto'
    },
    combobox: {
      clear: 'Počisti',
      create: 'Ustvari "{label}"',
      filterPlaceholder: 'Išči…',
      loading: 'Nalaganje',
      noData: 'Ni podatkov',
      noMatch: 'Ni ujemanj',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Oceni z {value} od {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'ura',
      minute: 'minuta',
      second: 'sekunda',
      timeZoneName: 'časovni pas'
    },
    menu: {
      pending: 'Nalaganje'
    },
    listbox: {
      noData: 'Ni podatkov'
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
    otpInput: {
      input: 'koda PIN, znak {index} od {length}'
    },
    pricingTable: {
      caption: 'Primerjava cenovnih načrtov'
    },
    prose: {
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
      toggle: 'Preklopi'
    },
    select: {
      clear: 'Počisti',
      filterPlaceholder: 'Išči…',
      loading: 'Nalaganje',
      more: '{count} more',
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
      label: 'Obvestilo',
      viewport: 'Obvestila ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Nalaganje',
      pending: 'Nalaganje'
    }
  }
})
