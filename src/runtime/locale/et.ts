import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Eesti',
  code: 'et',
  messages: {
    alert: {
      close: 'Sulge'
    },
    authForm: {
      hidePassword: 'Peida parool',
      showPassword: 'Näita parooli',
      submit: 'Jätka'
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
    colorMode: {
      dark: 'Tume',
      light: 'Hele',
      switchToDark: 'Lülitu tumedasse režiimi',
      switchToLight: 'Lülitu heledasse režiimi',
      system: 'Süsteem'
    },
    commandPalette: {
      back: 'Tagasi',
      close: 'Sulge',
      filterPlaceholder: 'Sisesta käsk või otsi…',
      noData: 'Pole andmeid',
      noMatch: 'Pole vastavaid andmeid',
      results: 'Tulemused'
    },
    contentSearch: {
      links: 'Lingid',
      search: 'Tulemused',
      theme: 'Teema'
    },
    contentSearchButton: {
      label: 'Otsi…'
    },
    contentToc: {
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
      close: 'Sulge'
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
    fileUpload: {
      removeFile: 'Eemalda {filename}'
    },
    header: {
      close: 'Sulge menüü',
      open: 'Ava menüü'
    },
    inputDate: {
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
    inputMenu: {
      create: 'Loo "{label}"',
      noData: 'Pole andmeid',
      noMatch: 'Pole vastavaid andmeid',
      trigger: 'Kuva valikud'
    },
    inputNumber: {
      decrement: 'Vähenda',
      increment: 'Suurenda',
      roledescription: 'numbriväli'
    },
    inputRating: {
      rate: 'Hinnang {value} {length}-st'
    },
    inputTime: {
      dayPeriod: 'AM/PM',
      hour: 'tund',
      minute: 'minut',
      second: 'sekund',
      timeZoneName: 'ajavöönd'
    },
    listbox: {
      filterPlaceholder: 'Otsi…',
      noData: 'Pole andmeid',
      noMatch: 'Pole vastavaid andmeid'
    },
    modal: {
      close: 'Sulge'
    },
    pagination: {
      first: 'Esimene lehekülg',
      label: 'lehekülgede navigeerimine',
      last: 'Viimane lehekülg',
      next: 'Järgmine lehekülg',
      page: 'Lehekülg {page}',
      prev: 'Eelmine lehekülg'
    },
    pinInput: {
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
      noData: 'Pole andmeid',
      noMatch: 'Pole vastavaid andmeid',
      results: '{count} tulemust'
    },
    skeleton: {
      label: 'laadimine'
    },
    slideover: {
      close: 'Sulge'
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
    }
  }
})
