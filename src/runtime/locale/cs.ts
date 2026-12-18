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
    blogPost: {
      link: 'Odkaz na příspěvek'
    },
    breadcrumb: {
      label: 'drobečková navigace'
    },
    button: {
      pending: 'Načítání'
    },
    calendar: {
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
    changelogVersion: {
      link: 'Odkaz na verzi'
    },
    chart: {
      label: 'Graf'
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
      label: 'Barevný režim',
      light: 'Světlý',
      switchToDark: 'Přepnout na tmavý režim',
      switchToLight: 'Přepnout na světlý režim',
      system: 'Systémový'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Modrá',
      brightness: 'Jas',
      chroma: 'Chroma',
      chromaLightness: 'Chroma a světlost',
      green: 'Zelená',
      hue: 'Odstín',
      lightness: 'Světlost',
      red: 'Červená',
      redGreen: 'Červená a zelená',
      saturation: 'Sytost',
      saturationBrightness: 'Sytost a jas',
      saturationLightness: 'Sytost a světlost'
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
    pageCard: {
      link: 'Odkaz na kartu'
    },
    pageFeature: {
      link: 'Odkaz na funkci'
    },
    pageToc: {
      title: 'Na této stránce'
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
    editorDragHandle: {
      label: 'Přetažením přesunete'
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
    datePicker: {
      clear: 'Vymazat datum',
      trigger: 'Vybrat datum',
      triggerRange: 'Vybrat data'
    },
    combobox: {
      clear: 'Vymazat',
      create: 'Vytvořit "{label}"',
      filterPlaceholder: 'Hledat…',
      loading: 'Načítání',
      noData: 'Žádná data',
      noMatch: 'Žádná shoda',
      remove: 'Odebrat {label}',
      removed: 'Odebráno: {label}',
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
      rate: 'Ohodnotit {value} z {length}',
      rated: 'Hodnoceno {value} z {length}'
    },
    resizable: {
      resize: 'Změnit velikost'
    },
    menu: {
      pending: 'Načítání'
    },
    navigationMenu: {
      more: 'Další stránky v sekci {label}'
    },
    listbox: {
      noData: 'Žádná data'
    },
    localeSelect: {
      label: 'Jazyk'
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
    passwordInput: {
      show: 'Zobrazit heslo'
    },
    pricingTable: {
      caption: 'Porovnání cenových plánů',
      included: 'Zahrnuto',
      notIncluded: 'Nezahrnuto'
    },
    prose: {
      card: {
        link: 'Odkaz na kartu'
      },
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
      field: {
        required: 'povinné'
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
      title: 'Navigace',
      toggle: 'Přepnout'
    },
    select: {
      clear: 'Vymazat',
      filterPlaceholder: 'Hledat…',
      loading: 'Načítání',
      more: 'Další: {count}',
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
      region: 'Oznámení',
      viewport: 'Oznámení ({hotkey})'
    },
    tree: {
      collapsed: 'Sbaleno',
      expanded: 'Rozbaleno',
      loadFailed: '{label} se nepodařilo načíst.',
      loading: 'Načítání',
      pending: 'Načítání'
    },
    triggerMenu: {
      loading: 'Načítání',
      noMatch: 'Žádná shoda',
      pending: 'Načítání',
      results: 'Výsledky: {count}'
    }
  }
})
