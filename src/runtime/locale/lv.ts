import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Latviešu',
  code: 'lv',
  messages: {
    alert: {
      close: 'Aizvērt'
    },
    authForm: {
      hidePassword: 'Paslēpt paroli',
      showPassword: 'Rādīt paroli',
      submit: 'Turpināt'
    },
    banner: {
      close: 'Aizvērt'
    },
    breadcrumb: {
      label: 'navigācijas ceļš'
    },
    button: {
      pending: 'Ielādē'
    },
    calendar: {
      label: 'Notikuma datums',
      monthPicker: 'Mēneša atlasītājs',
      nextMonth: 'Nākamais mēnesis',
      nextYear: 'Nākamais gads',
      prevMonth: 'Iepriekšējais mēnesis',
      prevYear: 'Iepriekšējais gads',
      yearPicker: 'Gada atlasītājs'
    },
    carousel: {
      dots: 'Izvēlies slaidu, ko rādīt',
      next: 'Nākamais',
      prev: 'Iepriekšējais',
      roledescription: 'karuselis',
      slide: 'slaids',
      slideLabel: '{slide} no {total}'
    },
    chatAttachment: {
      uploading: 'Augšupielādē',
      error: 'Augšupielāde neizdevās'
    },
    chatMessages: {
      autoScroll: 'Ritināt uz leju'
    },
    chatPrompt: {
      placeholder: 'Raksti savu ziņu šeit…',
      queue: 'Rindā esošās ziņas',
      sendNow: 'Sūtīt tagad',
      edit: 'Rediģēt',
      remove: 'Noņemt'
    },
    chatPromptSubmit: {
      label: 'Sūtīt ziņu',
      reload: 'Mēģināt vēlreiz',
      stop: 'Apturēt ģenerēšanu'
    },
    colorMode: {
      dark: 'Tumšs',
      light: 'Gaišs',
      switchToDark: 'Pārslēgt uz tumšo režīmu',
      switchToLight: 'Pārslēgt uz gaišo režīmu',
      system: 'Sistēmas'
    },
    commandPalette: {
      back: 'Atpakaļ',
      close: 'Aizvērt',
      filterPlaceholder: 'Ievadi komandu vai meklē…',
      noData: 'Nav datu',
      noMatch: 'Nav atbilstošu datu',
      results: 'Rezultāti'
    },
    contentSearch: {
      links: 'Saites',
      search: 'Rezultāti',
      theme: 'Tēma'
    },
    contentSearchButton: {
      label: 'Meklēt…'
    },
    contentToc: {
      title: 'Šajā lapā'
    },
    dropdownMenu: {
      filterPlaceholder: 'Meklēt…',
      noMatch: 'Nav atbilstošu datu'
    },
    dashboardSearch: {
      theme: 'Tēma'
    },
    dashboardSearchButton: {
      label: 'Meklēt…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Sakļaut sānjoslu',
      expand: 'Izvērst sānjoslu'
    },
    dashboardSidebarToggle: {
      close: 'Aizvērt sānjoslu',
      open: 'Atvērt sānjoslu'
    },
    drawer: {
      close: 'Aizvērt'
    },
    editorEmojiMenu: {
      label: 'Emocijzīmes'
    },
    editorMentionMenu: {
      label: 'Pieminējumi'
    },
    editorSuggestionMenu: {
      label: 'Ieteikumi'
    },
    error: {
      clear: 'Atpakaļ uz sākumlapu'
    },
    fileUpload: {
      removeFile: 'Noņemt {filename}'
    },
    header: {
      close: 'Aizvērt izvēlni',
      open: 'Atvērt izvēlni'
    },
    inputDate: {
      day: 'diena',
      dayPeriod: 'AM/PM',
      empty: 'Tukšs',
      era: 'ēra',
      hour: 'stunda',
      minute: 'minūte',
      month: 'mēnesis',
      second: 'sekunde',
      timeZoneName: 'laika josla',
      year: 'gads'
    },
    inputMenu: {
      create: 'Izveidot "{label}"',
      noData: 'Nav datu',
      noMatch: 'Nav atbilstošu datu',
      trigger: 'Rādīt opcijas'
    },
    inputNumber: {
      decrement: 'Samazināt',
      increment: 'Palielināt',
      roledescription: 'skaitļu lauks'
    },
    inputRating: {
      rate: 'Novērtēt ar {value} no {length}'
    },
    inputTime: {
      dayPeriod: 'AM/PM',
      hour: 'stunda',
      minute: 'minūte',
      second: 'sekunde',
      timeZoneName: 'laika josla'
    },
    listbox: {
      filterPlaceholder: 'Meklēt…',
      noData: 'Nav datu',
      noMatch: 'Nav atbilstošu datu'
    },
    modal: {
      close: 'Aizvērt'
    },
    pagination: {
      first: 'Pirmā lapa',
      label: 'lapošana',
      last: 'Pēdējā lapa',
      next: 'Nākamā lapa',
      page: 'Lapa {page}',
      prev: 'Iepriekšējā lapa'
    },
    pinInput: {
      input: 'PIN kods, rakstzīme {index} no {length}'
    },
    pricingTable: {
      caption: 'Cenu plānu salīdzinājums'
    },
    prose: {
      codeCollapse: {
        closeText: 'Sakļaut',
        label: '{text} {name}',
        name: 'kodu',
        openText: 'Izvērst'
      },
      collapsible: {
        closeText: 'Paslēpt',
        label: '{text} {name}',
        name: 'īpašības',
        openText: 'Rādīt'
      },
      pre: {
        copy: 'Kopēt kodu'
      },
      prompt: {
        copy: 'Kopēt vaicājumu',
        openIn: 'Atvērt ar {name}'
      }
    },
    chatReasoning: {
      thinking: 'Domā…',
      thought: 'Domāja',
      thoughtFor: 'Domāja {duration}'
    },
    sidebar: {
      close: 'Aizvērt',
      toggle: 'Pārslēgt'
    },
    select: {
      clear: 'Notīrīt',
      filterPlaceholder: 'Meklēt…',
      loading: 'Ielādē',
      noData: 'Nav datu',
      noMatch: 'Nav atbilstošu datu',
      results: 'Rezultāti: {count}'
    },
    skeleton: {
      label: 'ielādē'
    },
    slideover: {
      close: 'Aizvērt'
    },
    slider: {
      max: 'Maksimums',
      min: 'Minimums',
      thumb: 'Slīdnis',
      value: 'Vērtība {index} no {total}'
    },
    stepper: {
      announcement: 'Solis {step} no {total}',
      label: 'norise'
    },
    table: {
      noData: 'Nav datu'
    },
    toast: {
      close: 'Aizvērt'
    },
    toaster: {
      label: 'Paziņojums',
      viewport: 'Paziņojumi ({hotkey})'
    }
  }
})
