'use client'

import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useState } from 'react'

export default function DailyReturnListPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [formData, setFormData] = useState({
        carImage: null,
        mflowNote: '',
        mflowFine: '',
        fuelNote: '',
        fuelFine: '',
        accessoriesFine: '',
        smellNote: '',
        smellFine: '',
        customerSignature: null,
        staffSignature: null,
        generalNote: ''
    })

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleFileChange = (e, fieldName) => {
        const file = e.target.files?.[0]
        if (file) {
            setFormData(prev => ({
                ...prev,
                [fieldName]: file.name
            }))
        }
    }

    return (
        <ProtectedRoute>
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="lg:pl-72">
                <Navigation setSidebarOpen={setSidebarOpen} />
                <main className="py-10 px-6">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Daily Return List</h1>
                        <p className="text-gray-600 mt-2">จัดการรายการรับรถรายวัน</p>
                    </div>

                    {/* Upload รูปรถ */}
                    <div className="bg-white rounded-lg shadow p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4">Upload รูปรถ</h2>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                            <input 
                                type="file" 
                                accept="image/*" 
                                className="hidden" 
                                id="car-image"
                                onChange={(e) => handleFileChange(e, 'carImage')}
                            />
                            <label htmlFor="car-image" className="cursor-pointer">
                                <div className="text-4xl mb-2">📷</div>
                                <p className="text-gray-600">คลิกเพื่ออัปโหลดรูปรถ</p>
                                {formData.carImage && <p className="text-sm text-green-600 mt-2">✓ {formData.carImage}</p>}
                            </label>
                        </div>
                    </div>

                    {/* CB Mflow */}
                    <div className="bg-white rounded-lg shadow p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4">CB Mflow</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">หมายเหตุ</label>
                                <textarea 
                                    name="mflowNote"
                                    value={formData.mflowNote}
                                    onChange={handleInputChange}
                                    placeholder="เพิ่มหมายเหตุ"
                                    className="w-full border border-gray-300 rounded px-3 py-2 h-20"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">ช่องค่าปรับ</label>
                                <input 
                                    type="number" 
                                    name="mflowFine"
                                    value={formData.mflowFine}
                                    onChange={handleInputChange}
                                    placeholder="0.00" 
                                    className="w-full border border-gray-300 rounded px-3 py-2"
                                />
                            </div>
                        </div>
                    </div>

                    {/* CB น้ำมัน */}
                    <div className="bg-white rounded-lg shadow p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4">CB น้ำมัน</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">หมายเหตุ</label>
                                <textarea 
                                    name="fuelNote"
                                    value={formData.fuelNote}
                                    onChange={handleInputChange}
                                    placeholder="เพิ่มหมายเหตุ"
                                    className="w-full border border-gray-300 rounded px-3 py-2 h-20"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">ช่องค่าปรับ</label>
                                <input 
                                    type="number" 
                                    name="fuelFine"
                                    value={formData.fuelFine}
                                    onChange={handleInputChange}
                                    placeholder="0.00" 
                                    className="w-full border border-gray-300 rounded px-3 py-2"
                                />
                            </div>
                        </div>
                    </div>

                    {/* CB อุปกรณ์เสริม */}
                    <div className="bg-white rounded-lg shadow p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4">CB อุปกรณ์เสริม</h2>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">ช่องค่าปรับ</label>
                            <input 
                                type="number" 
                                name="accessoriesFine"
                                value={formData.accessoriesFine}
                                onChange={handleInputChange}
                                placeholder="0.00" 
                                className="w-full border border-gray-300 rounded px-3 py-2"
                            />
                        </div>
                    </div>

                    {/* CB กลิ่น */}
                    <div className="bg-white rounded-lg shadow p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4">CB กลิ่น</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">หมายเหตุ</label>
                                <textarea 
                                    name="smellNote"
                                    value={formData.smellNote}
                                    onChange={handleInputChange}
                                    placeholder="เพิ่มหมายเหตุ"
                                    className="w-full border border-gray-300 rounded px-3 py-2 h-20"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">ช่องค่าปรับ</label>
                                <input 
                                    type="number" 
                                    name="smellFine"
                                    value={formData.smellFine}
                                    onChange={handleInputChange}
                                    placeholder="0.00" 
                                    className="w-full border border-gray-300 rounded px-3 py-2"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Signatures */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        {/* ลูกค้าเซ็น */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-lg font-semibold mb-4">ลูกค้าเซ็น</h2>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    className="hidden" 
                                    id="customer-signature"
                                    onChange={(e) => handleFileChange(e, 'customerSignature')}
                                />
                                <label htmlFor="customer-signature" className="cursor-pointer">
                                    <div className="text-4xl mb-2">✍️</div>
                                    <p className="text-gray-600">คลิกเพื่ออัปโหลดลายเซ็นลูกค้า</p>
                                    {formData.customerSignature && <p className="text-sm text-green-600 mt-2">✓ {formData.customerSignature}</p>}
                                </label>
                            </div>
                        </div>

                        {/* พนักงานเซ็น */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-lg font-semibold mb-4">พนักงานเซ็น</h2>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                <input 
                                    type="file" 
                                    accept="image/*" 
                                    className="hidden" 
                                    id="staff-signature"
                                    onChange={(e) => handleFileChange(e, 'staffSignature')}
                                />
                                <label htmlFor="staff-signature" className="cursor-pointer">
                                    <div className="text-4xl mb-2">✍️</div>
                                    <p className="text-gray-600">คลิกเพื่ออัปโหลดลายเซ็นพนักงาน</p>
                                    {formData.staffSignature && <p className="text-sm text-green-600 mt-2">✓ {formData.staffSignature}</p>}
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* หมายเหตุทั่วไป */}
                    <div className="bg-white rounded-lg shadow p-6 mb-6">
                        <h2 className="text-lg font-semibold mb-4">หมายเหตุ</h2>
                        <textarea 
                            name="generalNote"
                            value={formData.generalNote}
                            onChange={handleInputChange}
                            placeholder="เพิ่มหมายเหตุทั่วไป"
                            className="w-full border border-gray-300 rounded px-3 py-2 h-24"
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 justify-end">
                        <button className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-50">
                            ยกเลิก
                        </button>
                        <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                            บันทึก
                        </button>
                    </div>
                </main>
            </div>
        </ProtectedRoute>
    )
}
