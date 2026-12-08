import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: '日本語',
  code: 'ja',
  messages: {
    alert: {
      close: '閉じる'
    },
    alertDialog: {
      cancel: 'キャンセル',
      confirm: '続ける',
      pending: '読み込み中'
    },
    authForm: {
      hidePassword: 'パスワードを隠す',
      showPassword: 'パスワードを表示',
      submit: '続ける'
    },
    autocomplete: {
      clear: 'クリア',
      loading: '読み込み中',
      noData: 'データがありません',
      noMatch: '一致するデータがありません',
      results: '{count} 件の結果',
      trigger: 'オプションを表示'
    },
    banner: {
      close: '閉じる'
    },
    breadcrumb: {
      label: 'パンくずリスト'
    },
    button: {
      pending: '読み込み中'
    },
    calendar: {
      label: 'イベントの日付',
      monthPicker: '月の選択',
      nextMonth: '翌月',
      nextYear: '翌年',
      prevMonth: '前月',
      prevYear: '前年',
      yearPicker: '年の選択'
    },
    carousel: {
      dots: '表示するスライドを選択',
      next: '次へ',
      prev: '前へ',
      roledescription: 'カルーセル',
      slide: 'スライド',
      slideLabel: '{slide} / {total}'
    },
    chatAttachment: {
      uploading: 'アップロード中',
      error: 'アップロードに失敗しました'
    },
    chatMessages: {
      autoScroll: '一番下までスクロール'
    },
    chatPrompt: {
      placeholder: 'ここにメッセージを入力してください…',
      queue: 'キュー内のメッセージ',
      sendNow: '今すぐ送信',
      edit: '編集',
      remove: '削除'
    },
    chatPromptSubmit: {
      label: '送信',
      reload: '再試行',
      stop: '生成を停止'
    },
    chatReasoning: {
      thinking: '考えています…',
      thought: '考えました',
      thoughtFor: '{duration}考えました'
    },
    checkboxGroup: {
      selectAll: 'すべて選択'
    },
    colorMode: {
      dark: 'ダーク',
      light: 'ライト',
      switchToDark: 'ダークモードに切り替え',
      switchToLight: 'ライトモードに切り替え',
      system: 'システム'
    },
    command: {
      back: '戻る',
      close: '閉じる',
      filterPlaceholder: 'コマンドを入力するか検索…',
      loading: '読み込み中',
      noData: 'データがありません',
      noMatch: '一致するデータがありません',
      pending: '読み込み中',
      results: '{count} 件の結果'
    },
    contentSearch: {
      links: 'リンク',
      search: '検索結果',
      theme: 'テーマ'
    },
    contentSearchButton: {
      label: '検索…'
    },
    pageToc: {
      title: 'このページ内'
    },
    dropdownMenu: {
      filterPlaceholder: '検索…',
      noMatch: '一致するデータがありません'
    },
    dashboardSearch: {
      theme: 'テーマ'
    },
    dashboardSearchButton: {
      label: '検索…'
    },
    dashboardSidebarCollapse: {
      collapse: 'サイドバーを折りたたむ',
      expand: 'サイドバーを展開'
    },
    dashboardSidebarToggle: {
      close: 'サイドバーを閉じる',
      open: 'サイドバーを開く'
    },
    drawer: {
      close: '閉じる',
      pending: '読み込み中',
      resize: 'サイズを変更'
    },
    editorEmojiMenu: {
      label: '絵文字'
    },
    editorMentionMenu: {
      label: 'メンション'
    },
    editorSuggestionMenu: {
      label: '候補'
    },
    error: {
      clear: 'ホームに戻る'
    },
    fileInput: {
      removeFile: '{filename}を削除'
    },
    header: {
      close: 'メニューを閉じる',
      open: 'メニューを開く'
    },
    dateInput: {
      day: '日',
      dayPeriod: '午前/午後',
      empty: '未入力',
      era: '時代',
      hour: '時',
      minute: '分',
      month: '月',
      second: '秒',
      timeZoneName: 'タイムゾーン',
      year: '年'
    },
    combobox: {
      clear: 'クリア',
      create: '"{label}"を作成',
      filterPlaceholder: '検索…',
      loading: '読み込み中',
      noData: 'データがありません',
      noMatch: '一致するデータがありません',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} 件の結果',
      selectAll: 'すべて選択',
      trigger: 'オプションを表示'
    },
    input: {
      clear: 'クリア'
    },
    numberInput: {
      decrement: '減らす',
      increment: '増やす',
      roledescription: '数値フィールド'
    },
    rating: {
      rate: '{length}段階中{value}で評価'
    },
    timeInput: {
      dayPeriod: '午前/午後',
      hour: '時',
      minute: '分',
      second: '秒',
      timeZoneName: 'タイムゾーン'
    },
    menu: {
      pending: '読み込み中'
    },
    listbox: {
      noData: 'データがありません'
    },
    dialog: {
      close: '閉じる',
      pending: '読み込み中'
    },
    pagination: {
      first: '最初のページ',
      label: 'ページネーション',
      last: '最後のページ',
      next: '次のページ',
      page: '{page}ページ',
      prev: '前のページ'
    },
    otpInput: {
      input: 'PINコード、{length}文字中{index}文字目'
    },
    pricingTable: {
      caption: '価格プランの比較'
    },
    prose: {
      codeCollapse: {
        closeText: '折りたたむ',
        label: '{name}を{text}',
        name: 'コード',
        openText: '展開'
      },
      collapsible: {
        closeText: '非表示',
        label: '{name}を{text}',
        name: 'プロパティ',
        openText: '表示'
      },
      pre: {
        copy: 'コードをクリップボードにコピー'
      },
      prompt: {
        copy: 'プロンプトをコピー',
        openIn: '{name}で開く'
      }
    },
    sidebar: {
      close: '閉じる',
      toggle: '切り替え'
    },
    select: {
      clear: 'クリア',
      filterPlaceholder: '検索…',
      loading: '読み込み中',
      more: '{count} more',
      noData: 'データがありません',
      noMatch: '一致するデータがありません',
      results: '{count} 件の結果',
      selectAll: 'すべて選択'
    },
    skeleton: {
      label: '読み込み中'
    },
    slider: {
      max: '最大',
      min: '最小',
      thumb: 'つまみ',
      value: '{total}個中{index}番目の値'
    },
    stepper: {
      announcement: '{total}ステップ中{step}番目のステップ',
      label: '進捗'
    },
    table: {
      noData: 'データがありません'
    },
    toast: {
      close: '閉じる'
    },
    toaster: {
      label: '通知',
      viewport: '通知 ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: '読み込み中',
      pending: '読み込み中'
    }
  }
})
