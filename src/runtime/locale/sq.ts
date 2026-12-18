import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Shqip',
  code: 'sq',
  messages: {
    alert: {
      close: 'Mbyll'
    },
    alertDialog: {
      cancel: 'Anulo',
      confirm: 'Vazhdo',
      pending: 'Po ngarkohet'
    },
    authForm: {
      submit: 'Vazhdo'
    },
    autocomplete: {
      clear: 'Pastro',
      loading: 'Po ngarkohet',
      noData: 'Nuk ka të dhëna',
      noMatch: 'Nuk ka të dhëna që përputhen',
      results: '{count} rezultate',
      trigger: 'Shfaq opsionet'
    },
    banner: {
      close: 'Mbyll'
    },
    blogPost: {
      link: 'Lidhja e postimit'
    },
    breadcrumb: {
      label: 'shtegu i navigimit'
    },
    button: {
      pending: 'Po ngarkohet'
    },
    calendar: {
      monthPicker: 'Zgjedhësi i muajit',
      nextMonth: 'Muaji tjetër',
      nextYear: 'Viti tjetër',
      prevMonth: 'Muaji i mëparshëm',
      prevYear: 'Viti i mëparshëm',
      yearPicker: 'Zgjedhësi i vitit'
    },
    carousel: {
      dots: 'Zgjidh slajdin për të shfaqur',
      next: 'Tjetri',
      prev: 'I mëparshmi',
      roledescription: 'karusel',
      slide: 'slajd',
      slideLabel: '{slide} nga {total}'
    },
    changelogVersion: {
      link: 'Lidhja e versionit'
    },
    chart: {
      label: 'Grafik'
    },
    chatAttachment: {
      uploading: 'Po ngarkohet',
      error: 'Ngarkimi dështoi'
    },
    chatMessages: {
      autoScroll: 'Lëviz poshtë'
    },
    chatPrompt: {
      placeholder: 'Shkruaj mesazhin tënd këtu…',
      queue: 'Mesazhe në radhë',
      sendNow: 'Dërgo tani',
      edit: 'Ndrysho',
      remove: 'Hiq'
    },
    chatPromptSubmit: {
      label: 'Dërgo mesazhin',
      reload: 'Provo përsëri',
      stop: 'Ndalo gjenerimin'
    },
    chatReasoning: {
      thinking: 'Po mendon…',
      thought: 'Mendoi',
      thoughtFor: 'Mendoi për {duration}'
    },
    checkboxGroup: {
      selectAll: 'Zgjidh të gjitha'
    },
    colorMode: {
      dark: 'I errët',
      label: 'Modaliteti i ngjyrave',
      light: 'I ndritshëm',
      switchToDark: 'Kalo në modalitetin e errët',
      switchToLight: 'Kalo në modalitetin e ndritshëm',
      system: 'Sistem'
    },
    colorPicker: {
      alpha: 'Alfa',
      blue: 'Blu',
      brightness: 'Shkëlqimi',
      chroma: 'Kroma',
      chromaLightness: 'Kroma dhe ndriçimi',
      green: 'E gjelbër',
      hue: 'Nuanca',
      lightness: 'Ndriçimi',
      red: 'E kuqe',
      redGreen: 'E kuqe dhe e gjelbër',
      saturation: 'Ngopja',
      saturationBrightness: 'Ngopja dhe shkëlqimi',
      saturationLightness: 'Ngopja dhe ndriçimi'
    },
    command: {
      back: 'Prapa',
      close: 'Mbyll',
      filterPlaceholder: 'Shkruaj një komandë ose kërko…',
      loading: 'Po ngarkohet',
      noData: 'Nuk ka të dhëna',
      noMatch: 'Nuk ka të dhëna që përputhen',
      pending: 'Po ngarkohet',
      results: '{count} rezultate'
    },
    contentSearch: {
      links: 'Lidhje',
      search: 'Rezultatet',
      theme: 'Tema'
    },
    contentSearchButton: {
      label: 'Kërko…'
    },
    pageCard: {
      link: 'Lidhja e kartës'
    },
    pageFeature: {
      link: 'Lidhja e veçorisë'
    },
    pageToc: {
      title: 'Në këtë faqe'
    },
    dashboardSearch: {
      theme: 'Tema'
    },
    dashboardSearchButton: {
      label: 'Kërko…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Palos panelin anësor',
      expand: 'Zgjero panelin anësor'
    },
    dashboardSidebarToggle: {
      close: 'Mbyll panelin anësor',
      open: 'Hap panelin anësor'
    },
    drawer: {
      close: 'Mbyll',
      pending: 'Po ngarkohet',
      resize: 'Ndrysho madhësinë'
    },
    editorDragHandle: {
      label: 'Tërhiqe për ta zhvendosur'
    },
    editorEmojiMenu: {
      label: 'Emoji'
    },
    editorMentionMenu: {
      label: 'Përmendje'
    },
    editorSuggestionMenu: {
      label: 'Sugjerime'
    },
    error: {
      clear: 'Kthehu në kryefaqe'
    },
    fileInput: {
      removeFile: 'Hiq {filename}'
    },
    header: {
      close: 'Mbyll menunë',
      open: 'Hap menunë'
    },
    datePicker: {
      clear: 'Pastro datën',
      trigger: 'Zgjidh datën',
      triggerRange: 'Zgjidh datat'
    },
    combobox: {
      clear: 'Pastro',
      create: 'Krijo "{label}"',
      filterPlaceholder: 'Kërko…',
      loading: 'Po ngarkohet',
      noData: 'Nuk ka të dhëna',
      noMatch: 'Nuk ka të dhëna që përputhen',
      remove: 'Hiq {label}',
      removed: '{label} u hoq',
      results: '{count} rezultate',
      selectAll: 'Zgjidh të gjitha',
      trigger: 'Shfaq opsionet'
    },
    input: {
      clear: 'Pastro'
    },
    numberInput: {
      decrement: 'Zvogëlo',
      increment: 'Rrit',
      roledescription: 'fushë numerike'
    },
    rating: {
      rate: 'Vlerëso me {value} nga {length}',
      rated: 'Vlerësuar me {value} nga {length}'
    },
    resizable: {
      resize: 'Ndrysho madhësinë'
    },
    menu: {
      pending: 'Po ngarkohet'
    },
    navigationMenu: {
      more: 'Më shumë faqe të {label}'
    },
    listbox: {
      noData: 'Nuk ka të dhëna'
    },
    localeSelect: {
      label: 'Gjuha'
    },
    dialog: {
      close: 'Mbyll',
      pending: 'Po ngarkohet'
    },
    pagination: {
      first: 'Faqja e parë',
      label: 'faqosja',
      last: 'Faqja e fundit',
      next: 'Faqja tjetër',
      page: 'Faqja {page}',
      prev: 'Faqja e mëparshme'
    },
    passwordInput: {
      show: 'Shfaq fjalëkalimin'
    },
    pricingTable: {
      caption: 'Krahasimi i planeve të çmimeve',
      included: 'Përfshihet',
      notIncluded: 'Nuk përfshihet'
    },
    prose: {
      card: {
        link: 'Lidhja e kartës'
      },
      codeCollapse: {
        closeText: 'Palos',
        label: '{text} {name}',
        name: 'kodin',
        openText: 'Zgjero'
      },
      collapsible: {
        closeText: 'Fshih',
        label: '{text} {name}',
        name: 'vetitë',
        openText: 'Shfaq'
      },
      field: {
        required: 'i detyrueshëm'
      },
      pre: {
        copy: 'Kopjo kodin në kujtesë'
      },
      prompt: {
        copy: 'Kopjo komandën',
        openIn: 'Hap në {name}'
      }
    },
    sidebar: {
      close: 'Mbyll',
      title: 'Navigimi',
      toggle: 'Ndërro'
    },
    select: {
      clear: 'Pastro',
      filterPlaceholder: 'Kërko…',
      loading: 'Po ngarkohet',
      more: 'edhe {count}',
      noData: 'Nuk ka të dhëna',
      noMatch: 'Nuk ka të dhëna që përputhen',
      results: '{count} rezultate',
      selectAll: 'Zgjidh të gjitha'
    },
    skeleton: {
      label: 'po ngarkohet'
    },
    slider: {
      max: 'Maksimumi',
      min: 'Minimumi',
      thumb: 'Rrëshqitësi',
      value: 'Vlera {index} nga {total}'
    },
    stepper: {
      announcement: 'Hapi {step} nga {total}',
      label: 'përparimi'
    },
    table: {
      noData: 'Nuk ka të dhëna'
    },
    toast: {
      close: 'Mbyll'
    },
    toaster: {
      region: 'Njoftime',
      viewport: 'Njoftime ({hotkey})'
    },
    tree: {
      collapsed: 'I palosur',
      expanded: 'I zgjeruar',
      loadFailed: '{label} nuk u ngarkua dot.',
      loading: 'Po ngarkohet',
      pending: 'Po ngarkohet'
    },
    triggerMenu: {
      loading: 'Po ngarkohet',
      noMatch: 'Nuk ka të dhëna që përputhen',
      pending: 'Po ngarkohet',
      results: '{count} rezultate'
    }
  }
})
