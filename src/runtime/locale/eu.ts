import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Euskara',
  code: 'eu',
  messages: {
    alert: {
      close: 'Itxi'
    },
    alertDialog: {
      cancel: 'Utzi',
      confirm: 'Jarraitu',
      pending: 'Kargatzen'
    },
    authForm: {
      hidePassword: 'Pasahitza ezkutatu',
      showPassword: 'Pasahitza erakutsi',
      submit: 'Jarraitu'
    },
    autocomplete: {
      clear: 'Garbitu',
      loading: 'Kargatzen',
      noData: 'Daturik gabe',
      noMatch: 'Ez da datu bat ere aurkitu',
      results: '{count} emaitza',
      trigger: 'Erakutsi aukerak'
    },
    banner: {
      close: 'Itxi'
    },
    breadcrumb: {
      label: 'nabigazio-bidea'
    },
    button: {
      pending: 'Kargatzen'
    },
    calendar: {
      label: 'Gertaeraren data',
      monthPicker: 'Hilabete-hautatzailea',
      nextMonth: 'Hurrengo hilabetea',
      nextYear: 'Hurrengo urtea',
      prevMonth: 'Aurreko hilabetea',
      prevYear: 'Aurreko urtea',
      yearPicker: 'Urte-hautatzailea'
    },
    carousel: {
      dots: 'Erakutsi beharreko diapositiba aukeratu',
      next: 'Hurrengoa',
      prev: 'Aurrekoa',
      roledescription: 'karrusela',
      slide: 'diapositiba',
      slideLabel: '{slide} / {total}'
    },
    chatAttachment: {
      uploading: 'Igotzen',
      error: 'Ezin izan da igo'
    },
    chatMessages: {
      autoScroll: 'Korritu behera'
    },
    chatPrompt: {
      placeholder: 'Idatzi zure mezua hemen…',
      queue: 'Ilaran dauden mezuak',
      sendNow: 'Bidali orain',
      edit: 'Editatu',
      remove: 'Kendu'
    },
    chatPromptSubmit: {
      label: 'Bidali',
      reload: 'Saiatu berriro',
      stop: 'Gelditu sortzea'
    },
    chatReasoning: {
      thinking: 'Pentsatzen…',
      thought: 'Pentsatu du',
      thoughtFor: '{duration} pentsatu du'
    },
    checkboxGroup: {
      selectAll: 'Hautatu dena'
    },
    colorMode: {
      dark: 'Iluna',
      light: 'Argia',
      switchToDark: 'Aldatu ilunera',
      switchToLight: 'Aldatu argira',
      system: 'Sistema'
    },
    command: {
      back: 'Atzera',
      close: 'Itxi',
      filterPlaceholder: 'Idatzi komando bat edo bilatu…',
      loading: 'Kargatzen',
      noData: 'Daturik gabe',
      noMatch: 'Ez da datu bat ere aurkitu',
      pending: 'Kargatzen',
      results: '{count} emaitza'
    },
    contentSearch: {
      links: 'Estekak',
      search: 'Emaitzak',
      theme: 'Gaia'
    },
    contentSearchButton: {
      label: 'Bilatu…'
    },
    pageToc: {
      title: 'Orri honetan'
    },
    dropdownMenu: {
      filterPlaceholder: 'Bilatu…',
      noMatch: 'Ez da datu bat ere aurkitu'
    },
    dashboardSearch: {
      theme: 'Gaia'
    },
    dashboardSearchButton: {
      label: 'Bilatu…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Alboko barra tolestu',
      expand: 'Alboko barra zabaldu'
    },
    dashboardSidebarToggle: {
      close: 'Alboko barra itxi',
      open: 'Alboko barra zabaldu'
    },
    drawer: {
      close: 'Itxi',
      pending: 'Kargatzen',
      resize: 'Aldatu tamaina'
    },
    editorEmojiMenu: {
      label: 'Emojiak'
    },
    editorMentionMenu: {
      label: 'Aipamenak'
    },
    editorSuggestionMenu: {
      label: 'Iradokizunak'
    },
    error: {
      clear: 'Hasierara itzuli'
    },
    fileInput: {
      removeFile: 'Ezabatu {filename}'
    },
    header: {
      close: 'Menua itxi',
      open: 'Menua zabaldu'
    },
    dateInput: {
      day: 'eguna',
      dayPeriod: 'AM/PM',
      empty: 'Hutsik',
      era: 'aroa',
      hour: 'ordua',
      minute: 'minutua',
      month: 'hilabetea',
      second: 'segundoa',
      timeZoneName: 'ordu-zona',
      year: 'urtea'
    },
    combobox: {
      clear: 'Garbitu',
      create: 'Sortu {label}',
      filterPlaceholder: 'Bilatu…',
      loading: 'Kargatzen',
      noData: 'Daturik gabe',
      noMatch: 'Ez da datu bat ere aurkitu',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} emaitza',
      selectAll: 'Hautatu dena',
      trigger: 'Erakutsi aukerak'
    },
    input: {
      clear: 'Garbitu'
    },
    numberInput: {
      decrement: 'Murriztu',
      increment: 'Handitu',
      roledescription: 'zenbaki-eremua'
    },
    rating: {
      rate: 'Baloratu {length}(e)tik {value}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'ordua',
      minute: 'minutua',
      second: 'segundoa',
      timeZoneName: 'ordu-zona'
    },
    menu: {
      pending: 'Kargatzen'
    },
    listbox: {
      noData: 'Daturik gabe'
    },
    dialog: {
      close: 'Itxi',
      pending: 'Kargatzen'
    },
    pagination: {
      first: 'Lehen orria',
      label: 'orrikatzea',
      last: 'Azken orria',
      next: 'Hurrengo orria',
      page: '{page}. orria',
      prev: 'Aurreko orria'
    },
    otpInput: {
      input: 'PIN kodea, {length}(e)tik {index}. karakterea'
    },
    pricingTable: {
      caption: 'Prezio-planen alderaketa'
    },
    prose: {
      codeCollapse: {
        closeText: 'Tolestu',
        label: '{text} {name}',
        name: 'kodea',
        openText: 'Zabaldu'
      },
      collapsible: {
        closeText: 'Ezkutatu',
        label: '{text} {name}',
        name: 'propietateak',
        openText: 'Erakutsi'
      },
      pre: {
        copy: 'Kopiatu kodea arbelera'
      },
      prompt: {
        copy: 'Kopiatu prompta',
        openIn: '{name}(e)n ireki'
      }
    },
    sidebar: {
      close: 'Itxi',
      toggle: 'Txandakatu'
    },
    select: {
      clear: 'Garbitu',
      filterPlaceholder: 'Bilatu…',
      loading: 'Kargatzen',
      more: '{count} more',
      noData: 'Daturik gabe',
      noMatch: 'Ez da datu bat ere aurkitu',
      results: '{count} emaitza',
      selectAll: 'Hautatu dena'
    },
    skeleton: {
      label: 'kargatzen'
    },
    slider: {
      max: 'Maximoa',
      min: 'Minimoa',
      thumb: 'Graduatzailea',
      value: '{total}(e)tik {index}. balioa'
    },
    stepper: {
      announcement: '{total}(e)tik {step}. urratsa',
      label: 'aurrerapena'
    },
    table: {
      noData: 'Daturik gabe'
    },
    toast: {
      close: 'Itxi'
    },
    toaster: {
      label: 'Jakinarazpena',
      viewport: 'Jakinarazpenak ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Kargatzen',
      pending: 'Kargatzen'
    }
  }
})
