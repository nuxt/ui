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
    blogPost: {
      link: 'Odkaz na príspevok'
    },
    breadcrumb: {
      label: 'navigačná cesta'
    },
    button: {
      pending: 'Načítava sa'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Odkaz na verziu'
    },
    chart: {
      label: 'Graf'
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
      label: 'Farebný režim',
      light: 'Svetlý',
      switchToDark: 'Prepnúť na tmavý režim',
      switchToLight: 'Prepnúť na svetlý režim',
      system: 'Systém'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Modrá',
      brightness: 'Jas',
      chroma: 'Chróma',
      chromaLightness: 'Chróma a svetlosť',
      green: 'Zelená',
      hue: 'Odtieň',
      lightness: 'Svetlosť',
      red: 'Červená',
      redGreen: 'Červená a zelená',
      saturation: 'Sýtosť',
      saturationBrightness: 'Sýtosť a jas',
      saturationLightness: 'Sýtosť a svetlosť'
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
    pageCard: {
      link: 'Odkaz na kartu'
    },
    pageFeature: {
      link: 'Odkaz na funkciu'
    },
    pageToc: {
      title: 'Na tejto stránke'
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
    editorDragHandle: {
      label: 'Potiahnutím presuniete'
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
    datePicker: {
      clear: 'Vymazať dátum',
      trigger: 'Vybrať dátum',
      triggerRange: 'Vybrať dátumy'
    },
    combobox: {
      clear: 'Vymazať',
      create: 'Vytvoriť "{label}"',
      filterPlaceholder: 'Hľadať…',
      loading: 'Načítava sa',
      noData: 'Žiadne dáta',
      noMatch: 'Žiadna zhoda',
      remove: 'Odstrániť {label}',
      removed: 'Odstránené: {label}',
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
      rate: 'Ohodnotiť na {value} z {length}',
      rated: 'Hodnotené na {value} z {length}'
    },
    resizable: {
      resize: 'Zmeniť veľkosť'
    },
    menu: {
      pending: 'Načítava sa'
    },
    navigationMenu: {
      more: 'Ďalšie stránky v sekcii {label}'
    },
    listbox: {
      noData: 'Žiadne dáta'
    },
    localeSelect: {
      label: 'Jazyk'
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
    passwordInput: {
      show: 'Zobraziť heslo'
    },
    pricingTable: {
      caption: 'Porovnanie cien',
      included: 'Zahrnuté',
      notIncluded: 'Nezahrnuté'
    },
    prose: {
      card: {
        link: 'Odkaz na kartu'
      },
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
      field: {
        required: 'povinné'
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
      title: 'Navigácia',
      toggle: 'Prepnúť'
    },
    select: {
      clear: 'Vymazať',
      filterPlaceholder: 'Hľadať…',
      loading: 'Načítava sa',
      more: 'Ďalšie: {count}',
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
      region: 'Oznámenia',
      viewport: 'Oznámenia ({hotkey})'
    },
    tree: {
      collapsed: 'Zbalené',
      expanded: 'Rozbalené',
      loadFailed: '{label} sa nepodarilo načítať.',
      loading: 'Načítava sa',
      pending: 'Načítava sa'
    },
    triggerMenu: {
      loading: 'Načítava sa',
      noMatch: 'Žiadna zhoda',
      pending: 'Načítava sa',
      results: 'Výsledky: {count}'
    }
  }
})
