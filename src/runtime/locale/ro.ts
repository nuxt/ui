import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Română',
  code: 'ro',
  messages: {
    alert: {
      close: 'Închide'
    },
    alertDialog: {
      cancel: 'Anulează',
      confirm: 'Continuă',
      pending: 'Se încarcă'
    },
    authForm: {
      submit: 'Continuă'
    },
    autocomplete: {
      clear: 'Șterge',
      loading: 'Se încarcă',
      noData: 'Nu există date',
      noMatch: 'Nu există date corespunzătoare',
      results: 'Rezultate: {count}',
      trigger: 'Afișează opțiunile'
    },
    banner: {
      close: 'Închide'
    },
    blogPost: {
      link: 'Link către articol'
    },
    breadcrumb: {
      label: 'traseu de navigare'
    },
    button: {
      pending: 'Se încarcă'
    },
    calendar: {
      monthPicker: 'Selector de lună',
      nextMonth: 'Luna următoare',
      nextYear: 'Anul următor',
      prevMonth: 'Luna precedentă',
      prevYear: 'Anul precedent',
      yearPicker: 'Selector de an'
    },
    carousel: {
      dots: 'Alege diapozitivul de afișat',
      next: 'Următor',
      prev: 'Anterior',
      roledescription: 'carusel',
      slide: 'diapozitiv',
      slideLabel: '{slide} din {total}'
    },
    changelogVersion: {
      link: 'Link către versiune'
    },
    chart: {
      label: 'Grafic'
    },
    chatAttachment: {
      uploading: 'Se încarcă',
      error: 'Încărcarea a eșuat'
    },
    chatMessages: {
      autoScroll: 'Derulează în jos'
    },
    chatPrompt: {
      placeholder: 'Scrie mesajul aici…',
      queue: 'Mesaje în așteptare',
      sendNow: 'Trimite acum',
      edit: 'Editează',
      remove: 'Elimină'
    },
    chatPromptSubmit: {
      label: 'Trimite',
      reload: 'Încearcă din nou',
      stop: 'Oprește generarea'
    },
    chatReasoning: {
      thinking: 'Se gândește…',
      thought: 'A gândit',
      thoughtFor: 'A gândit timp de {duration}'
    },
    checkboxGroup: {
      selectAll: 'Selectează tot'
    },
    colorMode: {
      dark: 'Întunecat',
      label: 'Mod de culoare',
      light: 'Luminos',
      switchToDark: 'Comută la modul întunecat',
      switchToLight: 'Comută la modul luminos',
      system: 'Sistem'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Albastru',
      brightness: 'Strălucire',
      chroma: 'Croma',
      chromaLightness: 'Croma și luminozitate',
      green: 'Verde',
      hue: 'Nuanță',
      lightness: 'Luminozitate',
      red: 'Roșu',
      redGreen: 'Roșu și verde',
      saturation: 'Saturație',
      saturationBrightness: 'Saturație și strălucire',
      saturationLightness: 'Saturație și luminozitate'
    },
    command: {
      back: 'Înapoi',
      close: 'Închide',
      filterPlaceholder: 'Tastează o comandă sau caută…',
      loading: 'Se încarcă',
      noData: 'Nu există date',
      noMatch: 'Nu există date corespunzătoare',
      pending: 'Se încarcă',
      results: 'Rezultate: {count}'
    },
    contentSearch: {
      links: 'Linkuri',
      search: 'Rezultate',
      theme: 'Temă'
    },
    contentSearchButton: {
      label: 'Caută…'
    },
    pageCard: {
      link: 'Link către card'
    },
    pageFeature: {
      link: 'Link către funcționalitate'
    },
    pageToc: {
      title: 'Pe această pagină'
    },
    dashboardSearch: {
      theme: 'Temă'
    },
    dashboardSearchButton: {
      label: 'Caută…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Restrânge bara laterală',
      expand: 'Extinde bara laterală'
    },
    dashboardSidebarToggle: {
      close: 'Închide bara laterală',
      open: 'Deschide bara laterală'
    },
    drawer: {
      close: 'Închide',
      pending: 'Se încarcă',
      resize: 'Redimensionează'
    },
    editorDragHandle: {
      label: 'Trage pentru a muta'
    },
    editorEmojiMenu: {
      label: 'Emoji-uri'
    },
    editorMentionMenu: {
      label: 'Mențiuni'
    },
    editorSuggestionMenu: {
      label: 'Sugestii'
    },
    error: {
      clear: 'Înapoi la pagina principală'
    },
    fileInput: {
      removeFile: 'Elimină {filename}'
    },
    header: {
      close: 'Închide meniul',
      open: 'Deschide meniul'
    },
    datePicker: {
      clear: 'Șterge data',
      trigger: 'Alege data',
      triggerRange: 'Alege datele'
    },
    combobox: {
      clear: 'Șterge',
      create: 'Creează "{label}"',
      filterPlaceholder: 'Caută…',
      loading: 'Se încarcă',
      noData: 'Nu există date',
      noMatch: 'Nu există date corespunzătoare',
      remove: 'Elimină {label}',
      removed: 'Eliminat: {label}',
      results: 'Rezultate: {count}',
      selectAll: 'Selectează tot',
      trigger: 'Afișează opțiunile'
    },
    input: {
      clear: 'Șterge'
    },
    numberInput: {
      decrement: 'Scade',
      increment: 'Crește',
      roledescription: 'câmp numeric'
    },
    rating: {
      rate: 'Evaluează cu {value} din {length}',
      rated: 'Evaluat cu {value} din {length}'
    },
    resizable: {
      resize: 'Redimensionează'
    },
    menu: {
      pending: 'Se încarcă'
    },
    navigationMenu: {
      more: 'Mai multe pagini {label}'
    },
    listbox: {
      noData: 'Nu există date'
    },
    localeSelect: {
      label: 'Limbă'
    },
    dialog: {
      close: 'Închide',
      pending: 'Se încarcă'
    },
    pagination: {
      first: 'Prima pagină',
      label: 'paginare',
      last: 'Ultima pagină',
      next: 'Pagina următoare',
      page: 'Pagina {page}',
      prev: 'Pagina anterioară'
    },
    passwordInput: {
      show: 'Arată parola'
    },
    pricingTable: {
      caption: 'Comparare prețuri',
      included: 'Inclus',
      notIncluded: 'Neinclus'
    },
    prose: {
      card: {
        link: 'Link către card'
      },
      codeCollapse: {
        closeText: 'Restrânge',
        label: '{text} {name}',
        name: 'codul',
        openText: 'Extinde'
      },
      collapsible: {
        closeText: 'Ascunde',
        label: '{text} {name}',
        name: 'proprietățile',
        openText: 'Afișează'
      },
      field: {
        required: 'obligatoriu'
      },
      pre: {
        copy: 'Copiază codul în clipboard'
      },
      prompt: {
        copy: 'Copiază promptul',
        openIn: 'Deschide în {name}'
      }
    },
    sidebar: {
      close: 'Închide',
      title: 'Navigare',
      toggle: 'Comută'
    },
    select: {
      clear: 'Șterge',
      filterPlaceholder: 'Caută…',
      loading: 'Se încarcă',
      more: 'încă {count}',
      noData: 'Nu există date',
      noMatch: 'Nu există date corespunzătoare',
      results: 'Rezultate: {count}',
      selectAll: 'Selectează tot'
    },
    skeleton: {
      label: 'se încarcă'
    },
    slider: {
      max: 'Maxim',
      min: 'Minim',
      thumb: 'Cursor',
      value: 'Valoarea {index} din {total}'
    },
    stepper: {
      announcement: 'Pasul {step} din {total}',
      label: 'progres'
    },
    table: {
      noData: 'Nu există date'
    },
    toast: {
      close: 'Închide'
    },
    toaster: {
      region: 'Notificări',
      viewport: 'Notificări ({hotkey})'
    },
    tree: {
      collapsed: 'Restrâns',
      expanded: 'Extins',
      loadFailed: 'Nu s-a putut încărca {label}.',
      loading: 'Se încarcă',
      pending: 'Se încarcă'
    },
    triggerMenu: {
      loading: 'Se încarcă',
      noMatch: 'Nu există date corespunzătoare',
      pending: 'Se încarcă',
      results: 'Rezultate: {count}'
    }
  }
})
