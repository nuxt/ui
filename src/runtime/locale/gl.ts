import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Galego',
  code: 'gl',
  messages: {
    alert: {
      close: 'Pechar'
    },
    alertDialog: {
      cancel: 'Cancelar',
      confirm: 'Continuar',
      pending: 'Cargando'
    },
    authForm: {
      submit: 'Continuar'
    },
    autocomplete: {
      clear: 'Borrar',
      loading: 'Cargando',
      noData: 'Sen datos',
      noMatch: 'Non hai datos coincidentes',
      results: '{count} resultados',
      trigger: 'Amosar opcións'
    },
    banner: {
      close: 'Pechar'
    },
    blogPost: {
      link: 'Ligazón da publicación'
    },
    breadcrumb: {
      label: 'ruta de navegación'
    },
    button: {
      pending: 'Cargando'
    },
    calendar: {
      monthPicker: 'Selector de mes',
      nextMonth: 'Mes seguinte',
      nextYear: 'Ano seguinte',
      prevMonth: 'Mes anterior',
      prevYear: 'Ano anterior',
      yearPicker: 'Selector de ano'
    },
    carousel: {
      dots: 'Escoller diapositiva a amostrar',
      next: 'Seguinte',
      prev: 'Anterior',
      roledescription: 'carrusel',
      slide: 'diapositiva',
      slideLabel: '{slide} de {total}'
    },
    changelogVersion: {
      link: 'Ligazón da versión'
    },
    chart: {
      label: 'Gráfico'
    },
    chatAttachment: {
      uploading: 'Subindo',
      error: 'Erro ao subir'
    },
    chatMessages: {
      autoScroll: 'Desprazar cara abaixo'
    },
    chatPrompt: {
      placeholder: 'Escribe a túa mensaxe aquí…',
      queue: 'Mensaxes na cola',
      sendNow: 'Enviar agora',
      edit: 'Editar',
      remove: 'Quitar'
    },
    chatPromptSubmit: {
      label: 'Enviar',
      reload: 'Tentar de novo',
      stop: 'Deter a xeración'
    },
    chatReasoning: {
      thinking: 'Pensando…',
      thought: 'Pensou',
      thoughtFor: 'Pensou durante {duration}'
    },
    checkboxGroup: {
      selectAll: 'Seleccionar todo'
    },
    colorMode: {
      dark: 'Oscuro',
      label: 'Modo de cor',
      light: 'Claro',
      switchToDark: 'Cambiar a modo oscuro',
      switchToLight: 'Cambiar a modo claro',
      system: 'Sistema'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Azul',
      brightness: 'Brillo',
      chroma: 'Croma',
      chromaLightness: 'Croma e luminosidade',
      green: 'Verde',
      hue: 'Ton',
      lightness: 'Luminosidade',
      red: 'Vermello',
      redGreen: 'Vermello e verde',
      saturation: 'Saturación',
      saturationBrightness: 'Saturación e brillo',
      saturationLightness: 'Saturación e luminosidade'
    },
    command: {
      back: 'Atrás',
      close: 'Pechar',
      filterPlaceholder: 'Escribe un comando ou busca…',
      loading: 'Cargando',
      noData: 'Sen datos',
      noMatch: 'Non hai datos coincidentes',
      pending: 'Cargando',
      results: '{count} resultados'
    },
    contentSearch: {
      links: 'Ligazóns',
      search: 'Resultados',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Buscar…'
    },
    pageCard: {
      link: 'Ligazón da tarxeta'
    },
    pageFeature: {
      link: 'Ligazón da funcionalidade'
    },
    pageToc: {
      title: 'Nesta páxina'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Buscar…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Contraer barra lateral',
      expand: 'Despregar barra lateral'
    },
    dashboardSidebarToggle: {
      close: 'Pechar barra lateral',
      open: 'Abrir barra lateral'
    },
    drawer: {
      close: 'Pechar',
      pending: 'Cargando',
      resize: 'Cambiar tamaño'
    },
    editorDragHandle: {
      label: 'Arrastra para mover'
    },
    editorEmojiMenu: {
      label: 'Emojis'
    },
    editorMentionMenu: {
      label: 'Mencións'
    },
    editorSuggestionMenu: {
      label: 'Suxestións'
    },
    error: {
      clear: 'Volver ao inicio'
    },
    fileInput: {
      removeFile: 'Eliminar {filename}'
    },
    header: {
      close: 'Pechar menú',
      open: 'Abrir menú'
    },
    datePicker: {
      clear: 'Borrar data',
      trigger: 'Escoller data',
      triggerRange: 'Escoller datas'
    },
    combobox: {
      clear: 'Borrar',
      create: 'Crear "{label}"',
      filterPlaceholder: 'Buscar…',
      loading: 'Cargando',
      noData: 'Sen datos',
      noMatch: 'Non hai datos coincidentes',
      remove: 'Quitar {label}',
      removed: 'Quitouse {label}',
      results: '{count} resultados',
      selectAll: 'Seleccionar todo',
      trigger: 'Amosar opcións'
    },
    input: {
      clear: 'Borrar'
    },
    numberInput: {
      decrement: 'Diminuír',
      increment: 'Aumentar',
      roledescription: 'campo numérico'
    },
    rating: {
      rate: 'Valorar {value} de {length}',
      rated: 'Valorado con {value} de {length}'
    },
    resizable: {
      resize: 'Cambiar tamaño'
    },
    menu: {
      pending: 'Cargando'
    },
    navigationMenu: {
      more: 'Máis páxinas de {label}'
    },
    listbox: {
      noData: 'Sen datos'
    },
    localeSelect: {
      label: 'Idioma'
    },
    dialog: {
      close: 'Pechar',
      pending: 'Cargando'
    },
    pagination: {
      first: 'Primeira páxina',
      label: 'paxinación',
      last: 'Última páxina',
      next: 'Páxina seguinte',
      page: 'Páxina {page}',
      prev: 'Páxina anterior'
    },
    passwordInput: {
      show: 'Amosar contrasinal'
    },
    pricingTable: {
      caption: 'Comparación de plans de prezos',
      included: 'Incluído',
      notIncluded: 'Non incluído'
    },
    prose: {
      card: {
        link: 'Ligazón da tarxeta'
      },
      codeCollapse: {
        closeText: 'Contraer',
        label: '{text} {name}',
        name: 'código',
        openText: 'Despregar'
      },
      collapsible: {
        closeText: 'Ocultar',
        label: '{text} {name}',
        name: 'propiedades',
        openText: 'Amosar'
      },
      field: {
        required: 'obrigatorio'
      },
      pre: {
        copy: 'Copiar código ao portapapeis'
      },
      prompt: {
        copy: 'Copiar instrución',
        openIn: 'Abrir en {name}'
      }
    },
    sidebar: {
      close: 'Pechar',
      title: 'Navegación',
      toggle: 'Alternar'
    },
    select: {
      clear: 'Borrar',
      filterPlaceholder: 'Buscar…',
      loading: 'Cargando',
      more: '{count} máis',
      noData: 'Sen datos',
      noMatch: 'Non hai datos coincidentes',
      results: '{count} resultados',
      selectAll: 'Seleccionar todo'
    },
    skeleton: {
      label: 'cargando'
    },
    slider: {
      max: 'Máximo',
      min: 'Mínimo',
      thumb: 'Control desprazable',
      value: 'Valor {index} de {total}'
    },
    stepper: {
      announcement: 'Paso {step} de {total}',
      label: 'progreso'
    },
    table: {
      noData: 'Sen datos'
    },
    toast: {
      close: 'Pechar'
    },
    toaster: {
      region: 'Notificacións',
      viewport: 'Notificacións ({hotkey})'
    },
    tree: {
      collapsed: 'Contraído',
      expanded: 'Despregado',
      loadFailed: 'Non se puido cargar {label}.',
      loading: 'Cargando',
      pending: 'Cargando'
    },
    triggerMenu: {
      loading: 'Cargando',
      noMatch: 'Non hai datos coincidentes',
      pending: 'Cargando',
      results: '{count} resultados'
    }
  }
})
