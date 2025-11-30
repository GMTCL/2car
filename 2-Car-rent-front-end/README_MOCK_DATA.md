# ระบบจองรถยนต์ - Mock Data System

## ภาพรวม
ระบบจองรถยนต์ที่พัฒนาด้วย Next.js พร้อม mock data ที่ครบถ้วนสำหรับการทดสอบและพัฒนา

## ฟีเจอร์หลัก

### 1. การจัดการรถยนต์
- **รายการรถ**: 7 รถยนต์หลากหลายยี่ห้อและรุ่น
- **ข้อมูลครบถ้วน**: ราคา, เงินมัดจำ, สถานะ, ข้อมูลเทคนิค
- **สถานะ**: available, booked, maintenance

### 2. การจองรถ
- **สร้างการจองใหม่**: เลือกรถ, กำหนดวันที่, ข้อมูลลูกค้า
- **ดูรายการจอง**: แสดงสถานะและรายละเอียด
- **แก้ไขการจอง**: เปลี่ยนรถ, อัพเดตข้อมูล
- **ยืนยันการจอง**: เปลี่ยนสถานะจาก pending เป็น confirmed

### 3. ข้อมูลลูกค้า
- **ข้อมูลส่วนตัว**: ชื่อ, อีเมล, เบอร์โทร
- **ข้อมูลเอกสาร**: บัตรประชาชน, ใบขับขี่
- **ที่อยู่**: ข้อมูลที่อยู่ครบถ้วน

### 4. สัญญาเช่า
- **สัญญาภาษาไทย**: สำหรับลูกค้าชาวไทย
- **สัญญาภาษาอังกฤษ**: สำหรับลูกค้าต่างชาติ
- **รายละเอียดครบถ้วน**: เงื่อนไข, ราคา, เงินมัดจำ

## Mock Data Structure

### รถยนต์ (Cars)
```javascript
{
  id: 1,
  name: "TOYOTA CAMRY",
  years: "2022-2024",
  owner: "Admin A",
  licensePlate: "กข-1234",
  status: "available",
  dailyRate: 1200,
  deposit: 5000,
  fuelType: "Gasoline",
  transmission: "Automatic",
  seats: 5,
  color: "#FA7976"
}
```

### การจอง (Bookings)
```javascript
{
  id: 1,
  name: "สมชาย ใจดี",
  carIndex: 0,
  status: "confirmed",
  customerInfo: { /* ข้อมูลลูกค้า */ },
  bookingInfo: { /* ข้อมูลการจอง */ },
  paymentInfo: { /* ข้อมูลการชำระเงิน */ }
}
```

### ลูกค้า (Customers)
```javascript
{
  id: 1,
  name: "สมชาย ใจดี",
  email: "somchai@email.com",
  phone: "+66-81-234-5678",
  idCard: "1-2345-67890-12-3",
  address: { /* ที่อยู่ */ },
  drivingLicense: { /* ใบขับขี่ */ }
}
```

## การใช้งาน

### 1. สร้างการจองใหม่
1. คลิกปุ่ม "New Schedule"
2. เลือกรถที่ต้องการจอง (Drag & Drop หรือคลิกเลือก)
3. กรอกข้อมูลการจอง:
   - วันที่รับ-คืนรถ
   - เวลารับ-คืนรถ
   - ที่อยู่รับ-คืนรถ
   - หมายเหตุ
4. กรอกข้อมูลลูกค้า:
   - ชื่อ
   - อีเมล
   - เบอร์โทร
5. เลือกประเภทสัญญา (ไทย/อังกฤษ)
6. คลิก "Create"

### 2. ดูรายการจอง
- แสดงรายการจองทั้งหมดในปฏิทิน
- คลิกที่รายการเพื่อดูรายละเอียด
- แสดงสถานะ: ✅ ยืนยันแล้ว / ⏳ รอยืนยัน

### 3. แก้ไขการจอง
1. คลิกที่รายการจอง
2. คลิกปุ่ม "Change car" เพื่อเปลี่ยนรถ
3. เลือกรถใหม่
4. คลิก "Change car" เพื่อยืนยัน

### 4. ดูสัญญา
1. คลิกที่รายการจอง
2. คลิกปุ่ม "View contract data"
3. ดูรายละเอียดสัญญาและเงื่อนไข

## ไฟล์ Mock Data

### `/src/data/mockData.js`
ไฟล์หลักที่เก็บ mock data ทั้งหมด:
- `mockCars`: ข้อมูลรถยนต์
- `mockCustomers`: ข้อมูลลูกค้า
- `mockBookings`: ข้อมูลการจอง
- `mockAvailableCars`: รายการรถที่ใช้ได้
- `mockContractTemplates`: เทมเพลตสัญญา
- `mockLocations`: รายการสถานที่
- `mockTimeSlots`: รายการเวลา

## การปรับแต่ง Mock Data

### เพิ่มรถใหม่
```javascript
// ใน mockData.js
export const mockCars = [
  // ... รถเดิม
  {
    id: 8,
    name: "BMW X5",
    years: "2023-2024",
    owner: "Admin H",
    licensePlate: "กข-9999",
    status: "available",
    dailyRate: 2000,
    deposit: 8000,
    fuelType: "Gasoline",
    transmission: "Automatic",
    seats: 7,
    color: "#000000"
  }
];
```

### เพิ่มลูกค้าใหม่
```javascript
// ใน mockData.js
export const mockCustomers = [
  // ... ลูกค้าเดิม
  {
    id: 6,
    name: "สมหมาย ดีใจ",
    email: "sommai@email.com",
    phone: "+66-86-789-0123",
    idCard: "6-7890-12345-67-8",
    address: { /* ที่อยู่ */ },
    drivingLicense: { /* ใบขับขี่ */ }
  }
];
```

## สถานะการจอง

- **pending**: รอยืนยันการจอง
- **confirmed**: ยืนยันการจองแล้ว
- **cancelled**: ยกเลิกการจอง
- **completed**: จองเสร็จสิ้น

## การคำนวณราคา

```javascript
// ตัวอย่างการคำนวณ
const totalAmount = dailyRate * totalDays;
const finalTotal = totalAmount + deliveryFee;
const deposit = car.deposit; // เงินมัดจำ
```

## การพัฒนาเพิ่มเติม

### เพิ่มฟีเจอร์ใหม่
1. สร้าง mock data สำหรับฟีเจอร์ใหม่
2. อัพเดต UI components
3. เพิ่มฟังก์ชันการทำงาน
4. ทดสอบกับ mock data

### เชื่อมต่อ API จริง
1. แทนที่ mock data ด้วย API calls
2. ใช้ state management (Redux)
3. เพิ่ม error handling
4. เพิ่ม loading states

## การทดสอบ

### ทดสอบการจอง
1. สร้างการจองใหม่
2. ตรวจสอบข้อมูลในปฏิทิน
3. ตรวจสอบรายการจอง
4. ทดสอบการแก้ไข

### ทดสอบสัญญา
1. ดูรายละเอียดสัญญา
2. ตรวจสอบการคำนวณราคา
3. ทดสอบสัญญาภาษาไทย/อังกฤษ

## ฟีเจอร์ใหม่ที่เพิ่มเข้ามา

### 1. Utility Functions (`/src/utils/bookingUtils.js`)
- **calculateDays**: คำนวณจำนวนวันระหว่างวันที่
- **calculateTotalPrice**: คำนวณราคารวม
- **isCarAvailable**: ตรวจสอบว่ารถว่างหรือไม่
- **validateBookingData**: ตรวจสอบความถูกต้องของข้อมูล
- **formatCurrency**: จัดรูปแบบราคาเป็นสกุลเงินบาท
- **generateContractData**: สร้างข้อมูลสัญญา

### 2. Price Display Component (`/src/components/PriceDisplay.jsx`)
- แสดงรายละเอียดราคาอย่างชัดเจน
- แสดงราคาต่อวัน, จำนวนวัน, ราคาเช่า
- แสดงค่าจัดส่งและเงินมัดจำ
- มีข้อความแนะนำเกี่ยวกับเงินมัดจำ

### 3. Booking Status Component (`/src/components/BookingStatus.jsx`)
- แสดงสถานะการจองด้วยสีและไอคอน
- รองรับสถานะ: confirmed, pending, cancelled, completed
- มีหลายรูปแบบ: Badge, Card, Normal

## การใช้งานฟีเจอร์ใหม่

### ใช้ Utility Functions
```javascript
import { calculateDays, validateBookingData, formatCurrency } from '@/utils/bookingUtils';

// คำนวณจำนวนวัน
const days = calculateDays('2024-01-01', '2024-01-05'); // 5

// ตรวจสอบข้อมูล
const validation = validateBookingData(bookingData);
if (!validation.isValid) {
  console.log('Errors:', validation.errors);
}

// จัดรูปแบบราคา
const price = formatCurrency(1500); // ฿1,500.00
```

### ใช้ Price Display Component
```javascript
import PriceDisplay from '@/components/PriceDisplay';

<PriceDisplay
  dailyRate={1200}
  totalDays={5}
  totalAmount={6000}
  deposit={5000}
  deliveryFee={200}
  showDetails={true}
/>
```

### ใช้ Booking Status Component
```javascript
import BookingStatus, { StatusBadge, StatusCard } from '@/components/BookingStatus';

// แสดงสถานะปกติ
<BookingStatus status="confirmed" />

// แสดงเป็น Badge
<StatusBadge status="pending" />

// แสดงเป็น Card
<StatusCard 
  status="confirmed" 
  title="การจองยืนยันแล้ว"
  description="รถพร้อมให้บริการในวันที่กำหนด"
/>
```

## หมายเหตุ

- Mock data นี้ใช้สำหรับการพัฒนาและทดสอบเท่านั้น
- ข้อมูลทั้งหมดเป็นข้อมูลจำลอง
- สามารถปรับแต่งได้ตามความต้องการ
- ควรเพิ่ม validation และ error handling เมื่อใช้งานจริง
- ฟีเจอร์ใหม่ช่วยให้ระบบมีความสมบูรณ์และใช้งานง่ายขึ้น
