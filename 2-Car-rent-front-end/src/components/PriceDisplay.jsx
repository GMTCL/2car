import React from 'react';
import { formatCurrency } from '@/utils/bookingUtils';

const PriceDisplay = ({ 
  dailyRate, 
  totalDays, 
  totalAmount, 
  deposit, 
  deliveryFee = 0,
  showDetails = true 
}) => {
  const subtotal = dailyRate * totalDays;
  const finalTotal = subtotal + deliveryFee;

  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <h3 className="text-lg font-semibold mb-3 text-gray-800">รายละเอียดราคา</h3>
      
      {showDetails && (
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span>ราคาต่อวัน:</span>
            <span className="font-medium">{formatCurrency(dailyRate)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>จำนวนวัน:</span>
            <span className="font-medium">{totalDays} วัน</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>ราคาเช่า:</span>
            <span className="font-medium">{formatCurrency(subtotal)}</span>
          </div>
          {deliveryFee > 0 && (
            <div className="flex justify-between text-sm">
              <span>ค่าจัดส่ง:</span>
              <span className="font-medium">{formatCurrency(deliveryFee)}</span>
            </div>
          )}
        </div>
      )}
      
      <div className="border-t pt-3">
        <div className="flex justify-between text-lg font-bold text-blue-600">
          <span>ราคารวม:</span>
          <span>{formatCurrency(finalTotal)}</span>
        </div>
        
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>เงินมัดจำ:</span>
          <span className="font-medium">{formatCurrency(deposit)}</span>
        </div>
        
        <div className="mt-3 p-2 bg-blue-50 rounded text-xs text-blue-700">
          💡 เงินมัดจำจะถูกคืนเมื่อคืนรถในสภาพเดิม
        </div>
      </div>
    </div>
  );
};

export default PriceDisplay;
