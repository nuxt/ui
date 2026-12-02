import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Lietuvių',
  code: 'lt',
  messages: {
    alert: {
      close: 'Uždaryti'
    },
    authForm: {
      hidePassword: 'Slėpti slaptažodį',
      showPassword: 'Rodyti slaptažodį',
      submit: 'Tęsti'
    },
    banner: {
      close: 'Uždaryti'
    },
    breadcrumb: {
      label: 'naršymo kelias'
    },
    button: {
      pending: 'Įkeliama'
    },
    calendar: {
      label: 'Įvykio data',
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
    colorMode: {
      dark: 'Tamsus',
      light: 'Šviesus',
      switchToDark: 'Perjungti į tamsų režimą',
      switchToLight: 'Perjungti į šviesų režimą',
      system: 'Sistema'
    },
    commandPalette: {
      back: 'Atgal',
      close: 'Uždaryti',
      filterPlaceholder: 'Įveskite komandą arba ieškokite…',
      noData: 'Nėra duomenų',
      noMatch: 'Nėra atitinkančių duomenų',
      results: 'Rezultatai'
    },
    contentSearch: {
      links: 'Nuorodos',
      search: 'Rezultatai',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Ieškoti…'
    },
    contentToc: {
      title: 'Šiame puslapyje'
    },
    dropdownMenu: {
      filterPlaceholder: 'Ieškoti…',
      noMatch: 'Nėra atitinkančių duomenų'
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
      close: 'Uždaryti'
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
    fileUpload: {
      removeFile: 'Pašalinti {filename}'
    },
    header: {
      close: 'Uždaryti meniu',
      open: 'Atidaryti meniu'
    },
    inputDate: {
      day: 'diena',
      dayPeriod: 'AM/PM',
      empty: 'Tuščia',
      era: 'era',
      hour: 'valanda',
      minute: 'minutė',
      month: 'mėnuo',
      second: 'sekundė',
      timeZoneName: 'laiko juosta',
      year: 'metai'
    },
    inputMenu: {
      create: 'Sukurti „{label}“',
      noData: 'Nėra duomenų',
      noMatch: 'Nėra atitinkančių duomenų',
      trigger: 'Rodyti parinktis'
    },
    inputNumber: {
      decrement: 'Sumažinti',
      increment: 'Padidinti',
      roledescription: 'skaičių laukas'
    },
    inputRating: {
      rate: 'Įvertinti {value} iš {length}'
    },
    inputTime: {
      dayPeriod: 'AM/PM',
      hour: 'valanda',
      minute: 'minutė',
      second: 'sekundė',
      timeZoneName: 'laiko juosta'
    },
    listbox: {
      filterPlaceholder: 'Ieškoti…',
      noData: 'Nėra duomenų',
      noMatch: 'Nėra atitinkančių duomenų'
    },
    modal: {
      close: 'Uždaryti'
    },
    pagination: {
      first: 'Pirmas puslapis',
      label: 'puslapiavimas',
      last: 'Paskutinis puslapis',
      next: 'Kitas puslapis',
      page: 'Puslapis {page}',
      prev: 'Ankstesnis puslapis'
    },
    pinInput: {
      input: 'PIN kodas, simbolis {index} iš {length}'
    },
    pricingTable: {
      caption: 'Kainų planų palyginimas'
    },
    prose: {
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
      toggle: 'Perjungti'
    },
    select: {
      clear: 'Išvalyti',
      filterPlaceholder: 'Ieškoti…',
      loading: 'Įkeliama',
      noData: 'Nėra duomenų',
      noMatch: 'Nėra atitinkančių duomenų',
      results: 'Rezultatai: {count}'
    },
    skeleton: {
      label: 'įkeliama'
    },
    slideover: {
      close: 'Uždaryti'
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
      label: 'Pranešimas',
      viewport: 'Pranešimai ({hotkey})'
    }
  }
})
