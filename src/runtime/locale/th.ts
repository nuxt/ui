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
      hidePassword: 'ซ่อนรหัสผ่าน',
      showPassword: 'แสดงรหัสผ่าน',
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
    breadcrumb: {
      label: 'เส้นทางนำทาง'
    },
    button: {
      pending: 'กำลังโหลด'
    },
    calendar: {
      label: 'วันที่ของกิจกรรม',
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
      light: 'สว่าง',
      switchToDark: 'เปลี่ยนเป็นโหมดมืด',
      switchToLight: 'เปลี่ยนเป็นโหมดสว่าง',
      system: 'ระบบ'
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
    pageToc: {
      title: 'ในหน้านี้'
    },
    dropdownMenu: {
      filterPlaceholder: 'ค้นหา…',
      noMatch: 'ไม่พบข้อมูลที่ตรงกัน'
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
    dateInput: {
      day: 'วัน',
      dayPeriod: 'ก่อนเที่ยง/หลังเที่ยง',
      empty: 'ว่าง',
      era: 'สมัย',
      hour: 'ชั่วโมง',
      minute: 'นาที',
      month: 'เดือน',
      second: 'วินาที',
      timeZoneName: 'เขตเวลา',
      year: 'ปี'
    },
    combobox: {
      clear: 'ล้าง',
      create: 'สร้าง "{label}"',
      filterPlaceholder: 'ค้นหา…',
      loading: 'กำลังโหลด',
      noData: 'ไม่มีข้อมูล',
      noMatch: 'ไม่พบข้อมูลที่ตรงกัน',
      remove: 'Remove {label}',
      removed: '{label} removed',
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
      rate: 'ให้คะแนน {value} จาก {length}'
    },
    timeInput: {
      dayPeriod: 'ก่อนเที่ยง/หลังเที่ยง',
      hour: 'ชั่วโมง',
      minute: 'นาที',
      second: 'วินาที',
      timeZoneName: 'เขตเวลา'
    },
    menu: {
      pending: 'กำลังโหลด'
    },
    listbox: {
      noData: 'ไม่มีข้อมูล'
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
    otpInput: {
      input: 'รหัส PIN ตัวที่ {index} จาก {length}'
    },
    pricingTable: {
      caption: 'การเปรียบเทียบราคา'
    },
    prose: {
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
      toggle: 'สลับ'
    },
    select: {
      clear: 'ล้าง',
      filterPlaceholder: 'ค้นหา…',
      loading: 'กำลังโหลด',
      more: '{count} more',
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
      label: 'การแจ้งเตือน',
      viewport: 'การแจ้งเตือน ({hotkey})'
    },
    tree: {
      collapsed: 'Collapsed',
      expanded: 'Expanded',
      loadFailed: 'Couldn\'t load {label}.',
      loading: 'กำลังโหลด',
      pending: 'กำลังโหลด'
    }
  }
})
