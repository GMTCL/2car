# Branch Data Update - 2CarRent Client

## Overview
อัพเดตข้อมูลสาขาในหน้า CarDetails.jsx ให้ตรงกับ Hero component เพื่อความสอดคล้องของข้อมูล

## Changes Made

### 1. Updated Branch Data in CarDetails.jsx

**Before:**
```jsx
const branches = [
  {
    id: "suvarnabhumi",
    name: t("carDetails.branches.suvarnabhumi"),
    address: t("carDetails.branches.suvarnabhumiAddress"),
  },
  {
    id: "donmueang", 
    name: t("carDetails.branches.donmueang"),
    address: t("carDetails.branches.donmueangAddress"),
  },
  {
    id: "hatyai",
    name: t("carDetails.branches.hatyai"), 
    address: t("carDetails.branches.hatyaiAddress"),
  },
];
```

**After:**
```jsx
const branches = [
  {
    id: "สาขากรุงเทพมหานคร - ดอนเมืออง",
    name: "สาขากรุงเทพมหานคร - ดอนเมืออง",
    address: "กรุงเทพฯ",
  },
  {
    id: "สาขากรุงเทพมหานคร - สุวรรณภูมิ", 
    name: "สาขากรุงเทพมหานคร - สุวรรณภูมิ",
    address: "จ.สมุทรปราการ",
  },
  {
    id: "สาขาหาดใหญ่",
    name: "สาขาหาดใหญ่",
    address: "จ.สงขลา", 
  },
];
```

### 2. Updated Select Display

**Before:**
```jsx
<option key={branch.id} value={branch.id}>
  {branch.name} - {branch.address}
</option>
```

**After:**
```jsx
<option key={branch.id} value={branch.id} className="py-2 hover:bg-orange-50">
  {branch.name}
</option>
```

## Branch Information

### Current Branches:
1. **สาขากรุงเทพมหานคร - ดอนเมืออง** (กรุงเทพฯ)
2. **สาขากรุงเทพมหานคร - สุวรรณภูมิ** (จ.สมุทรปราการ)  
3. **สาขาหาดใหญ่** (จ.สงขลา)

## Benefits

1. **Consistency**: ข้อมูลสาขาในทุกหน้าตรงกัน
2. **User Experience**: ผู้ใช้เห็นข้อมูลเดียวกันทั้งใน Hero และ CarDetails
3. **Maintenance**: ง่ายต่อการบำรุงรักษาและอัพเดต
4. **Localization**: ใช้ภาษาไทยโดยตรงแทนการใช้ translation keys

## Files Modified

- `src/pages/CarDetails.jsx`: อัพเดตข้อมูลสาขาและ select display
- `src/components/home/Hero.jsx`: ข้อมูลสาขาเดิม (เป็นต้นแบบ)

## Future Considerations

- [ ] Consider moving branch data to a shared configuration file
- [ ] Add branch-specific features (operating hours, contact info)
- [ ] Implement dynamic branch loading from API
- [ ] Add branch availability checking 