/**
 * ฟอร์แมตจำนวนเงินเป็นรูปแบบสกุลเงินบาท
 * @param {number} amount - จำนวนเงิน
 * @param {boolean} showDecimal - แสดงทศนิยมหรือไม่
 * @returns {string} - สตริงรูปแบบเงินบาท เช่น "฿1,234.56" หรือ "฿1,235"
 */
export const formatCurrency = (amount, showDecimal = false) => {
    if (amount === undefined || amount === null) return '-';
    
    const formatter = new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: showDecimal ? 2 : 0,
      maximumFractionDigits: showDecimal ? 2 : 0,
    });
    
    return formatter.format(amount);
  };
  
  /**
   * คำนวณจำนวนวันระหว่างวันที่สองวัน
   * @param {string|Date} startDate - วันเริ่มต้น
   * @param {string|Date} endDate - วันสิ้นสุด
   * @returns {number} - จำนวนวัน
   */
  export const calculateDays = (startDate, endDate) => {
    if (!startDate || !endDate) return 0;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    // ตรวจสอบว่าเป็นวันที่ถูกต้อง
    if (isNaN(start.getTime()) || isNaN(end.getTime())) return 0;
    
    // คำนวณจำนวนวัน
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays || 1; // คืนค่าอย่างน้อย 1 วัน
  };
  
  /**
   * ฟอร์แมตวันที่เป็นรูปแบบไทย
   * @param {string|Date} date - วันที่
   * @param {boolean} includeTime - รวมเวลาหรือไม่
   * @returns {string} - สตริงรูปแบบวันที่ เช่น "1 มกราคม 2566" หรือ "1 ม.ค. 2566 13:45"
   */
  export const formatDate = (date, shortMonth = false, includeTime = false) => {
    if (!date) return '-';
    
    const d = new Date(date);
    
    // ตรวจสอบว่าเป็นวันที่ถูกต้อง
    if (isNaN(d.getTime())) return '-';
    
    const options = {
      year: 'numeric',
      month: shortMonth ? 'short' : 'long',
      day: 'numeric',
      ...(includeTime && { hour: '2-digit', minute: '2-digit' })
    };
    
    return d.toLocaleDateString('th-TH', options);
  };
  
  /**
   * ตัดข้อความให้สั้นลงและเพิ่ม ellipsis (...) ถ้ายาวเกินกว่าที่กำหนด
   * @param {string} text - ข้อความ
   * @param {number} maxLength - ความยาวสูงสุด
   * @returns {string} - ข้อความที่ถูกตัด
   */
  export const truncateText = (text, maxLength = 100) => {
    if (!text) return '';
    
    if (text.length <= maxLength) return text;
    
    return text.substring(0, maxLength) + '...';
  };
  
  /**
   * แปลงชื่อประเภทรถเป็นภาษาไทย
   * @param {string} type - ประเภทรถ (sedan, suv, van, luxury, pickup)
   * @returns {string} - ประเภทรถเป็นภาษาไทย
   */
  export const getCarTypeInThai = (type) => {
    const types = {
      sedan: 'รถเก๋ง',
      suv: 'รถ SUV',
      van: 'รถตู้',
      luxury: 'รถหรู',
      pickup: 'รถกระบะ',
    };
    
    return types[type] || type;
  };
  
  /**
   * ตรวจสอบว่าเป็น mobile device หรือไม่
   * @returns {boolean} - true ถ้าเป็น mobile device
   */
  export const isMobile = () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  };