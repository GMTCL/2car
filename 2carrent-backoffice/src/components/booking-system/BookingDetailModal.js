'use client'

import React, { useState, useEffect } from 'react'

export default function BookingDetailModal({ isOpen, onClose, bookingId, onStatusChange }) {
    const [booking, setBooking] = useState(null)
    const [loading, setLoading] = useState(false)
    const [updating, setUpdating] = useState(false)

    useEffect(() => {
        if (isOpen && bookingId) {
            fetchBookingDetail()
        }
    }, [isOpen, bookingId])

    const fetchBookingDetail = async () => {
        try {
            setLoading(true)
            const token = localStorage.getItem('token')
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/bookings/${bookingId}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            )

            if (response.ok) {
                const data = await response.json()
                if (data.status) {
                    setBooking(data.data)
                }
            }
        } catch (error) {
            console.error('Error fetching booking detail:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleStatusChange = async (newStatus) => {
        try {
            setUpdating(true)
            const token = localStorage.getItem('token')
            
            let endpoint = ''
            switch (newStatus) {
                case 1:
                    endpoint = `/api/admin/bookings/${bookingId}/approve`
                    break
                case 2:
                    endpoint = `/api/admin/bookings/${bookingId}/complete`
                    break
                case 3:
                    endpoint = `/api/admin/bookings/${bookingId}/cancel`
                    break
                default:
                    return
            }

            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}${endpoint}`,
                {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            )

            if (response.ok) {
                const data = await response.json()
                setBooking(data.booking)
                onStatusChange()
            } else {
                alert('ไม่สามารถเปลี่ยนสถานะได้')
            }
        } catch (error) {
            console.error('Error updating booking status:', error)
            alert('เกิดข้อผิดพลาด: ' + error.message)
        } finally {
            setUpdating(false)
        }
    }

    const getStatusLabel = (status) => {
        const statusMap = {
            0: 'รอยืนยัน',
            1: 'ยืนยันแล้ว',
            2: 'เสร็จสิ้น',
            3: 'ยกเลิก'
        }
        return statusMap[status] || 'ไม่ทราบ'
    }

    const getStatusColor = (status) => {
        const colorMap = {
            0: 'bg-yellow-100 text-yellow-800',
            1: 'bg-green-100 text-green-800',
            2: 'bg-blue-100 text-blue-800',
            3: 'bg-red-100 text-red-800'
        }
        return colorMap[status] || 'bg-gray-100 text-gray-800'
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
                    <h2 className="text-xl font-semibold">รายละเอียดการจอง</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                        ×
                    </button>
                </div>

                {loading ? (
                    <div className="p-6 text-center text-gray-500">กำลังโหลด...</div>
                ) : booking ? (
                    <div className="p-6 space-y-6">
                        {/* Status */}
                        <div className="flex items-center justify-between">
                            <h3 className="font-semibold">สถานะ</h3>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                                {getStatusLabel(booking.status)}
                            </span>
                        </div>

                        {/* Booking Code */}
                        <div className="border-b pb-4">
                            <p className="text-sm text-gray-600">รหัสการจอง</p>
                            <p className="font-semibold text-lg">{booking.booking_code}</p>
                        </div>

                        {/* Customer Information */}
                        <div className="border-b pb-4">
                            <h3 className="font-semibold mb-3">ข้อมูลลูกค้า</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-gray-600">ชื่อ-นามสกุล</p>
                                    <p className="font-medium">{booking.first_name} {booking.last_name}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">เบอร์โทรศัพท์</p>
                                    <p className="font-medium">{booking.phone_number}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">ที่อยู่</p>
                                    <p className="font-medium">{booking.address}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">เลขบัตรประชาชน</p>
                                    <p className="font-medium">{booking.id_card_number}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">วันหมดอายุบัตร</p>
                                    <p className="font-medium">{booking.id_card_expiry_date}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">เลขใบขับขี่</p>
                                    <p className="font-medium">{booking.driver_license_number}</p>
                                </div>
                            </div>
                        </div>

                        {/* Booking Details */}
                        <div className="border-b pb-4">
                            <h3 className="font-semibold mb-3">ข้อมูลการจอง</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-gray-600">วันที่เริ่มเช่า</p>
                                    <p className="font-medium">{booking.rental_start_date}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">วันที่คืนรถ</p>
                                    <p className="font-medium">{booking.rental_end_date}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">เวลารับรถ</p>
                                    <p className="font-medium">{booking.pickup_time}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">เวลาคืนรถ</p>
                                    <p className="font-medium">{booking.return_time}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">สถานที่รับรถ</p>
                                    <p className="font-medium">{booking.pickup_location}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">สถานที่คืนรถ</p>
                                    <p className="font-medium">{booking.return_location}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">จำนวนวัน</p>
                                    <p className="font-medium">{booking.rental_days} วัน</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">ราคาต่อวัน</p>
                                    <p className="font-medium">฿{booking.price_per_day?.toLocaleString()}</p>
                                </div>
                            </div>
                        </div>

                        {/* Payment Information */}
                        <div className="border-b pb-4">
                            <h3 className="font-semibold mb-3">ข้อมูลการชำระเงิน</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-gray-600">ค่ามัดจำ</p>
                                    <p className="font-medium">฿{booking.deposit_fee?.toLocaleString()}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">ค่าจัดส่ง</p>
                                    <p className="font-medium">฿{booking.delivery_fee?.toLocaleString()}</p>
                                </div>
                                <div className="col-span-2">
                                    <p className="text-gray-600">ยอดรวม</p>
                                    <p className="font-semibold text-lg">฿{booking.total_price?.toLocaleString()}</p>
                                </div>
                            </div>
                        </div>

                        {/* Notes */}
                        {booking.notes && (
                            <div className="border-b pb-4">
                                <h3 className="font-semibold mb-2">หมายเหตุ</h3>
                                <p className="text-sm text-gray-700">{booking.notes}</p>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-3 justify-end pt-4 border-t">
                            <button
                                onClick={onClose}
                                className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                            >
                                ปิด
                            </button>
                            
                            {booking.status === 0 && (
                                <>
                                    <button
                                        onClick={() => handleStatusChange(1)}
                                        disabled={updating}
                                        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
                                    >
                                        {updating ? 'กำลังบันทึก...' : 'ยืนยัน'}
                                    </button>
                                    <button
                                        onClick={() => handleStatusChange(3)}
                                        disabled={updating}
                                        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
                                    >
                                        {updating ? 'กำลังบันทึก...' : 'ปฏิเสธ'}
                                    </button>
                                </>
                            )}
                            
                            {booking.status === 1 && (
                                <button
                                    onClick={() => handleStatusChange(2)}
                                    disabled={updating}
                                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {updating ? 'กำลังบันทึก...' : 'เสร็จสิ้น'}
                                </button>
                            )}
                            
                            {booking.status !== 3 && booking.status !== 2 && (
                                <button
                                    onClick={() => handleStatusChange(3)}
                                    disabled={updating}
                                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
                                >
                                    {updating ? 'กำลังบันทึก...' : 'ยกเลิก'}
                                </button>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="p-6 text-center text-gray-500">ไม่พบข้อมูลการจอง</div>
                )}
            </div>
        </div>
    )
}
