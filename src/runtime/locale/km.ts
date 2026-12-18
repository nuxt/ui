import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'ភាសាខ្មែរ',
  code: 'km',
  messages: {
    alert: {
      close: 'បិទ'
    },
    alertDialog: {
      cancel: 'បោះបង់',
      confirm: 'បន្ត',
      pending: 'កំពុងផ្ទុក'
    },
    authForm: {
      submit: 'បន្ត'
    },
    autocomplete: {
      clear: 'សម្អាត',
      loading: 'កំពុងផ្ទុក',
      noData: 'មិនមានទិន្នន័យ',
      noMatch: 'មិនមានទិន្នន័យដែលត្រូវគ្នាទេ',
      results: 'លទ្ធផល {count}',
      trigger: 'បង្ហាញជម្រើស'
    },
    banner: {
      close: 'បិទ'
    },
    blogPost: {
      link: 'តំណប្រកាស'
    },
    breadcrumb: {
      label: 'ផ្លូវរុករក'
    },
    button: {
      pending: 'កំពុងផ្ទុក'
    },
    calendar: {
      monthPicker: 'ឧបករណ៍ជ្រើសរើសខែ',
      nextMonth: 'ខែបន្ទាប់',
      nextYear: 'ឆ្នាំបន្ទាប់',
      prevMonth: 'ខែមុន',
      prevYear: 'ឆ្នាំមុន',
      yearPicker: 'ឧបករណ៍ជ្រើសរើសឆ្នាំ'
    },
    carousel: {
      dots: 'ជ្រើសរើស​ស្លាយ​ដើម្បី​បង្ហាញ',
      next: 'បន្ទាប់',
      prev: 'មុន',
      roledescription: 'ការ៉ូសែល',
      slide: 'ស្លាយ',
      slideLabel: '{slide} នៃ {total}'
    },
    changelogVersion: {
      link: 'តំណកំណែ'
    },
    chart: {
      label: 'គំនូសតាង'
    },
    chatAttachment: {
      uploading: 'កំពុងផ្ទុកឡើង',
      error: 'ការផ្ទុកឡើងបានបរាជ័យ'
    },
    chatMessages: {
      autoScroll: 'រំកិលចុះក្រោម'
    },
    chatPrompt: {
      placeholder: 'វាយសាររបស់អ្នកនៅទីនេះ…',
      queue: 'សារក្នុងជួរ',
      sendNow: 'ផ្ញើឥឡូវនេះ',
      edit: 'កែសម្រួល',
      remove: 'ដកចេញ'
    },
    chatPromptSubmit: {
      label: 'ផ្ញើ',
      reload: 'ព្យាយាមម្តងទៀត',
      stop: 'បញ្ឈប់ការបង្កើត'
    },
    chatReasoning: {
      thinking: 'កំពុងគិត…',
      thought: 'គិតរួចហើយ',
      thoughtFor: 'គិតរយៈពេល {duration}'
    },
    checkboxGroup: {
      selectAll: 'ជ្រើសរើសទាំងអស់'
    },
    colorMode: {
      dark: 'ងងឹត',
      label: 'របៀបពណ៌',
      light: 'ភ្លឺ',
      switchToDark: 'ប្តូរទៅរបៀបងងឹត',
      switchToLight: 'ប្តូរទៅរបៀបភ្លឺ',
      system: 'ប្រព័ន្ធ'
    },
    colorPicker: {
      alpha: 'អាល់ហ្វា',
      blue: 'ខៀវ',
      brightness: 'ភាពភ្លឺ',
      chroma: 'ក្រូម៉ា',
      chromaLightness: 'ក្រូម៉ា និងពន្លឺ',
      green: 'បៃតង',
      hue: 'ពណ៌',
      lightness: 'ពន្លឺ',
      red: 'ក្រហម',
      redGreen: 'ក្រហម និងបៃតង',
      saturation: 'កម្រិតពណ៌',
      saturationBrightness: 'កម្រិតពណ៌ និងភាពភ្លឺ',
      saturationLightness: 'កម្រិតពណ៌ និងពន្លឺ'
    },
    command: {
      back: 'ត្រឡប់',
      close: 'បិទ',
      filterPlaceholder: 'វាយពាក្យបញ្ជា ឬស្វែងរក…',
      loading: 'កំពុងផ្ទុក',
      noData: 'មិនមានទិន្នន័យ',
      noMatch: 'មិនមានទិន្នន័យដែលត្រូវគ្នាទេ',
      pending: 'កំពុងផ្ទុក',
      results: 'លទ្ធផល {count}'
    },
    contentSearch: {
      links: 'តំណភ្ជាប់',
      search: 'លទ្ធផល',
      theme: 'រូបរាង'
    },
    contentSearchButton: {
      label: 'ស្វែងរក…'
    },
    pageCard: {
      link: 'តំណកាត'
    },
    pageFeature: {
      link: 'តំណមុខងារ'
    },
    pageToc: {
      title: 'នៅលើទំព័រនេះ'
    },
    dashboardSearch: {
      theme: 'រូបរាង'
    },
    dashboardSearchButton: {
      label: 'ស្វែងរក…'
    },
    dashboardSidebarCollapse: {
      collapse: 'បង្រួមបារចំហៀង',
      expand: 'ពង្រីកបារចំហៀង'
    },
    dashboardSidebarToggle: {
      close: 'បិទបារចំហៀង',
      open: 'បើកបារចំហៀង'
    },
    drawer: {
      close: 'បិទ',
      pending: 'កំពុងផ្ទុក',
      resize: 'ប្តូរទំហំ'
    },
    editorDragHandle: {
      label: 'អូសដើម្បីផ្លាស់ទី'
    },
    editorEmojiMenu: {
      label: 'អេម៉ូជិ'
    },
    editorMentionMenu: {
      label: 'ការលើកឡើង'
    },
    editorSuggestionMenu: {
      label: 'ការណែនាំ'
    },
    error: {
      clear: 'ត្រឡប់ទៅទំព័រដើម'
    },
    fileInput: {
      removeFile: 'លុប {filename}'
    },
    header: {
      close: 'បិទម៉ឺនុយ',
      open: 'បើកម៉ឺនុយ'
    },
    datePicker: {
      clear: 'សម្អាតកាលបរិច្ឆេទ',
      trigger: 'ជ្រើសរើសកាលបរិច្ឆេទ',
      triggerRange: 'ជ្រើសរើសចន្លោះកាលបរិច្ឆេទ'
    },
    combobox: {
      clear: 'សម្អាត',
      create: 'បង្កើត "{label}"',
      filterPlaceholder: 'ស្វែងរក…',
      loading: 'កំពុងផ្ទុក',
      noData: 'មិនមានទិន្នន័យ',
      noMatch: 'មិនមានទិន្នន័យដែលត្រូវគ្នាទេ',
      remove: 'ដកចេញ {label}',
      removed: 'បានដកចេញ {label}',
      results: 'លទ្ធផល {count}',
      selectAll: 'ជ្រើសរើសទាំងអស់',
      trigger: 'បង្ហាញជម្រើស'
    },
    input: {
      clear: 'សម្អាត'
    },
    numberInput: {
      decrement: 'បន្ថយ',
      increment: 'បង្កើន',
      roledescription: 'វាលលេខ'
    },
    rating: {
      rate: 'វាយតម្លៃ {value} ក្នុងចំណោម {length}',
      rated: 'បានវាយតម្លៃ {value} ក្នុងចំណោម {length}'
    },
    resizable: {
      resize: 'ប្តូរទំហំ'
    },
    menu: {
      pending: 'កំពុងផ្ទុក'
    },
    navigationMenu: {
      more: 'ទំព័រ {label} ច្រើនទៀត'
    },
    listbox: {
      noData: 'មិនមានទិន្នន័យ'
    },
    localeSelect: {
      label: 'ភាសា'
    },
    dialog: {
      close: 'បិទ',
      pending: 'កំពុងផ្ទុក'
    },
    pagination: {
      first: 'ទំព័រដំបូង',
      label: 'ការបែងចែកទំព័រ',
      last: 'ទំព័រចុងក្រោយ',
      next: 'ទំព័របន្ទាប់',
      page: 'ទំព័រ {page}',
      prev: 'ទំព័រមុន'
    },
    passwordInput: {
      show: 'បង្ហាញពាក្យសម្ងាត់'
    },
    pricingTable: {
      caption: 'ការប្រៀបធៀបគម្រោងតម្លៃ',
      included: 'រួមបញ្ចូល',
      notIncluded: 'មិនរួមបញ្ចូល'
    },
    prose: {
      card: {
        link: 'តំណកាត'
      },
      codeCollapse: {
        closeText: 'បង្រួម',
        label: '{text} {name}',
        name: 'កូដ',
        openText: 'ពង្រីក'
      },
      collapsible: {
        closeText: 'លាក់',
        label: '{text} {name}',
        name: 'លក្ខណៈសម្បត្តិ',
        openText: 'បង្ហាញ'
      },
      field: {
        required: 'ចាំបាច់'
      },
      pre: {
        copy: 'ចម្លងកូដទៅក្ដារតម្បៀតខ្ទាស់'
      },
      prompt: {
        copy: 'ចម្លងការបញ្ជា',
        openIn: 'បើកក្នុង {name}'
      }
    },
    sidebar: {
      close: 'បិទ',
      title: 'ការរុករក',
      toggle: 'បិទ/បើក'
    },
    select: {
      clear: 'សម្អាត',
      filterPlaceholder: 'ស្វែងរក…',
      loading: 'កំពុងផ្ទុក',
      more: '{count} ទៀត',
      noData: 'មិនមានទិន្នន័យ',
      noMatch: 'មិនមានទិន្នន័យដែលត្រូវគ្នាទេ',
      results: 'លទ្ធផល {count}',
      selectAll: 'ជ្រើសរើសទាំងអស់'
    },
    skeleton: {
      label: 'កំពុងផ្ទុក'
    },
    slider: {
      max: 'អតិបរមា',
      min: 'អប្បបរមា',
      thumb: 'ចំណុចរំកិល',
      value: 'តម្លៃទី {index} នៃ {total}'
    },
    stepper: {
      announcement: 'ជំហានទី {step} នៃ {total}',
      label: 'វឌ្ឍនភាព'
    },
    table: {
      noData: 'មិនមានទិន្នន័យ'
    },
    toast: {
      close: 'បិទ'
    },
    toaster: {
      region: 'ការជូនដំណឹង',
      viewport: 'ការជូនដំណឹង ({hotkey})'
    },
    tree: {
      collapsed: 'បានបង្រួម',
      expanded: 'បានពង្រីក',
      loadFailed: 'មិនអាចផ្ទុក {label} បានទេ។',
      loading: 'កំពុងផ្ទុក',
      pending: 'កំពុងផ្ទុក'
    },
    triggerMenu: {
      loading: 'កំពុងផ្ទុក',
      noMatch: 'មិនមានទិន្នន័យដែលត្រូវគ្នាទេ',
      pending: 'កំពុងផ្ទុក',
      results: 'លទ្ធផល {count}'
    }
  }
})
