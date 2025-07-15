# Console.log Management for Production

## ภาพรวม
ระบบนี้ใช้ logger utility เพื่อควบคุม console.log ใน production build

## วิธีการใช้งาน

### 1. ใช้ Logger Utility
แทนที่จะใช้ `console.log` โดยตรง ให้ใช้ `log` จาก logger utility:

```javascript
import { log } from '../utils/logger';

// แทนที่ console.log
log('Debug message:', data);
```

### 2. การ Build สำหรับ Production

#### วิธีที่ 1: ใช้ Script ที่มีอยู่
```bash
npm run build:prod
```

#### วิธีที่ 2: ใช้ Environment Variable
```bash
VITE_DEBUG_MODE=false npm run build
```

### 3. การเปิด/ปิด Debug Mode

#### Development (แสดง console.log)
```bash
npm run dev
# หรือ
VITE_DEBUG_MODE=true npm run dev
```

#### Production (ไม่แสดง console.log)
```bash
npm run build:prod
# หรือ
VITE_DEBUG_MODE=false npm run build
```

## Logger Functions

```javascript
import { log, error, warn, info, debug } from '../utils/logger';

log('General log message');
error('Error message');
warn('Warning message');
info('Info message');
debug('Debug message');
```

## การทำงาน

### Development Mode
- `import.meta.env.DEV = true`
- `VITE_DEBUG_MODE = true` (ถ้าตั้งค่า)
- แสดง console.log ทั้งหมด

### Production Mode
- `import.meta.env.DEV = false`
- `VITE_DEBUG_MODE = false` (default)
- ไม่แสดง console.log

## ไฟล์ที่อัพเดทแล้ว

### ไฟล์ที่ใช้ Logger
- `src/pages/BookingSuccess.jsx`
- `src/pages/Booking.jsx`
- `src/services/api.js`

### ไฟล์ที่สร้างใหม่
- `src/utils/logger.js` - Logger utility
- `package.json` - เพิ่ม build:prod script

## การทดสอบ

### ทดสอบ Development
```bash
npm run dev
# เปิด browser console จะเห็น log messages
```

### ทดสอบ Production
```bash
npm run build:prod
npm run preview
# เปิด browser console จะไม่เห็น log messages
```

## ข้อดี

1. **Performance**: ไม่มี console.log ใน production
2. **Security**: ไม่รั่วข้อมูล sensitive ผ่าน console
3. **Clean Code**: ใช้ logger utility แทน console.log โดยตรง
4. **Flexible**: สามารถเปิด/ปิด debug mode ได้ตามต้องการ

## หมายเหตุ

- ใน development mode จะแสดง console.log ปกติ
- ใน production mode จะไม่แสดง console.log เลย
- สามารถใช้ `VITE_DEBUG_MODE=true` เพื่อเปิด debug ใน production ได้
- Logger utility รองรับ log, error, warn, info, debug ทั้งหมด 