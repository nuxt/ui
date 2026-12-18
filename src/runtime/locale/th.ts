import type { Messages } from '../types/locale'
import { defineLocale } from '../composables/defineLocale'

export default defineLocale<Messages>({
  name: 'ไทย',
  code: 'th',
  messages: {
    alert: {
      close: 'ปิด'
    },
    alertDialog: {
      cancel: 'ยกเลิก',
      confirm: 'ดำเนินการต่อ',
      pending: 'กำลังโหลด'
    },
    authForm: {
      submit: 'ดำเนินการต่อ'
    },
    autocomplete: {
      clear: 'ล้าง',
      loading: 'กำลังโหลด',
      noData: 'ไม่มีข้อมูล',
      noMatch: 'ไม่พบข้อมูลที่ตรงกัน',
      results: '{count} ผลลัพธ์',
      trigger: 'แสดงตัวเลือก'
    },
    banner: {
      close: 'ปิด'
    },
    blogPost: {
      link: 'ลิงก์โพสต์'
    },
    breadcrumb: {
      label: 'เส้นทางนำทาง'
    },
    button: {
      pending: 'กำลังโหลด'
    },
    calendar: {
      monthPicker: 'ตัวเลือกเดือน',
      nextMonth: 'เดือนถัดไป',
      nextYear: 'ปีถัดไป',
      prevMonth: 'เดือนก่อนหน้า',
      prevYear: 'ปีก่อนหน้า',
      yearPicker: 'ตัวเลือกปี'
    },
    carousel: {
      dots: 'เลือกสไลด์ที่จะแสดง',
      next: 'ถัดไป',
      prev: 'ย้อนกลับ',
      roledescription: 'ภาพหมุนเวียน',
      slide: 'สไลด์',
      slideLabel: '{slide} จาก {total}'
    },
    changelogVersion: {
      link: 'ลิงก์เวอร์ชัน'
    },
    chart: {
      label: 'แผนภูมิ'
    },
    chatAttachment: {
      uploading: 'กำลังอัปโหลด',
      error: 'อัปโหลดไม่สำเร็จ'
    },
    chatMessages: {
      autoScroll: 'เลื่อนลงล่างสุด'
    },
    chatPrompt: {
      placeholder: 'กรุณาป้อนข้อความของคุณที่นี่…',
      queue: 'ข้อความที่รอคิว',
      sendNow: 'ส่งเลย',
      edit: 'แก้ไข',
      remove: 'ลบ'
    },
    chatPromptSubmit: {
      label: 'ส่ง',
      reload: 'ลองอีกครั้ง',
      stop: 'หยุดการสร้าง'
    },
    checkboxGroup: {
      selectAll: 'เลือกทั้งหมด'
    },
    colorMode: {
      dark: 'มืด',
      label: 'โหมดสี',
      light: 'สว่าง',
      switchToDark: 'เปลี่ยนเป็นโหมดมืด',
      switchToLight: 'เปลี่ยนเป็นโหมดสว่าง',
      system: 'ระบบ'
    },
    colorPicker: {
      alpha: 'อัลฟา',
      blue: 'สีน้ำเงิน',
      brightness: 'ความสว่างจ้า',
      chroma: 'โครมา',
      chromaLightness: 'โครมาและความสว่าง',
      green: 'สีเขียว',
      hue: 'เฉดสี',
      lightness: 'ความสว่าง',
      red: 'สีแดง',
      redGreen: 'สีแดงและสีเขียว',
      saturation: 'ความอิ่มตัว',
      saturationBrightness: 'ความอิ่มตัวและความสว่างจ้า',
      saturationLightness: 'ความอิ่มตัวและความสว่าง'
    },
    command: {
      back: 'ย้อนกลับ',
      close: 'ปิด',
      filterPlaceholder: 'พิมพ์คำสั่งหรือค้นหา…',
      loading: 'กำลังโหลด',
      noData: 'ไม่มีข้อมูล',
      noMatch: 'ไม่พบข้อมูลที่ตรงกัน',
      pending: 'กำลังโหลด',
      results: '{count} ผลลัพธ์'
    },
    contentSearch: {
      links: 'ลิงก์',
      search: 'ผลลัพธ์',
      theme: 'ธีม'
    },
    contentSearchButton: {
      label: 'ค้นหา…'
    },
    pageCard: {
      link: 'ลิงก์การ์ด'
    },
    pageFeature: {
      link: 'ลิงก์ฟีเจอร์'
    },
    pageToc: {
      title: 'ในหน้านี้'
    },
    dashboardSearch: {
      theme: 'ธีม'
    },
    dashboardSearchButton: {
      label: 'ค้นหา…'
    },
    dashboardSidebarCollapse: {
      collapse: 'ย่อแถบด้านข้าง',
      expand: 'ขยายแถบด้านข้าง'
    },
    dashboardSidebarToggle: {
      close: 'ปิดแถบด้านข้าง',
      open: 'เปิดแถบด้านข้าง'
    },
    drawer: {
      close: 'ปิด',
      pending: 'กำลังโหลด',
      resize: 'ปรับขนาด'
    },
    editorDragHandle: {
      label: 'ลากเพื่อย้าย'
    },
    editorEmojiMenu: {
      label: 'อีโมจิ'
    },
    editorMentionMenu: {
      label: 'การกล่าวถึง'
    },
    editorSuggestionMenu: {
      label: 'คำแนะนำ'
    },
    error: {
      clear: 'กลับไปยังหน้าหลัก'
    },
    fileInput: {
      removeFile: 'ลบ {filename}'
    },
    header: {
      close: 'ปิดเมนู',
      open: 'เปิดเมนู'
    },
    datePicker: {
      clear: 'ล้างวันที่',
      trigger: 'เลือกวันที่',
      triggerRange: 'เลือกช่วงวันที่'
    },
    combobox: {
      clear: 'ล้าง',
      create: 'สร้าง "{label}"',
      filterPlaceholder: 'ค้นหา…',
      loading: 'กำลังโหลด',
      noData: 'ไม่มีข้อมูล',
      noMatch: 'ไม่พบข้อมูลที่ตรงกัน',
      remove: 'ลบ {label}',
      removed: 'ลบ {label} แล้ว',
      results: '{count} ผลลัพธ์',
      selectAll: 'เลือกทั้งหมด',
      trigger: 'แสดงตัวเลือก'
    },
    input: {
      clear: 'ล้าง'
    },
    numberInput: {
      decrement: 'ลด',
      increment: 'เพิ่ม',
      roledescription: 'ช่องตัวเลข'
    },
    rating: {
      rate: 'ให้คะแนน {value} จาก {length}',
      rated: 'ได้คะแนน {value} จาก {length}'
    },
    resizable: {
      resize: 'ปรับขนาด'
    },
    menu: {
      pending: 'กำลังโหลด'
    },
    navigationMenu: {
      more: 'หน้า {label} เพิ่มเติม'
    },
    listbox: {
      noData: 'ไม่มีข้อมูล'
    },
    localeSelect: {
      label: 'ภาษา'
    },
    dialog: {
      close: 'ปิด',
      pending: 'กำลังโหลด'
    },
    pagination: {
      first: 'หน้าแรก',
      label: 'การแบ่งหน้า',
      last: 'หน้าสุดท้าย',
      next: 'หน้าต่อไป',
      page: 'หน้า {page}',
      prev: 'หน้าที่แล้ว'
    },
    passwordInput: {
      show: 'แสดงรหัสผ่าน'
    },
    pricingTable: {
      caption: 'การเปรียบเทียบราคา',
      included: 'รวมอยู่',
      notIncluded: 'ไม่รวม'
    },
    prose: {
      card: {
        link: 'ลิงก์การ์ด'
      },
      codeCollapse: {
        closeText: 'ย่อ',
        label: '{text} {name}',
        name: 'โค้ด',
        openText: 'ขยาย'
      },
      collapsible: {
        closeText: 'ซ่อน',
        label: '{text} {name}',
        name: 'คุณสมบัติ',
        openText: 'แสดง'
      },
      field: {
        required: 'จำเป็น'
      },
      pre: {
        copy: 'คัดลอกโค้ดไปยังคลิปบอร์ด'
      },
      prompt: {
        copy: 'คัดลอกพรอมต์',
        openIn: 'เปิดใน {name}'
      }
    },
    chatReasoning: {
      thinking: 'กำลังคิด…',
      thought: 'คิดแล้ว',
      thoughtFor: 'คิดเป็นเวลา {duration}'
    },
    sidebar: {
      close: 'ปิด',
      title: 'การนำทาง',
      toggle: 'สลับ'
    },
    select: {
      clear: 'ล้าง',
      filterPlaceholder: 'ค้นหา…',
      loading: 'กำลังโหลด',
      more: 'อีก {count} รายการ',
      noData: 'ไม่มีข้อมูล',
      noMatch: 'ไม่พบข้อมูลที่ตรงกัน',
      results: '{count} ผลลัพธ์',
      selectAll: 'เลือกทั้งหมด'
    },
    skeleton: {
      label: 'กำลังโหลด'
    },
    slider: {
      max: 'สูงสุด',
      min: 'ต่ำสุด',
      thumb: 'ตัวเลื่อน',
      value: 'ค่าที่ {index} จาก {total}'
    },
    stepper: {
      announcement: 'ขั้นตอนที่ {step} จาก {total}',
      label: 'ความคืบหน้า'
    },
    table: {
      noData: 'ไม่มีข้อมูล'
    },
    toast: {
      close: 'ปิด'
    },
    toaster: {
      region: 'การแจ้งเตือน',
      viewport: 'การแจ้งเตือน ({hotkey})'
    },
    tree: {
      collapsed: 'ย่อแล้ว',
      expanded: 'ขยายแล้ว',
      loadFailed: 'ไม่สามารถโหลด {label} ได้',
      loading: 'กำลังโหลด',
      pending: 'กำลังโหลด'
    },
    triggerMenu: {
      loading: 'กำลังโหลด',
      noMatch: 'ไม่พบข้อมูลที่ตรงกัน',
      pending: 'กำลังโหลด',
      results: '{count} ผลลัพธ์'
    }
  }
})
