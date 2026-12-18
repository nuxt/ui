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
    blogPost: {
      link: '投稿へのリンク'
    },
    breadcrumb: {
      label: 'パンくずリスト'
    },
    button: {
      pending: '読み込み中'
    },
    calendar: {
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
    changelogVersion: {
      link: 'バージョンへのリンク'
    },
    chart: {
      label: 'チャート'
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
      label: 'カラーモード',
      light: 'ライト',
      switchToDark: 'ダークモードに切り替え',
      switchToLight: 'ライトモードに切り替え',
      system: 'システム'
    },
    colorPicker: {
      alpha: 'アルファ',
      blue: '青',
      brightness: '明度',
      chroma: 'クロマ',
      chromaLightness: 'クロマと輝度',
      green: '緑',
      hue: '色相',
      lightness: '輝度',
      red: '赤',
      redGreen: '赤と緑',
      saturation: '彩度',
      saturationBrightness: '彩度と明度',
      saturationLightness: '彩度と輝度'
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
    pageCard: {
      link: 'カードへのリンク'
    },
    pageFeature: {
      link: '機能へのリンク'
    },
    pageToc: {
      title: 'このページ内'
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
    editorDragHandle: {
      label: 'ドラッグして移動'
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
    datePicker: {
      clear: 'Clear date',
      trigger: 'Choose date',
      triggerRange: 'Choose dates'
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
      rate: '{length}段階中{value}で評価',
      rated: '{length}段階中{value}の評価'
    },
    resizable: {
      resize: 'サイズを変更'
    },
    menu: {
      pending: '読み込み中'
    },
    navigationMenu: {
      more: '{label} のその他のページ'
    },
    listbox: {
      noData: 'データがありません'
    },
    localeSelect: {
      label: '言語'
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
    passwordInput: {
      show: 'パスワードを表示'
    },
    pricingTable: {
      caption: '価格プランの比較',
      included: '含まれる',
      notIncluded: '含まれない'
    },
    prose: {
      card: {
        link: 'カードへのリンク'
      },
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
      field: {
        required: '必須'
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
      title: 'ナビゲーション',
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
      region: '通知',
      viewport: '通知 ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: '読み込み中',
      pending: '読み込み中'
    },
    triggerMenu: {
      loading: '読み込み中',
      noMatch: '一致するデータがありません',
      pending: '読み込み中',
      results: '{count} 件の結果'
    }
  }
})
