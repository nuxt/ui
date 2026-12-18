import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Հայերեն',
  code: 'hy',
  messages: {
    alert: {
      close: 'Փակել'
    },
    alertDialog: {
      cancel: 'Չեղարկել',
      confirm: 'Շարունակել',
      pending: 'Բեռնում'
    },
    authForm: {
      submit: 'Շարունակել'
    },
    autocomplete: {
      clear: 'Մաքրել',
      loading: 'Բեռնում',
      noData: 'Տվյալներ չկան',
      noMatch: 'Համընկնումներ չեն գտնվել',
      results: '{count} արդյունք',
      trigger: 'Ցույց տալ տարբերակները'
    },
    banner: {
      close: 'Փակել'
    },
    blogPost: {
      link: 'Գրառման հղում'
    },
    breadcrumb: {
      label: 'նավիգացիոն ուղի'
    },
    button: {
      pending: 'Բեռնում'
    },
    calendar: {
      monthPicker: 'Ամսի ընտրիչ',
      nextMonth: 'Հաջորդ ամիս',
      nextYear: 'Հաջորդ տարի',
      prevMonth: 'Նախորդ ամիս',
      prevYear: 'Նախորդ տարի',
      yearPicker: 'Տարվա ընտրիչ'
    },
    carousel: {
      dots: 'Ընտրեք ցուցադրելու սլայդը',
      next: 'Առաջ',
      prev: 'Հետ',
      roledescription: 'կարուսել',
      slide: 'սլայդ',
      slideLabel: '{slide} / {total}'
    },
    changelogVersion: {
      link: 'Տարբերակի հղում'
    },
    chart: {
      label: 'Գծապատկեր'
    },
    chatAttachment: {
      uploading: 'Վերբեռնվում է',
      error: 'Վերբեռնումը ձախողվեց'
    },
    chatMessages: {
      autoScroll: 'Ոլորել ներքև'
    },
    chatPrompt: {
      placeholder: 'Մուտքագրեք ձեր հաղորդագրությունը…',
      queue: 'Հերթում գտնվող հաղորդագրություններ',
      sendNow: 'Ուղարկել հիմա',
      edit: 'Խմբագրել',
      remove: 'Հեռացնել'
    },
    chatPromptSubmit: {
      label: 'Ուղարկել',
      reload: 'Կրկին փորձել',
      stop: 'Դադարեցնել ստեղծումը'
    },
    chatReasoning: {
      thinking: 'Մտածում է…',
      thought: 'Մտածեց',
      thoughtFor: 'Մտածեց {duration}'
    },
    checkboxGroup: {
      selectAll: 'Ընտրել բոլորը'
    },
    colorMode: {
      dark: 'Մուգ',
      label: 'Գունային ռեժիմ',
      light: 'Լուսավոր',
      switchToDark: 'Անցնել մուգ ռեժիմի',
      switchToLight: 'Անցնել լուսավոր ռեժիմի',
      system: 'Համակարգային'
    },
    colorPicker: {
      alpha: 'Ալֆա',
      blue: 'Կապույտ',
      brightness: 'Պայծառություն',
      chroma: 'Քրոմա',
      chromaLightness: 'Քրոմա և լուսավորություն',
      green: 'Կանաչ',
      hue: 'Երանգ',
      lightness: 'Լուսավորություն',
      red: 'Կարմիր',
      redGreen: 'Կարմիր և կանաչ',
      saturation: 'Հագեցվածություն',
      saturationBrightness: 'Հագեցվածություն և պայծառություն',
      saturationLightness: 'Հագեցվածություն և լուսավորություն'
    },
    command: {
      back: 'Հետ',
      close: 'Փակել',
      filterPlaceholder: 'Մուտքագրեք հրաման կամ որոնեք…',
      loading: 'Բեռնում',
      noData: 'Տվյալներ չկան',
      noMatch: 'Համընկնումներ չեն գտնվել',
      pending: 'Բեռնում',
      results: '{count} արդյունք'
    },
    contentSearch: {
      links: 'Հղումներ',
      search: 'Արդյունքներ',
      theme: 'Թեմա'
    },
    contentSearchButton: {
      label: 'Որոնել…'
    },
    pageCard: {
      link: 'Քարտի հղում'
    },
    pageFeature: {
      link: 'Գործառույթի հղում'
    },
    pageToc: {
      title: 'Այս էջում'
    },
    dashboardSearch: {
      theme: 'Թեմա'
    },
    dashboardSearchButton: {
      label: 'Որոնել…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Ծալել կողային վահանակը',
      expand: 'Ընդլայնել կողային վահանակը'
    },
    dashboardSidebarToggle: {
      close: 'Փակել կողային վահանակը',
      open: 'Բացել կողային վահանակը'
    },
    drawer: {
      close: 'Փակել',
      pending: 'Բեռնում',
      resize: 'Փոխել չափը'
    },
    editorDragHandle: {
      label: 'Քաշեք՝ տեղափոխելու համար'
    },
    editorEmojiMenu: {
      label: 'Էմոջիներ'
    },
    editorMentionMenu: {
      label: 'Հիշատակումներ'
    },
    editorSuggestionMenu: {
      label: 'Առաջարկներ'
    },
    error: {
      clear: 'Վերադառնալ գլխավոր էջ'
    },
    fileInput: {
      removeFile: 'Ջնջել {filename}'
    },
    header: {
      close: 'Փակել ընտրացանկը',
      open: 'Բացել ընտրացանկը'
    },
    datePicker: {
      clear: 'Մաքրել ամսաթիվը',
      trigger: 'Ընտրել ամսաթիվ',
      triggerRange: 'Ընտրել ամսաթվեր'
    },
    combobox: {
      clear: 'Մաքրել',
      create: 'Ստեղծել "{label}"',
      filterPlaceholder: 'Որոնում…',
      loading: 'Բեռնում',
      noData: 'Տվյալներ չկան',
      noMatch: 'Համընկնումներ չեն գտնվել',
      remove: 'Հեռացնել {label}',
      removed: 'Հեռացված է՝ {label}',
      results: '{count} արդյունք',
      selectAll: 'Ընտրել բոլորը',
      trigger: 'Ցույց տալ տարբերակները'
    },
    input: {
      clear: 'Մաքրել'
    },
    numberInput: {
      decrement: 'Պակասեցնել',
      increment: 'Ավելացնել',
      roledescription: 'թվային դաշտ'
    },
    rating: {
      rate: 'Գնահատել {value}՝ {length}-ից',
      rated: 'Գնահատված է {value}՝ {length}-ից'
    },
    resizable: {
      resize: 'Փոխել չափը'
    },
    menu: {
      pending: 'Բեռնում'
    },
    navigationMenu: {
      more: '{label}՝ ավելի շատ էջեր'
    },
    listbox: {
      noData: 'Տվյալներ չկան'
    },
    localeSelect: {
      label: 'Լեզու'
    },
    dialog: {
      close: 'Փակել',
      pending: 'Բեռնում'
    },
    pagination: {
      first: 'Առաջին էջ',
      label: 'էջավորում',
      last: 'Վերջին էջ',
      next: 'Հաջորդ էջ',
      page: 'Էջ {page}',
      prev: 'Նախորդ էջ'
    },
    passwordInput: {
      show: 'Ցույց տալ գաղտնաբառը'
    },
    pricingTable: {
      caption: 'Սակագնային պլանների համեմատություն',
      included: 'Ներառված է',
      notIncluded: 'Ներառված չէ'
    },
    prose: {
      card: {
        link: 'Քարտի հղում'
      },
      codeCollapse: {
        closeText: 'Ծալել',
        label: '{text} {name}',
        name: 'կոդը',
        openText: 'Ընդլայնել'
      },
      collapsible: {
        closeText: 'Թաքցնել',
        label: '{text} {name}',
        name: 'հատկությունները',
        openText: 'Ցույց տալ'
      },
      field: {
        required: 'պարտադիր'
      },
      pre: {
        copy: 'Պատճենել կոդը սեղմատախտակին'
      },
      prompt: {
        copy: 'Պատճենել հարցումը',
        openIn: 'Բացել {name}-ում'
      }
    },
    sidebar: {
      close: 'Փակել',
      title: 'Նավիգացիա',
      toggle: 'Փոխարկել'
    },
    select: {
      clear: 'Մաքրել',
      filterPlaceholder: 'Որոնում…',
      loading: 'Բեռնում',
      more: 'ևս {count}',
      noData: 'Տվյալներ չկան',
      noMatch: 'Համընկնումներ չեն գտնվել',
      results: '{count} արդյունք',
      selectAll: 'Ընտրել բոլորը'
    },
    skeleton: {
      label: 'բեռնում'
    },
    slider: {
      max: 'Առավելագույն',
      min: 'Նվազագույն',
      thumb: 'Սահիչ',
      value: 'Արժեք {index}՝ {total}-ից'
    },
    stepper: {
      announcement: 'Քայլ {step}՝ {total}-ից',
      label: 'առաջընթաց'
    },
    table: {
      noData: 'Տվյալներ չկան'
    },
    toast: {
      close: 'Փակել'
    },
    toaster: {
      region: 'Ծանուցումներ',
      viewport: 'Ծանուցումներ ({hotkey})'
    },
    tree: {
      collapsed: 'Ծալված',
      expanded: 'Ընդլայնված',
      loadFailed: 'Չհաջողվեց բեռնել՝ {label}։',
      loading: 'Բեռնում',
      pending: 'Բեռնում'
    },
    triggerMenu: {
      loading: 'Բեռնում',
      noMatch: 'Համընկնումներ չեն գտնվել',
      pending: 'Բեռնում',
      results: '{count} արդյունք'
    }
  }
})
