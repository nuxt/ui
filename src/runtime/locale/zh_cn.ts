import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: '简体中文',
  code: 'zh-CN',
  messages: {
    alert: {
      close: '关闭'
    },
    alertDialog: {
      cancel: '取消',
      confirm: '继续',
      pending: '加载中'
    },
    authForm: {
      submit: '继续'
    },
    autocomplete: {
      clear: '清除',
      loading: '加载中',
      noData: '没有数据',
      noMatch: '没有匹配的数据',
      results: '{count} 个结果',
      trigger: '显示选项'
    },
    banner: {
      close: '关闭'
    },
    blogPost: {
      link: '文章链接'
    },
    breadcrumb: {
      label: '面包屑导航'
    },
    button: {
      pending: '加载中'
    },
    calendar: {
      monthPicker: '月份选择器',
      nextMonth: '下个月',
      nextYear: '下一年',
      prevMonth: '上个月',
      prevYear: '上一年',
      yearPicker: '年份选择器'
    },
    carousel: {
      dots: '选择要显示的幻灯片',
      next: '下一张',
      prev: '上一张',
      roledescription: '轮播',
      slide: '幻灯片',
      slideLabel: '第 {slide} 张，共 {total} 张'
    },
    changelogVersion: {
      link: '版本链接'
    },
    chart: {
      label: '图表'
    },
    chatAttachment: {
      uploading: '正在上传',
      error: '上传失败'
    },
    chatMessages: {
      autoScroll: '滚动到底部'
    },
    chatPrompt: {
      placeholder: '在这里输入你的消息…',
      queue: '排队中的消息',
      sendNow: '立即发送',
      edit: '编辑',
      remove: '移除'
    },
    chatPromptSubmit: {
      label: '发送',
      reload: '重试',
      stop: '停止生成'
    },
    chatReasoning: {
      thinking: '思考中…',
      thought: '已思考',
      thoughtFor: '思考了 {duration}'
    },
    checkboxGroup: {
      selectAll: '全选'
    },
    colorMode: {
      dark: '深色',
      label: '颜色模式',
      light: '浅色',
      switchToDark: '切换到深色模式',
      switchToLight: '切换到浅色模式',
      system: '系统'
    },
    colorPicker: {
      alpha: '透明度',
      blue: '蓝',
      brightness: '明度',
      chroma: '色度',
      chromaLightness: '色度和亮度',
      green: '绿',
      hue: '色相',
      lightness: '亮度',
      red: '红',
      redGreen: '红和绿',
      saturation: '饱和度',
      saturationBrightness: '饱和度和明度',
      saturationLightness: '饱和度和亮度'
    },
    command: {
      back: '返回',
      close: '关闭',
      filterPlaceholder: '输入命令或搜索…',
      loading: '加载中',
      noData: '没有数据',
      noMatch: '没有匹配的数据',
      pending: '加载中',
      results: '{count} 个结果'
    },
    contentSearch: {
      links: '链接',
      search: '搜索结果',
      theme: '主题'
    },
    contentSearchButton: {
      label: '搜索…'
    },
    pageCard: {
      link: '卡片链接'
    },
    pageFeature: {
      link: '功能链接'
    },
    pageToc: {
      title: '本页内容'
    },
    dashboardSearch: {
      theme: '主题'
    },
    dashboardSearchButton: {
      label: '搜索…'
    },
    dashboardSidebarCollapse: {
      collapse: '收起侧边栏',
      expand: '展开侧边栏'
    },
    dashboardSidebarToggle: {
      close: '关闭侧边栏',
      open: '打开侧边栏'
    },
    drawer: {
      close: '关闭',
      pending: '加载中',
      resize: '调整大小'
    },
    editorDragHandle: {
      label: '拖动以移动'
    },
    editorEmojiMenu: {
      label: '表情符号'
    },
    editorMentionMenu: {
      label: '提及'
    },
    editorSuggestionMenu: {
      label: '建议'
    },
    error: {
      clear: '返回首页'
    },
    fileInput: {
      removeFile: '删除 {filename}'
    },
    header: {
      close: '关闭菜单',
      open: '打开菜单'
    },
    datePicker: {
      clear: 'Clear date',
      trigger: 'Choose date',
      triggerRange: 'Choose dates'
    },
    combobox: {
      clear: '清除',
      create: '创建 "{label}"',
      filterPlaceholder: '搜索…',
      loading: '加载中',
      noData: '没有数据',
      noMatch: '没有匹配的数据',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} 个结果',
      selectAll: '全选',
      trigger: '显示选项'
    },
    input: {
      clear: '清除'
    },
    numberInput: {
      decrement: '减少',
      increment: '增加',
      roledescription: '数字输入框'
    },
    rating: {
      rate: '评分 {value} 分，满分 {length} 分',
      rated: '已评 {value} 分，满分 {length} 分'
    },
    resizable: {
      resize: '调整大小'
    },
    menu: {
      pending: '加载中'
    },
    navigationMenu: {
      more: '更多{label}页面'
    },
    listbox: {
      noData: '没有数据'
    },
    localeSelect: {
      label: '语言'
    },
    dialog: {
      close: '关闭',
      pending: '加载中'
    },
    pagination: {
      first: '第一页',
      label: '分页',
      last: '最后一页',
      next: '下一页',
      page: '第 {page} 页',
      prev: '上一页'
    },
    passwordInput: {
      show: '显示密码'
    },
    pricingTable: {
      caption: '价格方案比较',
      included: '包含',
      notIncluded: '不包含'
    },
    prose: {
      card: {
        link: '卡片链接'
      },
      codeCollapse: {
        closeText: '收起',
        label: '{text}{name}',
        name: '代码',
        openText: '展开'
      },
      collapsible: {
        closeText: '隐藏',
        label: '{text}{name}',
        name: '属性',
        openText: '显示'
      },
      field: {
        required: '必填'
      },
      pre: {
        copy: '复制代码到剪贴板'
      },
      prompt: {
        copy: '复制提示词',
        openIn: '在 {name} 中打开'
      }
    },
    sidebar: {
      close: '关闭',
      title: '导航',
      toggle: '切换'
    },
    select: {
      clear: '清除',
      filterPlaceholder: '搜索…',
      loading: '加载中',
      more: '{count} more',
      noData: '没有数据',
      noMatch: '没有匹配的数据',
      results: '{count} 个结果',
      selectAll: '全选'
    },
    skeleton: {
      label: '加载中'
    },
    slider: {
      max: '最大值',
      min: '最小值',
      thumb: '滑块',
      value: '第 {index} 个值，共 {total} 个'
    },
    stepper: {
      announcement: '第 {step} 步，共 {total} 步',
      label: '进度'
    },
    table: {
      noData: '没有数据'
    },
    toast: {
      close: '关闭'
    },
    toaster: {
      region: '通知',
      viewport: '通知（{hotkey}）'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: '加载中',
      pending: '加载中'
    },
    triggerMenu: {
      loading: '加载中',
      noMatch: '没有匹配的数据',
      pending: '加载中',
      results: '{count} 个结果'
    }
  }
})
