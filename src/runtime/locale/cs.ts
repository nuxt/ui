import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Čeština',
  code: 'cs',
  messages: {
    alert: {
      close: 'Zavřít'
    },
    alertDialog: {
      cancel: 'Zrušit',
      confirm: 'Pokračovat',
      pending: 'Načítání'
    },
    authForm: {
      hidePassword: 'Skrýt heslo',
      showPassword: 'Zobrazit heslo',
      submit: 'Pokračovat'
    },
    autocomplete: {
      clear: 'Vymazat',
      loading: 'Načítání',
      noData: 'Žádná data',
      noMatch: 'Žádná shoda',
      results: 'Výsledky: {count}',
      trigger: 'Zobrazit možnosti'
    },
    banner: {
      close: 'Zavřít'
    },
    breadcrumb: {
      label: 'drobečková navigace'
    },
    button: {
      pending: 'Načítání'
    },
    calendar: {
      label: 'Datum události',
      monthPicker: 'Výběr měsíce',
      nextMonth: 'Další měsíc',
      nextYear: 'Další rok',
      prevMonth: 'Předchozí měsíc',
      prevYear: 'Předchozí rok',
      yearPicker: 'Výběr roku'
    },
    carousel: {
      dots: 'Vyberte snímek k zobrazení',
      next: 'Další',
      prev: 'Předchozí',
      roledescription: 'karusel',
      slide: 'snímek',
      slideLabel: '{slide} z {total}'
    },
    chatAttachment: {
      uploading: 'Nahrávání',
      error: 'Nahrání se nezdařilo'
    },
    chatMessages: {
      autoScroll: 'Posunout dolů'
    },
    chatPrompt: {
      placeholder: 'Zde napište svůj text…',
      queue: 'Zprávy ve frontě',
      sendNow: 'Odeslat nyní',
      edit: 'Upravit',
      remove: 'Odebrat'
    },
    chatPromptSubmit: {
      label: 'Odeslat',
      reload: 'Zkusit znovu',
      stop: 'Zastavit generování'
    },
    chatReasoning: {
      thinking: 'Přemýšlí…',
      thought: 'Přemýšlel',
      thoughtFor: 'Přemýšlel {duration}'
    },
    checkboxGroup: {
      selectAll: 'Vybrat vše'
    },
    colorMode: {
      dark: 'Tmavý',
      light: 'Světlý',
      switchToDark: 'Přepnout na tmavý režim',
      switchToLight: 'Přepnout na světlý režim',
      system: 'Systémový'
    },
    command: {
      back: 'Zpět',
      close: 'Zavřít',
      filterPlaceholder: 'Zadejte příkaz nebo hledejte…',
      loading: 'Načítání',
      noData: 'Žádná data',
      noMatch: 'Žádná shoda',
      pending: 'Načítání',
      results: 'Výsledky: {count}'
    },
    contentSearch: {
      links: 'Odkazy',
      search: 'Výsledky',
      theme: 'Barevný režim'
    },
    contentSearchButton: {
      label: 'Hledat…'
    },
    pageToc: {
      title: 'Na této stránce'
    },
    dropdownMenu: {
      filterPlaceholder: 'Hledat…',
      noMatch: 'Žádná shoda'
    },
    dashboardSearch: {
      theme: 'Barevný režim'
    },
    dashboardSearchButton: {
      label: 'Hledat…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Sbalit postranní panel',
      expand: 'Rozbalit postranní panel'
    },
    dashboardSidebarToggle: {
      close: 'Zavřít postranní panel',
      open: 'Otevřít postranní panel'
    },
    drawer: {
      close: 'Zavřít',
      pending: 'Načítání',
      resize: 'Změnit velikost'
    },
    editorEmojiMenu: {
      label: 'Emoji'
    },
    editorMentionMenu: {
      label: 'Zmínky'
    },
    editorSuggestionMenu: {
      label: 'Návrhy'
    },
    error: {
      clear: 'Zpět na úvod'
    },
    fileInput: {
      removeFile: 'Odebrat {filename}'
    },
    header: {
      close: 'Zavřít menu',
      open: 'Otevřít menu'
    },
    dateInput: {
      day: 'den',
      dayPeriod: 'AM/PM',
      empty: 'Prázdné',
      era: 'letopočet',
      hour: 'hodina',
      minute: 'minuta',
      month: 'měsíc',
      second: 'sekunda',
      timeZoneName: 'časové pásmo',
      year: 'rok'
    },
    combobox: {
      clear: 'Vymazat',
      create: 'Vytvořit "{label}"',
      filterPlaceholder: 'Hledat…',
      loading: 'Načítání',
      noData: 'Žádná data',
      noMatch: 'Žádná shoda',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: 'Výsledky: {count}',
      selectAll: 'Vybrat vše',
      trigger: 'Zobrazit možnosti'
    },
    input: {
      clear: 'Vymazat'
    },
    numberInput: {
      decrement: 'Snížit',
      increment: 'Zvýšit',
      roledescription: 'číselné pole'
    },
    rating: {
      rate: 'Ohodnotit {value} z {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'hodina',
      minute: 'minuta',
      second: 'sekunda',
      timeZoneName: 'časové pásmo'
    },
    menu: {
      pending: 'Načítání'
    },
    listbox: {
      noData: 'Žádná data'
    },
    dialog: {
      close: 'Zavřít',
      pending: 'Načítání'
    },
    pagination: {
      first: 'První stránka',
      label: 'stránkování',
      last: 'Poslední stránka',
      next: 'Další stránka',
      page: 'Stránka {page}',
      prev: 'Předchozí stránka'
    },
    otpInput: {
      input: 'PIN kód, znak {index} z {length}'
    },
    pricingTable: {
      caption: 'Porovnání cenových plánů'
    },
    prose: {
      codeCollapse: {
        closeText: 'Sbalit',
        label: '{text} {name}',
        name: 'kód',
        openText: 'Rozbalit'
      },
      collapsible: {
        closeText: 'Skrýt',
        label: '{text} {name}',
        name: 'vlastnosti',
        openText: 'Zobrazit'
      },
      pre: {
        copy: 'Kopírovat kód do schránky'
      },
      prompt: {
        copy: 'Kopírovat prompt',
        openIn: 'Otevřít v {name}'
      }
    },
    sidebar: {
      close: 'Zavřít',
      toggle: 'Přepnout'
    },
    select: {
      clear: 'Vymazat',
      filterPlaceholder: 'Hledat…',
      loading: 'Načítání',
      more: '{count} more',
      noData: 'Žádná data',
      noMatch: 'Žádná shoda',
      results: 'Výsledky: {count}',
      selectAll: 'Vybrat vše'
    },
    skeleton: {
      label: 'načítání'
    },
    slider: {
      max: 'Maximum',
      min: 'Minimum',
      thumb: 'Posuvník',
      value: 'Hodnota {index} z {total}'
    },
    stepper: {
      announcement: 'Krok {step} z {total}',
      label: 'průběh'
    },
    table: {
      noData: 'Žádná data'
    },
    toast: {
      close: 'Zavřít'
    },
    toaster: {
      label: 'Oznámení',
      viewport: 'Oznámení ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Načítání',
      pending: 'Načítání'
    }
  }
})
