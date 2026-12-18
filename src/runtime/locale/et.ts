import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Eesti',
  code: 'et',
  messages: {
    alert: {
      close: 'Sulge'
    },
    alertDialog: {
      cancel: 'Tühista',
      confirm: 'Jätka',
      pending: 'Laadimine'
    },
    authForm: {
      submit: 'Jätka'
    },
    autocomplete: {
      clear: 'Tühjenda',
      loading: 'Laadimine',
      noData: 'Pole andmeid',
      noMatch: 'Pole vastavaid andmeid',
      results: '{count} tulemust',
      trigger: 'Kuva valikud'
    },
    banner: {
      close: 'Sulge'
    },
    blogPost: {
      link: 'Postituse link'
    },
    breadcrumb: {
      label: 'navigeerimisrada'
    },
    button: {
      pending: 'Laadimine'
    },
    calendar: {
      monthPicker: 'Kuu valik',
      nextMonth: 'Järgmine kuu',
      nextYear: 'Järgmine aasta',
      prevMonth: 'Eelmine kuu',
      prevYear: 'Eelmine aasta',
      yearPicker: 'Aasta valik'
    },
    carousel: {
      dots: 'Vali kuvatav slaid',
      next: 'Järgmine',
      prev: 'Eelmine',
      roledescription: 'karussell',
      slide: 'slaid',
      slideLabel: '{slide} / {total}'
    },
    changelogVersion: {
      link: 'Versiooni link'
    },
    chart: {
      label: 'Diagramm'
    },
    chatAttachment: {
      uploading: 'Üleslaadimine',
      error: 'Üleslaadimine ebaõnnestus'
    },
    chatMessages: {
      autoScroll: 'Keri alla'
    },
    chatPrompt: {
      placeholder: 'Kirjuta oma sõnum siia…',
      queue: 'Järjekorras sõnumid',
      sendNow: 'Saada kohe',
      edit: 'Muuda',
      remove: 'Eemalda'
    },
    chatPromptSubmit: {
      label: 'Saada',
      reload: 'Proovi uuesti',
      stop: 'Peata genereerimine'
    },
    chatReasoning: {
      thinking: 'Mõtleb…',
      thought: 'Mõtles',
      thoughtFor: 'Mõtles {duration}'
    },
    checkboxGroup: {
      selectAll: 'Vali kõik'
    },
    colorMode: {
      dark: 'Tume',
      label: 'Värvirežiim',
      light: 'Hele',
      switchToDark: 'Lülitu tumedasse režiimi',
      switchToLight: 'Lülitu heledasse režiimi',
      system: 'Süsteem'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Sinine',
      brightness: 'Eredus',
      chroma: 'Kroma',
      chromaLightness: 'Kroma ja heledus',
      green: 'Roheline',
      hue: 'Toon',
      lightness: 'Heledus',
      red: 'Punane',
      redGreen: 'Punane ja roheline',
      saturation: 'Küllastus',
      saturationBrightness: 'Küllastus ja eredus',
      saturationLightness: 'Küllastus ja heledus'
    },
    command: {
      back: 'Tagasi',
      close: 'Sulge',
      filterPlaceholder: 'Sisesta käsk või otsi…',
      loading: 'Laadimine',
      noData: 'Pole andmeid',
      noMatch: 'Pole vastavaid andmeid',
      pending: 'Laadimine',
      results: '{count} tulemust'
    },
    contentSearch: {
      links: 'Lingid',
      search: 'Tulemused',
      theme: 'Teema'
    },
    contentSearchButton: {
      label: 'Otsi…'
    },
    pageCard: {
      link: 'Kaardi link'
    },
    pageFeature: {
      link: 'Funktsiooni link'
    },
    pageToc: {
      title: 'Sellel lehel'
    },
    dashboardSearch: {
      theme: 'Teema'
    },
    dashboardSearchButton: {
      label: 'Otsi…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Ahenda külgriba',
      expand: 'Laienda külgriba'
    },
    dashboardSidebarToggle: {
      close: 'Sulge külgriba',
      open: 'Ava külgriba'
    },
    drawer: {
      close: 'Sulge',
      pending: 'Laadimine',
      resize: 'Muuda suurust'
    },
    editorDragHandle: {
      label: 'Lohista teisaldamiseks'
    },
    editorEmojiMenu: {
      label: 'Emojid'
    },
    editorMentionMenu: {
      label: 'Mainimised'
    },
    editorSuggestionMenu: {
      label: 'Soovitused'
    },
    error: {
      clear: 'Tagasi avalehele'
    },
    fileInput: {
      removeFile: 'Eemalda {filename}'
    },
    header: {
      close: 'Sulge menüü',
      open: 'Ava menüü'
    },
    datePicker: {
      clear: 'Tühjenda kuupäev',
      trigger: 'Vali kuupäev',
      triggerRange: 'Vali kuupäevad'
    },
    combobox: {
      clear: 'Tühjenda',
      create: 'Loo "{label}"',
      filterPlaceholder: 'Otsi…',
      loading: 'Laadimine',
      noData: 'Pole andmeid',
      noMatch: 'Pole vastavaid andmeid',
      remove: 'Eemalda {label}',
      removed: '{label} eemaldatud',
      results: '{count} tulemust',
      selectAll: 'Vali kõik',
      trigger: 'Kuva valikud'
    },
    input: {
      clear: 'Tühjenda'
    },
    numberInput: {
      decrement: 'Vähenda',
      increment: 'Suurenda',
      roledescription: 'numbriväli'
    },
    rating: {
      rate: 'Hinnang {value} {length}-st',
      rated: 'Hinnatud {value} {length}-st'
    },
    resizable: {
      resize: 'Muuda suurust'
    },
    menu: {
      pending: 'Laadimine'
    },
    navigationMenu: {
      more: 'Rohkem lehti: {label}'
    },
    listbox: {
      noData: 'Pole andmeid'
    },
    localeSelect: {
      label: 'Keel'
    },
    dialog: {
      close: 'Sulge',
      pending: 'Laadimine'
    },
    pagination: {
      first: 'Esimene lehekülg',
      label: 'lehekülgede navigeerimine',
      last: 'Viimane lehekülg',
      next: 'Järgmine lehekülg',
      page: 'Lehekülg {page}',
      prev: 'Eelmine lehekülg'
    },
    passwordInput: {
      show: 'Näita parooli'
    },
    pricingTable: {
      caption: 'Hinnaplaanide võrdlus',
      included: 'Sisaldub',
      notIncluded: 'Ei sisaldu'
    },
    prose: {
      card: {
        link: 'Kaardi link'
      },
      codeCollapse: {
        closeText: 'Ahenda',
        label: '{text} {name}',
        name: 'kood',
        openText: 'Laienda'
      },
      collapsible: {
        closeText: 'Peida',
        label: '{text} {name}',
        name: 'omadused',
        openText: 'Näita'
      },
      field: {
        required: 'kohustuslik'
      },
      pre: {
        copy: 'Kopeeri kood lõikelauale'
      },
      prompt: {
        copy: 'Kopeeri viip',
        openIn: 'Ava rakenduses {name}'
      }
    },
    sidebar: {
      close: 'Sulge',
      title: 'Navigeerimine',
      toggle: 'Lülita'
    },
    select: {
      clear: 'Tühjenda',
      filterPlaceholder: 'Otsi…',
      loading: 'Laadimine',
      more: '{count} veel',
      noData: 'Pole andmeid',
      noMatch: 'Pole vastavaid andmeid',
      results: '{count} tulemust',
      selectAll: 'Vali kõik'
    },
    skeleton: {
      label: 'laadimine'
    },
    slider: {
      max: 'Maksimum',
      min: 'Miinimum',
      thumb: 'Liugur',
      value: 'Väärtus {index} {total}-st'
    },
    stepper: {
      announcement: 'Samm {step} {total}-st',
      label: 'edenemine'
    },
    table: {
      noData: 'Pole andmeid'
    },
    toast: {
      close: 'Sulge'
    },
    toaster: {
      region: 'Teavitused',
      viewport: 'Teavitused ({hotkey})'
    },
    tree: {
      collapsed: 'Ahendatud',
      expanded: 'Laiendatud',
      loadFailed: '{label} laadimine ebaõnnestus.',
      loading: 'Laadimine',
      pending: 'Laadimine'
    },
    triggerMenu: {
      loading: 'Laadimine',
      noMatch: 'Pole vastavaid andmeid',
      pending: 'Laadimine',
      results: '{count} tulemust'
    }
  }
})
