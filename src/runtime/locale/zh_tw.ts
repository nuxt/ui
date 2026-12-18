import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: '繁體中文',
  code: 'zh-TW',
  messages: {
    alert: {
      close: '關閉'
    },
    alertDialog: {
      cancel: '取消',
      confirm: '繼續',
      pending: '載入中'
    },
    authForm: {
      submit: '繼續'
    },
    autocomplete: {
      clear: '清除',
      loading: '載入中',
      noData: '沒有資料',
      noMatch: '沒有相符的資料',
      results: '{count} 個結果',
      trigger: '顯示選項'
    },
    banner: {
      close: '關閉'
    },
    blogPost: {
      link: '文章連結'
    },
    breadcrumb: {
      label: '導覽路徑'
    },
    button: {
      pending: '載入中'
    },
    calendar: {
      monthPicker: '月份選擇器',
      nextMonth: '下個月',
      nextYear: '下一年',
      prevMonth: '上個月',
      prevYear: '上一年',
      yearPicker: '年份選擇器'
    },
    carousel: {
      dots: '選擇要顯示的投影片',
      next: '下一張',
      prev: '上一張',
      roledescription: '輪播',
      slide: '投影片',
      slideLabel: '第 {slide} 張，共 {total} 張'
    },
    changelogVersion: {
      link: '版本連結'
    },
    chart: {
      label: '圖表'
    },
    chatAttachment: {
      uploading: '正在上傳',
      error: '上傳失敗'
    },
    chatMessages: {
      autoScroll: '捲動到底部'
    },
    chatPrompt: {
      placeholder: '在這裡輸入你的訊息…',
      queue: '排隊中的訊息',
      sendNow: '立即傳送',
      edit: '編輯',
      remove: '移除'
    },
    chatPromptSubmit: {
      label: '傳送',
      reload: '重試',
      stop: '停止生成'
    },
    chatReasoning: {
      thinking: '思考中…',
      thought: '已思考',
      thoughtFor: '思考了 {duration}'
    },
    checkboxGroup: {
      selectAll: '全選'
    },
    colorMode: {
      dark: '深色',
      label: '色彩模式',
      light: '淺色',
      switchToDark: '切換到深色模式',
      switchToLight: '切換到淺色模式',
      system: '系統'
    },
    colorPicker: {
      alpha: '透明度',
      blue: '藍',
      brightness: '明度',
      chroma: '色度',
      chromaLightness: '色度和亮度',
      green: '綠',
      hue: '色相',
      lightness: '亮度',
      red: '紅',
      redGreen: '紅和綠',
      saturation: '飽和度',
      saturationBrightness: '飽和度和明度',
      saturationLightness: '飽和度和亮度'
    },
    command: {
      back: '返回',
      close: '關閉',
      filterPlaceholder: '輸入命令或搜尋…',
      loading: '載入中',
      noData: '沒有資料',
      noMatch: '沒有相符的資料',
      pending: '載入中',
      results: '{count} 個結果'
    },
    contentSearch: {
      links: '連結',
      search: '搜尋結果',
      theme: '主題'
    },
    contentSearchButton: {
      label: '搜尋…'
    },
    pageCard: {
      link: '卡片連結'
    },
    pageFeature: {
      link: '功能連結'
    },
    pageToc: {
      title: '本頁內容'
    },
    dashboardSearch: {
      theme: '主題'
    },
    dashboardSearchButton: {
      label: '搜尋…'
    },
    dashboardSidebarCollapse: {
      collapse: '收起側邊欄',
      expand: '展開側邊欄'
    },
    dashboardSidebarToggle: {
      close: '關閉側邊欄',
      open: '開啟側邊欄'
    },
    drawer: {
      close: '關閉',
      pending: '載入中',
      resize: '調整大小'
    },
    editorDragHandle: {
      label: '拖曳以移動'
    },
    editorEmojiMenu: {
      label: '表情符號'
    },
    editorMentionMenu: {
      label: '提及'
    },
    editorSuggestionMenu: {
      label: '建議'
    },
    error: {
      clear: '返回首頁'
    },
    fileInput: {
      removeFile: '移除 {filename}'
    },
    header: {
      close: '關閉選單',
      open: '開啟選單'
    },
    datePicker: {
      clear: 'Clear date',
      trigger: 'Choose date',
      triggerRange: 'Choose dates'
    },
    combobox: {
      clear: '清除',
      create: '建立「{label}」',
      filterPlaceholder: '搜尋…',
      loading: '載入中',
      noData: '沒有資料',
      noMatch: '沒有相符的資料',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} 個結果',
      selectAll: '全選',
      trigger: '顯示選項'
    },
    input: {
      clear: '清除'
    },
    numberInput: {
      decrement: '減少',
      increment: '增加',
      roledescription: '數字輸入欄位'
    },
    rating: {
      rate: '評分 {value} 分，滿分 {length} 分',
      rated: '已評 {value} 分，滿分 {length} 分'
    },
    resizable: {
      resize: '調整大小'
    },
    menu: {
      pending: '載入中'
    },
    navigationMenu: {
      more: '更多{label}頁面'
    },
    listbox: {
      noData: '沒有資料'
    },
    localeSelect: {
      label: '語言'
    },
    dialog: {
      close: '關閉',
      pending: '載入中'
    },
    pagination: {
      first: '第一頁',
      label: '分頁',
      last: '最後一頁',
      next: '下一頁',
      page: '第 {page} 頁',
      prev: '上一頁'
    },
    passwordInput: {
      show: '顯示密碼'
    },
    pricingTable: {
      caption: '價格方案比較',
      included: '包含',
      notIncluded: '不包含'
    },
    prose: {
      card: {
        link: '卡片連結'
      },
      codeCollapse: {
        closeText: '收起',
        label: '{text}{name}',
        name: '程式碼',
        openText: '展開'
      },
      collapsible: {
        closeText: '隱藏',
        label: '{text}{name}',
        name: '屬性',
        openText: '顯示'
      },
      field: {
        required: '必填'
      },
      pre: {
        copy: '複製程式碼到剪貼簿'
      },
      prompt: {
        copy: '複製提示詞',
        openIn: '在 {name} 中開啟'
      }
    },
    sidebar: {
      close: '關閉',
      title: '導覽',
      toggle: '切換'
    },
    select: {
      clear: '清除',
      filterPlaceholder: '搜尋…',
      loading: '載入中',
      more: '{count} more',
      noData: '沒有資料',
      noMatch: '沒有相符的資料',
      results: '{count} 個結果',
      selectAll: '全選'
    },
    skeleton: {
      label: '載入中'
    },
    slider: {
      max: '最大值',
      min: '最小值',
      thumb: '滑桿',
      value: '第 {index} 個值，共 {total} 個'
    },
    stepper: {
      announcement: '第 {step} 步，共 {total} 步',
      label: '進度'
    },
    table: {
      noData: '沒有資料'
    },
    toast: {
      close: '關閉'
    },
    toaster: {
      region: '通知',
      viewport: '通知（{hotkey}）'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: '載入中',
      pending: '載入中'
    },
    triggerMenu: {
      loading: '載入中',
      noMatch: '沒有相符的資料',
      pending: '載入中',
      results: '{count} 個結果'
    }
  }
})
