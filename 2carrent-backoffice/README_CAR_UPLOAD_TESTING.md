# Car Upload Testing Guide

## 🚀 การทดสอบ Car Image Upload

### 📋 สิ่งที่ได้รับการอัปเดต:

#### 1. **Backend (CarController.js)**:
- ✅ ใช้ `imageMuti` field name (เหมือน CarModelController)
- ✅ รองรับ `images[]` field สำหรับ compatibility
- ✅ เพิ่มการตรวจสอบไฟล์ภาพ
- ✅ สร้าง directory `public/car/` อัตโนมัติ
- ✅ บันทึกไฟล์ด้วยชื่อที่ปลอดภัย

#### 2. **Frontend (cars/page.js)**:
- ✅ เปลี่ยนจาก `images[]` เป็น `imageMuti`
- ✅ เพิ่ม debugging logs ที่ละเอียด
- ✅ ปรับปรุงการแสดงผลรูปภาพในตาราง
- ✅ เพิ่มการแสดงรูปภาพปัจจุบันใน modal แก้ไข

#### 3. **Services (car.js)**:
- ✅ เพิ่ม debugging logs ที่ละเอียด
- ✅ แสดงข้อมูล FormData และ response
- ✅ เพิ่ม timeout และ error handling

## 🧪 วิธีทดสอบ:

### **Option 1: ทดสอบด้วย Test Script**

```bash
# ตรวจสอบการตั้งค่า
cd 2carrent-backoffice
node test-car-upload-simple.js
```

### **Option 2: ทดสอบใน Backoffice (แนะนำ)**

1. **เริ่มต้นเซิร์ฟเวอร์**:
   ```bash
   # Terminal 1 - API Server
   cd 2carrent_api
   npm start
   
   # Terminal 2 - Backoffice
   cd 2carrent-backoffice
   npm run dev
   ```

2. **ทดสอบสร้างรถใหม่**:
   - เปิด http://localhost:3000
   - Login เข้าระบบ
   - ไปที่ Cars → Add Car
   - เลือก car model
   - กรอก license plate
   - อัปโหลดรูปภาพ (1-5 รูป)
   - บันทึก

3. **ทดสอบแก้ไขรถ**:
   - คลิก "แก้ไข" ในตาราง
   - ดูรูปภาพปัจจุบัน
   - อัปโหลดรูปภาพใหม่
   - บันทึก

### **Option 3: ทดสอบด้วย API Script**

```bash
# ทดสอบ API โดยตรง
cd 2carrent_api
node test-car-basic.js
```

## 🔍 การ Debug:

### **1. ตรวจสอบ Console Logs:**

**Frontend Logs:**
```javascript
// ดูใน browser console
=== Image Upload Debug ===
Image inputs: [...]
Processing image 1: {name: "car.jpg", size: 123456, type: "image/jpeg"}
Total images to upload: 2
New images will be uploaded

=== FormData Debug ===
FormData entries:
car_model_id: 1
license_plate: TEST123
vin: TESTVIN123456
is_active: true
imageMuti: File(car.jpg, 123456 bytes, image/jpeg)
imageMuti: File(car2.jpg, 98765 bytes, image/jpeg)
=== End FormData Debug ===
```

**Backend Logs:**
```bash
# ดูใน API server console
=== CREATE CAR REQUEST ===
Request body: {...}
Request files: { imageMuti: [File] }
Available files: ['imageMuti']
Processing imageMuti field...
Processing 2 images...
Saving image: /car/1741596243781_0_car.jpg
Image saved successfully: /car/1741596243781_0_car.jpg
Final image paths: ["/car/1741596243781_0_car.jpg", "/car/1741596243781_1_car2.jpg"]
```

### **2. ตรวจสอบ Database:**

```sql
-- ตรวจสอบ car record
SELECT car_id, license_plate, image_path FROM cars WHERE license_plate = 'TEST123';

-- ผลลัพธ์ที่คาดหวัง:
-- image_path: ["/car/1741596243781_0_car.jpg", "/car/1741596243781_1_car2.jpg"]
```

### **3. ตรวจสอบไฟล์:**

```bash
# ตรวจสอบไฟล์ใน public/car/
ls -la 2carrent_api/public/car/

# ตรวจสอบ URL ของรูปภาพ
curl http://localhost:7200/car/1741596243781_0_car.jpg
```

## 🎯 ผลลัพธ์ที่คาดหวัง:

### **✅ สำเร็จ:**
- รูปภาพถูกบันทึกใน `public/car/`
- Database `image_path` มี JSON array
- Frontend แสดงรูปภาพในตาราง
- รูปภาพแสดงใน modal แก้ไข
- รูปภาพเข้าถึงได้ผ่าน URL

### **❌ ล้มเหลว:**
- Console แสดง error messages
- ไฟล์ไม่ถูกบันทึกใน `public/car/`
- Database `image_path` เป็น null หรือ empty
- Frontend ไม่แสดงรูปภาพ

## 🔧 การแก้ไขปัญหา:

### **ปัญหา 1: รูปภาพไม่อัปโหลด**
```bash
# ตรวจสอบ directory permissions
chmod 755 2carrent_api/public/car

# ตรวจสอบ middleware configuration
# ใน app.js ต้องมี:
app.use(fileUpload({
  useTempFiles: false,
  parseNested: true,
  preserveExtension: true,
  safeFileNames: true
}));
```

### **ปัญหา 2: Authentication Error**
```bash
# ตรวจสอบ token ใน localStorage
# เปิด browser console และพิมพ์:
localStorage.getItem('user')
```

### **ปัญหา 3: CORS Error**
```bash
# ตรวจสอบ CORS configuration ใน app.js
app.use(cors({
  origin: true,
  credentials: true
}));
```

## 📊 การทดสอบที่ครอบคลุม:

### **Test Cases:**

1. **สร้างรถใหม่พร้อมรูปภาพ**:
   - ✅ อัปโหลด 1 รูป
   - ✅ อัปโหลดหลายรูป
   - ✅ ไม่อัปโหลดรูปภาพ

2. **แก้ไขรถที่มีรูปภาพ**:
   - ✅ เพิ่มรูปภาพใหม่
   - ✅ แทนที่รูปภาพทั้งหมด
   - ✅ ไม่เปลี่ยนรูปภาพ (keep existing)

3. **แก้ไขรถที่ไม่มีรูปภาพ**:
   - ✅ เพิ่มรูปภาพใหม่
   - ✅ ไม่เพิ่มรูปภาพ

4. **การแสดงผล**:
   - ✅ รูปภาพแสดงในตาราง
   - ✅ รูปภาพแสดงใน modal
   - ✅ แสดงจำนวนรูปภาพเพิ่มเติม

## 📝 Checklist:

- [ ] API server ทำงาน (port 7200)
- [ ] Backoffice server ทำงาน (port 3000)
- [ ] Login เข้าระบบได้
- [ ] อัปโหลดรูปภาพได้
- [ ] รูปภาพบันทึกใน `public/car/`
- [ ] Database `image_path` มีข้อมูล
- [ ] Frontend แสดงรูปภาพ
- [ ] แก้ไขรูปภาพได้
- [ ] ไม่มี console errors

---

**Status: ✅ READY FOR TESTING**
**Last Updated: [Current Date]** 