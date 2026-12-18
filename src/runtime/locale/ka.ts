import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'ქართული',
  code: 'ka',
  messages: {
    alert: {
      close: 'დახურვა'
    },
    alertDialog: {
      cancel: 'გაუქმება',
      confirm: 'გაგრძელება',
      pending: 'Იტვირთება'
    },
    authForm: {
      submit: 'გაგრძელება'
    },
    autocomplete: {
      clear: 'გასუფთავება',
      loading: 'Იტვირთება',
      noData: 'მონაცემები არ არის',
      noMatch: 'შესატყვისი მონაცემები არ არის',
      results: '{count} შედეგი',
      trigger: 'ვარიანტების ჩვენება'
    },
    banner: {
      close: 'დახურვა'
    },
    blogPost: {
      link: 'პოსტის ბმული'
    },
    breadcrumb: {
      label: 'ნავიგაციის ბილიკი'
    },
    button: {
      pending: 'Იტვირთება'
    },
    calendar: {
      monthPicker: 'თვის ამრჩევი',
      nextMonth: 'შემდეგი თვე',
      nextYear: 'შემდეგი წელი',
      prevMonth: 'წინა თვე',
      prevYear: 'წინა წელი',
      yearPicker: 'წლის ამრჩევი'
    },
    carousel: {
      dots: 'აირჩიეთ სლაიდი საჩვენებლად',
      next: 'შემდეგი',
      prev: 'წინა',
      roledescription: 'კარუსელი',
      slide: 'სლაიდი',
      slideLabel: '{slide} / {total}'
    },
    changelogVersion: {
      link: 'ვერსიის ბმული'
    },
    chart: {
      label: 'დიაგრამა'
    },
    chatAttachment: {
      uploading: 'იტვირთება',
      error: 'ატვირთვა ვერ მოხერხდა'
    },
    chatMessages: {
      autoScroll: 'ქვემოთ გადახვევა'
    },
    chatPrompt: {
      placeholder: 'დაწერეთ თქვენი შეტყობინება აქ…',
      queue: 'რიგში მყოფი შეტყობინებები',
      sendNow: 'ახლავე გაგზავნა',
      edit: 'რედაქტირება',
      remove: 'წაშლა'
    },
    chatPromptSubmit: {
      label: 'შეტყობინების გაგზავნა',
      reload: 'ხელახლა ცდა',
      stop: 'გენერირების შეჩერება'
    },
    chatReasoning: {
      thinking: 'ფიქრობს…',
      thought: 'იფიქრა',
      thoughtFor: '{duration} ფიქრობდა'
    },
    checkboxGroup: {
      selectAll: 'ყველას მონიშვნა'
    },
    colorMode: {
      dark: 'ბნელი',
      label: 'ფერის რეჟიმი',
      light: 'ნათელი',
      switchToDark: 'ბნელ რეჟიმზე გადასვლა',
      switchToLight: 'ნათელ რეჟიმზე გადასვლა',
      system: 'სისტემური'
    },
    colorPicker: {
      alpha: 'ალფა',
      blue: 'ლურჯი',
      brightness: 'სიკაშკაშე',
      chroma: 'ქრომა',
      chromaLightness: 'ქრომა და სიღია',
      green: 'მწვანე',
      hue: 'ელფერი',
      lightness: 'სიღია',
      red: 'წითელი',
      redGreen: 'წითელი და მწვანე',
      saturation: 'გაჯერება',
      saturationBrightness: 'გაჯერება და სიკაშკაშე',
      saturationLightness: 'გაჯერება და სიღია'
    },
    command: {
      back: 'უკან',
      close: 'დახურვა',
      filterPlaceholder: 'ჩაწერეთ ბრძანება ან მოძებნეთ…',
      loading: 'Იტვირთება',
      noData: 'მონაცემები არ არის',
      noMatch: 'შესატყვისი მონაცემები არ არის',
      pending: 'Იტვირთება',
      results: '{count} შედეგი'
    },
    contentSearch: {
      links: 'ბმულები',
      search: 'შედეგები',
      theme: 'თემა'
    },
    contentSearchButton: {
      label: 'ძიება…'
    },
    pageCard: {
      link: 'ბარათის ბმული'
    },
    pageFeature: {
      link: 'ფუნქციის ბმული'
    },
    pageToc: {
      title: 'ამ გვერდზე'
    },
    dashboardSearch: {
      theme: 'თემა'
    },
    dashboardSearchButton: {
      label: 'ძიება…'
    },
    dashboardSidebarCollapse: {
      collapse: 'გვერდითი ზოლის ჩაკეცვა',
      expand: 'გვერდითი ზოლის გაშლა'
    },
    dashboardSidebarToggle: {
      close: 'გვერდითი ზოლის დახურვა',
      open: 'გვერდითი ზოლის გახსნა'
    },
    drawer: {
      close: 'დახურვა',
      pending: 'Იტვირთება',
      resize: 'ზომის შეცვლა'
    },
    editorDragHandle: {
      label: 'გადაიტანეთ გადასაადგილებლად'
    },
    editorEmojiMenu: {
      label: 'ემოჯები'
    },
    editorMentionMenu: {
      label: 'მოხსენიებები'
    },
    editorSuggestionMenu: {
      label: 'შემოთავაზებები'
    },
    error: {
      // While "home" translates as "სახლი", I chose to use "მთავარი" (meaning "main") as contextually this sounds better.
      // If any Georgian prefers literal translation, please submit patch.
      clear: 'მთავარზე დაბრუნება'
    },
    fileInput: {
      removeFile: '{filename}-ის წაშლა'
    },
    header: {
      close: 'მენიუს დახურვა',
      open: 'მენიუს გახსნა'
    },
    datePicker: {
      clear: 'თარიღის გასუფთავება',
      trigger: 'თარიღის არჩევა',
      triggerRange: 'თარიღების არჩევა'
    },
    combobox: {
      clear: 'გასუფთავება',
      create: 'დაამატე "{label}"',
      filterPlaceholder: 'ძიება…',
      loading: 'Იტვირთება',
      noData: 'მონაცემები არ არის',
      noMatch: 'შესატყვისი მონაცემები არ არის',
      remove: '{label}-ის წაშლა',
      removed: '{label} წაიშალა',
      results: '{count} შედეგი',
      selectAll: 'ყველას მონიშვნა',
      trigger: 'ვარიანტების ჩვენება'
    },
    input: {
      clear: 'გასუფთავება'
    },
    numberInput: {
      decrement: 'დაკლება',
      increment: 'დამატება',
      roledescription: 'რიცხვითი ველი'
    },
    rating: {
      rate: 'შეფასება {value} {length}-დან',
      rated: 'შეფასებულია {value} {length}-დან'
    },
    resizable: {
      resize: 'ზომის შეცვლა'
    },
    menu: {
      pending: 'Იტვირთება'
    },
    navigationMenu: {
      more: '{label} — მეტი გვერდი'
    },
    listbox: {
      noData: 'მონაცემები არ არის'
    },
    localeSelect: {
      label: 'ენა'
    },
    dialog: {
      close: 'დახურვა',
      pending: 'Იტვირთება'
    },
    pagination: {
      first: 'პირველი გვერდი',
      label: 'გვერდების ნავიგაცია',
      last: 'ბოლო გვერდი',
      next: 'შემდეგი გვერდი',
      page: 'გვერდი {page}',
      prev: 'წინა გვერდი'
    },
    passwordInput: {
      show: 'პაროლის ჩვენება'
    },
    pricingTable: {
      caption: 'ფასის გეგმების შედარება',
      included: 'შედის',
      notIncluded: 'არ შედის'
    },
    prose: {
      card: {
        link: 'ბარათის ბმული'
      },
      codeCollapse: {
        closeText: 'ჩაკეცვა',
        label: '{name} {text}',
        name: 'კოდის',
        openText: 'გაშლა'
      },
      collapsible: {
        closeText: 'დამალვა',
        label: '{name} {text}',
        name: 'თვისებების',
        openText: 'ჩვენება'
      },
      field: {
        required: 'სავალდებულო'
      },
      pre: {
        copy: 'კოდის კოპირება ბუფერში'
      },
      prompt: {
        copy: 'მოთხოვნის კოპირება',
        openIn: 'გახსნა {name}-ში'
      }
    },
    sidebar: {
      close: 'დახურვა',
      title: 'ნავიგაცია',
      toggle: 'გადართვა'
    },
    select: {
      clear: 'გასუფთავება',
      filterPlaceholder: 'ძიება…',
      loading: 'Იტვირთება',
      more: 'კიდევ {count}',
      noData: 'მონაცემები არ არის',
      noMatch: 'შესატყვისი მონაცემები არ არის',
      results: '{count} შედეგი',
      selectAll: 'ყველას მონიშვნა'
    },
    skeleton: {
      label: 'იტვირთება'
    },
    slider: {
      max: 'მაქსიმუმი',
      min: 'მინიმუმი',
      thumb: 'სახელური',
      value: 'მნიშვნელობა {index} {total}-დან'
    },
    stepper: {
      announcement: 'ნაბიჯი {step} {total}-დან',
      label: 'პროგრესი'
    },
    table: {
      noData: 'მონაცემები არ არის'
    },
    toast: {
      close: 'დახურვა'
    },
    toaster: {
      region: 'შეტყობინებები',
      viewport: 'შეტყობინებები ({hotkey})'
    },
    tree: {
      collapsed: 'ჩაკეცილი',
      expanded: 'გაშლილი',
      loadFailed: '{label}-ის ჩატვირთვა ვერ მოხერხდა.',
      loading: 'Იტვირთება',
      pending: 'Იტვირთება'
    },
    triggerMenu: {
      loading: 'Იტვირთება',
      noMatch: 'შესატყვისი მონაცემები არ არის',
      pending: 'Იტვირთება',
      results: '{count} შედეგი'
    }
  }
})
