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
      hidePassword: 'Ocultar contrasinal',
      showPassword: 'Amosar contrasinal',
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
    breadcrumb: {
      label: 'ruta de navegación'
    },
    button: {
      pending: 'Cargando'
    },
    calendar: {
      label: 'Data do evento',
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
      light: 'Claro',
      switchToDark: 'Cambiar a modo oscuro',
      switchToLight: 'Cambiar a modo claro',
      system: 'Sistema'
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
    pageToc: {
      title: 'Nesta páxina'
    },
    dropdownMenu: {
      filterPlaceholder: 'Buscar…',
      noMatch: 'Non hai datos coincidentes'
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
    dateInput: {
      day: 'día',
      dayPeriod: 'AM/PM',
      empty: 'Baleiro',
      era: 'era',
      hour: 'hora',
      minute: 'minuto',
      month: 'mes',
      second: 'segundo',
      timeZoneName: 'fuso horario',
      year: 'ano'
    },
    combobox: {
      clear: 'Borrar',
      create: 'Crear "{label}"',
      filterPlaceholder: 'Buscar…',
      loading: 'Cargando',
      noData: 'Sen datos',
      noMatch: 'Non hai datos coincidentes',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Valorar {value} de {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'hora',
      minute: 'minuto',
      second: 'segundo',
      timeZoneName: 'fuso horario'
    },
    menu: {
      pending: 'Cargando'
    },
    listbox: {
      noData: 'Sen datos'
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
    otpInput: {
      input: 'código PIN, carácter {index} de {length}'
    },
    pricingTable: {
      caption: 'Comparación de plans de prezos'
    },
    prose: {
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
      toggle: 'Alternar'
    },
    select: {
      clear: 'Borrar',
      filterPlaceholder: 'Buscar…',
      loading: 'Cargando',
      more: '{count} more',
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
      label: 'Notificación',
      viewport: 'Notificacións ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Cargando',
      pending: 'Cargando'
    }
  }
})
