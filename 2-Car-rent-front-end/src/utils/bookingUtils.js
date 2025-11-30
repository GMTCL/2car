// Utility functions for booking system

/**
 * คำนวณจำนวนวันระหว่างวันที่
 * @param {string} startDate - วันที่เริ่มต้น
 * @param {string} endDate - วันที่สิ้นสุด
 * @returns {number} จำนวนวัน
 */
export const calculateDays = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

/**
 * คำนวณราคารวม
 * @param {number} dailyRate - ราคาต่อวัน
 * @param {number} totalDays - จำนวนวัน
 * @param {number} deliveryFee - ค่าจัดส่ง
 * @returns {object} ข้อมูลราคา
 */
export const calculateTotalPrice = (dailyRate, totalDays, deliveryFee = 0) => {
  const rentalAmount = dailyRate * totalDays;
  const total = rentalAmount + deliveryFee;
  
  return {
    dailyRate,
    totalDays,
    rentalAmount,
    deliveryFee,
    total
  };
};

/**
 * ตรวจสอบว่ารถว่างในวันที่กำหนดหรือไม่
 * @param {object} car - ข้อมูลรถ
 * @param {array} bookings - รายการจองทั้งหมด
 * @param {string} startDate - วันที่เริ่มต้น
 * @param {string} endDate - วันที่สิ้นสุด
 * @returns {boolean} รถว่างหรือไม่
 */
export const isCarAvailable = (car, bookings, startDate, endDate) => {
  const conflictingBookings = bookings.filter(booking => {
    if (booking.carIndex !== car.id - 1) return false;
    
    const bookingStart = new Date(booking.bookingInfo.pickupDate);
    const bookingEnd = new Date(booking.bookingInfo.returnDate);
    const newStart = new Date(startDate);
    const newEnd = new Date(endDate);
    
    return (
      (newStart <= bookingEnd && newEnd >= bookingStart) ||
      (bookingStart <= newEnd && bookingEnd >= newStart)
    );
  });
  
  return conflictingBookings.length === 0;
};

/**
 * สร้าง ID สำหรับการจองใหม่
 * @param {array} existingBookings - รายการจองที่มีอยู่
 * @returns {number} ID ใหม่
 */
export const generateBookingId = (existingBookings) => {
  const maxId = Math.max(...existingBookings.map(booking => booking.id), 0);
  return maxId + 1;
};

/**
 * ตรวจสอบความถูกต้องของข้อมูลการจอง
 * @param {object} bookingData - ข้อมูลการจอง
 * @returns {object} ผลการตรวจสอบ
 */
export const validateBookingData = (bookingData) => {
  const errors = [];
  
  // ตรวจสอบวันที่
  if (!bookingData.pickupDate || !bookingData.returnDate) {
    errors.push("กรุณาระบุวันที่รับและคืนรถ");
  } else {
    const startDate = new Date(bookingData.pickupDate);
    const endDate = new Date(bookingData.returnDate);
    
    if (startDate >= endDate) {
      errors.push("วันที่คืนรถต้องมากกว่าวันที่รับรถ");
    }
    
    if (startDate < new Date()) {
      errors.push("ไม่สามารถจองในวันที่ผ่านมาได้");
    }
  }
  
  // ตรวจสอบข้อมูลลูกค้า
  if (!bookingData.customerName?.trim()) {
    errors.push("กรุณาระบุชื่อลูกค้า");
  }
  
  if (!bookingData.email?.trim()) {
    errors.push("กรุณาระบุอีเมล");
  } else if (!isValidEmail(bookingData.email)) {
    errors.push("รูปแบบอีเมลไม่ถูกต้อง");
  }
  
  if (!bookingData.phone?.trim()) {
    errors.push("กรุณาระบุเบอร์โทร");
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * ตรวจสอบรูปแบบอีเมล
 * @param {string} email - อีเมลที่ต้องการตรวจสอบ
 * @returns {boolean} อีเมลถูกต้องหรือไม่
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * จัดรูปแบบราคาเป็นสกุลเงินบาท
 * @param {number} amount - จำนวนเงิน
 * @returns {string} ราคาที่จัดรูปแบบแล้ว
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB'
  }).format(amount);
};

/**
 * จัดรูปแบบวันที่
 * @param {string} date - วันที่
 * @returns {string} วันที่ที่จัดรูปแบบแล้ว
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('th-TH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

/**
 * สร้างข้อมูลสัญญา
 * @param {object} booking - ข้อมูลการจอง
 * @param {object} car - ข้อมูลรถ
 * @param {string} contractType - ประเภทสัญญา
 * @returns {object} ข้อมูลสัญญา
 */
export const generateContractData = (booking, car, contractType) => {
  const paymentInfo = booking.paymentInfo;
  
  return {
    contractType,
    contractNumber: `${car.name} - ทะเบียน ${car.licensePlate}`,
    customerInformation: {
      customerName: booking.customerInfo.name,
      email: booking.customerInfo.email,
      mobileNumber: booking.customerInfo.phone,
    },
    rentalInformation: {
      pickupDate: booking.bookingInfo.pickupDate,
      returnDate: booking.bookingInfo.returnDate,
      pickupTime: booking.bookingInfo.pickupTime,
      returnTime: booking.bookingInfo.returnTime,
      pickupAddress: booking.bookingInfo.pickupAddress,
      returnAddress: booking.bookingInfo.returnAddress,
      note: booking.bookingInfo.note,
    },
    serviceFee: {
      rentalDurationDays: paymentInfo.totalDays,
      dailyRate: paymentInfo.dailyRate,
      depositNotInPrice: paymentInfo.deposit,
      deliveryFee: paymentInfo.deliveryFee,
    },
    summary: {
      rentalDurationAmount: paymentInfo.totalAmount,
      deliveryFeeAmount: paymentInfo.deliveryFee,
      total: paymentInfo.totalAmount + paymentInfo.deliveryFee,
      depositPayUponVehiclePickup: paymentInfo.deposit,
    },
  };
};
