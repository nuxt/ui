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
      hidePassword: 'Ascunde parola',
      showPassword: 'Arată parola',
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
    breadcrumb: {
      label: 'traseu de navigare'
    },
    button: {
      pending: 'Se încarcă'
    },
    calendar: {
      label: 'Data evenimentului',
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
      light: 'Luminos',
      switchToDark: 'Comută la modul întunecat',
      switchToLight: 'Comută la modul luminos',
      system: 'Sistem'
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
    pageToc: {
      title: 'Pe această pagină'
    },
    dropdownMenu: {
      filterPlaceholder: 'Caută…',
      noMatch: 'Nu există date corespunzătoare'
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
    dateInput: {
      day: 'zi',
      dayPeriod: 'AM/PM',
      empty: 'Gol',
      era: 'eră',
      hour: 'oră',
      minute: 'minut',
      month: 'lună',
      second: 'secundă',
      timeZoneName: 'fus orar',
      year: 'an'
    },
    combobox: {
      clear: 'Șterge',
      create: 'Creează "{label}"',
      filterPlaceholder: 'Caută…',
      loading: 'Se încarcă',
      noData: 'Nu există date',
      noMatch: 'Nu există date corespunzătoare',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Evaluează cu {value} din {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'oră',
      minute: 'minut',
      second: 'secundă',
      timeZoneName: 'fus orar'
    },
    menu: {
      pending: 'Se încarcă'
    },
    listbox: {
      noData: 'Nu există date'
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
    otpInput: {
      input: 'cod PIN, caracterul {index} din {length}'
    },
    pricingTable: {
      caption: 'Comparare prețuri'
    },
    prose: {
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
      toggle: 'Comută'
    },
    select: {
      clear: 'Șterge',
      filterPlaceholder: 'Caută…',
      loading: 'Se încarcă',
      more: '{count} more',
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
      label: 'Notificare',
      viewport: 'Notificări ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Se încarcă',
      pending: 'Se încarcă'
    }
  }
})
