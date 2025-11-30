import React from 'react';

const BookingStatus = ({ status, showIcon = true, size = "normal" }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'confirmed':
        return {
          text: 'ยืนยันแล้ว',
          color: 'bg-green-100 text-green-800 border-green-200',
          icon: '✅',
          bgColor: 'bg-green-50'
        };
      case 'pending':
        return {
          text: 'รอยืนยัน',
          color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          icon: '⏳',
          bgColor: 'bg-yellow-50'
        };
      case 'cancelled':
        return {
          text: 'ยกเลิกแล้ว',
          color: 'bg-red-100 text-red-800 border-red-200',
          icon: '❌',
          bgColor: 'bg-red-50'
        };
      case 'completed':
        return {
          text: 'เสร็จสิ้น',
          color: 'bg-blue-100 text-blue-800 border-blue-200',
          icon: '✅',
          bgColor: 'bg-blue-50'
        };
      default:
        return {
          text: 'ไม่ทราบสถานะ',
          color: 'bg-gray-100 text-gray-800 border-gray-200',
          icon: '❓',
          bgColor: 'bg-gray-50'
        };
    }
  };

  const config = getStatusConfig(status);
  const sizeClasses = size === "small" ? "text-xs px-2 py-1" : "text-sm px-3 py-1.5";

  return (
    <div className={`inline-flex items-center gap-1.5 ${sizeClasses} rounded-full border ${config.color} ${config.bgColor}`}>
      {showIcon && <span className="text-sm">{config.icon}</span>}
      <span className="font-medium">{config.text}</span>
    </div>
  );
};

// Component สำหรับแสดงสถานะในรูปแบบ Badge
export const StatusBadge = ({ status, className = "" }) => {
  const config = getStatusConfig(status);
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color} ${className}`}>
      {config.icon} {config.text}
    </span>
  );
};

// Component สำหรับแสดงสถานะในรูปแบบ Card
export const StatusCard = ({ status, title, description }) => {
  const config = getStatusConfig(status);
  
  return (
    <div className={`p-4 rounded-lg border ${config.bgColor} ${config.color.replace('text-', 'border-')}`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{config.icon}</span>
        <h3 className="font-semibold">{title || config.text}</h3>
      </div>
      {description && (
        <p className="text-sm opacity-80">{description}</p>
      )}
    </div>
  );
};

export default BookingStatus;
