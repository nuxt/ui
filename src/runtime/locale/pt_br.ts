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
      hidePassword: 'Ocultar senha',
      showPassword: 'Mostrar senha',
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
    breadcrumb: {
      label: 'trilha de navegação'
    },
    button: {
      pending: 'Carregando'
    },
    calendar: {
      label: 'Data do evento',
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
      light: 'Claro',
      switchToDark: 'Mudar para modo escuro',
      switchToLight: 'Mudar para modo claro',
      system: 'Sistema'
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
    pageToc: {
      title: 'Nesta página'
    },
    dropdownMenu: {
      filterPlaceholder: 'Pesquisar…',
      noMatch: 'Nenhum dado correspondente'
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
    dateInput: {
      day: 'dia',
      dayPeriod: 'AM/PM',
      empty: 'Vazio',
      era: 'era',
      hour: 'hora',
      minute: 'minuto',
      month: 'mês',
      second: 'segundo',
      timeZoneName: 'fuso horário',
      year: 'ano'
    },
    combobox: {
      clear: 'Limpar',
      create: 'Criar "{label}"',
      filterPlaceholder: 'Pesquisar…',
      loading: 'Carregando',
      noData: 'Nenhum dado',
      noMatch: 'Nenhum dado correspondente',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Avaliar com {value} de {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'hora',
      minute: 'minuto',
      second: 'segundo',
      timeZoneName: 'fuso horário'
    },
    menu: {
      pending: 'Carregando'
    },
    listbox: {
      noData: 'Nenhum dado'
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
    otpInput: {
      input: 'código PIN, caractere {index} de {length}'
    },
    pricingTable: {
      caption: 'Comparação de planos de preços'
    },
    prose: {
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
      toggle: 'Alternar'
    },
    select: {
      clear: 'Limpar',
      filterPlaceholder: 'Pesquisar…',
      loading: 'Carregando',
      more: '{count} more',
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
      label: 'Notificação',
      viewport: 'Notificações ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Carregando',
      pending: 'Carregando'
    }
  }
})
