# ระบบจัดการการจอง (Booking Management System)

## ภาพรวม
ระบบจัดการการจองรถยนต์ที่ครบครันสำหรับแอดมิน โดยมีฟีเจอร์ต่างๆ ดังนี้:

- ✅ ดูตารางการจองแบบปฏิทิน
- ✅ ค้นหาและกรองการจอง
- ✅ สร้างการจองใหม่
- ✅ ดูรายละเอียดการจอง
- ✅ จัดการสถานะการจอง (รอยืนยัน → ยืนยัน → เสร็จสิ้น)
- ✅ ยกเลิกการจอง
- ✅ แสดงสถิติการจอง

## โครงสร้างไฟล์

```
src/
├── app/
│   ├── booking/
│   │   └── page.js              # หน้าหลักของระบบจอง
│   └── dashboard/
│       └── page.js              # แดชบอร์ดแสดงสถิติ
├── components/
│   └── booking-system/
│       ├── BookingContent.js    # คอมโพเนนต์หลักแสดงตารางการจอง
│       ├── CreateBookingModal.js # Modal สำหรับสร้างการจองใหม่
│       ├── BookingDetailModal.js # Modal สำหรับดูรายละเอียดและจัดการสถานะ
│       ├── CustomButton.js       # ปุ่มกำหนดเอง
│       ├── CustomInput.js        # ช่องกรอกข้อมูลกำหนดเอง
│       ├── CustomDropdown.js     # ดรอปดาวน์กำหนดเอง
│       └── AlertConfirm.js       # ป๊อปอัปยืนยัน
└── data/
    └── mockData.js              # ข้อมูลตัวอย่าง
```

## API Endpoints

### ดึงข้อมูลการจอง
```
GET /api/admin/bookings?page=1&limit=100&status=0
Headers: Authorization: Bearer {token}
```

### ดึงสถิติการจอง
```
GET /api/admin/bookings/stats
Headers: Authorization: Bearer {token}
```

### ดึงรายละเอียดการจอง
```
GET /api/admin/bookings/{booking_id}
Headers: Authorization: Bearer {token}
```

### สร้างการจองใหม่
```
POST /api/admin/bookings
Headers: Authorization: Bearer {token}
Body: {
  first_name: string,
  last_name: string,
  phone_number: string,
  id_card_number: string,
  id_card_expiry_date: date,
  driver_license_number: string,
  driver_license_expiry_date: date,
  address: string,
  car_model_id: number,
  rental_start_date: date,
  rental_end_date: date,
  pickup_time: time,
  return_time: time,
  pickup_location: string,
  return_location: string,
  delivery_fee: number,
  deposit_fee: number,
  notes: string
}
```

### ยืนยันการจอง
```
POST /api/admin/bookings/{booking_id}/approve
Headers: Authorization: Bearer {token}
```

### ปฏิเสธการจอง
```
POST /api/admin/bookings/{booking_id}/reject
Headers: Authorization: Bearer {token}
```

### เสร็จสิ้นการจอง
```
POST /api/admin/bookings/{booking_id}/complete
Headers: Authorization: Bearer {token}
```

### ยกเลิกการจอง
```
POST /api/admin/bookings/{booking_id}/cancel
Headers: Authorization: Bearer {token}
```

## สถานะการจอง

| สถานะ | ค่า | คำอธิบาย |
|------|-----|---------|
| รอยืนยัน | 0 | การจองใหม่ที่รอการยืนยัน |
| ยืนยันแล้ว | 1 | การจองที่ได้รับการยืนยัน |
| เสร็จสิ้น | 2 | การจองที่เสร็จสิ้นแล้ว |
| ยกเลิก | 3 | การจองที่ถูกยกเลิก |

## การใช้งาน

### 1. ดูตารางการจอง
- ไปที่หน้า `/booking`
- ตารางจะแสดงการจองทั้งหมดในเดือนปัจจุบัน
- คลิกปุ่ม "วันนี้" เพื่อกลับไปยังเดือนปัจจุบัน
- ใช้ลูกศรเพื่อเปลี่ยนเดือน

### 2. ค้นหาการจอง
- ใช้ช่องค้นหาเพื่อค้นหาตามรหัสการจอง ชื่อ หรือเบอร์โทรศัพท์
- ใช้ดรอปดาวน์เพื่อกรองตามสถานะ

### 3. สร้างการจองใหม่
- คลิกปุ่ม "สร้างการจองใหม่"
- กรอกข้อมูลลูกค้า
- เลือกรถยนต์ วันที่ และเวลา
- คลิก "บันทึก"

### 4. จัดการการจอง
- คลิกที่แถวการจองเพื่อดูรายละเอียด
- ในหน้ารายละเอียด สามารถ:
  - ยืนยันการจอง (สถานะ 0 → 1)
  - ปฏิเสธการจอง (สถานะ 0 → 3)
  - เสร็จสิ้นการจอง (สถานะ 1 → 2)
  - ยกเลิกการจอง (สถานะใดๆ → 3)

### 5. ดูสถิติ
- ไปที่หน้า `/dashboard`
- จะแสดงจำนวนการจองตามสถานะต่างๆ

## ตัวอย่างข้อมูล

ระบบมี mock data ที่สามารถใช้ทดสอบได้:

```javascript
// ข้อมูลรถยนต์
mockCars = [
  { id: 1, name: "TOYOTA CAMRY", dailyRate: 1200, ... },
  { id: 2, name: "HONDA CIVIC", dailyRate: 1000, ... },
  ...
]

// ข้อมูลลูกค้า
mockCustomers = [
  { id: 1, name: "สมชาย ใจดี", phone: "+66-81-234-5678", ... },
  ...
]

// ข้อมูลการจอง
mockBookings = [
  { id: 1, name: "BK01-สมชาย ใจดี-22082025-BKK-2Car", status: "confirmed", ... },
  ...
]
```

## ฟีเจอร์ที่จะเพิ่มเติม

- [ ] ส่งออกรายงานการจอง (PDF/Excel)
- [ ] ส่งอีเมลแจ้งเตือนเมื่อมีการจองใหม่
- [ ] ตั้งค่าการจองซ้ำ
- [ ] ระบบการชำระเงิน
- [ ] ประวัติการเปลี่ยนแปลงการจอง
- [ ] ระบบการประเมินและรีวิว

## การแก้ไขปัญหา

### ไม่สามารถดึงข้อมูลการจอง
1. ตรวจสอบว่า token ยังใช้ได้
2. ตรวจสอบว่า API server ทำงานอยู่
3. ตรวจสอบ console เพื่อดูข้อความข้อผิดพลาด

### ไม่สามารถสร้างการจองใหม่
1. ตรวจสอบว่าข้อมูลทั้งหมดถูกกรอก
2. ตรวจสอบว่าวันที่ถูกต้อง (วันสิ้นสุดต้องหลังวันเริ่มต้น)
3. ตรวจสอบ console เพื่อดูข้อความข้อผิดพลาด

## ติดต่อ
หากมีปัญหาหรือข้อเสนอแนะ โปรดติดต่อทีมพัฒนา
