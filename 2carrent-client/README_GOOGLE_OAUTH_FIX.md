# แก้ไข Google OAuth Error: redirect_uri_mismatch

## ปัญหา
```
Access blocked: This app's request is invalid
Error 400: redirect_uri_mismatch
```

## สาเหตุ
เกิดจาก Google OAuth configuration ที่ไม่ตรงกันระหว่าง:
1. **Frontend**: ใช้ `redirect_uri: window.location.origin`
2. **Google Console**: ไม่ได้ตั้งค่า redirect URI ให้ตรงกัน

## วิธีแก้ไข

### 1. แก้ไข Frontend Code
ลบ `redirect_uri` ออกจาก Google OAuth configuration:

#### Login.jsx
```javascript
const client = google.accounts.oauth2.initTokenClient({
  client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
  scope: 'email profile',
  // ลบ redirect_uri ออก
  callback: async (response) => {
    // ...
  }
});
```

#### Register.jsx
```javascript
const client = google.accounts.oauth2.initTokenClient({
  client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
  scope: 'email profile',
  // ลบ redirect_uri ออก
  callback: async (response) => {
    // ...
  }
});
```

### 2. ตั้งค่า Google Console
1. ไปที่ [Google Cloud Console](https://console.cloud.google.com/)
2. เลือกโปรเจค
3. ไปที่ **APIs & Services** > **Credentials**
4. แก้ไข OAuth 2.0 Client ID
5. เพิ่ม **Authorized JavaScript origins**:
   - `http://localhost:5173` (development)
   - `https://yourdomain.com` (production)
6. เพิ่ม **Authorized redirect URIs**:
   - `http://localhost:5173` (development)
   - `https://yourdomain.com` (production)

### 3. ตรวจสอบ Environment Variables
ตรวจสอบ `vite.config.js`:
```javascript
'import.meta.env.VITE_GOOGLE_CLIENT_ID': JSON.stringify('your-client-id'),
```

## การทำงานใหม่

### Development
- ใช้ `http://localhost:5173` เป็น origin
- ไม่มี redirect URI (ใช้ popup)

### Production
- ใช้ domain จริงเป็น origin
- ไม่มี redirect URI (ใช้ popup)

## ข้อดีของการแก้ไข

1. **ไม่มี redirect**: ใช้ popup แทน redirect
2. **ปลอดภัย**: ไม่มี redirect URI ที่อาจรั่ว
3. **ง่าย**: ไม่ต้องตั้งค่า redirect URI ใน Google Console
4. **ยืดหยุ่น**: ทำงานได้ทั้ง development และ production

## การทดสอบ

### Development
```bash
npm run dev
# เปิด http://localhost:5173
# ทดสอบ Google Login
```

### Production
```bash
npm run build
npm run preview
# ทดสอบ Google Login
```

## หมายเหตุ

- ระบบจะใช้ popup สำหรับ Google OAuth
- ไม่ต้องตั้งค่า redirect URI ใน Google Console
- ทำงานได้ทั้ง development และ production โดยอัตโนมัติ 