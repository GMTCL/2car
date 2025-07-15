# Backoffice API Endpoints for Postman

## Base URL
```
http://localhost:7200/api/v1
```

## Authentication
```
Headers:
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json
```

## 1. Authentication Endpoints

### Login
```
POST /auth/login
Body: {
  "email": "admin@example.com",
  "password": "password"
}
```

### Register
```
POST /auth/register
Body: {
  "email": "user@example.com",
  "password": "password",
  "first_name": "John",
  "last_name": "Doe"
}
```

### Get Current User
```
GET /auth/me
Headers: Authorization: Bearer YOUR_TOKEN
```

### Logout
```
POST /auth/logout
Headers: Authorization: Bearer YOUR_TOKEN
```

## 2. Car Management Endpoints

### Get All Cars
```
GET /admins/car
Headers: Authorization: Bearer YOUR_TOKEN
Query: ?page=1&limit=10&search=ABC123&car_model_id=1&is_active=1
```

### Get Car by ID
```
GET /admins/car/:car_id
Headers: Authorization: Bearer YOUR_TOKEN
```

### Create Car
```
POST /admins/car
Headers: Authorization: Bearer YOUR_TOKEN
Body: FormData
- car_model_id: 1
- license_plate: "ABC123"
- vin: "123456789"
- is_active: "true"
- images[]: [File]
```

### Update Car
```
PATCH /admins/car/:car_id
Headers: Authorization: Bearer YOUR_TOKEN
Body: FormData
- car_model_id: 1
- license_plate: "ABC123"
- vin: "123456789"
- is_active: "true"
- images[]: [File]
```

### Delete Car
```
DELETE /admins/car/:car_id
Headers: Authorization: Bearer YOUR_TOKEN
```

### Test Car API
```
GET /admins/car/test
Headers: Authorization: Bearer YOUR_TOKEN
```

## 3. Car Model Management Endpoints

### Get All Car Models
```
GET /admins/car_model
Headers: Authorization: Bearer YOUR_TOKEN
```

### Get Car Model by ID
```
GET /admins/car_model/:car_model_id
Headers: Authorization: Bearer YOUR_TOKEN
```

### Create Car Model
```
POST /admins/car_model
Headers: Authorization: Bearer YOUR_TOKEN
Body: FormData
- category_id: 1
- car_model_name: "Toyota Camry"
- price_per_day: 1000
- description: "Description"
- image: [File]
- imageMuti: [Files]
```

### Update Car Model
```
PATCH /admins/car_model/:car_model_id
Headers: Authorization: Bearer YOUR_TOKEN
Body: FormData
```

### Delete Car Model
```
DELETE /admins/car_model/:car_model_id
Headers: Authorization: Bearer YOUR_TOKEN
```

### Get Car Models by Category
```
GET /admins/car_model/category/:category_id
Headers: Authorization: Bearer YOUR_TOKEN
```

### Filter Car Models
```
POST /admins/car_model/filter
Headers: Authorization: Bearer YOUR_TOKEN
Body: {
  "category_id": 1,
  "price_min": 500,
  "price_max": 2000
}
```

## 4. Category Management Endpoints

### Get All Categories
```
GET /admins/categories
Headers: Authorization: Bearer YOUR_TOKEN
```

### Get Category by ID
```
GET /admins/categories/:category_id
Headers: Authorization: Bearer YOUR_TOKEN
```

### Create Category
```
POST /admins/categories
Headers: Authorization: Bearer YOUR_TOKEN
Body: FormData
- category_name: "Sedan"
- is_active: "1"
- image: [File]
```

### Update Category
```
PATCH /admins/categories/:category_id
Headers: Authorization: Bearer YOUR_TOKEN
Body: FormData
```

### Delete Category
```
DELETE /admins/categories/:category_id
Headers: Authorization: Bearer YOUR_TOKEN
```

## 5. Booking Management Endpoints

### Get All Bookings
```
GET /admins/booking
Headers: Authorization: Bearer YOUR_TOKEN
```

### Get Booking by ID
```
GET /admins/booking/:booking_id
Headers: Authorization: Bearer YOUR_TOKEN
```

### Create Booking
```
POST /admins/booking
Headers: Authorization: Bearer YOUR_TOKEN
Body: {
  "car_id": 1,
  "start_date": "2024-01-01",
  "end_date": "2024-01-03",
  "customer_name": "John Doe",
  "customer_phone": "0812345678"
}
```

### Update Booking Status
```
PATCH /admins/booking/:booking_id/status
Headers: Authorization: Bearer YOUR_TOKEN
Body: {
  "status": "approved"
}
```

### Approve Booking
```
POST /admins/booking/:booking_id/approve
Headers: Authorization: Bearer YOUR_TOKEN
```

### Reject Booking
```
POST /admins/booking/:booking_id/reject
Headers: Authorization: Bearer YOUR_TOKEN
```

### Complete Booking
```
POST /admins/booking/:booking_id/complete
Headers: Authorization: Bearer YOUR_TOKEN
```

### Cancel Booking
```
POST /admins/booking/:booking_id/cancel
Headers: Authorization: Bearer YOUR_TOKEN
```

### Get Pending Bookings
```
GET /admins/booking/pending/list
Headers: Authorization: Bearer YOUR_TOKEN
```

### Get Booking Stats
```
GET /admins/booking/stats
Headers: Authorization: Bearer YOUR_TOKEN
```

### Check Car Availability
```
POST /admins/booking/check-availability
Headers: Authorization: Bearer YOUR_TOKEN
Body: {
  "car_id": 1,
  "start_date": "2024-01-01",
  "end_date": "2024-01-03"
}
```

## 6. Location Management Endpoints

### Get All Locations
```
GET /admins/location
Headers: Authorization: Bearer YOUR_TOKEN
```

### Create Location
```
POST /admins/location
Headers: Authorization: Bearer YOUR_TOKEN
Body: {
  "location_name": "Bangkok",
  "address": "Bangkok, Thailand"
}
```

## 7. Hot Deals Endpoints

### Get All Hot Deals
```
GET /admins/hot-deals
Headers: Authorization: Bearer YOUR_TOKEN
```

### Create Hot Deal
```
POST /admins/hot-deals
Headers: Authorization: Bearer YOUR_TOKEN
Body: FormData
```

## 8. Profile Management Endpoints

### Get Profile
```
GET /admins/profile
Headers: Authorization: Bearer YOUR_TOKEN
```

### Update Profile
```
PATCH /admins/profile
Headers: Authorization: Bearer YOUR_TOKEN
Body: FormData
```

## 9. Menu Endpoints

### Get Menu
```
GET /admin/menu
Headers: Authorization: Bearer YOUR_TOKEN
```

## 10. Role Management Endpoints

### Get All Roles
```
GET /admin/role
Headers: Authorization: Bearer YOUR_TOKEN
```

### Create Role
```
POST /admin/role
Headers: Authorization: Bearer YOUR_TOKEN
Body: {
  "role_name": "Admin",
  "permissions": ["read", "write"]
}
```

## 11. Rental Conditions Endpoints

### Get Rental Conditions
```
GET /rental-conditions
Headers: Authorization: Bearer YOUR_TOKEN
```

### Create Rental Condition
```
POST /rental-conditions
Headers: Authorization: Bearer YOUR_TOKEN
Body: {
  "title": "Terms and Conditions",
  "content": "Rental terms..."
}
```

## 12. Package Endpoints

### Get All Packages
```
GET /package
Headers: Authorization: Bearer YOUR_TOKEN
```

### Create Package
```
POST /package
Headers: Authorization: Bearer YOUR_TOKEN
Body: {
  "package_name": "Weekend Special",
  "description": "Weekend rental package"
}
```

## Testing Tips

### 1. Get Token First
```bash
POST http://localhost:7200/api/v1/auth/login
Body: {
  "email": "admin@example.com",
  "password": "password"
}
```

### 2. Use Token in Headers
```
Authorization: Bearer YOUR_TOKEN_HERE
```

### 3. For File Uploads
- Use `FormData` instead of JSON
- Set `Content-Type` to `multipart/form-data`
- Include files in the request

### 4. Common Status Codes
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `401`: Unauthorized
- `404`: Not Found
- `500`: Server Error

### 5. Response Format
```json
{
  "status": true,
  "data": {...},
  "msg": "Success message"
}
``` 