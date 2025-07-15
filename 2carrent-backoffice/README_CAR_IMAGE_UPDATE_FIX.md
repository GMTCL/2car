# Car Image Update Fix

## ปัญหา

เมื่ออัพเดตข้อมูลรถ ถ้าไม่เลือกรูปภาพใหม่ ระบบจะลบรูปภาพเดิมออกไป ทำให้รูปภาพหายไป

## การแก้ไข

### 1. Frontend Changes (`src/app/cars/page.js`)

#### เพิ่ม flag `keep_existing_images`:

```javascript
// ในส่วน handleSubmit
let hasNewImages = false;
imageInputs.forEach((input, index) => {
    if (input.file) {
        formDataToSend.append('images[]', input.file);
        hasNewImages = true;
    }
});

// ถ้าไม่มีรูปภาพใหม่ ให้ส่ง flag เพื่อบอก backend ว่าให้เก็บรูปภาพเดิมไว้
if (!hasNewImages) {
    formDataToSend.append('keep_existing_images', 'true');
}
```

### 2. Backend Changes (`controllers/admins/CarController.js`)

#### อัพเดต update function:

```javascript
// เพิ่ม keep_existing_images ใน destructuring
const { car_model_id, license_plate, vin, is_active, keep_existing_images } = req.body;

// อัพเดตการจัดการ image_path
if (imagePaths.length > 0) {
    req.body.image_path = JSON.stringify(imagePaths);
    console.log('New images saved:', imagePaths);
} else if (keep_existing_images === 'true') {
    // Keep existing image_path if keep_existing_images flag is set
    if (existingData.image_path && existingData.image_path.length > 0) {
        // Convert back to relative paths for storage
        const relativePaths = existingData.image_path.map(url => {
            const baseUrlPattern = new RegExp(`^${baseUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
            return url.replace(baseUrlPattern, '');
        });
        req.body.image_path = JSON.stringify(relativePaths);
        console.log('Keeping existing images (flag set):', relativePaths);
    } else {
        req.body.image_path = JSON.stringify([]);
        console.log('No existing images to keep, setting empty array');
    }
} else {
    // If no new images and no flag, set empty array (delete all images)
    req.body.image_path = JSON.stringify([]);
    console.log('No new images and no keep flag, clearing all images');
}
```

## การทำงาน

### สถานการณ์ที่ 1: อัพเดตโดยไม่เลือกรูปภาพใหม่
1. Frontend ส่ง `keep_existing_images: 'true'`
2. Backend ตรวจสอบ flag นี้
3. ถ้ามีรูปภาพเดิมอยู่ จะเก็บรูปภาพเดิมไว้
4. ถ้าไม่มีรูปภาพเดิม จะตั้งค่าเป็น array ว่าง

### สถานการณ์ที่ 2: อัพเดตโดยเลือกรูปภาพใหม่
1. Frontend ส่งรูปภาพใหม่ใน `images[]`
2. Backend บันทึกรูปภาพใหม่
3. ลบรูปภาพเดิมและใช้รูปภาพใหม่แทน

### สถานการณ์ที่ 3: ลบรูปภาพทั้งหมด
1. Frontend ไม่ส่ง flag และไม่เลือกรูปภาพใหม่
2. Backend ตั้งค่า `image_path` เป็น array ว่าง
3. ลบรูปภาพทั้งหมด

## การทดสอบ

### Test Script: `test-car-image-update.js`

```bash
node test-car-image-update.js
```

#### ขั้นตอนการทดสอบ:

1. **สร้างรถใหม่พร้อมรูปภาพ**
   - สร้างรถพร้อมรูปภาพทดสอบ
   - ตรวจสอบว่ารูปภาพถูกบันทึก

2. **อัพเดตโดยไม่เลือกรูปภาพใหม่**
   - อัพเดตข้อมูลรถโดยไม่เลือกรูปภาพใหม่
   - ส่ง `keep_existing_images: 'true'`
   - ตรวจสอบว่ารูปภาพเดิมยังอยู่

3. **อัพเดตโดยเลือกรูปภาพใหม่**
   - อัพเดตข้อมูลรถพร้อมเลือกรูปภาพใหม่
   - ตรวจสอบว่ารูปภาพใหม่ถูกบันทึก

4. **ลบรูปภาพทั้งหมด**
   - อัพเดตโดยไม่ส่ง flag และไม่เลือกรูปภาพ
   - ตรวจสอบว่ารูปภาพถูกลบ

## ข้อดีของการแก้ไข

✅ **รักษารูปภาพเดิม** - ไม่สูญเสียรูปภาพเมื่ออัพเดตข้อมูลอื่น  
✅ **ความยืดหยุ่น** - สามารถเลือกรูปภาพใหม่หรือเก็บรูปภาพเดิมได้  
✅ **ความชัดเจน** - มี flag ที่ชัดเจนสำหรับการจัดการรูปภาพ  
✅ **Backward Compatibility** - ยังคงทำงานกับโค้ดเดิม  

## หมายเหตุ

- ต้องแน่ใจว่า backend server รันอยู่ที่ `http://localhost:7200`
- ต้องมี car model อย่างน้อย 1 รายการในฐานข้อมูล
- Test script จะสร้างและลบข้อมูลทดสอบอัตโนมัติ 