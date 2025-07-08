# Authentication System with Access Token Table

## Overview
ระบบ authentication ใหม่ใช้ access_token table เพื่อเก็บ token และตรวจสอบการเข้าถึง API

## Database Setup
รัน SQL script เพื่อสร้าง access_token table:
```sql
-- Run this in your database
CREATE TABLE IF NOT EXISTS `access_token` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `token` text NOT NULL,
  `user_id` int(11) NOT NULL,
  `update_as` datetime NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `token` (`token`(255))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_general_ci;
```

## API Endpoints

### Login
```
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "admin123"
}
```

### Logout
```
POST /api/v1/auth/logout
Authorization: Bearer <token>
```

### Check Token
```
GET /api/v1/auth/
Authorization: Bearer <token>
```

## Protected Endpoints
ทุก endpoint ที่ใช้ `verifyToken` middleware จะต้องมี Authorization header:
```
Authorization: Bearer <token>
```

## Testing
รัน test script เพื่อทดสอบระบบ:
```bash
cd 2carrent_api
node test-auth-system.js
```

## Features
- ✅ Token ถูกเก็บใน access_token table
- ✅ ลบ token เก่าออกเมื่อ login ใหม่
- ✅ ลบ token เมื่อ logout
- ✅ ตรวจสอบ token จาก database ก่อนใช้งาน
- ✅ Categories API ใช้ authentication
- ✅ Backoffice เรียก logout API เมื่อ logout

## Security
- Token จะถูกลบออกจาก database เมื่อ logout
- ระบบจะลบ token เก่าออกเมื่อ login ใหม่
- ตรวจสอบ token จาก database แทนการตรวจสอบ JWT อย่างเดียว 