# Sidebar Service Update

## การเปลี่ยนแปลง

อัพเดต sidebar ให้ใช้ service แทนการเรียก API โดยตรง เพื่อให้การจัดการ API calls เป็นมาตรฐานเดียวกันกับส่วนอื่นๆ ของแอพ

## ไฟล์ที่เปลี่ยนแปลง

### 1. สร้างไฟล์ใหม่: `src/services/menu.js`

```javascript
import api from './axios';

const menuService = {
    // ดึงข้อมูล menu จาก API
    async getMenu() {
        try {
            const response = await api.get('/admin/menu');
            return response.data;
        } catch (error) {
            console.error('Error fetching menu:', error);
            throw error;
        }
    },

    // สร้าง fallback menu data ในกรณีที่ API ไม่ทำงาน
    getFallbackMenu() {
        return {
            data: [
                // ... menu items
            ]
        };
    },

    // แปลง menu data เป็น tree structure
    buildMenuTree(menuItems) {
        // ... tree building logic
    }
};
```

### 2. อัพเดตไฟล์: `src/components/SidebarContent.js`

#### การเปลี่ยนแปลงหลัก:

1. **เพิ่ม import menuService**:
   ```javascript
   import menuService from '@/services/menu';
   ```

2. **แทนที่การเรียก API โดยตรง**:
   ```javascript
   // เดิม: เรียก fetch API โดยตรง
   const resp = await fetch('https://api.2carrent.com/api/v1/admin/menu', {
       headers: {
           'Content-Type': 'application/json',
           ...(token ? { 'Authorization': `Bearer ${token}` } : {})
       }
   });

   // ใหม่: ใช้ menu service
   const result = await menuService.getMenu();
   ```

3. **ใช้ service methods**:
   ```javascript
   // ใช้ buildMenuTree method
   const tree = menuService.buildMenuTree(result.data);
   
   // ใช้ fallback menu เมื่อเกิด error
   const fallbackResult = menuService.getFallbackMenu();
   const tree = menuService.buildMenuTree(fallbackResult.data);
   ```

## ประโยชน์ของการเปลี่ยนแปลง

### 1. **มาตรฐานเดียวกัน**
- ใช้ axios instance เดียวกันกับ service อื่นๆ
- มี request/response interceptors ที่จัดการ authentication และ error handling
- ใช้ base URL และ timeout settings เดียวกัน

### 2. **การจัดการ Error ที่ดีขึ้น**
- ใช้ axios interceptors ที่จัดการ 401 errors อัตโนมัติ
- มี fallback menu เมื่อ API ไม่ทำงาน
- Error handling ที่สอดคล้องกับ service อื่นๆ

### 3. **ง่ายต่อการบำรุงรักษา**
- แยก logic การเรียก API ออกจาก component
- สามารถแก้ไข API endpoint หรือ logic ได้ที่เดียว
- ง่ายต่อการ test และ debug

### 4. **ความปลอดภัย**
- ใช้ token management ที่สอดคล้องกัน
- ไม่ต้องจัดการ authentication ในแต่ละ component

## การใช้งาน

### การเรียกใช้ menu service:

```javascript
import menuService from '@/services/menu';

// ดึงข้อมูล menu
const menuData = await menuService.getMenu();

// สร้าง tree structure
const menuTree = menuService.buildMenuTree(menuData.data);

// ใช้ fallback menu
const fallbackMenu = menuService.getFallbackMenu();
```

### การเพิ่ม menu item ใหม่:

1. แก้ไขใน `menuService.getFallbackMenu()` เพื่อเพิ่ม fallback data
2. หรือเพิ่มในฐานข้อมูลผ่าน admin panel

## การทดสอบ

### 1. ทดสอบการโหลด menu ปกติ:
```javascript
// เปิด browser และดู console
// ควรเห็น menu โหลดปกติ
```

### 2. ทดสอบ fallback menu:
```javascript
// ปิด API server หรือเปลี่ยน URL ให้ผิด
// ควรเห็น fallback menu แสดงแทน
```

### 3. ทดสอบ authentication:
```javascript
// ลบ token จาก localStorage
// ควรเห็น fallback menu แสดงแทน
```

## หมายเหตุ

- Fallback menu จะแสดงเมื่อ API ไม่ทำงานหรือไม่มี token
- การเปลี่ยนแปลงนี้ไม่กระทบต่อ UI หรือ UX ของผู้ใช้
- ยังคงใช้ icons และ styling เดิม
- ง่ายต่อการเพิ่ม menu items ใหม่ในอนาคต 