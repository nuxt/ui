import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Íslenska',
  code: 'is',
  messages: {
    alert: {
      close: 'Loka'
    },
    alertDialog: {
      cancel: 'Hætta við',
      confirm: 'Áfram',
      pending: 'Hleður'
    },
    authForm: {
      submit: 'Áfram'
    },
    autocomplete: {
      clear: 'Hreinsa',
      loading: 'Hleður',
      noData: 'Engin gögn',
      noMatch: 'Engin gögn fundust',
      results: 'Niðurstöður: {count}',
      trigger: 'Sýna valkosti'
    },
    banner: {
      close: 'Loka'
    },
    blogPost: {
      link: 'Tengill á færslu'
    },
    breadcrumb: {
      label: 'brauðmolaslóð'
    },
    button: {
      pending: 'Hleður'
    },
    calendar: {
      monthPicker: 'Mánaðaval',
      nextMonth: 'Næsti mánuður',
      nextYear: 'Næsta ár',
      prevMonth: 'Fyrri mánuður',
      prevYear: 'Fyrra ár',
      yearPicker: 'Ársval'
    },
    carousel: {
      dots: 'Veldu mynd til að sýna',
      next: 'Næsta',
      prev: 'Fyrri',
      roledescription: 'hringekja',
      slide: 'mynd',
      slideLabel: '{slide} af {total}'
    },
    changelogVersion: {
      link: 'Tengill á útgáfu'
    },
    chart: {
      label: 'Graf'
    },
    chatAttachment: {
      uploading: 'Hleður upp',
      error: 'Upphleðsla mistókst'
    },
    chatMessages: {
      autoScroll: 'Skruna niður'
    },
    chatPrompt: {
      placeholder: 'Skrifaðu skilaboðin þín hér…',
      queue: 'Skilaboð í biðröð',
      sendNow: 'Senda núna',
      edit: 'Breyta',
      remove: 'Fjarlægja'
    },
    chatPromptSubmit: {
      label: 'Senda fyrirspurn',
      reload: 'Reyna aftur',
      stop: 'Stöðva myndun'
    },
    chatReasoning: {
      thinking: 'Hugsar…',
      thought: 'Hugsaði',
      thoughtFor: 'Hugsaði í {duration}'
    },
    checkboxGroup: {
      selectAll: 'Velja allt'
    },
    colorMode: {
      dark: 'Dökkt',
      label: 'Litastilling',
      light: 'Ljóst',
      switchToDark: 'Skipta yfir í dökkan ham',
      switchToLight: 'Skipta yfir í ljósan ham',
      system: 'Kerfi'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Blár',
      brightness: 'Birtustig',
      chroma: 'Króma',
      chromaLightness: 'Króma og ljósleiki',
      green: 'Grænn',
      hue: 'Litblær',
      lightness: 'Ljósleiki',
      red: 'Rauður',
      redGreen: 'Rauður og grænn',
      saturation: 'Litmettun',
      saturationBrightness: 'Litmettun og birtustig',
      saturationLightness: 'Litmettun og ljósleiki'
    },
    command: {
      back: 'Til baka',
      close: 'Loka',
      filterPlaceholder: 'Sláðu inn skipun eða leitaðu…',
      loading: 'Hleður',
      noData: 'Engin gögn',
      noMatch: 'Engin gögn fundust',
      pending: 'Hleður',
      results: 'Niðurstöður: {count}'
    },
    contentSearch: {
      links: 'Tenglar',
      search: 'Niðurstöður',
      theme: 'Þema'
    },
    contentSearchButton: {
      label: 'Leita…'
    },
    pageCard: {
      link: 'Tengill á spjald'
    },
    pageFeature: {
      link: 'Tengill á eiginleika'
    },
    pageToc: {
      title: 'Á þessari síðu'
    },
    dashboardSearch: {
      theme: 'Þema'
    },
    dashboardSearchButton: {
      label: 'Leita…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Fella hliðarstiku saman',
      expand: 'Stækka hliðarstiku'
    },
    dashboardSidebarToggle: {
      close: 'Loka hliðarstiku',
      open: 'Opna hliðarstiku'
    },
    drawer: {
      close: 'Loka',
      pending: 'Hleður',
      resize: 'Breyta stærð'
    },
    editorDragHandle: {
      label: 'Dragðu til að færa'
    },
    editorEmojiMenu: {
      label: 'Tjáknmyndir'
    },
    editorMentionMenu: {
      label: 'Tilvísanir'
    },
    editorSuggestionMenu: {
      label: 'Tillögur'
    },
    error: {
      clear: 'Til baka heim'
    },
    fileInput: {
      removeFile: 'Fjarlægja {filename}'
    },
    header: {
      close: 'Loka valmynd',
      open: 'Opna valmynd'
    },
    datePicker: {
      clear: 'Hreinsa dagsetningu',
      trigger: 'Velja dagsetningu',
      triggerRange: 'Velja dagsetningar'
    },
    combobox: {
      clear: 'Hreinsa',
      create: 'Búa til "{label}"',
      filterPlaceholder: 'Leita…',
      loading: 'Hleður',
      noData: 'Engin gögn',
      noMatch: 'Engin gögn fundust',
      remove: 'Fjarlægja {label}',
      removed: '{label} fjarlægt',
      results: 'Niðurstöður: {count}',
      selectAll: 'Velja allt',
      trigger: 'Sýna valkosti'
    },
    input: {
      clear: 'Hreinsa'
    },
    numberInput: {
      decrement: 'Minnka',
      increment: 'Auka',
      roledescription: 'talnareitur'
    },
    rating: {
      rate: 'Gefa einkunnina {value} af {length}',
      rated: 'Fékk einkunnina {value} af {length}'
    },
    resizable: {
      resize: 'Breyta stærð'
    },
    menu: {
      pending: 'Hleður'
    },
    navigationMenu: {
      more: 'Fleiri síður: {label}'
    },
    listbox: {
      noData: 'Engin gögn'
    },
    localeSelect: {
      label: 'Tungumál'
    },
    dialog: {
      close: 'Loka',
      pending: 'Hleður'
    },
    pagination: {
      first: 'Fyrsta síða',
      label: 'síðuskipting',
      last: 'Síðasta síða',
      next: 'Næsta síða',
      page: 'Síða {page}',
      prev: 'Fyrri síða'
    },
    passwordInput: {
      show: 'Sýna lykilorð'
    },
    pricingTable: {
      caption: 'Samanburður verðflokka',
      included: 'Innifalið',
      notIncluded: 'Ekki innifalið'
    },
    prose: {
      card: {
        link: 'Tengill á spjald'
      },
      codeCollapse: {
        closeText: 'Fella saman',
        label: '{text} {name}',
        name: 'kóða',
        openText: 'Stækka'
      },
      collapsible: {
        closeText: 'Fela',
        label: '{text} {name}',
        name: 'eiginleika',
        openText: 'Sýna'
      },
      field: {
        required: 'nauðsynlegt'
      },
      pre: {
        copy: 'Afrita kóða á klippiborð'
      },
      prompt: {
        copy: 'Afrita fyrirmæli',
        openIn: 'Opna í {name}'
      }
    },
    sidebar: {
      close: 'Loka',
      title: 'Leiðsögn',
      toggle: 'Skipta'
    },
    select: {
      clear: 'Hreinsa',
      filterPlaceholder: 'Leita…',
      loading: 'Hleður',
      more: '{count} í viðbót',
      noData: 'Engin gögn',
      noMatch: 'Engin gögn fundust',
      results: 'Niðurstöður: {count}',
      selectAll: 'Velja allt'
    },
    skeleton: {
      label: 'hleður'
    },
    slider: {
      max: 'Hámark',
      min: 'Lágmark',
      thumb: 'Sleði',
      value: 'Gildi {index} af {total}'
    },
    stepper: {
      announcement: 'Skref {step} af {total}',
      label: 'framvinda'
    },
    table: {
      noData: 'Engin gögn'
    },
    toast: {
      close: 'Loka'
    },
    toaster: {
      region: 'Tilkynningar',
      viewport: 'Tilkynningar ({hotkey})'
    },
    tree: {
      collapsed: 'Fellt saman',
      expanded: 'Stækkað',
      loadFailed: 'Ekki tókst að hlaða {label}.',
      loading: 'Hleður',
      pending: 'Hleður'
    },
    triggerMenu: {
      loading: 'Hleður',
      noMatch: 'Engin gögn fundust',
      pending: 'Hleður',
      results: 'Niðurstöður: {count}'
    }
  }
})
