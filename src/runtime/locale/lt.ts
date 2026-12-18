import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Lietuvių',
  code: 'lt',
  messages: {
    alert: {
      close: 'Uždaryti'
    },
    alertDialog: {
      cancel: 'Atšaukti',
      confirm: 'Tęsti',
      pending: 'Įkeliama'
    },
    authForm: {
      submit: 'Tęsti'
    },
    autocomplete: {
      clear: 'Išvalyti',
      loading: 'Įkeliama',
      noData: 'Nėra duomenų',
      noMatch: 'Nėra atitinkančių duomenų',
      results: 'Rezultatai: {count}',
      trigger: 'Rodyti parinktis'
    },
    banner: {
      close: 'Uždaryti'
    },
    blogPost: {
      link: 'Įrašo nuoroda'
    },
    breadcrumb: {
      label: 'naršymo kelias'
    },
    button: {
      pending: 'Įkeliama'
    },
    calendar: {
      monthPicker: 'Mėnesio parinkiklis',
      nextMonth: 'Kitas mėnuo',
      nextYear: 'Kiti metai',
      prevMonth: 'Ankstesnis mėnuo',
      prevYear: 'Ankstesni metai',
      yearPicker: 'Metų parinkiklis'
    },
    carousel: {
      dots: 'Pasirinkite skaidrę rodymui',
      next: 'Pirmyn',
      prev: 'Atgal',
      roledescription: 'karuselė',
      slide: 'skaidrė',
      slideLabel: '{slide} iš {total}'
    },
    changelogVersion: {
      link: 'Versijos nuoroda'
    },
    chart: {
      label: 'Diagrama'
    },
    chatAttachment: {
      uploading: 'Įkeliama',
      error: 'Nepavyko įkelti'
    },
    chatMessages: {
      autoScroll: 'Slinkti žemyn'
    },
    chatPrompt: {
      placeholder: 'Įveskite savo žinutę čia…',
      queue: 'Eilėje esančios žinutės',
      sendNow: 'Siųsti dabar',
      edit: 'Redaguoti',
      remove: 'Pašalinti'
    },
    chatPromptSubmit: {
      label: 'Siųsti žinutę',
      reload: 'Bandyti dar kartą',
      stop: 'Sustabdyti generavimą'
    },
    chatReasoning: {
      thinking: 'Mąsto…',
      thought: 'Pamąstė',
      thoughtFor: 'Mąstė {duration}'
    },
    checkboxGroup: {
      selectAll: 'Pasirinkti viską'
    },
    colorMode: {
      dark: 'Tamsus',
      label: 'Spalvų režimas',
      light: 'Šviesus',
      switchToDark: 'Perjungti į tamsų režimą',
      switchToLight: 'Perjungti į šviesų režimą',
      system: 'Sistema'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Mėlyna',
      brightness: 'Ryškumas',
      chroma: 'Chroma',
      chromaLightness: 'Chroma ir šviesumas',
      green: 'Žalia',
      hue: 'Atspalvis',
      lightness: 'Šviesumas',
      red: 'Raudona',
      redGreen: 'Raudona ir žalia',
      saturation: 'Sodrumas',
      saturationBrightness: 'Sodrumas ir ryškumas',
      saturationLightness: 'Sodrumas ir šviesumas'
    },
    command: {
      back: 'Atgal',
      close: 'Uždaryti',
      filterPlaceholder: 'Įveskite komandą arba ieškokite…',
      loading: 'Įkeliama',
      noData: 'Nėra duomenų',
      noMatch: 'Nėra atitinkančių duomenų',
      pending: 'Įkeliama',
      results: 'Rezultatai: {count}'
    },
    contentSearch: {
      links: 'Nuorodos',
      search: 'Rezultatai',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Ieškoti…'
    },
    pageCard: {
      link: 'Kortelės nuoroda'
    },
    pageFeature: {
      link: 'Funkcijos nuoroda'
    },
    pageToc: {
      title: 'Šiame puslapyje'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Ieškoti…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Suskleisti šoninę juostą',
      expand: 'Išplėsti šoninę juostą'
    },
    dashboardSidebarToggle: {
      close: 'Uždaryti šoninę juostą',
      open: 'Atidaryti šoninę juostą'
    },
    drawer: {
      close: 'Uždaryti',
      pending: 'Įkeliama',
      resize: 'Keisti dydį'
    },
    editorDragHandle: {
      label: 'Vilkite, kad perkeltumėte'
    },
    editorEmojiMenu: {
      label: 'Jaustukai'
    },
    editorMentionMenu: {
      label: 'Paminėjimai'
    },
    editorSuggestionMenu: {
      label: 'Pasiūlymai'
    },
    error: {
      clear: 'Grįžti į pradžią'
    },
    fileInput: {
      removeFile: 'Pašalinti {filename}'
    },
    header: {
      close: 'Uždaryti meniu',
      open: 'Atidaryti meniu'
    },
    datePicker: {
      clear: 'Išvalyti datą',
      trigger: 'Pasirinkti datą',
      triggerRange: 'Pasirinkti datas'
    },
    combobox: {
      clear: 'Išvalyti',
      create: 'Sukurti „{label}“',
      filterPlaceholder: 'Ieškoti…',
      loading: 'Įkeliama',
      noData: 'Nėra duomenų',
      noMatch: 'Nėra atitinkančių duomenų',
      remove: 'Pašalinti {label}',
      removed: 'Pašalinta: {label}',
      results: 'Rezultatai: {count}',
      selectAll: 'Pasirinkti viską',
      trigger: 'Rodyti parinktis'
    },
    input: {
      clear: 'Išvalyti'
    },
    numberInput: {
      decrement: 'Sumažinti',
      increment: 'Padidinti',
      roledescription: 'skaičių laukas'
    },
    rating: {
      rate: 'Įvertinti {value} iš {length}',
      rated: 'Įvertinta {value} iš {length}'
    },
    resizable: {
      resize: 'Keisti dydį'
    },
    menu: {
      pending: 'Įkeliama'
    },
    navigationMenu: {
      more: 'Daugiau puslapių: {label}'
    },
    listbox: {
      noData: 'Nėra duomenų'
    },
    localeSelect: {
      label: 'Kalba'
    },
    dialog: {
      close: 'Uždaryti',
      pending: 'Įkeliama'
    },
    pagination: {
      first: 'Pirmas puslapis',
      label: 'puslapiavimas',
      last: 'Paskutinis puslapis',
      next: 'Kitas puslapis',
      page: 'Puslapis {page}',
      prev: 'Ankstesnis puslapis'
    },
    passwordInput: {
      show: 'Rodyti slaptažodį'
    },
    pricingTable: {
      caption: 'Kainų planų palyginimas',
      included: 'Įtraukta',
      notIncluded: 'Neįtraukta'
    },
    prose: {
      card: {
        link: 'Kortelės nuoroda'
      },
      codeCollapse: {
        closeText: 'Suskleisti',
        label: '{text} {name}',
        name: 'kodą',
        openText: 'Išplėsti'
      },
      collapsible: {
        closeText: 'Slėpti',
        label: '{text} {name}',
        name: 'savybes',
        openText: 'Rodyti'
      },
      field: {
        required: 'privaloma'
      },
      pre: {
        copy: 'Kopijuoti kodą į iškarpinę'
      },
      prompt: {
        copy: 'Kopijuoti užklausą',
        openIn: 'Atidaryti {name}'
      }
    },
    sidebar: {
      close: 'Uždaryti',
      title: 'Naršymas',
      toggle: 'Perjungti'
    },
    select: {
      clear: 'Išvalyti',
      filterPlaceholder: 'Ieškoti…',
      loading: 'Įkeliama',
      more: 'Dar {count}',
      noData: 'Nėra duomenų',
      noMatch: 'Nėra atitinkančių duomenų',
      results: 'Rezultatai: {count}',
      selectAll: 'Pasirinkti viską'
    },
    skeleton: {
      label: 'įkeliama'
    },
    slider: {
      max: 'Maksimumas',
      min: 'Minimumas',
      thumb: 'Slankiklis',
      value: 'Reikšmė {index} iš {total}'
    },
    stepper: {
      announcement: '{step} žingsnis iš {total}',
      label: 'eiga'
    },
    table: {
      noData: 'Nėra duomenų'
    },
    toast: {
      close: 'Uždaryti'
    },
    toaster: {
      region: 'Pranešimai',
      viewport: 'Pranešimai ({hotkey})'
    },
    tree: {
      collapsed: 'Suskleista',
      expanded: 'Išskleista',
      loadFailed: 'Nepavyko įkelti: {label}.',
      loading: 'Įkeliama',
      pending: 'Įkeliama'
    },
    triggerMenu: {
      loading: 'Įkeliama',
      noMatch: 'Nėra atitinkančių duomenų',
      pending: 'Įkeliama',
      results: 'Rezultatai: {count}'
    }
  }
})
