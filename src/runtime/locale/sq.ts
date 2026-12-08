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
      hidePassword: 'Fshih fjalëkalimin',
      showPassword: 'Shfaq fjalëkalimin',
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
    breadcrumb: {
      label: 'shtegu i navigimit'
    },
    button: {
      pending: 'Po ngarkohet'
    },
    calendar: {
      label: 'Data e ngjarjes',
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
      light: 'I ndritshëm',
      switchToDark: 'Kalo në modalitetin e errët',
      switchToLight: 'Kalo në modalitetin e ndritshëm',
      system: 'Sistem'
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
    pageToc: {
      title: 'Në këtë faqe'
    },
    dropdownMenu: {
      filterPlaceholder: 'Kërko…',
      noMatch: 'Nuk ka të dhëna që përputhen'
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
    dateInput: {
      day: 'ditë',
      dayPeriod: 'AM/PM',
      empty: 'Bosh',
      era: 'epokë',
      hour: 'orë',
      minute: 'minutë',
      month: 'muaj',
      second: 'sekondë',
      timeZoneName: 'zona kohore',
      year: 'vit'
    },
    combobox: {
      clear: 'Pastro',
      create: 'Krijo "{label}"',
      filterPlaceholder: 'Kërko…',
      loading: 'Po ngarkohet',
      noData: 'Nuk ka të dhëna',
      noMatch: 'Nuk ka të dhëna që përputhen',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Vlerëso me {value} nga {length}'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'orë',
      minute: 'minutë',
      second: 'sekondë',
      timeZoneName: 'zona kohore'
    },
    menu: {
      pending: 'Po ngarkohet'
    },
    listbox: {
      noData: 'Nuk ka të dhëna'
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
    otpInput: {
      input: 'kodi PIN, karakteri {index} nga {length}'
    },
    pricingTable: {
      caption: 'Krahasimi i planeve të çmimeve'
    },
    prose: {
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
      toggle: 'Ndërro'
    },
    select: {
      clear: 'Pastro',
      filterPlaceholder: 'Kërko…',
      loading: 'Po ngarkohet',
      more: '{count} more',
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
      label: 'Njoftim',
      viewport: 'Njoftime ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Po ngarkohet',
      pending: 'Po ngarkohet'
    }
  }
})
