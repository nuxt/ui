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
      hidePassword: 'Peida parool',
      showPassword: 'Näita parooli',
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
    breadcrumb: {
      label: 'navigeerimisrada'
    },
    button: {
      pending: 'Laadimine'
    },
    calendar: {
      label: 'Sündmuse kuupäev',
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
      light: 'Hele',
      switchToDark: 'Lülitu tumedasse režiimi',
      switchToLight: 'Lülitu heledasse režiimi',
      system: 'Süsteem'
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
    pageToc: {
      title: 'Sellel lehel'
    },
    dropdownMenu: {
      filterPlaceholder: 'Otsi…',
      noMatch: 'Pole vastavaid andmeid'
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
    dateInput: {
      day: 'päev',
      dayPeriod: 'AM/PM',
      empty: 'Tühi',
      era: 'ajastu',
      hour: 'tund',
      minute: 'minut',
      month: 'kuu',
      second: 'sekund',
      timeZoneName: 'ajavöönd',
      year: 'aasta'
    },
    combobox: {
      clear: 'Tühjenda',
      create: 'Loo "{label}"',
      filterPlaceholder: 'Otsi…',
      loading: 'Laadimine',
      noData: 'Pole andmeid',
      noMatch: 'Pole vastavaid andmeid',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Hinnang {value} {length}-st'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'tund',
      minute: 'minut',
      second: 'sekund',
      timeZoneName: 'ajavöönd'
    },
    menu: {
      pending: 'Laadimine'
    },
    listbox: {
      noData: 'Pole andmeid'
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
    otpInput: {
      input: 'PIN-kood, märk {index} {length}-st'
    },
    pricingTable: {
      caption: 'Hinnaplaanide võrdlus'
    },
    prose: {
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
      toggle: 'Lülita'
    },
    select: {
      clear: 'Tühjenda',
      filterPlaceholder: 'Otsi…',
      loading: 'Laadimine',
      more: '{count} more',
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
      label: 'Teavitus',
      viewport: 'Teavitused ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Laadimine',
      pending: 'Laadimine'
    }
  }
})
