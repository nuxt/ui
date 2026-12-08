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
      hidePassword: 'Ocultar contraseña',
      showPassword: 'Mostrar contraseña',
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
    breadcrumb: {
      label: 'ruta de navegación'
    },
    button: {
      pending: 'Cargando'
    },
    calendar: {
      label: 'Fecha del evento',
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
      light: 'Claro',
      switchToDark: 'Cambiar a modo oscuro',
      switchToLight: 'Cambiar a modo claro',
      system: 'Sistema'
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
    pageToc: {
      title: 'En esta página'
    },
    dropdownMenu: {
      filterPlaceholder: 'Buscar…',
      noMatch: 'No hay datos coincidentes'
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
    dateInput: {
      day: 'día',
      dayPeriod: 'AM/PM',
      empty: 'Vacío',
      era: 'era',
      hour: 'hora',
      minute: 'minuto',
      month: 'mes',
      second: 'segundo',
      timeZoneName: 'zona horaria',
      year: 'año'
    },
    combobox: {
      clear: 'Borrar',
      create: 'Crear "{label}"',
      filterPlaceholder: 'Buscar…',
      loading: 'Cargando',
      noData: 'Sin datos',
      noMatch: 'No hay datos coincidentes',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Valorar {value} de {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'hora',
      minute: 'minuto',
      second: 'segundo',
      timeZoneName: 'zona horaria'
    },
    menu: {
      pending: 'Cargando'
    },
    listbox: {
      noData: 'Sin datos'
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
    otpInput: {
      input: 'código PIN, carácter {index} de {length}'
    },
    pricingTable: {
      caption: 'Comparación de planes de precios'
    },
    prose: {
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
      toggle: 'Alternar'
    },
    select: {
      clear: 'Borrar',
      filterPlaceholder: 'Buscar…',
      loading: 'Cargando',
      more: '{count} more',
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
      label: 'Notificación',
      viewport: 'Notificaciones ({hotkey})'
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
