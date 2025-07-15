# Authentication Fix for Car Creation

## Issue Description
Car creation from the UI is failing with `401 Unauthorized` errors because the authentication token is not being properly sent with requests.

## Root Cause Analysis

### 1. Token Storage Issue
**Problem**: The frontend services were using different axios instances that didn't properly include authentication tokens.

**Evidence**:
```
❌ verifyToken - Token not found in database
🔍 verifyToken - Looking for token: eyJhbGciOiJIUzI1NiIs...
POST /api/v1/auth/logout 401 174.238 ms - 111
❌ verifyToken - Token not found in database
🔍 verifyToken - Looking for token: eyJhbGciOiJIUzI1NiIs...
GET /api/v1/admins/car?page=1&limit=20&search= 401 159.489 ms - 111
```

### 2. Multiple Axios Instances
**Problem**: Different services were using different axios configurations:
- `auth.service.js` - Had proper token handling
- `car.js` - Was using basic axios without token
- `carmodel.js` - Was using basic axios without token

## Fixes Applied

### 1. Updated Car Service (`src/services/car.js`)
```javascript
// Added request interceptor to ensure token is included
const api = axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:7200'}/api/v1`,
    timeout: 50000,
    headers: {
        'Content-Type': 'application/json',
    }
});

// Add request interceptor to include token
api.interceptors.request.use(async (config) => {
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user?.token) {
            config.headers['Authorization'] = `Bearer ${user.token}`;
            console.log('=== Adding token to request ===');
            console.log('Token:', user.token.substring(0, 20) + '...');
            console.log('URL:', config.url);
            console.log('Method:', config.method);
            console.log('===============================');
        } else {
            console.log('=== No token found ===');
            console.log('User from localStorage:', user);
            console.log('========================');
        }
        return config;
    } catch (error) {
        console.error('Error in request interceptor:', error);
        return Promise.reject(error);
    }
});
```

### 2. Updated Car Model Service (`src/services/carmodel.js`)
```javascript
// Added same authentication pattern as car service
const api = axios.create({
    baseURL: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:7200'}/api/v1`,
    timeout: 50000,
    headers: {
        'Content-Type': 'application/json',
    }
});

// Add request interceptor to include token
api.interceptors.request.use(async (config) => {
    try {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user?.token) {
            config.headers['Authorization'] = `Bearer ${user.token}`;
            console.log('=== CarModel: Adding token to request ===');
            console.log('Token:', user.token.substring(0, 20) + '...');
            console.log('URL:', config.url);
            console.log('Method:', config.method);
            console.log('==========================================');
        } else {
            console.log('=== CarModel: No token found ===');
            console.log('User from localStorage:', user);
            console.log('=====================================');
        }
        return config;
    } catch (error) {
        console.error('Error in car model request interceptor:', error);
        return Promise.reject(error);
    }
});
```

## Authentication Flow

### Backend Authentication Process
1. **Login**: User logs in with email/password
2. **Token Generation**: JWT token is created
3. **Token Storage**: Token is saved to `access_token` table
4. **Response**: Token is sent back to frontend

### Frontend Authentication Process
1. **Login**: Frontend sends credentials to `/auth/login`
2. **Token Storage**: Token is stored in localStorage as `user.token`
3. **Request Interceptor**: All API calls include `Authorization: Bearer <token>`
4. **Backend Verification**: Middleware checks token in `access_token` table

### Backend Token Verification
```javascript
// In middleware/auth.js
const tokenRecord = await knex.knex("access_token")
    .where({ token: token })
    .first();

if (!tokenRecord) {
    console.log('❌ verifyToken - Token not found in database');
    return res.status(401).json({
        success: false,
        message: "โทเค็นไม่ถูกต้องหรือหมดอายุ"
    });
}
```

## Testing Steps

### Step 1: Test Authentication
```bash
cd 2carrent-backoffice
node test-auth-token.js
```

**Expected Output**:
```
=== Testing Authentication Token ===
1. Testing login to get token
Login status: 200
Token received: eyJhbGciOiJIUzI1NiIs...

2. Testing car API with token
Car API status: 200
Car API response: { status: true, response: { data: [...] } }

3. Testing car creation with token
Create car status: 200
Create car response: { status: true, data: { car_id: 255, ... } }

4. Testing car API without token (should fail)
✅ Correctly failed without token: 401
Error message: โทเค็นไม่ถูกต้องหรือหมดอายุ

✅ Authentication test completed!
```

### Step 2: Test Frontend Login
1. Go to `http://localhost:3000/login`
2. Login with valid credentials
3. Check browser console for:
   - `=== Adding token to request ===`
   - `Token: eyJhbGciOiJIUzI1NiIs...`
   - `URL: /api/v1/admins/car`
   - `Method: GET`

### Step 3: Test Car Creation
1. Go to `http://localhost:3000/cars`
2. Click "เพิ่มข้อมูลรถ"
3. Fill the form and submit
4. Check console for authentication logs

## Debug Commands

### Check Token in Database
```sql
SELECT * FROM access_token ORDER BY update_as DESC LIMIT 5;
```

### Check localStorage
```javascript
// In browser console
console.log('User:', JSON.parse(localStorage.getItem('user')));
console.log('Token:', JSON.parse(localStorage.getItem('user'))?.token);
```

### Test API with Token
```bash
# Get token from localStorage and test
curl -H "Authorization: Bearer YOUR_TOKEN" \
     http://localhost:7200/api/v1/admins/car
```

## Common Issues and Solutions

### Issue 1: "Token not found in database"
**Causes**:
- User not properly logged in
- Token not stored in localStorage
- Token expired
- Different JWT secrets between environments

**Solutions**:
1. Re-login to get fresh token
2. Check localStorage for user data
3. Verify JWT_SECRET environment variable
4. Clear browser cache and cookies

### Issue 2: "No token found" in console
**Causes**:
- User not logged in
- localStorage cleared
- Token expired

**Solutions**:
1. Go to login page and authenticate
2. Check if user data exists in localStorage
3. Verify login response contains token

### Issue 3: "401 Unauthorized" on all requests
**Causes**:
- Token not being sent with requests
- Token invalid or expired
- Backend authentication middleware issue

**Solutions**:
1. Check request headers in Network tab
2. Verify token is being added by interceptor
3. Test with Postman to isolate frontend/backend issue

## Files Modified

### Frontend (2carrent-backoffice)
- `src/services/car.js` - Added authentication interceptor
- `src/services/carmodel.js` - Added authentication interceptor
- `test-auth-token.js` - Created authentication test script

### Backend (2carrent_api)
- `middleware/auth.js` - Enhanced logging for debugging
- `controllers/auth.controller.js` - Token storage in access_token table

## Verification Checklist

- [ ] User can login successfully
- [ ] Token is stored in localStorage
- [ ] Token is saved in access_token table
- [ ] Request interceptor adds Authorization header
- [ ] Backend middleware finds token in database
- [ ] Car API calls work with authentication
- [ ] Car creation works from UI
- [ ] No 401 errors in console

## Next Steps

1. **Test authentication flow** with the provided test script
2. **Verify login** works and stores token properly
3. **Test car creation** from the UI
4. **Check console logs** for authentication messages
5. **Monitor backend logs** for token verification

## Notes

- All API calls now include proper authentication
- Token verification happens on both frontend and backend
- Enhanced logging helps identify authentication issues
- Test script validates the complete authentication flow
- Backend stores tokens in `access_token` table for verification 