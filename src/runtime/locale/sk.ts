import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Slovenčina',
  code: 'sk',
  messages: {
    alert: {
      close: 'Zatvoriť'
    },
    alertDialog: {
      cancel: 'Zrušiť',
      confirm: 'Pokračovať',
      pending: 'Načítava sa'
    },
    authForm: {
      hidePassword: 'Skryť heslo',
      showPassword: 'Zobraziť heslo',
      submit: 'Pokračovať'
    },
    autocomplete: {
      clear: 'Vymazať',
      loading: 'Načítava sa',
      noData: 'Žiadne dáta',
      noMatch: 'Žiadna zhoda',
      results: 'Výsledky: {count}',
      trigger: 'Zobraziť možnosti'
    },
    banner: {
      close: 'Zatvoriť'
    },
    breadcrumb: {
      label: 'navigačná cesta'
    },
    button: {
      pending: 'Načítava sa'
    },
    calendar: {
      label: 'Dátum udalosti',
      monthPicker: 'Výber mesiaca',
      nextMonth: 'Nasledujúci mesiac',
      nextYear: 'Nasledujúci rok',
      prevMonth: 'Predchádzajúci mesiac',
      prevYear: 'Predchádzajúci rok',
      yearPicker: 'Výber roka'
    },
    carousel: {
      dots: 'Vyberte snímku na zobrazenie',
      next: 'Nasledujúci',
      prev: 'Predchádzajúci',
      roledescription: 'karusel',
      slide: 'snímka',
      slideLabel: '{slide} z {total}'
    },
    chatAttachment: {
      uploading: 'Nahrávanie',
      error: 'Nahrávanie zlyhalo'
    },
    chatMessages: {
      autoScroll: 'Posunúť nadol'
    },
    chatPrompt: {
      placeholder: 'Tu napíšte svoju správu…',
      queue: 'Správy vo fronte',
      sendNow: 'Odoslať teraz',
      edit: 'Upraviť',
      remove: 'Odstrániť'
    },
    chatPromptSubmit: {
      label: 'Odoslať',
      reload: 'Skúsiť znova',
      stop: 'Zastaviť generovanie'
    },
    chatReasoning: {
      thinking: 'Premýšľa…',
      thought: 'Premýšľal',
      thoughtFor: 'Premýšľal {duration}'
    },
    checkboxGroup: {
      selectAll: 'Vybrať všetko'
    },
    colorMode: {
      dark: 'Tmavý',
      light: 'Svetlý',
      switchToDark: 'Prepnúť na tmavý režim',
      switchToLight: 'Prepnúť na svetlý režim',
      system: 'Systém'
    },
    command: {
      back: 'Späť',
      close: 'Zatvoriť',
      filterPlaceholder: 'Zadajte príkaz alebo vyhľadajte…',
      loading: 'Načítava sa',
      noData: 'Žiadne dáta',
      noMatch: 'Žiadna zhoda',
      pending: 'Načítava sa',
      results: 'Výsledky: {count}'
    },
    contentSearch: {
      links: 'Odkazy',
      search: 'Výsledky',
      theme: 'Farebný režim'
    },
    contentSearchButton: {
      label: 'Hľadať…'
    },
    pageToc: {
      title: 'Na tejto stránke'
    },
    dropdownMenu: {
      filterPlaceholder: 'Hľadať…',
      noMatch: 'Žiadna zhoda'
    },
    dashboardSearch: {
      theme: 'Farebný režim'
    },
    dashboardSearchButton: {
      label: 'Hľadať…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Zbaliť bočný panel',
      expand: 'Rozbaliť bočný panel'
    },
    dashboardSidebarToggle: {
      close: 'Zatvoriť bočný panel',
      open: 'Otvoriť bočný panel'
    },
    drawer: {
      close: 'Zatvoriť',
      pending: 'Načítava sa',
      resize: 'Zmeniť veľkosť'
    },
    editorEmojiMenu: {
      label: 'Emoji'
    },
    editorMentionMenu: {
      label: 'Zmienky'
    },
    editorSuggestionMenu: {
      label: 'Návrhy'
    },
    error: {
      clear: 'Späť na domovskú stránku'
    },
    fileInput: {
      removeFile: 'Odobrať {filename}'
    },
    header: {
      close: 'Zatvoriť menu',
      open: 'Otvoriť menu'
    },
    dateInput: {
      day: 'deň',
      dayPeriod: 'AM/PM',
      empty: 'Prázdne',
      era: 'letopočet',
      hour: 'hodina',
      minute: 'minúta',
      month: 'mesiac',
      second: 'sekunda',
      timeZoneName: 'časové pásmo',
      year: 'rok'
    },
    combobox: {
      clear: 'Vymazať',
      create: 'Vytvoriť "{label}"',
      filterPlaceholder: 'Hľadať…',
      loading: 'Načítava sa',
      noData: 'Žiadne dáta',
      noMatch: 'Žiadna zhoda',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: 'Výsledky: {count}',
      selectAll: 'Vybrať všetko',
      trigger: 'Zobraziť možnosti'
    },
    input: {
      clear: 'Vymazať'
    },
    numberInput: {
      decrement: 'Znížiť',
      increment: 'Zvýšiť',
      roledescription: 'číselné pole'
    },
    rating: {
      rate: 'Ohodnotiť na {value} z {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'hodina',
      minute: 'minúta',
      second: 'sekunda',
      timeZoneName: 'časové pásmo'
    },
    menu: {
      pending: 'Načítava sa'
    },
    listbox: {
      noData: 'Žiadne dáta'
    },
    dialog: {
      close: 'Zatvoriť',
      pending: 'Načítava sa'
    },
    pagination: {
      first: 'Prvá stránka',
      label: 'stránkovanie',
      last: 'Posledná stránka',
      next: 'Ďalšia stránka',
      page: 'Stránka {page}',
      prev: 'Predchádzajúca stránka'
    },
    otpInput: {
      input: 'PIN kód, znak {index} z {length}'
    },
    pricingTable: {
      caption: 'Porovnanie cien'
    },
    prose: {
      codeCollapse: {
        closeText: 'Zbaliť',
        label: '{text} {name}',
        name: 'kód',
        openText: 'Rozbaliť'
      },
      collapsible: {
        closeText: 'Skryť',
        label: '{text} {name}',
        name: 'vlastnosti',
        openText: 'Zobraziť'
      },
      pre: {
        copy: 'Kopírovať kód do schránky'
      },
      prompt: {
        copy: 'Kopírovať výzvu',
        openIn: 'Otvoriť v {name}'
      }
    },
    sidebar: {
      close: 'Zatvoriť',
      toggle: 'Prepnúť'
    },
    select: {
      clear: 'Vymazať',
      filterPlaceholder: 'Hľadať…',
      loading: 'Načítava sa',
      more: '{count} more',
      noData: 'Žiadne dáta',
      noMatch: 'Žiadna zhoda',
      results: 'Výsledky: {count}',
      selectAll: 'Vybrať všetko'
    },
    skeleton: {
      label: 'načítava sa'
    },
    slider: {
      max: 'Maximum',
      min: 'Minimum',
      thumb: 'Posúvač',
      value: 'Hodnota {index} z {total}'
    },
    stepper: {
      announcement: 'Krok {step} z {total}',
      label: 'priebeh'
    },
    table: {
      noData: 'Žiadne dáta'
    },
    toast: {
      close: 'Zatvoriť'
    },
    toaster: {
      label: 'Oznámenie',
      viewport: 'Oznámenia ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Načítava sa',
      pending: 'Načítava sa'
    }
  }
})
