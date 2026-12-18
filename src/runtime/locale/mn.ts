import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Монгол',
  code: 'mn',
  messages: {
    alert: {
      close: 'Хаах'
    },
    alertDialog: {
      cancel: 'Цуцлах',
      confirm: 'Үргэлжлүүлэх',
      pending: 'Ачаалж байна'
    },
    authForm: {
      submit: 'Үргэлжлүүлэх'
    },
    autocomplete: {
      clear: 'Цэвэрлэх',
      loading: 'Ачаалж байна',
      noData: 'Мэдээлэл байхгүй',
      noMatch: 'Тохирох мэдээлэл олдсонгүй',
      results: '{count} үр дүн',
      trigger: 'Сонголтуудыг харуулах'
    },
    banner: {
      close: 'Хаах'
    },
    blogPost: {
      link: 'Нийтлэлийн холбоос'
    },
    breadcrumb: {
      label: 'навигацийн зам'
    },
    button: {
      pending: 'Ачаалж байна'
    },
    calendar: {
      monthPicker: 'Сар сонгогч',
      nextMonth: 'Дараа сар',
      nextYear: 'Дараа жил',
      prevMonth: 'Өмнөх сар',
      prevYear: 'Өмнөх жил',
      yearPicker: 'Он сонгогч'
    },
    carousel: {
      dots: 'Харуулах слайдыг сонгоно уу',
      next: 'Дараах',
      prev: 'Өмнөх',
      roledescription: 'карусель',
      slide: 'слайд',
      slideLabel: '{slide} / {total}'
    },
    changelogVersion: {
      link: 'Хувилбарын холбоос'
    },
    chart: {
      label: 'Диаграм'
    },
    chatAttachment: {
      uploading: 'Байршуулж байна',
      error: 'Байршуулж чадсангүй'
    },
    chatMessages: {
      autoScroll: 'Доош гүйлгэх'
    },
    chatPrompt: {
      placeholder: 'Энд мессежээ бичнэ үү…',
      queue: 'Дараалалд буй мессежүүд',
      sendNow: 'Одоо илгээх',
      edit: 'Засах',
      remove: 'Устгах'
    },
    chatPromptSubmit: {
      label: 'Мессеж илгээх',
      reload: 'Дахин оролдох',
      stop: 'Үүсгэхийг зогсоох'
    },
    chatReasoning: {
      thinking: 'Бодож байна…',
      thought: 'Бодсон',
      thoughtFor: '{duration} бодсон'
    },
    checkboxGroup: {
      selectAll: 'Бүгдийг сонгох'
    },
    colorMode: {
      dark: 'Хар',
      label: 'Өнгөний горим',
      light: 'Цагаан',
      switchToDark: 'Хар горимд шилжих',
      switchToLight: 'Цагаан горимд шилжих',
      system: 'Систем'
    },
    colorPicker: {
      alpha: 'Альфа',
      blue: 'Цэнхэр',
      brightness: 'Тод байдал',
      chroma: 'Хрома',
      chromaLightness: 'Хрома ба цайвар',
      green: 'Ногоон',
      hue: 'Өнгө аяс',
      lightness: 'Цайвар',
      red: 'Улаан',
      redGreen: 'Улаан ба ногоон',
      saturation: 'Ханалт',
      saturationBrightness: 'Ханалт ба тод байдал',
      saturationLightness: 'Ханалт ба цайвар'
    },
    command: {
      back: 'Буцах',
      close: 'Хаах',
      filterPlaceholder: 'Команд бичих эсвэл хайлт хийх…',
      loading: 'Ачаалж байна',
      noData: 'Мэдээлэл байхгүй',
      noMatch: 'Тохирох мэдээлэл олдсонгүй',
      pending: 'Ачаалж байна',
      results: '{count} үр дүн'
    },
    contentSearch: {
      links: 'Холбоосууд',
      search: 'Үр дүн',
      theme: 'Загвар'
    },
    contentSearchButton: {
      label: 'Хайх…'
    },
    pageCard: {
      link: 'Картын холбоос'
    },
    pageFeature: {
      link: 'Онцлогийн холбоос'
    },
    pageToc: {
      title: 'Энэ хуудсанд'
    },
    dashboardSearch: {
      theme: 'Загвар'
    },
    dashboardSearchButton: {
      label: 'Хайх…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Хажуугийн самбарыг хураах',
      expand: 'Хажуугийн самбарыг дэлгэх'
    },
    dashboardSidebarToggle: {
      close: 'Хажуугийн самбарыг хаах',
      open: 'Хажуугийн самбарыг нээх'
    },
    drawer: {
      close: 'Хаах',
      pending: 'Ачаалж байна',
      resize: 'Хэмжээ өөрчлөх'
    },
    editorDragHandle: {
      label: 'Зөөхийн тулд чирнэ үү'
    },
    editorEmojiMenu: {
      label: 'Эможи'
    },
    editorMentionMenu: {
      label: 'Дурдалтууд'
    },
    editorSuggestionMenu: {
      label: 'Санал болголт'
    },
    error: {
      clear: 'Нүүр хуудас руу буцах'
    },
    fileInput: {
      removeFile: '{filename} устгах'
    },
    header: {
      close: 'Цэсийг хаах',
      open: 'Цэсийг нээх'
    },
    datePicker: {
      clear: 'Огноо цэвэрлэх',
      trigger: 'Огноо сонгох',
      triggerRange: 'Огноонууд сонгох'
    },
    combobox: {
      clear: 'Цэвэрлэх',
      create: '"{label}" үүсгэх',
      filterPlaceholder: 'Хайх…',
      loading: 'Ачаалж байна',
      noData: 'Мэдээлэл байхгүй',
      noMatch: 'Тохирох мэдээлэл олдсонгүй',
      remove: '{label} устгах',
      removed: '{label} устгагдлаа',
      results: '{count} үр дүн',
      selectAll: 'Бүгдийг сонгох',
      trigger: 'Сонголтуудыг харуулах'
    },
    input: {
      clear: 'Цэвэрлэх'
    },
    numberInput: {
      decrement: 'Хасах',
      increment: 'Нэмэх',
      roledescription: 'тоон талбар'
    },
    rating: {
      rate: '{value}/{length} гэж үнэлэх',
      rated: '{value}/{length} гэж үнэлэгдсэн'
    },
    resizable: {
      resize: 'Хэмжээ өөрчлөх'
    },
    menu: {
      pending: 'Ачаалж байна'
    },
    navigationMenu: {
      more: '{label}: бусад хуудас'
    },
    listbox: {
      noData: 'Мэдээлэл байхгүй'
    },
    localeSelect: {
      label: 'Хэл'
    },
    dialog: {
      close: 'Хаах',
      pending: 'Ачаалж байна'
    },
    pagination: {
      first: 'Эхний хуудас',
      label: 'хуудаслалт',
      last: 'Сүүлийн хуудас',
      next: 'Дараах хуудас',
      page: 'Хуудас {page}',
      prev: 'Өмнөх хуудас'
    },
    passwordInput: {
      show: 'Нууц үгийг харуулах'
    },
    pricingTable: {
      caption: 'Үнийн төлөвлөгөөний харьцуулалт',
      included: 'Багтсан',
      notIncluded: 'Багтаагүй'
    },
    prose: {
      card: {
        link: 'Картын холбоос'
      },
      codeCollapse: {
        closeText: 'хураах',
        label: '{name} {text}',
        name: 'Кодыг',
        openText: 'дэлгэх'
      },
      collapsible: {
        closeText: 'нуух',
        label: '{name} {text}',
        name: 'Шинж чанаруудыг',
        openText: 'харуулах'
      },
      field: {
        required: 'заавал'
      },
      pre: {
        copy: 'Кодыг санах ойд хуулах'
      },
      prompt: {
        copy: 'Хүсэлтийг хуулах',
        openIn: '{name} дотор нээх'
      }
    },
    sidebar: {
      close: 'Хаах',
      title: 'Навигаци',
      toggle: 'Сэлгэх'
    },
    select: {
      clear: 'Цэвэрлэх',
      filterPlaceholder: 'Хайх…',
      loading: 'Ачаалж байна',
      more: 'бусад {count}',
      noData: 'Мэдээлэл байхгүй',
      noMatch: 'Тохирох мэдээлэл олдсонгүй',
      results: '{count} үр дүн',
      selectAll: 'Бүгдийг сонгох'
    },
    skeleton: {
      label: 'ачаалж байна'
    },
    slider: {
      max: 'Хамгийн их',
      min: 'Хамгийн бага',
      thumb: 'Гулсуур',
      value: '{total} утгын {index}-р утга'
    },
    stepper: {
      announcement: '{total} алхмын {step}-р алхам',
      label: 'явц'
    },
    table: {
      noData: 'Мэдээлэл байхгүй'
    },
    toast: {
      close: 'Хаах'
    },
    toaster: {
      region: 'Мэдэгдлүүд',
      viewport: 'Мэдэгдлүүд ({hotkey})'
    },
    tree: {
      collapsed: 'Хураагдсан',
      expanded: 'Дэлгэгдсэн',
      loadFailed: '{label}-г ачаалж чадсангүй.',
      loading: 'Ачаалж байна',
      pending: 'Ачаалж байна'
    },
    triggerMenu: {
      loading: 'Ачаалж байна',
      noMatch: 'Тохирох мэдээлэл олдсонгүй',
      pending: 'Ачаалж байна',
      results: '{count} үр дүн'
    }
  }
})
