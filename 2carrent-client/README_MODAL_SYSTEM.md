# Modal System - 2CarRent Client

## Overview
ระบบ Modal ที่สวยงามและใช้งานง่ายสำหรับแทนที่ alert ธรรมดาในแอปพลิเคชัน 2CarRent

## Features
- ✅ Beautiful animations with Framer Motion
- ✅ Multiple modal types (info, warning, success, error)
- ✅ Responsive design
- ✅ Backdrop blur effect
- ✅ Customizable buttons and actions
- ✅ Internationalization support
- ✅ Accessible design

## Components

### Modal Component (`src/components/common/Modal.jsx`)
Modal component ที่ใช้สำหรับแสดงข้อความแจ้งเตือนต่างๆ

**Props:**
- `isOpen` (boolean): สถานะการแสดง modal
- `onClose` (function): ฟังก์ชันปิด modal
- `title` (string): หัวข้อของ modal
- `message` (string): ข้อความใน modal
- `type` (string): ประเภทของ modal ('info', 'warning', 'success', 'error')
- `showCancel` (boolean): แสดงปุ่มยกเลิกหรือไม่
- `cancelText` (string): ข้อความปุ่มยกเลิก
- `confirmText` (string): ข้อความปุ่มยืนยัน
- `onConfirm` (function): ฟังก์ชันเมื่อกดปุ่มยืนยัน
- `children` (ReactNode): เนื้อหาแบบ custom

**Usage:**
```jsx
import Modal from '../components/common/Modal';

const [showModal, setShowModal] = useState(false);
const [modalConfig, setModalConfig] = useState({
  title: '',
  message: '',
  type: 'info',
  onConfirm: null
});

// แสดง modal
setModalConfig({
  title: 'ต้องเข้าสู่ระบบ',
  message: 'กรุณาเข้าสู่ระบบก่อนทำการจองรถ',
  type: 'warning',
  onConfirm: () => {
    setShowModal(false);
    navigate('/login');
  }
});
setShowModal(true);

// ใน JSX
<Modal
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  title={modalConfig.title}
  message={modalConfig.message}
  type={modalConfig.type}
  confirmText="ตกลง"
  onConfirm={modalConfig.onConfirm}
/>
```

## Modal Types

### 1. Info Modal (default)
- สีฟ้า
- ไอคอนข้อมูล
- ใช้สำหรับข้อมูลทั่วไป

### 2. Warning Modal
- สีเหลือง
- ไอคอนเตือน
- ใช้สำหรับการแจ้งเตือน

### 3. Success Modal
- สีเขียว
- ไอคอนสำเร็จ
- ใช้สำหรับการดำเนินการสำเร็จ

### 4. Error Modal
- สีแดง
- ไอคอนข้อผิดพลาด
- ใช้สำหรับข้อผิดพลาด

## Implementation in CarDetails

### Before (Alert)
```jsx
const handleBooking = () => {
  if (!user) {
    alert(t("carDetails.booking.validation.loginRequired"));
    navigate("/login");
    return;
  }
  // ...
};
```

### After (Modal)
```jsx
const handleBooking = () => {
  if (!user) {
    setModalConfig({
      title: t("carDetails.booking.validation.loginRequiredTitle"),
      message: t("carDetails.booking.validation.loginRequired"),
      type: 'warning',
      onConfirm: () => {
        setShowModal(false);
        navigate("/login");
      }
    });
    setShowModal(true);
    return;
  }
  // ...
};
```

## Translation Keys

### Thai (`src/locales/th/translation.json`)
```json
{
  "carDetails": {
    "booking": {
      "validation": {
        "completeInfo": "กรุณากรอกข้อมูลให้ครบถ้วน",
        "completeInfoTitle": "ข้อมูลไม่ครบถ้วน",
        "loginRequired": "กรุณาเข้าสู่ระบบก่อนทำการจองรถ",
        "loginRequiredTitle": "ต้องเข้าสู่ระบบ"
      }
    }
  }
}
```

### English (`src/locales/en/translation.json`)
```json
{
  "carDetails": {
    "booking": {
      "validation": {
        "completeInfo": "Please fill in all required information",
        "completeInfoTitle": "Incomplete Information",
        "loginRequired": "Please login before making a reservation",
        "loginRequiredTitle": "Login Required"
      }
    }
  }
}
```

### Chinese (`src/locales/zh/translation.json`)
```json
{
  "carDetails": {
    "booking": {
      "validation": {
        "completeInfo": "请填写所有必填信息",
        "completeInfoTitle": "信息不完整",
        "loginRequired": "请先登录再进行预订",
        "loginRequiredTitle": "需要登录"
      }
    }
  }
}
```

## Benefits

1. **User Experience**: Modal สวยงามและใช้งานง่ายกว่า alert
2. **Customization**: สามารถปรับแต่งได้ตามต้องการ
3. **Accessibility**: รองรับการเข้าถึงที่ดีกว่า
4. **Consistency**: ใช้ design system เดียวกันทั้งแอป
5. **Internationalization**: รองรับหลายภาษา
6. **Animation**: มี animation ที่นุ่มนวลและสวยงาม

## Future Enhancements

- [ ] Add more modal types (confirmation, custom forms)
- [ ] Add keyboard navigation support
- [ ] Add focus trap for accessibility
- [ ] Add auto-close functionality
- [ ] Add custom styling options
- [ ] Add modal stacking support 