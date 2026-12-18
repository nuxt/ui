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
    blogPost: {
      link: 'Argitalpenaren esteka'
    },
    breadcrumb: {
      label: 'nabigazio-bidea'
    },
    button: {
      pending: 'Kargatzen'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Bertsioaren esteka'
    },
    chart: {
      label: 'Grafikoa'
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
      label: 'Kolore modua',
      light: 'Argia',
      switchToDark: 'Aldatu ilunera',
      switchToLight: 'Aldatu argira',
      system: 'Sistema'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Urdina',
      brightness: 'Distira',
      chroma: 'Kroma',
      chromaLightness: 'Kroma eta argitasuna',
      green: 'Berdea',
      hue: 'Ñabardura',
      lightness: 'Argitasuna',
      red: 'Gorria',
      redGreen: 'Gorria eta berdea',
      saturation: 'Saturazioa',
      saturationBrightness: 'Saturazioa eta distira',
      saturationLightness: 'Saturazioa eta argitasuna'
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
    pageCard: {
      link: 'Txartelaren esteka'
    },
    pageFeature: {
      link: 'Ezaugarriaren esteka'
    },
    pageToc: {
      title: 'Orri honetan'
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
    editorDragHandle: {
      label: 'Arrastatu mugitzeko'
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
    datePicker: {
      clear: 'Garbitu data',
      trigger: 'Aukeratu data',
      triggerRange: 'Aukeratu datak'
    },
    combobox: {
      clear: 'Garbitu',
      create: 'Sortu {label}',
      filterPlaceholder: 'Bilatu…',
      loading: 'Kargatzen',
      noData: 'Daturik gabe',
      noMatch: 'Ez da datu bat ere aurkitu',
      remove: 'Kendu {label}',
      removed: '{label} kendu da',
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
      rate: 'Baloratu {length}(e)tik {value}',
      rated: '{length}(e)tik {value} baloratua'
    },
    resizable: {
      resize: 'Aldatu tamaina'
    },
    menu: {
      pending: 'Kargatzen'
    },
    navigationMenu: {
      more: '{label}: orri gehiago'
    },
    listbox: {
      noData: 'Daturik gabe'
    },
    localeSelect: {
      label: 'Hizkuntza'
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
    passwordInput: {
      show: 'Pasahitza erakutsi'
    },
    pricingTable: {
      caption: 'Prezio-planen alderaketa',
      included: 'Barne',
      notIncluded: 'Ez dago barne'
    },
    prose: {
      card: {
        link: 'Txartelaren esteka'
      },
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
      field: {
        required: 'derrigorrezkoa'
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
      title: 'Nabigazioa',
      toggle: 'Txandakatu'
    },
    select: {
      clear: 'Garbitu',
      filterPlaceholder: 'Bilatu…',
      loading: 'Kargatzen',
      more: 'Beste {count}',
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
      region: 'Jakinarazpenak',
      viewport: 'Jakinarazpenak ({hotkey})'
    },
    tree: {
      collapsed: 'Tolestuta',
      expanded: 'Zabalduta',
      loadFailed: 'Ezin izan da {label} kargatu.',
      loading: 'Kargatzen',
      pending: 'Kargatzen'
    },
    triggerMenu: {
      loading: 'Kargatzen',
      noMatch: 'Ez da datu bat ere aurkitu',
      pending: 'Kargatzen',
      results: '{count} emaitza'
    }
  }
})
