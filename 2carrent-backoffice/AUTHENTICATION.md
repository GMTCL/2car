# Authentication System - 2CarRent Backoffice

## Overview
ระบบ Authentication สำหรับ 2CarRent Backoffice ที่ใช้ React Context และ Next.js

## Features
- ✅ Token-based authentication
- ✅ Automatic route protection
- ✅ Redirect to login if not authenticated
- ✅ Redirect to dashboard if already authenticated
- ✅ Loading states during authentication check
- ✅ Logout functionality
- ✅ Token validation on app startup

## Components

### AuthProvider (`src/context/AuthContext.jsx`)
Context provider ที่จัดการ authentication state ทั้งหมด

**Features:**
- ตรวจสอบ token เมื่อ app เริ่มต้น
- จัดการ login/logout
- Redirect อัตโนมัติตาม authentication status
- Loading state management

**Usage:**
```jsx
import { useAuth } from '@/context/AuthContext';

const { user, login, logout, loading } = useAuth();
```

### ProtectedRoute (`src/components/ProtectedRoute.jsx`)
Component wrapper สำหรับหน้าเพจที่ต้องการ authentication

**Usage:**
```jsx
import ProtectedRoute from '@/components/ProtectedRoute';

export default function MyPage() {
    return (
        <ProtectedRoute>
            <div>Protected content here</div>
        </ProtectedRoute>
    );
}
```

### LoadingSpinner (`src/components/LoadingSpinner.jsx`)
Component สำหรับแสดง loading state

## How it works

### 1. App Startup
เมื่อ app เริ่มต้น AuthProvider จะ:
1. ตรวจสอบ token ใน localStorage
2. ถ้ามี token จะเรียก API `/auth/me` เพื่อตรวจสอบความถูกต้อง
3. ถ้า token ถูกต้อง จะ set user state
4. ถ้า token ไม่ถูกต้อง จะลบ token และ redirect ไป login

### 2. Route Protection
- ทุกหน้า (ยกเว้น `/login`) จะถูก protect โดย AuthProvider
- ถ้าไม่มี token จะ redirect ไป `/login` อัตโนมัติ
- ถ้ามี token และอยู่ที่ `/login` จะ redirect ไป `/dashboard`

### 3. Login Process
1. User กรอก email/password
2. เรียก API `/auth/login`
3. ถ้าสำเร็จ จะเก็บ token ใน localStorage
4. Redirect ไป `/dashboard` อัตโนมัติ

### 4. Logout Process
1. ลบ token จาก localStorage
2. Clear user state
3. Redirect ไป `/login`

## File Structure
```
src/
├── context/
│   └── AuthContext.jsx          # Authentication context
├── components/
│   ├── ProtectedRoute.jsx       # Route protection wrapper
│   └── LoadingSpinner.jsx       # Loading component
├── services/
│   └── auth.service.js          # Authentication API calls
├── middleware/
│   └── auth.js                  # Next.js middleware (disabled)
└── app/
    ├── layout.jsx               # Root layout with AuthProvider
    ├── login/
    │   └── page.js              # Login page
    └── dashboard/
        └── page.js              # Protected dashboard page
```

## API Endpoints
- `POST /auth/login` - Login
- `GET /auth/me` - Get current user profile

## Environment Variables
```env
NEXT_PUBLIC_API_URL=http://localhost:7200/api/v1
```

## Usage Examples

### Login Page
```jsx
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
    const { login, loading } = useAuth();
    
    const handleSubmit = async (email, password) => {
        const result = await login(email, password);
        if (result.success) {
            // Redirect handled automatically
        }
    };
}
```

### Protected Page
```jsx
import ProtectedRoute from '@/components/ProtectedRoute';

export default function MyPage() {
    return (
        <ProtectedRoute>
            <div>This content requires authentication</div>
        </ProtectedRoute>
    );
}
```

### Using Auth Context
```jsx
import { useAuth } from '@/context/AuthContext';

export default function MyComponent() {
    const { user, logout } = useAuth();
    
    return (
        <div>
            <p>Welcome, {user?.name}</p>
            <button onClick={logout}>Logout</button>
        </div>
    );
}
```

## Security Notes
- Token ถูกเก็บใน localStorage
- Token จะถูกตรวจสอบความถูกต้องทุกครั้งที่ app เริ่มต้น
- ถ้า token หมดอายุหรือไม่ถูกต้อง จะถูกลบออกอัตโนมัติ
- ทุก API call จะมี Authorization header พร้อม token 