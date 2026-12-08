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
      hidePassword: 'Թաքցնել գաղտնաբառը',
      showPassword: 'Ցույց տալ գաղտնաբառը',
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
    breadcrumb: {
      label: 'նավիգացիոն ուղի'
    },
    button: {
      pending: 'Բեռնում'
    },
    calendar: {
      label: 'Իրադարձության ամսաթիվ',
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
      light: 'Լուսավոր',
      switchToDark: 'Անցնել մուգ ռեժիմի',
      switchToLight: 'Անցնել լուսավոր ռեժիմի',
      system: 'Համակարգային'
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
    pageToc: {
      title: 'Այս էջում'
    },
    dropdownMenu: {
      filterPlaceholder: 'Որոնում…',
      noMatch: 'Համընկնումներ չեն գտնվել'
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
    dateInput: {
      day: 'օր',
      dayPeriod: 'AM/PM',
      empty: 'Դատարկ',
      era: 'դարաշրջան',
      hour: 'ժամ',
      minute: 'րոպե',
      month: 'ամիս',
      second: 'վայրկյան',
      timeZoneName: 'ժամային գոտի',
      year: 'տարի'
    },
    combobox: {
      clear: 'Մաքրել',
      create: 'Ստեղծել "{label}"',
      filterPlaceholder: 'Որոնում…',
      loading: 'Բեռնում',
      noData: 'Տվյալներ չկան',
      noMatch: 'Համընկնումներ չեն գտնվել',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'Գնահատել {value}՝ {length}-ից'
    },
    timeInput: {
      dayPeriod: 'AM/PM',
      hour: 'ժամ',
      minute: 'րոպե',
      second: 'վայրկյան',
      timeZoneName: 'ժամային գոտի'
    },
    menu: {
      pending: 'Բեռնում'
    },
    listbox: {
      noData: 'Տվյալներ չկան'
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
    otpInput: {
      input: 'PIN կոդ, նիշ {index}՝ {length}-ից'
    },
    pricingTable: {
      caption: 'Սակագնային պլանների համեմատություն'
    },
    prose: {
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
      toggle: 'Փոխարկել'
    },
    select: {
      clear: 'Մաքրել',
      filterPlaceholder: 'Որոնում…',
      loading: 'Բեռնում',
      more: '{count} more',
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
      label: 'Ծանուցում',
      viewport: 'Ծանուցումներ ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Բեռնում',
      pending: 'Բեռնում'
    }
  }
})
