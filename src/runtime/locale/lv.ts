import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Latviešu',
  code: 'lv',
  messages: {
    alert: {
      close: 'Aizvērt'
    },
    alertDialog: {
      cancel: 'Atcelt',
      confirm: 'Turpināt',
      pending: 'Ielādē'
    },
    authForm: {
      submit: 'Turpināt'
    },
    autocomplete: {
      clear: 'Notīrīt',
      loading: 'Ielādē',
      noData: 'Nav datu',
      noMatch: 'Nav atbilstošu datu',
      results: 'Rezultāti: {count}',
      trigger: 'Rādīt opcijas'
    },
    banner: {
      close: 'Aizvērt'
    },
    blogPost: {
      link: 'Ieraksta saite'
    },
    breadcrumb: {
      label: 'navigācijas ceļš'
    },
    button: {
      pending: 'Ielādē'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Versijas saite'
    },
    chart: {
      label: 'Diagramma'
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
    checkboxGroup: {
      selectAll: 'Atlasīt visu'
    },
    colorMode: {
      dark: 'Tumšs',
      label: 'Krāsu režīms',
      light: 'Gaišs',
      switchToDark: 'Pārslēgt uz tumšo režīmu',
      switchToLight: 'Pārslēgt uz gaišo režīmu',
      system: 'Sistēmas'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Zils',
      brightness: 'Spilgtums',
      chroma: 'Hroma',
      chromaLightness: 'Hroma un gaišums',
      green: 'Zaļš',
      hue: 'Nokrāsa',
      lightness: 'Gaišums',
      red: 'Sarkans',
      redGreen: 'Sarkans un zaļš',
      saturation: 'Piesātinājums',
      saturationBrightness: 'Piesātinājums un spilgtums',
      saturationLightness: 'Piesātinājums un gaišums'
    },
    command: {
      back: 'Atpakaļ',
      close: 'Aizvērt',
      filterPlaceholder: 'Ievadi komandu vai meklē…',
      loading: 'Ielādē',
      noData: 'Nav datu',
      noMatch: 'Nav atbilstošu datu',
      pending: 'Ielādē',
      results: 'Rezultāti: {count}'
    },
    contentSearch: {
      links: 'Saites',
      search: 'Rezultāti',
      theme: 'Tēma'
    },
    contentSearchButton: {
      label: 'Meklēt…'
    },
    pageCard: {
      link: 'Kartītes saite'
    },
    pageFeature: {
      link: 'Funkcijas saite'
    },
    pageToc: {
      title: 'Šajā lapā'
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
      close: 'Aizvērt',
      pending: 'Ielādē',
      resize: 'Mainīt izmēru'
    },
    editorDragHandle: {
      label: 'Velciet, lai pārvietotu'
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
    fileInput: {
      removeFile: 'Noņemt {filename}'
    },
    header: {
      close: 'Aizvērt izvēlni',
      open: 'Atvērt izvēlni'
    },
    datePicker: {
      clear: 'Notīrīt datumu',
      trigger: 'Izvēlēties datumu',
      triggerRange: 'Izvēlēties datumus'
    },
    combobox: {
      clear: 'Notīrīt',
      create: 'Izveidot "{label}"',
      filterPlaceholder: 'Meklēt…',
      loading: 'Ielādē',
      noData: 'Nav datu',
      noMatch: 'Nav atbilstošu datu',
      remove: 'Noņemt {label}',
      removed: 'Noņemts: {label}',
      results: 'Rezultāti: {count}',
      selectAll: 'Atlasīt visu',
      trigger: 'Rādīt opcijas'
    },
    input: {
      clear: 'Notīrīt'
    },
    numberInput: {
      decrement: 'Samazināt',
      increment: 'Palielināt',
      roledescription: 'skaitļu lauks'
    },
    rating: {
      rate: 'Novērtēt ar {value} no {length}',
      rated: 'Novērtēts ar {value} no {length}'
    },
    resizable: {
      resize: 'Mainīt izmēru'
    },
    menu: {
      pending: 'Ielādē'
    },
    navigationMenu: {
      more: 'Vairāk lapu: {label}'
    },
    listbox: {
      noData: 'Nav datu'
    },
    localeSelect: {
      label: 'Valoda'
    },
    dialog: {
      close: 'Aizvērt',
      pending: 'Ielādē'
    },
    pagination: {
      first: 'Pirmā lapa',
      label: 'lapošana',
      last: 'Pēdējā lapa',
      next: 'Nākamā lapa',
      page: 'Lapa {page}',
      prev: 'Iepriekšējā lapa'
    },
    passwordInput: {
      show: 'Rādīt paroli'
    },
    pricingTable: {
      caption: 'Cenu plānu salīdzinājums',
      included: 'Iekļauts',
      notIncluded: 'Nav iekļauts'
    },
    prose: {
      card: {
        link: 'Kartītes saite'
      },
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
      field: {
        required: 'obligāts'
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
      title: 'Navigācija',
      toggle: 'Pārslēgt'
    },
    select: {
      clear: 'Notīrīt',
      filterPlaceholder: 'Meklēt…',
      loading: 'Ielādē',
      more: 'Vēl {count}',
      noData: 'Nav datu',
      noMatch: 'Nav atbilstošu datu',
      results: 'Rezultāti: {count}',
      selectAll: 'Atlasīt visu'
    },
    skeleton: {
      label: 'ielādē'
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
      region: 'Paziņojumi',
      viewport: 'Paziņojumi ({hotkey})'
    },
    tree: {
      collapsed: 'Sakļauts',
      expanded: 'Izvērsts',
      loadFailed: 'Neizdevās ielādēt: {label}.',
      loading: 'Ielādē',
      pending: 'Ielādē'
    },
    triggerMenu: {
      loading: 'Ielādē',
      noMatch: 'Nav atbilstošu datu',
      pending: 'Ielādē',
      results: 'Rezultāti: {count}'
    }
  }
})
