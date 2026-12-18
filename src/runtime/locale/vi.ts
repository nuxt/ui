import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'Tiếng Việt',
  code: 'vi',
  messages: {
    alert: {
      close: 'Đóng'
    },
    alertDialog: {
      cancel: 'Hủy',
      confirm: 'Tiếp tục',
      pending: 'Đang tải'
    },
    authForm: {
      submit: 'Tiếp tục'
    },
    autocomplete: {
      clear: 'Xóa',
      loading: 'Đang tải',
      noData: 'Không có dữ liệu',
      noMatch: 'Không có kết quả phù hợp',
      results: '{count} kết quả',
      trigger: 'Hiển thị tùy chọn'
    },
    banner: {
      close: 'Đóng'
    },
    blogPost: {
      link: 'Liên kết bài viết'
    },
    breadcrumb: {
      label: 'đường dẫn điều hướng'
    },
    button: {
      pending: 'Đang tải'
    },
    calendar: {
      monthPicker: 'Bộ chọn tháng',
      nextMonth: 'Tháng sau',
      nextYear: 'Năm sau',
      prevMonth: 'Tháng trước',
      prevYear: 'Năm trước',
      yearPicker: 'Bộ chọn năm'
    },
    carousel: {
      dots: 'Chọn slide để hiển thị',
      next: 'Sau',
      prev: 'Trước',
      roledescription: 'băng chuyền',
      slide: 'slide',
      slideLabel: '{slide} trên {total}'
    },
    changelogVersion: {
      link: 'Liên kết phiên bản'
    },
    chart: {
      label: 'Biểu đồ'
    },
    chatAttachment: {
      uploading: 'Đang tải lên',
      error: 'Tải lên thất bại'
    },
    chatMessages: {
      autoScroll: 'Cuộn xuống dưới'
    },
    chatPrompt: {
      placeholder: 'Nhập tin nhắn của bạn ở đây…',
      queue: 'Tin nhắn trong hàng đợi',
      sendNow: 'Gửi ngay',
      edit: 'Chỉnh sửa',
      remove: 'Xóa'
    },
    chatPromptSubmit: {
      label: 'Gửi',
      reload: 'Thử lại',
      stop: 'Dừng tạo'
    },
    chatReasoning: {
      thinking: 'Đang suy nghĩ…',
      thought: 'Đã suy nghĩ',
      thoughtFor: 'Đã suy nghĩ {duration}'
    },
    checkboxGroup: {
      selectAll: 'Chọn tất cả'
    },
    colorMode: {
      dark: 'Tối',
      label: 'Chế độ màu',
      light: 'Sáng',
      switchToDark: 'Chuyển sang chế độ tối',
      switchToLight: 'Chuyển sang chế độ sáng',
      system: 'Hệ thống'
    },
    colorPicker: {
      alpha: 'Alpha',
      blue: 'Xanh lam',
      brightness: 'Độ chói',
      chroma: 'Sắc độ',
      chromaLightness: 'Sắc độ và độ sáng',
      green: 'Xanh lục',
      hue: 'Sắc màu',
      lightness: 'Độ sáng',
      red: 'Đỏ',
      redGreen: 'Đỏ và xanh lục',
      saturation: 'Độ bão hòa',
      saturationBrightness: 'Độ bão hòa và độ chói',
      saturationLightness: 'Độ bão hòa và độ sáng'
    },
    command: {
      back: 'Quay lại',
      close: 'Đóng',
      filterPlaceholder: 'Nhập lệnh hoặc tìm kiếm…',
      loading: 'Đang tải',
      noData: 'Không có dữ liệu',
      noMatch: 'Không có kết quả phù hợp',
      pending: 'Đang tải',
      results: '{count} kết quả'
    },
    contentSearch: {
      links: 'Liên kết',
      search: 'Kết quả',
      theme: 'Chủ đề'
    },
    contentSearchButton: {
      label: 'Tìm kiếm…'
    },
    pageCard: {
      link: 'Liên kết thẻ'
    },
    pageFeature: {
      link: 'Liên kết tính năng'
    },
    pageToc: {
      title: 'Trong trang này'
    },
    dashboardSearch: {
      theme: 'Chủ đề'
    },
    dashboardSearchButton: {
      label: 'Tìm kiếm…'
    },
    dashboardSidebarCollapse: {
      collapse: 'Thu gọn thanh bên',
      expand: 'Mở rộng thanh bên'
    },
    dashboardSidebarToggle: {
      close: 'Đóng thanh bên',
      open: 'Mở thanh bên'
    },
    drawer: {
      close: 'Đóng',
      pending: 'Đang tải',
      resize: 'Đổi kích thước'
    },
    editorDragHandle: {
      label: 'Kéo để di chuyển'
    },
    editorEmojiMenu: {
      label: 'Biểu tượng cảm xúc'
    },
    editorMentionMenu: {
      label: 'Đề cập'
    },
    editorSuggestionMenu: {
      label: 'Gợi ý'
    },
    error: {
      clear: 'Quay lại trang chủ'
    },
    fileInput: {
      removeFile: 'Xóa {filename}'
    },
    header: {
      close: 'Đóng menu',
      open: 'Mở menu'
    },
    datePicker: {
      clear: 'Clear date',
      trigger: 'Choose date',
      triggerRange: 'Choose dates'
    },
    combobox: {
      clear: 'Xóa',
      create: 'Tạo "{label}"',
      filterPlaceholder: 'Tìm kiếm…',
      loading: 'Đang tải',
      noData: 'Không có dữ liệu',
      noMatch: 'Không có kết quả phù hợp',
      remove: 'Remove {label}',
      removed: '{label} removed',
      results: '{count} kết quả',
      selectAll: 'Chọn tất cả',
      trigger: 'Hiển thị tùy chọn'
    },
    input: {
      clear: 'Xóa'
    },
    numberInput: {
      decrement: 'Giảm',
      increment: 'Tăng',
      roledescription: 'trường số'
    },
    rating: {
      rate: 'Đánh giá {value} trên {length}',
      rated: 'Được đánh giá {value} trên {length}'
    },
    resizable: {
      resize: 'Đổi kích thước'
    },
    menu: {
      pending: 'Đang tải'
    },
    navigationMenu: {
      more: 'Thêm trang {label}'
    },
    listbox: {
      noData: 'Không có dữ liệu'
    },
    localeSelect: {
      label: 'Ngôn ngữ'
    },
    dialog: {
      close: 'Đóng',
      pending: 'Đang tải'
    },
    pagination: {
      first: 'Trang đầu tiên',
      label: 'phân trang',
      last: 'Trang cuối cùng',
      next: 'Trang tiếp theo',
      page: 'Trang {page}',
      prev: 'Trang trước'
    },
    passwordInput: {
      show: 'Hiển thị mật khẩu'
    },
    pricingTable: {
      caption: 'So sánh các gói giá',
      included: 'Đã bao gồm',
      notIncluded: 'Không bao gồm'
    },
    prose: {
      card: {
        link: 'Liên kết thẻ'
      },
      codeCollapse: {
        closeText: 'Thu gọn',
        label: '{text} {name}',
        name: 'mã',
        openText: 'Mở rộng'
      },
      collapsible: {
        closeText: 'Ẩn',
        label: '{text} {name}',
        name: 'thuộc tính',
        openText: 'Hiển thị'
      },
      field: {
        required: 'bắt buộc'
      },
      pre: {
        copy: 'Sao chép mã vào bộ nhớ tạm'
      },
      prompt: {
        copy: 'Sao chép lệnh',
        openIn: 'Mở trong {name}'
      }
    },
    sidebar: {
      close: 'Đóng',
      title: 'Điều hướng',
      toggle: 'Mở/đóng'
    },
    select: {
      clear: 'Xóa',
      filterPlaceholder: 'Tìm kiếm…',
      loading: 'Đang tải',
      more: '{count} more',
      noData: 'Không có dữ liệu',
      noMatch: 'Không có kết quả phù hợp',
      results: '{count} kết quả',
      selectAll: 'Chọn tất cả'
    },
    skeleton: {
      label: 'đang tải'
    },
    slider: {
      max: 'Tối đa',
      min: 'Tối thiểu',
      thumb: 'Con trượt',
      value: 'Giá trị {index} trên {total}'
    },
    stepper: {
      announcement: 'Bước {step} trên {total}',
      label: 'tiến trình'
    },
    table: {
      noData: 'Không có dữ liệu'
    },
    toast: {
      close: 'Đóng'
    },
    toaster: {
      region: 'Thông báo',
      viewport: 'Thông báo ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'Đang tải',
      pending: 'Đang tải'
    },
    triggerMenu: {
      loading: 'Đang tải',
      noMatch: 'Không có kết quả phù hợp',
      pending: 'Đang tải',
      results: '{count} kết quả'
    }
  }
})
