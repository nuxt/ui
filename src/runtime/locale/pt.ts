import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Português',
  code: 'pt',
  messages: {
    alert: {
      close: 'Fechar'
    },
    alertDialog: {
      cancel: 'Cancelar',
      confirm: 'Continuar',
      pending: 'A carregar'
    },
    authForm: {
      submit: 'Continuar'
    },
    autocomplete: {
      clear: 'Limpar',
      loading: 'A carregar',
      noData: 'Sem dados',
      noMatch: 'Nenhum dado correspondente',
      results: '{count} resultados',
      trigger: 'Mostrar opções'
    },
    banner: {
      close: 'Fechar'
    },
    blogPost: {
      link: 'Ligação da publicação'
    },
    breadcrumb: {
      label: 'trilho de navegação'
    },
    button: {
      pending: 'A carregar'
    },
    calendar: {
      monthPicker: 'Seletor de mês',
      nextMonth: 'Próximo mês',
      nextYear: 'Próximo ano',
      prevMonth: 'Mês anterior',
      prevYear: 'Ano anterior',
      yearPicker: 'Seletor de ano'
    },
    carousel: {
      dots: 'Escolher diapositivo a mostrar',
      next: 'Próximo',
      prev: 'Anterior',
      roledescription: 'carrossel',
      slide: 'diapositivo',
      slideLabel: '{slide} de {total}'
    },
    changelogVersion: {
      link: 'Ligação da versão'
    },
    chart: {
      label: 'Gráfico'
    },
    chatAttachment: {
      uploading: 'A carregar',
      error: 'Falha ao carregar'
    },
    chatMessages: {
      autoScroll: 'Deslocar para baixo'
    },
    chatPrompt: {
      placeholder: 'Escreva a sua mensagem aqui…',
      queue: 'Mensagens em fila',
      sendNow: 'Enviar agora',
      edit: 'Editar',
      remove: 'Remover'
    },
    chatPromptSubmit: {
      label: 'Enviar',
      reload: 'Tentar novamente',
      stop: 'Parar geração'
    },
    chatReasoning: {
      thinking: 'A pensar…',
      thought: 'Pensou',
      thoughtFor: 'Pensou durante {duration}'
    },
    checkboxGroup: {
      selectAll: 'Selecionar tudo'
    },
    colorMode: {
      dark: 'Escuro',
      label: 'Modo de cor',
      light: 'Claro',
      switchToDark: 'Mudar para modo escuro',
      switchToLight: 'Mudar para modo claro',
      system: 'Sistema'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Azul',
      brightness: 'Brilho',
      chroma: 'Croma',
      chromaLightness: 'Croma e luminosidade',
      green: 'Verde',
      hue: 'Matiz',
      lightness: 'Luminosidade',
      red: 'Vermelho',
      redGreen: 'Vermelho e verde',
      saturation: 'Saturação',
      saturationBrightness: 'Saturação e brilho',
      saturationLightness: 'Saturação e luminosidade'
    },
    command: {
      back: 'Voltar',
      close: 'Fechar',
      filterPlaceholder: 'Escreva um comando ou pesquise…',
      loading: 'A carregar',
      noData: 'Sem dados',
      noMatch: 'Nenhum dado correspondente',
      pending: 'A carregar',
      results: '{count} resultados'
    },
    contentSearch: {
      links: 'Links',
      search: 'Resultados',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Pesquisar…'
    },
    pageCard: {
      link: 'Ligação do cartão'
    },
    pageFeature: {
      link: 'Ligação da funcionalidade'
    },
    pageToc: {
      title: 'Nesta página'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Pesquisar…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Recolher barra lateral',
      expand: 'Expandir barra lateral'
    },
    dashboardSidebarToggle: {
      close: 'Fechar barra lateral',
      open: 'Abrir barra lateral'
    },
    drawer: {
      close: 'Fechar',
      pending: 'A carregar',
      resize: 'Redimensionar'
    },
    editorDragHandle: {
      label: 'Arraste para mover'
    },
    editorEmojiMenu: {
      label: 'Emojis'
    },
    editorMentionMenu: {
      label: 'Menções'
    },
    editorSuggestionMenu: {
      label: 'Sugestões'
    },
    error: {
      clear: 'Voltar para a página inicial'
    },
    fileInput: {
      removeFile: 'Remover {filename}'
    },
    header: {
      close: 'Fechar menu',
      open: 'Abrir menu'
    },
    datePicker: {
      clear: 'Limpar data',
      trigger: 'Escolher data',
      triggerRange: 'Escolher datas'
    },
    combobox: {
      clear: 'Limpar',
      create: 'Criar "{label}"',
      filterPlaceholder: 'Pesquisar…',
      loading: 'A carregar',
      noData: 'Sem dados',
      noMatch: 'Nenhum dado correspondente',
      remove: 'Remover {label}',
      removed: 'Removido: {label}',
      results: '{count} resultados',
      selectAll: 'Selecionar tudo',
      trigger: 'Mostrar opções'
    },
    input: {
      clear: 'Limpar'
    },
    numberInput: {
      decrement: 'Decrementar',
      increment: 'Incrementar',
      roledescription: 'campo numérico'
    },
    rating: {
      rate: 'Avaliar com {value} de {length}',
      rated: 'Avaliado com {value} de {length}'
    },
    resizable: {
      resize: 'Redimensionar'
    },
    menu: {
      pending: 'A carregar'
    },
    navigationMenu: {
      more: 'Mais páginas de {label}'
    },
    listbox: {
      noData: 'Sem dados'
    },
    localeSelect: {
      label: 'Idioma'
    },
    dialog: {
      close: 'Fechar',
      pending: 'A carregar'
    },
    pagination: {
      first: 'Primeira página',
      label: 'paginação',
      last: 'Última página',
      next: 'Próxima página',
      page: 'Página {page}',
      prev: 'Página anterior'
    },
    passwordInput: {
      show: 'Mostrar palavra-passe'
    },
    pricingTable: {
      caption: 'Comparação de planos de preços',
      included: 'Incluído',
      notIncluded: 'Não incluído'
    },
    prose: {
      card: {
        link: 'Ligação do cartão'
      },
      codeCollapse: {
        closeText: 'Recolher',
        label: '{text} {name}',
        name: 'código',
        openText: 'Expandir'
      },
      collapsible: {
        closeText: 'Ocultar',
        label: '{text} {name}',
        name: 'propriedades',
        openText: 'Mostrar'
      },
      field: {
        required: 'obrigatório'
      },
      pre: {
        copy: 'Copiar código para a área de transferência'
      },
      prompt: {
        copy: 'Copiar prompt',
        openIn: 'Abrir em {name}'
      }
    },
    sidebar: {
      close: 'Fechar',
      title: 'Navegação',
      toggle: 'Alternar'
    },
    select: {
      clear: 'Limpar',
      filterPlaceholder: 'Pesquisar…',
      loading: 'A carregar',
      more: 'mais {count}',
      noData: 'Sem dados',
      noMatch: 'Nenhum dado correspondente',
      results: '{count} resultados',
      selectAll: 'Selecionar tudo'
    },
    skeleton: {
      label: 'a carregar'
    },
    slider: {
      max: 'Máximo',
      min: 'Mínimo',
      thumb: 'Cursor',
      value: 'Valor {index} de {total}'
    },
    stepper: {
      announcement: 'Passo {step} de {total}',
      label: 'progresso'
    },
    table: {
      noData: 'Sem dados'
    },
    toast: {
      close: 'Fechar'
    },
    toaster: {
      region: 'Notificações',
      viewport: 'Notificações ({hotkey})'
    },
    tree: {
      collapsed: 'Recolhido',
      expanded: 'Expandido',
      loadFailed: 'Não foi possível carregar {label}.',
      loading: 'A carregar',
      pending: 'A carregar'
    },
    triggerMenu: {
      loading: 'A carregar',
      noMatch: 'Nenhum dado correspondente',
      pending: 'A carregar',
      results: '{count} resultados'
    }
  }
})
