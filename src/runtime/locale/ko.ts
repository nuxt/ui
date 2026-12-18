import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: '한국어',
  code: 'ko',
  messages: {
    alert: {
      close: '닫기'
    },
    alertDialog: {
      cancel: '취소',
      confirm: '계속',
      pending: '로딩 중'
    },
    authForm: {
      submit: '계속'
    },
    autocomplete: {
      clear: '지우기',
      loading: '로딩 중',
      noData: '데이터가 없습니다.',
      noMatch: '일치하는 데이터가 없습니다.',
      results: '결과 {count}개',
      trigger: '옵션 표시'
    },
    banner: {
      close: '닫기'
    },
    blogPost: {
      link: '게시물 링크'
    },
    breadcrumb: {
      label: '탐색 경로'
    },
    button: {
      pending: '로딩 중'
    },
    calendar: {
      monthPicker: '월 선택',
      nextMonth: '다음 달',
      nextYear: '다음 해',
      prevMonth: '이전 달',
      prevYear: '이전 해',
      yearPicker: '연도 선택'
    },
    carousel: {
      dots: '표시할 슬라이드 선택',
      next: '다음',
      prev: '이전',
      roledescription: '캐러셀',
      slide: '슬라이드',
      slideLabel: '{slide} / {total}'
    },
    changelogVersion: {
      link: '버전 링크'
    },
    chart: {
      label: '차트'
    },
    chatAttachment: {
      uploading: '업로드 중',
      error: '업로드 실패'
    },
    chatMessages: {
      autoScroll: '맨 아래로 스크롤'
    },
    chatPrompt: {
      placeholder: '여기에 메시지를 입력하세요…',
      queue: '대기 중인 메시지',
      sendNow: '지금 보내기',
      edit: '편집',
      remove: '삭제'
    },
    chatPromptSubmit: {
      label: '전송',
      reload: '다시 시도',
      stop: '생성 중지'
    },
    chatReasoning: {
      thinking: '생각하는 중…',
      thought: '생각했습니다',
      thoughtFor: '{duration} 동안 생각했습니다'
    },
    checkboxGroup: {
      selectAll: '모두 선택'
    },
    colorMode: {
      dark: '다크',
      label: '색상 모드',
      light: '라이트',
      switchToDark: '다크 모드로 전환',
      switchToLight: '라이트 모드로 전환',
      system: '시스템'
    },
    colorPicker: {
      alpha: '알파',
      blue: '파랑',
      brightness: '밝기',
      chroma: '크로마',
      chromaLightness: '크로마와 명도',
      green: '초록',
      hue: '색조',
      lightness: '명도',
      red: '빨강',
      redGreen: '빨강과 초록',
      saturation: '채도',
      saturationBrightness: '채도와 밝기',
      saturationLightness: '채도와 명도'
    },
    command: {
      back: '뒤로',
      close: '닫기',
      filterPlaceholder: '명령을 입력하거나 검색…',
      loading: '로딩 중',
      noData: '데이터가 없습니다.',
      noMatch: '일치하는 데이터가 없습니다.',
      pending: '로딩 중',
      results: '결과 {count}개'
    },
    contentSearch: {
      links: '링크',
      search: '결과',
      theme: '테마'
    },
    contentSearchButton: {
      label: '검색…'
    },
    pageCard: {
      link: '카드 링크'
    },
    pageFeature: {
      link: '기능 링크'
    },
    pageToc: {
      title: '이 페이지에서'
    },
    dashboardSearch: {
      theme: '테마'
    },
    dashboardSearchButton: {
      label: '검색…'
    },
    dashboardSidebarCollapse: {
      collapse: '사이드바 축소',
      expand: '사이드바 확장'
    },
    dashboardSidebarToggle: {
      close: '사이드바 닫기',
      open: '사이드바 열기'
    },
    drawer: {
      close: '닫기',
      pending: '로딩 중',
      resize: '크기 조정'
    },
    editorDragHandle: {
      label: '드래그하여 이동'
    },
    editorEmojiMenu: {
      label: '이모지'
    },
    editorMentionMenu: {
      label: '멘션'
    },
    editorSuggestionMenu: {
      label: '제안'
    },
    error: {
      clear: '홈으로 돌아가기'
    },
    fileInput: {
      removeFile: '{filename} 제거'
    },
    header: {
      close: '메뉴 닫기',
      open: '메뉴 열기'
    },
    datePicker: {
      clear: 'Clear date',
      trigger: 'Choose date',
      triggerRange: 'Choose dates'
    },
    combobox: {
      clear: '지우기',
      create: '"{label}" 생성',
      filterPlaceholder: '검색…',
      loading: '로딩 중',
      noData: '데이터가 없습니다.',
      noMatch: '일치하는 데이터가 없습니다.',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '결과 {count}개',
      selectAll: '모두 선택',
      trigger: '옵션 표시'
    },
    input: {
      clear: '지우기'
    },
    numberInput: {
      decrement: '감소',
      increment: '증가',
      roledescription: '숫자 필드'
    },
    rating: {
      rate: '{length}점 중 {value}점으로 평가',
      rated: '{length}점 중 {value}점'
    },
    resizable: {
      resize: '크기 조정'
    },
    menu: {
      pending: '로딩 중'
    },
    navigationMenu: {
      more: '{label} 페이지 더 보기'
    },
    listbox: {
      noData: '데이터가 없습니다.'
    },
    localeSelect: {
      label: '언어'
    },
    dialog: {
      close: '닫기',
      pending: '로딩 중'
    },
    pagination: {
      first: '첫 페이지',
      label: '페이지 매김',
      last: '마지막 페이지',
      next: '다음 페이지',
      page: '{page} 페이지',
      prev: '이전 페이지'
    },
    passwordInput: {
      show: '비밀번호 표시'
    },
    pricingTable: {
      caption: '가격 플랜 비교',
      included: '포함',
      notIncluded: '포함되지 않음'
    },
    prose: {
      card: {
        link: '카드 링크'
      },
      codeCollapse: {
        closeText: '접기',
        label: '{name} {text}',
        name: '코드',
        openText: '펼치기'
      },
      collapsible: {
        closeText: '숨기기',
        label: '{name} {text}',
        name: '속성',
        openText: '보기'
      },
      field: {
        required: '필수'
      },
      pre: {
        copy: '코드를 클립보드에 복사'
      },
      prompt: {
        copy: '프롬프트 복사',
        openIn: '{name}에서 열기'
      }
    },
    sidebar: {
      close: '닫기',
      title: '내비게이션',
      toggle: '토글'
    },
    select: {
      clear: '지우기',
      filterPlaceholder: '검색…',
      loading: '로딩 중',
      more: '{count} more',
      noData: '데이터가 없습니다.',
      noMatch: '일치하는 데이터가 없습니다.',
      results: '결과 {count}개',
      selectAll: '모두 선택'
    },
    skeleton: {
      label: '로딩 중'
    },
    slider: {
      max: '최대',
      min: '최소',
      thumb: '핸들',
      value: '{total}개 중 {index}번째 값'
    },
    stepper: {
      announcement: '{total}단계 중 {step}단계',
      label: '진행 상황'
    },
    table: {
      noData: '데이터가 없습니다.'
    },
    toast: {
      close: '닫기'
    },
    toaster: {
      region: '알림',
      viewport: '알림 ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: '로딩 중',
      pending: '로딩 중'
    },
    triggerMenu: {
      loading: '로딩 중',
      noMatch: '일치하는 데이터가 없습니다.',
      pending: '로딩 중',
      results: '결과 {count}개'
    }
  }
})
