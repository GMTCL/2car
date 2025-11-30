'use client'

import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useState } from 'react'

export default function DailySendListPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <ProtectedRoute>
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="lg:pl-72">
                <Navigation setSidebarOpen={setSidebarOpen} />
                <main className="py-10 px-6">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Daily Send List</h1>
                        <p className="text-gray-600 mt-2">จัดการรายการส่งรถรายวัน</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Upload รูปรถ */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-lg font-semibold mb-4">Upload รูปรถ</h2>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                <input type="file" accept="image/*" className="hidden" id="car-image" />
                                <label htmlFor="car-image" className="cursor-pointer">
                                    <div className="text-4xl mb-2">📷</div>
                                    <p className="text-gray-600">คลิกเพื่ออัปโหลดรูปรถ</p>
                                </label>
                            </div>
                        </div>

                        {/* Upload เอกสารเพิ่มเติม */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-lg font-semibold mb-4">Upload เอกสารเพิ่มเติม</h2>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                <input type="file" className="hidden" id="documents" />
                                <label htmlFor="documents" className="cursor-pointer">
                                    <div className="text-4xl mb-2">📄</div>
                                    <p className="text-gray-600">คลิกเพื่ออัปโหลดเอกสาร</p>
                                </label>
                            </div>
                        </div>

                        {/* การจ่ายเงิน */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-lg font-semibold mb-4">การจ่ายเงิน</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">วิธีการจ่ายเงิน</label>
                                    <select className="w-full border border-gray-300 rounded px-3 py-2">
                                        <option>เลือกวิธีการจ่ายเงิน</option>
                                        <option>เงินสด</option>
                                        <option>โอนธนาคาร</option>
                                        <option>บัตรเครดิต</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">จำนวนเงิน</label>
                                    <input type="number" placeholder="0.00" className="w-full border border-gray-300 rounded px-3 py-2" />
                                </div>
                            </div>
                        </div>

                        {/* เซ็นสัญญา ลูกค้า */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-lg font-semibold mb-4">เซ็นสัญญา ลูกค้า</h2>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                <input type="file" accept="image/*" className="hidden" id="customer-signature" />
                                <label htmlFor="customer-signature" className="cursor-pointer">
                                    <div className="text-4xl mb-2">✍️</div>
                                    <p className="text-gray-600">คลิกเพื่ออัปโหลดลายเซ็นลูกค้า</p>
                                </label>
                            </div>
                        </div>

                        {/* เซ็นสัญญา พนักงาน */}
                        <div className="bg-white rounded-lg shadow p-6">
                            <h2 className="text-lg font-semibold mb-4">เซ็นสัญญา พนักงาน</h2>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                                <input type="file" accept="image/*" className="hidden" id="staff-signature" />
                                <label htmlFor="staff-signature" className="cursor-pointer">
                                    <div className="text-4xl mb-2">✍️</div>
                                    <p className="text-gray-600">คลิกเพื่ออัปโหลดลายเซ็นพนักงาน</p>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Checkboxes */}
                    <div className="bg-white rounded-lg shadow p-6 mt-6">
                        <h2 className="text-lg font-semibold mb-4">ตรวจสอบรายการ</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            <label className="flex items-center">
                                <input type="checkbox" className="w-4 h-4" />
                                <span className="ml-2">CB Mflow</span>
                            </label>
                            <label className="flex items-center">
                                <input type="checkbox" className="w-4 h-4" />
                                <span className="ml-2">CB น้ำมัน</span>
                            </label>
                            <label className="flex items-center">
                                <input type="checkbox" className="w-4 h-4" />
                                <span className="ml-2">CB อุปกรณ์เสริม</span>
                            </label>
                            <label className="flex items-center">
                                <input type="checkbox" className="w-4 h-4" />
                                <span className="ml-2">CB ฝากจอด</span>
                            </label>
                            <label className="flex items-center">
                                <input type="checkbox" className="w-4 h-4" />
                                <span className="ml-2">รถทดแทน</span>
                            </label>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 justify-end mt-6">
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
