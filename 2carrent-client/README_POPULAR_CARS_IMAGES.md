# Popular Cars Images Update - 2CarRent Client

## Overview
อัพเดตรูปภาพรถยอดนิยมในหน้า Home.jsx ให้ดึงรูปจาก public/car-mock-popular/ มาแสดง

## Changes Made

### 1. Updated Popular Cars Data in Home.jsx

**Before:**
```jsx
const popularCars = [
  {
    car_model_id: 21,
    car_model_name: 'Honda City 1.0 4 Door',
    price_per_day: 1300,
    category_name: t('car.types.sedan'),
    is_active: 1,
    created_at: '2024-03-20'
  },
  // ...
];
```

**After:**
```jsx
const popularCars = [
  {
    car_model_id: 21,
    car_model_name: 'Honda City 1.0 4 Door',
    price_per_day: 1300,
    category_name: t('car.types.sedan'),
    is_active: 1,
    created_at: '2024-03-20',
    image: '/car-mock-popular/honda.png'
  },
  {
    car_model_id: 13,
    car_model_name: 'Toyota Fortuner',
    price_per_day: 2500,
    category_name: t('car.types.suv'),
    is_active: 1,
    created_at: '2024-03-20',
    image: '/car-mock-popular/Toyota-Fortuner.png'
  },
  {
    car_model_id: 45,
    car_model_name: 'BYD Atto 3',
    price_per_day: 2500,
    category_name: t('car.types.electric'),
    is_active: 1,
    created_at: '2024-03-20',
    image: '/car-mock-popular/BYD-Atto3.png'
  }
];
```

### 2. Updated CarCard Component

**Updated image source priority:**
```jsx
src={car.image || car.cover_image || (Array.isArray(car.image_path) && car.image_path.length > 0 ? car.image_path[0] : null) || getCarImage(car.car_model_id)}
```

**Priority order:**
1. `car.image` - รูปจาก public folder (ใหม่)
2. `car.cover_image` - รูป cover จาก API
3. `car.image_path[0]` - รูปแรกจาก image_path array
4. `getCarImage(car.car_model_id)` - รูป fallback

## Popular Cars Images

### Current Images:
1. **Honda City 1.0 4 Door** → `/car-mock-popular/honda.png`
2. **Toyota Fortuner** → `/car-mock-popular/Toyota-Fortuner.png`
3. **BYD Atto 3** → `/car-mock-popular/BYD-Atto3.png`

## File Structure

```
public/
└── car-mock-popular/
    ├── honda.png
    ├── Toyota-Fortuner.png
    └── BYD-Atto3.png
```

## Benefits

1. **Visual Appeal**: รูปภาพคุณภาพสูงจาก public folder
2. **Performance**: โหลดรูปจาก local เร็วกว่า API
3. **Consistency**: รูปภาพมาตรฐานเดียวกัน
4. **Fallback**: ยังคงมี fallback system สำหรับรูปที่ไม่มี

## Files Modified

- `src/pages/Home.jsx`: เพิ่ม image property ใน popularCars
- `src/components/cars/CarCard.jsx`: อัพเดต image source priority

## Future Considerations

- [ ] Add more popular car images
- [ ] Implement lazy loading for images
- [ ] Add image optimization
- [ ] Consider using WebP format for better performance
- [ ] Add image caching strategy 