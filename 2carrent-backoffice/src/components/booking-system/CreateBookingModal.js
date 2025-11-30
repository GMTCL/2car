'use client'

import React, { useState, useEffect } from 'react'
import CustomButton from './CustomButton'
import CustomInput from './CustomInput'
import CustomDropdown from './CustomDropdown'
import { mockLocations, mockTimeSlots } from '@/data/mockData'

export default function CreateBookingModal({ isOpen, onClose, onSubmit }) {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        phone_number: '',
        id_card_number: '',
        id_card_expiry_date: '',
        driver_license_number: '',
        driver_license_expiry_date: '',
        address: '',
        car_model_id: '',
        rental_start_date: '',
        rental_end_date: '',
        pickup_time: '',
        return_time: '',
        pickup_location: '',
        return_location: '',
        notes: '',
        deposit_fee: 0,
        delivery_fee: 0
    })

    const [cars, setCars] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (isOpen) {
            fetchCars()
        }
    }, [isOpen])

    const fetchCars = async () => {
        try {
            const token = localStorage.getItem('token')
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/cars?page=1&limit=100`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            )

            if (response.ok) {
                const data = await response.json()
                if (data.status && data.response) {
                    setCars(data.response.data || [])
                }
            }
        } catch (error) {
            console.error('Error fetching cars:', error)
        }
    }

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSelectChange = (name, value) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        try {
            const token = localStorage.getItem('token')
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/bookings`,
                {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                }
            )

            if (response.ok) {
                const data = await response.json()
                onSubmit(data)
                setFormData({
                    first_name: '',
                    last_name: '',
                    phone_number: '',
                    id_card_number: '',
                    id_card_expiry_date: '',
                    driver_license_number: '',
                    driver_license_expiry_date: '',
                    address: '',
                    car_model_id: '',
                    rental_start_date: '',
                    rental_end_date: '',
                    pickup_time: '',
                    return_time: '',
                    pickup_location: '',
                    return_location: '',
                    notes: '',
                    deposit_fee: 0,
                    delivery_fee: 0
                })
                onClose()
            } else {
                const error = await response.json()
                alert('เกิดข้อผิดพลาด: ' + (error.msg || 'ไม่สามารถสร้างการจองได้'))
            }
        } catch (error) {
            console.error('Error creating booking:', error)
            alert('เกิดข้อผิดพลาด: ' + error.message)
        } finally {
            setLoading(false)
        }
    }

    if (!isOpen) return null

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
                    <h2 className="text-xl font-semibold">สร้างการจองใหม่</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 text-2xl"
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Customer Information */}
                    <div className="border-b pb-4">
                        <h3 className="font-semibold mb-3">ข้อมูลลูกค้า</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <CustomInput
                                label="ชื่อ"
                                name="first_name"
                                value={formData.first_name}
                                onChange={handleInputChange}
                                placeholder="ชื่อ"
                                required
                            />
                            <CustomInput
                                label="นามสกุล"
                                name="last_name"
                                value={formData.last_name}
                                onChange={handleInputChange}
                                placeholder="นามสกุล"
                                required
                            />
                            <CustomInput
                                label="เบอร์โทรศัพท์"
                                name="phone_number"
                                value={formData.phone_number}
                                onChange={handleInputChange}
                                placeholder="เบอร์โทรศัพท์"
                                required
                            />
                            <CustomInput
                                label="ที่อยู่"
                                name="address"
                                value={formData.address}
                                onChange={handleInputChange}
                                placeholder="ที่อยู่"
                            />
                            <CustomInput
                                label="เลขบัตรประชาชน"
                                name="id_card_number"
                                value={formData.id_card_number}
                                onChange={handleInputChange}
                                placeholder="เลขบัตรประชาชน"
                            />
                            <CustomInput
                                label="วันหมดอายุบัตรประชาชน"
                                name="id_card_expiry_date"
                                type="date"
                                value={formData.id_card_expiry_date}
                                onChange={handleInputChange}
                            />
                            <CustomInput
                                label="เลขใบขับขี่"
                                name="driver_license_number"
                                value={formData.driver_license_number}
                                onChange={handleInputChange}
                                placeholder="เลขใบขับขี่"
                            />
                            <CustomInput
                                label="วันหมดอายุใบขับขี่"
                                name="driver_license_expiry_date"
                                type="date"
                                value={formData.driver_license_expiry_date}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    {/* Booking Information */}
                    <div className="border-b pb-4">
                        <h3 className="font-semibold mb-3">ข้อมูลการจอง</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">รถยนต์</label>
                                <select
                                    name="car_model_id"
                                    value={formData.car_model_id}
                                    onChange={handleInputChange}
                                    className="w-full border border-gray-300 rounded px-3 py-2"
                                    required
                                >
                                    <option value="">เลือกรถยนต์</option>
                                    {cars.map(car => (
                                        <option key={car.car_id} value={car.car_model_id}>
                                            {car.car_model_name} ({car.license_plate})
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <CustomInput
                                label="วันที่เริ่มเช่า"
                                name="rental_start_date"
                                type="date"
                                value={formData.rental_start_date}
                                onChange={handleInputChange}
                                required
                            />
                            <CustomInput
                                label="วันที่คืนรถ"
                                name="rental_end_date"
                                type="date"
                                value={formData.rental_end_date}
                                onChange={handleInputChange}
                                required
                            />
                            <div>
                                <label className="block text-sm font-medium mb-1">เวลารับรถ</label>
                                <select
                                    name="pickup_time"
                                    value={formData.pickup_time}
                                    onChange={handleInputChange}
                                    className="w-full border border-gray-300 rounded px-3 py-2"
                                    required
                                >
                                    <option value="">เลือกเวลา</option>
                                    {mockTimeSlots.map(time => (
                                        <option key={time} value={time}>{time}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">เวลาคืนรถ</label>
                                <select
                                    name="return_time"
                                    value={formData.return_time}
                                    onChange={handleInputChange}
                                    className="w-full border border-gray-300 rounded px-3 py-2"
                                    required
                                >
                                    <option value="">เลือกเวลา</option>
                                    {mockTimeSlots.map(time => (
                                        <option key={time} value={time}>{time}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">สถานที่รับรถ</label>
                                <select
                                    name="pickup_location"
                                    value={formData.pickup_location}
                                    onChange={handleInputChange}
                                    className="w-full border border-gray-300 rounded px-3 py-2"
                                    required
                                >
                                    <option value="">เลือกสถานที่</option>
                                    {mockLocations.map(location => (
                                        <option key={location} value={location}>{location}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">สถานที่คืนรถ</label>
                                <select
                                    name="return_location"
                                    value={formData.return_location}
                                    onChange={handleInputChange}
                                    className="w-full border border-gray-300 rounded px-3 py-2"
                                    required
                                >
                                    <option value="">เลือกสถานที่</option>
                                    {mockLocations.map(location => (
                                        <option key={location} value={location}>{location}</option>
                                    ))}
                                </select>
                            </div>
                            <CustomInput
                                label="ค่าจัดส่ง"
                                name="delivery_fee"
                                type="number"
                                value={formData.delivery_fee}
                                onChange={handleInputChange}
                            />
                            <CustomInput
                                label="ค่ามัดจำ"
                                name="deposit_fee"
                                type="number"
                                value={formData.deposit_fee}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>

                    {/* Notes */}
                    <div>
                        <label className="block text-sm font-medium mb-1">หมายเหตุ</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleInputChange}
                            placeholder="หมายเหตุเพิ่มเติม"
                            className="w-full border border-gray-300 rounded px-3 py-2 h-20"
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 justify-end pt-4 border-t">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                        >
                            ยกเลิก
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? 'กำลังบันทึก...' : 'บันทึก'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
