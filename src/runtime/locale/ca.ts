import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Català',
  code: 'ca',
  messages: {
    alert: {
      close: 'Tancar'
    },
    alertDialog: {
      cancel: 'Cancel·la',
      confirm: 'Continuar',
      pending: 'Carregant'
    },
    authForm: {
      submit: 'Continuar'
    },
    autocomplete: {
      clear: 'Esborra',
      loading: 'Carregant',
      noData: 'Sense dades',
      noMatch: 'No hi ha dades coincidents',
      results: '{count} resultats',
      trigger: 'Mostrar les opcions'
    },
    banner: {
      close: 'Tancar'
    },
    blogPost: {
      link: 'Enllaç de l\'entrada'
    },
    breadcrumb: {
      label: 'ruta de navegació'
    },
    button: {
      pending: 'Carregant'
    },
    calendar: {
      monthPicker: 'Selector de mes',
      nextMonth: 'Mes següent',
      nextYear: 'Any següent',
      prevMonth: 'Mes anterior',
      prevYear: 'Any anterior',
      yearPicker: 'Selector d\'any'
    },
    carousel: {
      dots: 'Triar la diapositiva a mostrar',
      next: 'Següent',
      prev: 'Anterior',
      roledescription: 'carrusel',
      slide: 'diapositiva',
      slideLabel: '{slide} de {total}'
    },
    changelogVersion: {
      link: 'Enllaç de la versió'
    },
    chart: {
      label: 'Gràfic'
    },
    chatAttachment: {
      uploading: 'S\'està pujant',
      error: 'No s\'ha pogut pujar'
    },
    chatMessages: {
      autoScroll: 'Desplaçar cap avall'
    },
    chatPrompt: {
      placeholder: 'Escriu el teu missatge aquí…',
      queue: 'Missatges a la cua',
      sendNow: 'Enviar ara',
      edit: 'Editar',
      remove: 'Eliminar'
    },
    chatPromptSubmit: {
      label: 'Enviar',
      reload: 'Tornar a provar',
      stop: 'Aturar la generació'
    },
    chatReasoning: {
      thinking: 'Pensant…',
      thought: 'Ha pensat',
      thoughtFor: 'Ha pensat durant {duration}'
    },
    checkboxGroup: {
      selectAll: 'Selecciona-ho tot'
    },
    colorMode: {
      dark: 'Fosc',
      label: 'Mode de color',
      light: 'Clar',
      switchToDark: 'Canviar a mode fosc',
      switchToLight: 'Canviar a mode clar',
      system: 'Sistema'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Blau',
      brightness: 'Brillantor',
      chroma: 'Croma',
      chromaLightness: 'Croma i lluminositat',
      green: 'Verd',
      hue: 'To',
      lightness: 'Lluminositat',
      red: 'Vermell',
      redGreen: 'Vermell i verd',
      saturation: 'Saturació',
      saturationBrightness: 'Saturació i brillantor',
      saturationLightness: 'Saturació i lluminositat'
    },
    command: {
      back: 'Enrere',
      close: 'Tancar',
      filterPlaceholder: 'Escriu una ordre o cerca…',
      loading: 'Carregant',
      noData: 'Sense dades',
      noMatch: 'No hi ha dades coincidents',
      pending: 'Carregant',
      results: '{count} resultats'
    },
    contentSearch: {
      links: 'Enllaços',
      search: 'Resultats',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Cercar…'
    },
    pageCard: {
      link: 'Enllaç de la targeta'
    },
    pageFeature: {
      link: 'Enllaç de la funcionalitat'
    },
    pageToc: {
      title: 'En aquesta pàgina'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Cercar…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Contraure barra lateral',
      expand: 'Expandir barra lateral'
    },
    dashboardSidebarToggle: {
      close: 'Tancar barra lateral',
      open: 'Obrir barra lateral'
    },
    drawer: {
      close: 'Tancar',
      pending: 'Carregant',
      resize: 'Canvia la mida'
    },
    editorDragHandle: {
      label: 'Arrossega per moure'
    },
    editorEmojiMenu: {
      label: 'Emojis'
    },
    editorMentionMenu: {
      label: 'Mencions'
    },
    editorSuggestionMenu: {
      label: 'Suggeriments'
    },
    error: {
      clear: 'Tornar a l\'inici'
    },
    fileInput: {
      removeFile: 'Eliminar {filename}'
    },
    header: {
      close: 'Tancar menú',
      open: 'Obrir menú'
    },
    datePicker: {
      clear: 'Esborra la data',
      trigger: 'Tria una data',
      triggerRange: 'Tria les dates'
    },
    combobox: {
      clear: 'Esborra',
      create: 'Crear "{label}"',
      filterPlaceholder: 'Cercar…',
      loading: 'Carregant',
      noData: 'Sense dades',
      noMatch: 'No hi ha dades coincidents',
      remove: 'Eliminar {label}',
      removed: 'S\'ha eliminat {label}',
      results: '{count} resultats',
      selectAll: 'Selecciona-ho tot',
      trigger: 'Mostrar les opcions'
    },
    input: {
      clear: 'Esborra'
    },
    numberInput: {
      decrement: 'Decrementar',
      increment: 'Incrementar',
      roledescription: 'camp numèric'
    },
    rating: {
      rate: 'Valorar {value} de {length}',
      rated: 'Valorat amb {value} de {length}'
    },
    resizable: {
      resize: 'Canvia la mida'
    },
    menu: {
      pending: 'Carregant'
    },
    navigationMenu: {
      more: 'Més pàgines de {label}'
    },
    listbox: {
      noData: 'Sense dades'
    },
    localeSelect: {
      label: 'Idioma'
    },
    dialog: {
      close: 'Tancar',
      pending: 'Carregant'
    },
    pagination: {
      first: 'Primera pàgina',
      label: 'paginació',
      last: 'Última pàgina',
      next: 'Pàgina següent',
      page: 'Pàgina {page}',
      prev: 'Pàgina anterior'
    },
    passwordInput: {
      show: 'Mostrar contrasenya'
    },
    pricingTable: {
      caption: 'Comparació de plans de preu',
      included: 'Inclòs',
      notIncluded: 'No inclòs'
    },
    prose: {
      card: {
        link: 'Enllaç de la targeta'
      },
      codeCollapse: {
        closeText: 'Replegar',
        label: '{text} {name}',
        name: 'codi',
        openText: 'Desplegar'
      },
      collapsible: {
        closeText: 'Amagar',
        label: '{text} {name}',
        name: 'propietats',
        openText: 'Mostrar'
      },
      field: {
        required: 'obligatori'
      },
      pre: {
        copy: 'Copiar codi al portapapers'
      },
      prompt: {
        copy: 'Copiar instrucció',
        openIn: 'Obrir a {name}'
      }
    },
    sidebar: {
      close: 'Tancar',
      title: 'Navegació',
      toggle: 'Alternar'
    },
    select: {
      clear: 'Esborra',
      filterPlaceholder: 'Cercar…',
      loading: 'Carregant',
      more: '{count} més',
      noData: 'Sense dades',
      noMatch: 'No hi ha dades coincidents',
      results: '{count} resultats',
      selectAll: 'Selecciona-ho tot'
    },
    skeleton: {
      label: 'carregant'
    },
    slider: {
      max: 'Màxim',
      min: 'Mínim',
      thumb: 'Cursor',
      value: 'Valor {index} de {total}'
    },
    stepper: {
      announcement: 'Pas {step} de {total}',
      label: 'progrés'
    },
    table: {
      noData: 'Sense dades'
    },
    toast: {
      close: 'Tancar'
    },
    toaster: {
      region: 'Notificacions',
      viewport: 'Notificacions ({hotkey})'
    },
    tree: {
      collapsed: 'Replegat',
      expanded: 'Desplegat',
      loadFailed: 'No s\'ha pogut carregar {label}.',
      loading: 'Carregant',
      pending: 'Carregant'
    },
    triggerMenu: {
      loading: 'Carregant',
      noMatch: 'No hi ha dades coincidents',
      pending: 'Carregant',
      results: '{count} resultats'
    }
  }
})
