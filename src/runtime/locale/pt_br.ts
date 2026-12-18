import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Português (Brasil)',
  code: 'pt-BR',
  messages: {
    alert: {
      close: 'Fechar'
    },
    alertDialog: {
      cancel: 'Cancelar',
      confirm: 'Continuar',
      pending: 'Carregando'
    },
    authForm: {
      submit: 'Continuar'
    },
    autocomplete: {
      clear: 'Limpar',
      loading: 'Carregando',
      noData: 'Nenhum dado',
      noMatch: 'Nenhum dado correspondente',
      results: '{count} resultados',
      trigger: 'Mostrar opções'
    },
    banner: {
      close: 'Fechar'
    },
    blogPost: {
      link: 'Link da publicação'
    },
    breadcrumb: {
      label: 'trilha de navegação'
    },
    button: {
      pending: 'Carregando'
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
      dots: 'Escolher slide para exibir',
      next: 'Próximo',
      prev: 'Anterior',
      roledescription: 'carrossel',
      slide: 'slide',
      slideLabel: '{slide} de {total}'
    },
    changelogVersion: {
      link: 'Link da versão'
    },
    chart: {
      label: 'Gráfico'
    },
    chatAttachment: {
      uploading: 'Enviando',
      error: 'Falha no envio'
    },
    chatMessages: {
      autoScroll: 'Rolar para baixo'
    },
    chatPrompt: {
      placeholder: 'Escreva sua mensagem aqui…',
      queue: 'Mensagens na fila',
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
      thinking: 'Pensando…',
      thought: 'Pensou',
      thoughtFor: 'Pensou por {duration}'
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
      filterPlaceholder: 'Digite um comando ou pesquise…',
      loading: 'Carregando',
      noData: 'Nenhum dado',
      noMatch: 'Nenhum dado correspondente',
      pending: 'Carregando',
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
      link: 'Link do cartão'
    },
    pageFeature: {
      link: 'Link do recurso'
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
      pending: 'Carregando',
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
      loading: 'Carregando',
      noData: 'Nenhum dado',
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
      pending: 'Carregando'
    },
    navigationMenu: {
      more: 'Mais páginas de {label}'
    },
    listbox: {
      noData: 'Nenhum dado'
    },
    localeSelect: {
      label: 'Idioma'
    },
    dialog: {
      close: 'Fechar',
      pending: 'Carregando'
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
      show: 'Mostrar senha'
    },
    pricingTable: {
      caption: 'Comparação de planos de preços',
      included: 'Incluído',
      notIncluded: 'Não incluído'
    },
    prose: {
      card: {
        link: 'Link do cartão'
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
        openIn: 'Abrir no {name}'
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
      loading: 'Carregando',
      more: 'mais {count}',
      noData: 'Nenhum dado',
      noMatch: 'Nenhum dado correspondente',
      results: '{count} resultados',
      selectAll: 'Selecionar tudo'
    },
    skeleton: {
      label: 'carregando'
    },
    slider: {
      max: 'Máximo',
      min: 'Mínimo',
      thumb: 'Cursor',
      value: 'Valor {index} de {total}'
    },
    stepper: {
      announcement: 'Etapa {step} de {total}',
      label: 'progresso'
    },
    table: {
      noData: 'Nenhum dado'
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
      loading: 'Carregando',
      pending: 'Carregando'
    },
    triggerMenu: {
      loading: 'Carregando',
      noMatch: 'Nenhum dado correspondente',
      pending: 'Carregando',
      results: '{count} resultados'
    }
  }
})
