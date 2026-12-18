import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Español',
  code: 'es',
  messages: {
    alert: {
      close: 'Cerrar'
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
      noData: 'Sin datos',
      noMatch: 'No hay datos coincidentes',
      results: '{count} resultados',
      trigger: 'Mostrar opciones'
    },
    banner: {
      close: 'Cerrar'
    },
    blogPost: {
      link: 'Enlace a la publicación'
    },
    breadcrumb: {
      label: 'ruta de navegación'
    },
    button: {
      pending: 'Cargando'
    },
    calendar: {
      monthPicker: 'Selector de mes',
      nextMonth: 'Mes siguiente',
      nextYear: 'Año siguiente',
      prevMonth: 'Mes anterior',
      prevYear: 'Año anterior',
      yearPicker: 'Selector de año'
    },
    carousel: {
      dots: 'Elegir diapositiva a mostrar',
      next: 'Siguiente',
      prev: 'Anterior',
      roledescription: 'carrusel',
      slide: 'diapositiva',
      slideLabel: '{slide} de {total}'
    },
    changelogVersion: {
      link: 'Enlace a la versión'
    },
    chart: {
      label: 'Gráfico'
    },
    chatAttachment: {
      uploading: 'Subiendo',
      error: 'Error al subir'
    },
    chatMessages: {
      autoScroll: 'Desplazarse hacia abajo'
    },
    chatPrompt: {
      placeholder: 'Escribe tu mensaje aquí…',
      queue: 'Mensajes en cola',
      sendNow: 'Enviar ahora',
      edit: 'Editar',
      remove: 'Quitar'
    },
    chatPromptSubmit: {
      label: 'Enviar',
      reload: 'Reintentar',
      stop: 'Detener generación'
    },
    chatReasoning: {
      thinking: 'Pensando…',
      thought: 'Pensó',
      thoughtFor: 'Pensó durante {duration}'
    },
    checkboxGroup: {
      selectAll: 'Seleccionar todo'
    },
    colorMode: {
      dark: 'Oscuro',
      label: 'Modo de color',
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
      chromaLightness: 'Croma y luminosidad',
      green: 'Verde',
      hue: 'Tono',
      lightness: 'Luminosidad',
      red: 'Rojo',
      redGreen: 'Rojo y verde',
      saturation: 'Saturación',
      saturationBrightness: 'Saturación y brillo',
      saturationLightness: 'Saturación y luminosidad'
    },
    command: {
      back: 'Atrás',
      close: 'Cerrar',
      filterPlaceholder: 'Escribe un comando o busca…',
      loading: 'Cargando',
      noData: 'Sin datos',
      noMatch: 'No hay datos coincidentes',
      pending: 'Cargando',
      results: '{count} resultados'
    },
    contentSearch: {
      links: 'Enlaces',
      search: 'Resultados',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Buscar…'
    },
    pageCard: {
      link: 'Enlace a la tarjeta'
    },
    pageFeature: {
      link: 'Enlace a la funcionalidad'
    },
    pageToc: {
      title: 'En esta página'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Buscar…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Colapsar barra lateral',
      expand: 'Expandir barra lateral'
    },
    dashboardSidebarToggle: {
      close: 'Cerrar barra lateral',
      open: 'Abrir barra lateral'
    },
    drawer: {
      close: 'Cerrar',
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
      label: 'Menciones'
    },
    editorSuggestionMenu: {
      label: 'Sugerencias'
    },
    error: {
      clear: 'Volver al inicio'
    },
    fileInput: {
      removeFile: 'Eliminar {filename}'
    },
    header: {
      close: 'Cerrar menú',
      open: 'Abrir menú'
    },
    datePicker: {
      clear: 'Borrar fecha',
      trigger: 'Elegir fecha',
      triggerRange: 'Elegir fechas'
    },
    combobox: {
      clear: 'Borrar',
      create: 'Crear "{label}"',
      filterPlaceholder: 'Buscar…',
      loading: 'Cargando',
      noData: 'Sin datos',
      noMatch: 'No hay datos coincidentes',
      remove: 'Quitar {label}',
      removed: 'Se quitó {label}',
      results: '{count} resultados',
      selectAll: 'Seleccionar todo',
      trigger: 'Mostrar opciones'
    },
    input: {
      clear: 'Borrar'
    },
    numberInput: {
      decrement: 'Decrementar',
      increment: 'Incrementar',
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
      more: 'Más páginas de {label}'
    },
    listbox: {
      noData: 'Sin datos'
    },
    localeSelect: {
      label: 'Idioma'
    },
    dialog: {
      close: 'Cerrar',
      pending: 'Cargando'
    },
    pagination: {
      first: 'Primera página',
      label: 'paginación',
      last: 'Última página',
      next: 'Página siguiente',
      page: 'Página {page}',
      prev: 'Página anterior'
    },
    passwordInput: {
      show: 'Mostrar contraseña'
    },
    pricingTable: {
      caption: 'Comparación de planes de precios',
      included: 'Incluido',
      notIncluded: 'No incluido'
    },
    prose: {
      card: {
        link: 'Enlace a la tarjeta'
      },
      codeCollapse: {
        closeText: 'Colapsar',
        label: '{text} {name}',
        name: 'código',
        openText: 'Expandir'
      },
      collapsible: {
        closeText: 'Ocultar',
        label: '{text} {name}',
        name: 'propiedades',
        openText: 'Mostrar'
      },
      field: {
        required: 'obligatorio'
      },
      pre: {
        copy: 'Copiar código al portapapeles'
      },
      prompt: {
        copy: 'Copiar prompt',
        openIn: 'Abrir en {name}'
      }
    },
    sidebar: {
      close: 'Cerrar',
      title: 'Navegación',
      toggle: 'Alternar'
    },
    select: {
      clear: 'Borrar',
      filterPlaceholder: 'Buscar…',
      loading: 'Cargando',
      more: '{count} más',
      noData: 'Sin datos',
      noMatch: 'No hay datos coincidentes',
      results: '{count} resultados',
      selectAll: 'Seleccionar todo'
    },
    skeleton: {
      label: 'cargando'
    },
    slider: {
      max: 'Máximo',
      min: 'Mínimo',
      thumb: 'Control deslizante',
      value: 'Valor {index} de {total}'
    },
    stepper: {
      announcement: 'Paso {step} de {total}',
      label: 'progreso'
    },
    table: {
      noData: 'Sin datos'
    },
    toast: {
      close: 'Cerrar'
    },
    toaster: {
      region: 'Notificaciones',
      viewport: 'Notificaciones ({hotkey})'
    },
    tree: {
      collapsed: 'Colapsado',
      expanded: 'Expandido',
      loadFailed: 'No se pudo cargar {label}.',
      loading: 'Cargando',
      pending: 'Cargando'
    },
    triggerMenu: {
      loading: 'Cargando',
      noMatch: 'No hay datos coincidentes',
      pending: 'Cargando',
      results: '{count} resultados'
    }
  }
})
