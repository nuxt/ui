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
      hidePassword: '隐藏密码',
      showPassword: '显示密码',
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
    breadcrumb: {
      label: '面包屑导航'
    },
    button: {
      pending: '加载中'
    },
    calendar: {
      label: '事件日期',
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
      light: '浅色',
      switchToDark: '切换到深色模式',
      switchToLight: '切换到浅色模式',
      system: '系统'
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
    pageToc: {
      title: '本页内容'
    },
    dropdownMenu: {
      filterPlaceholder: '搜索…',
      noMatch: '没有匹配的数据'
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
    dateInput: {
      day: '日',
      dayPeriod: '上午/下午',
      empty: '空',
      era: '纪元',
      hour: '小时',
      minute: '分钟',
      month: '月',
      second: '秒',
      timeZoneName: '时区',
      year: '年'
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
      rate: '评分 {value} 分，满分 {length} 分'
    },
    timeInput: {
      dayPeriod: '上午/下午',
      hour: '小时',
      minute: '分钟',
      second: '秒',
      timeZoneName: '时区'
    },
    menu: {
      pending: '加载中'
    },
    listbox: {
      noData: '没有数据'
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
    otpInput: {
      input: 'PIN 码，第 {index} 位，共 {length} 位'
    },
    pricingTable: {
      caption: '价格方案比较'
    },
    prose: {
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
      label: '通知',
      viewport: '通知（{hotkey}）'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: '加载中',
      pending: '加载中'
    }
  }
})
