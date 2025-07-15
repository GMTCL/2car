import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { log } from '../utils/logger';
import {
  FaCheckCircle,
  FaClock,
  FaCar,
  FaCalendarAlt,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCreditCard,
  FaGift,
  FaArrowLeft,
  FaDownload,
  FaShare,
  FaPrint,
  FaWhatsapp,
  FaFacebook,
  FaTwitter,
  FaCopy,
  FaEye,
  FaEyeSlash
} from 'react-icons/fa';

const BookingSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const {
    bookingRef,
    carName,
    carPrice,
    pickupDate,
    returnDate,
    totalDays,
    totalPrice,
    customerName,
    customerEmail,
    customerPhone,
    addOns,
    promotionApplied,
    discount
  } = location.state || {};

  // Debug: Log the received data
  log('🔍 BookingSuccess - Received data:', location.state);
  log('🔍 BookingSuccess - totalPrice:', totalPrice, typeof totalPrice);

  // Calculate total price if not provided
  const calculatedTotalPrice = totalPrice || (carPrice && totalDays ? carPrice * totalDays : 0);
  log('🔍 BookingSuccess - Calculated total price:', calculatedTotalPrice);
  
  // If still no price, try to calculate from car price and days
  const finalTotalPrice = calculatedTotalPrice > 0 ? calculatedTotalPrice : (carPrice * totalDays);
  log('🔍 BookingSuccess - Final total price:', finalTotalPrice);
  log('🔍 BookingSuccess - carPrice:', carPrice, 'totalDays:', totalDays);

  const handlePrint = () => {
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    
    const printContent = `
      <!DOCTYPE html>
      <html lang="th">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ใบยืนยันการจอง - 2CarRent</title>
        <style>
          @media print {
            body { margin: 0; padding: 20px; font-family: 'Sarabun', sans-serif; }
            .no-print { display: none !important; }
            .page-break { page-break-before: always; }
          }
          
          body {
            font-family: 'Sarabun', 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            background: white;
          }
          
          .header {
            text-align: center;
            border-bottom: 3px solid #f97316;
            padding-bottom: 20px;
            margin-bottom: 30px;
          }
          
          .company-logo {
            font-size: 28px;
            font-weight: bold;
            color: #f97316;
            margin-bottom: 10px;
          }
          
          .document-title {
            font-size: 24px;
            font-weight: bold;
            color: #333;
            margin-bottom: 5px;
          }
          
          .booking-code {
            font-size: 18px;
            color: #666;
            margin-bottom: 20px;
          }
          
          .section {
            margin-bottom: 30px;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            padding: 20px;
          }
          
          .section-title {
            font-size: 18px;
            font-weight: bold;
            color: #f97316;
            margin-bottom: 15px;
            border-bottom: 2px solid #f97316;
            padding-bottom: 5px;
          }
          
          .info-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }
          
          .info-item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
            padding: 8px 0;
            border-bottom: 1px solid #f3f4f6;
          }
          
          .info-label {
            font-weight: 600;
            color: #555;
          }
          
          .info-value {
            font-weight: 500;
            color: #333;
          }
          
          .total-price {
            background: #f97316;
            color: white;
            padding: 15px;
            border-radius: 8px;
            text-align: center;
            margin: 20px 0;
          }
          
          .total-price .amount {
            font-size: 24px;
            font-weight: bold;
          }
          
          .status-section {
            background: #fef3c7;
            border: 1px solid #f59e0b;
            border-radius: 8px;
            padding: 15px;
            margin: 20px 0;
          }
          
          .status-title {
            font-weight: bold;
            color: #92400e;
            margin-bottom: 10px;
          }
          
          .footer {
            margin-top: 40px;
            text-align: center;
            border-top: 2px solid #e5e7eb;
            padding-top: 20px;
            color: #666;
            font-size: 14px;
          }
          
          .contact-info {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
            margin-top: 20px;
          }
          
          .contact-item {
            text-align: center;
            padding: 15px;
            background: #f9fafb;
            border-radius: 8px;
          }
          
          .contact-title {
            font-weight: bold;
            color: #f97316;
            margin-bottom: 5px;
          }
          
          @media screen {
            .print-only { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="company-logo">2CarRent</div>
          <div class="document-title">ใบยืนยันการจองรถ</div>
          <div class="booking-code">รหัสการจอง: ${bookingRef || 'N/A'}</div>
        </div>
        
        <div class="section">
          <div class="section-title">ข้อมูลรถ</div>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">รถ:</span>
              <span class="info-value">${carName || 'N/A'}</span>
            </div>
            <div class="info-item">
              <span class="info-label">จำนวนวัน:</span>
              <span class="info-value">${totalDays || 'N/A'} วัน</span>
            </div>
            <div class="info-item">
              <span class="info-label">วันที่รับ:</span>
              <span class="info-value">${pickupDate || 'N/A'}</span>
            </div>
            <div class="info-item">
              <span class="info-label">วันที่คืน:</span>
              <span class="info-value">${returnDate || 'N/A'}</span>
            </div>
          </div>
        </div>
        
        <div class="section">
          <div class="section-title">ข้อมูลลูกค้า</div>
          <div class="info-grid">
            <div class="info-item">
              <span class="info-label">ชื่อ:</span>
              <span class="info-value">${customerName || 'N/A'}</span>
            </div>
            <div class="info-item">
              <span class="info-label">อีเมล:</span>
              <span class="info-value">${customerEmail || 'N/A'}</span>
            </div>
            <div class="info-item">
              <span class="info-label">เบอร์โทร:</span>
              <span class="info-value">${customerPhone || 'N/A'}</span>
            </div>
          </div>
        </div>
        
        ${addOns && Object.keys(addOns).some(key => addOns[key]) ? `
        <div class="section">
          <div class="section-title">บริการเพิ่มเติม</div>
          <div class="info-grid">
            ${Object.entries(addOns).map(([key, value]) => {
              if (value) {
                return `<div class="info-item">
                  <span class="info-label">${key === 'childSeat' ? 'เบาะเด็ก' : key}:</span>
                  <span class="info-value">✓</span>
                </div>`;
              }
              return '';
            }).join('')}
          </div>
        </div>
        ` : ''}
        
        ${promotionApplied ? `
        <div class="section">
          <div class="section-title">โปรโมชั่นที่ใช้</div>
          <div class="info-item">
            <span class="info-label">โปรโมชั่น:</span>
            <span class="info-value">${promotionApplied}</span>
          </div>
          ${discount > 0 ? `
          <div class="info-item">
            <span class="info-label">ส่วนลด:</span>
            <span class="info-value">฿${discount.toLocaleString()}</span>
          </div>
          ` : ''}
        </div>
        ` : ''}
        
        <div class="total-price">
          <div>ราคารวม</div>
          <div class="amount">฿${finalTotalPrice ? finalTotalPrice.toLocaleString() : '0'}</div>
        </div>
        
        <div class="status-section">
          <div class="status-title">สถานะการจอง</div>
          <div>การจองของคุณอยู่ในสถานะ "รอการอนุมัติ" เจ้าหน้าที่จะตรวจสอบและติดต่อกลับภายใน 24 ชั่วโมง</div>
          <div style="margin-top: 10px; font-size: 14px; color: #92400e;">
            * คุณจะได้รับอีเมลยืนยันเมื่อการจองได้รับการอนุมัติ
          </div>
        </div>
        
        <div class="footer">
          <div style="margin-bottom: 20px;">
            <strong>2CarRent - บริการเช่ารถคุณภาพ</strong>
          </div>
          <div class="contact-info">
            <div class="contact-item">
              <div class="contact-title">โทรศัพท์</div>
              <div>099-185-2000</div>
            </div>
            <div class="contact-item">
              <div class="contact-title">อีเมล</div>
              <div>support@2carrent.com</div>
            </div>
            <div class="contact-item">
              <div class="contact-title">ที่อยู่</div>
              <div>กรุงเทพมหานคร</div>
            </div>
          </div>
          <div style="margin-top: 20px; font-size: 12px; color: #999;">
            เอกสารนี้พิมพ์เมื่อ: ${new Date().toLocaleString('th-TH')}
          </div>
        </div>
      </body>
      </html>
    `;
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    
    // Wait for content to load then print
    printWindow.onload = function() {
      printWindow.print();
      printWindow.close();
    };
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'การจองรถสำเร็จ',
        text: `การจองรถ ${carName} สำเร็จแล้ว รหัสการจอง: ${bookingRef}`,
        url: window.location.href,
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    // Create a formatted text document
    const content = `
╔══════════════════════════════════════════════════════════════════════════════╗
║                             2CarRent - บริการเช่ารถคุณภาพ                    ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                           ใบยืนยันการจองรถ                                   ║
╚══════════════════════════════════════════════════════════════════════════════╝

📋 รหัสการจอง: ${bookingRef || 'N/A'}
📅 วันที่พิมพ์: ${new Date().toLocaleString('th-TH')}

═══════════════════════════════════════════════════════════════════════════════
🚗 ข้อมูลรถ
═══════════════════════════════════════════════════════════════════════════════
รถ: ${carName || 'N/A'}
จำนวนวัน: ${totalDays || 'N/A'} วัน
วันที่รับ: ${pickupDate || 'N/A'}
วันที่คืน: ${returnDate || 'N/A'}

═══════════════════════════════════════════════════════════════════════════════
👤 ข้อมูลลูกค้า
═══════════════════════════════════════════════════════════════════════════════
ชื่อ: ${customerName || 'N/A'}
อีเมล: ${customerEmail || 'N/A'}
เบอร์โทร: ${customerPhone || 'N/A'}

${addOns && Object.keys(addOns).some(key => addOns[key]) ? `
═══════════════════════════════════════════════════════════════════════════════
🎁 บริการเพิ่มเติม
═══════════════════════════════════════════════════════════════════════════════
${Object.entries(addOns).map(([key, value]) => {
  if (value) {
    return `✓ ${key === 'childSeat' ? 'เบาะเด็ก' : key}`;
  }
  return '';
}).filter(item => item).join('\n')}
` : ''}

${promotionApplied ? `
═══════════════════════════════════════════════════════════════════════════════
🎉 โปรโมชั่นที่ใช้
═══════════════════════════════════════════════════════════════════════════════
โปรโมชั่น: ${promotionApplied}
${discount > 0 ? `ส่วนลด: ฿${discount.toLocaleString()}` : ''}
` : ''}

═══════════════════════════════════════════════════════════════════════════════
💰 ราคารวม
═══════════════════════════════════════════════════════════════════════════════
฿${finalTotalPrice ? finalTotalPrice.toLocaleString() : '0'}

═══════════════════════════════════════════════════════════════════════════════
📊 สถานะการจอง
═══════════════════════════════════════════════════════════════════════════════
สถานะ: รอการอนุมัติ
หมายเหตุ: เจ้าหน้าที่จะตรวจสอบและติดต่อกลับภายใน 24 ชั่วโมง
        คุณจะได้รับอีเมลยืนยันเมื่อการจองได้รับการอนุมัติ

═══════════════════════════════════════════════════════════════════════════════
📞 ข้อมูลติดต่อ
═══════════════════════════════════════════════════════════════════════════════
โทรศัพท์: 099-185-2000
อีเมล: support@2carrent.com
ที่อยู่: กรุงเทพมหานคร

═══════════════════════════════════════════════════════════════════════════════
⚠️  หมายเหตุ
═══════════════════════════════════════════════════════════════════════════════
• กรุณาเก็บเอกสารนี้ไว้เป็นหลักฐาน
• การจองจะได้รับการยืนยันเมื่อได้รับการอนุมัติจากเจ้าหน้าที่
• หากมีข้อสงสัย กรุณาติดต่อเรา

═══════════════════════════════════════════════════════════════════════════════
`;

    const blob = new Blob([content], { type: 'text/plain; charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `booking-${bookingRef || 'confirmation'}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!bookingRef) {
  return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCar className="text-4xl text-red-500" />
          </div>
          <h1 className="text-3xl font-bold mb-4 text-gray-900">ไม่พบข้อมูลการจอง</h1>
          <p className="mb-8 text-gray-600 leading-relaxed">
            กรุณาย้อนกลับไปหน้ารายการรถเพื่อทำการจองใหม่
          </p>
          <button
            onClick={() => navigate('/cars')}
            className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            กลับไปหน้ารายการรถ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaClock className="text-4xl text-orange-500" />
          </div>
          <h1 className="text-4xl font-bold mb-4 text-gray-900">
            การจองสำเร็จแล้ว!
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            การจองของคุณได้รับการบันทึกแล้ว และกำลังรอการอนุมัติจากเจ้าหน้าที่
          </p>
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 max-w-md mx-auto">
            <div className="flex items-center justify-center mb-3">
              <FaClock className="text-orange-500 text-2xl mr-3" />
              <span className="text-lg font-semibold text-orange-700">รอการอนุมัติ</span>
            </div>
            <p className="text-sm text-orange-600 mb-3">
              เจ้าหน้าที่จะตรวจสอบและอนุมัติการจองของคุณภายใน 24 ชั่วโมง
            </p>
            <div className="bg-white bg-opacity-50 rounded-lg p-3">
              <div className="flex items-center text-xs text-orange-700">
                <span className="mr-2">📧</span>
                <span>คุณจะได้รับอีเมลแจ้งเตือนเมื่อการจองได้รับการอนุมัติ</span>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Details Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">รายละเอียดการจอง</h2>
                <p className="text-orange-100">รหัสการจอง: {bookingRef}</p>
              </div>
              <div className="text-right">
                  <div className="text-3xl font-bold text-white">
                    ฿{finalTotalPrice ? finalTotalPrice.toLocaleString() : '0'}
                  </div>
                  <div className="text-orange-100">ราคารวม</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Car Information */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-900">
                  <FaCar className="mr-2 text-orange-500" />
                  ข้อมูลรถ
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">รถ:</span>
                    <span className="font-medium">{carName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">จำนวนวัน:</span>
                    <span className="font-medium">{totalDays} วัน</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">วันที่รับ:</span>
                    <span className="font-medium">{pickupDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">วันที่คืน:</span>
                    <span className="font-medium">{returnDate}</span>
                  </div>
                </div>
              </div>

              {/* Customer Information */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-900">
                  <FaUser className="mr-2 text-orange-500" />
                  ข้อมูลลูกค้า
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">ชื่อ:</span>
                    <span className="font-medium">{customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">อีเมล:</span>
                    <span className="font-medium">{customerEmail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">เบอร์โทร:</span>
                    <span className="font-medium">{customerPhone}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Services */}
            {addOns && Object.keys(addOns).some(key => addOns[key]) && (
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold mb-4 flex items-center text-gray-900">
                  <FaGift className="mr-2 text-orange-500" />
                  บริการเพิ่มเติม
              </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(addOns).map(([key, value]) => {
                    if (value) {
                      return (
                        <div key={key} className="flex items-center p-3 bg-orange-50 rounded-lg">
                          <FaCheckCircle className="text-orange-500 mr-3" />
                          <span className="text-gray-700">
                            {key === 'childSeat' ? 'เบาะเด็ก' : key}
                          </span>
                </div>
                      );
                    }
                    return null;
                  })}
                </div>
              </div>
            )}

            {/* Promotion Applied */}
            {promotionApplied && (
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center">
                  <FaGift className="text-green-500 mr-3" />
                  <div>
                    <div className="font-medium text-green-800">โปรโมชั่นที่ใช้</div>
                    <div className="text-sm text-green-600">{promotionApplied}</div>
                    {discount > 0 && (
                      <div className="text-sm text-green-600">
                        ส่วนลด: ฿{discount.toLocaleString()}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Status Information */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start">
                <FaClock className="text-blue-500 mr-3 mt-1" />
                <div>
                  <div className="font-medium text-blue-800">สถานะการจอง</div>
                  <div className="text-sm text-blue-600 mt-1">
                    การจองของคุณอยู่ในสถานะ "รอการอนุมัติ" เจ้าหน้าที่จะตรวจสอบและติดต่อกลับภายใน 24 ชั่วโมง
                  </div>
                  <div className="text-xs text-blue-500 mt-2">
                    * คุณจะได้รับอีเมลยืนยันเมื่อการจองได้รับการอนุมัติ
                            </div>
                  <div className="mt-3 p-2 bg-white bg-opacity-50 rounded border border-blue-200">
                    <div className="flex items-center text-xs text-blue-700">
                      <span className="mr-2">🔔</span>
                      <span>การแจ้งเตือนจะปรากฏในหน้า "การจองของฉัน" เมื่อได้รับการอนุมัติ</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
            </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/cars')}
            className="flex items-center justify-center px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-xl font-semibold hover:from-orange-700 hover:to-orange-800 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
            <FaArrowLeft className="mr-2" />
            กลับไปหน้ารายการรถ
          </button>

            <button
              onClick={handlePrint}
            className="flex items-center justify-center px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300"
            >
              <FaPrint className="mr-2" />
            พิมพ์
            </button>

            <button
            onClick={handleDownload}
            className="flex items-center justify-center px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300"
            >
              <FaDownload className="mr-2" />
            ดาวน์โหลด
            </button>

            <button
            onClick={handleShare}
            className="flex items-center justify-center px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300"
            >
              <FaShare className="mr-2" />
            {copied ? 'คัดลอกแล้ว!' : 'แชร์'}
            </button>
          </div>

        {/* Contact Information */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          <h3 className="text-xl font-bold mb-6 text-center text-gray-900">
            ต้องการความช่วยเหลือ?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaPhone className="text-orange-500" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">โทรศัพท์</h4>
              <p className="text-gray-600">099-185-2000</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaEnvelope className="text-orange-500" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">อีเมล</h4>
              <p className="text-gray-600">support@2carrent.com</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FaMapMarkerAlt className="text-orange-500" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">ที่อยู่</h4>
              <p className="text-gray-600">กรุงเทพมหานคร</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;