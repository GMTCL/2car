'use client'

import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useState } from 'react'

export default function DeliverySchedulePage() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

    // Mock data for delivery schedule
    const scheduleData = {
        send: [
            { queue: 1, customer: 'สมชาย ใจดี', status: 'เสร็จสิ้น' },
            { queue: 2, customer: 'สมหญิง รักดี', status: 'กำลังดำเนิน' },
            { queue: 3, customer: 'สมศักดิ์ มั่นคง', status: 'รอดำเนิน' },
            { queue: 4, customer: 'สมปอง สุขใจ', status: 'รอดำเนิน' },
            { queue: 5, customer: 'สมศรี ดีงาม', status: 'รอดำเนิน' },
            { queue: 6, customer: 'สมบัติ เจริญ', status: 'รอดำเนิน' },
            { queue: 7, customer: 'สมพร ศรีสวัสดิ์', status: 'รอดำเนิน' },
            { queue: 8, customer: 'สมนึก ประสบ', status: 'รอดำเนิน' },
        ],
        return: [
            { queue: 1, customer: 'สมชาย ใจดี', status: 'เสร็จสิ้น' },
            { queue: 2, customer: 'สมหญิง รักดี', status: 'เสร็จสิ้น' },
            { queue: 3, customer: 'สมศักดิ์ มั่นคง', status: 'กำลังดำเนิน' },
            { queue: 4, customer: 'สมปอง สุขใจ', status: 'รอดำเนิน' },
            { queue: 5, customer: 'สมศรี ดีงาม', status: 'รอดำเนิน' },
            { queue: 6, customer: 'สมบัติ เจริญ', status: 'รอดำเนิน' },
        ]
    }

    const getStatusColor = (status) => {
        switch (status) {
            case 'เสร็จสิ้น':
                return 'bg-green-100 text-green-800'
            case 'กำลังดำเนิน':
                return 'bg-blue-100 text-blue-800'
            case 'รอดำเนิน':
                return 'bg-yellow-100 text-yellow-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <ProtectedRoute>
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="lg:pl-72">
                <Navigation setSidebarOpen={setSidebarOpen} />
                <main className="py-10 px-6">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Daily Send/Return Schedule</h1>
                        <p className="text-gray-600 mt-2">ตารางรับ ส่ง รถ ประจำวัน</p>
                    </div>

                    {/* Date Selector */}
                    <div className="bg-white rounded-lg shadow p-6 mb-6">
                        <label className="block text-sm font-medium text-gray-700 mb-2">เลือกวันที่</label>
                        <input 
                            type="date" 
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="border border-gray-300 rounded px-4 py-2"
                        />
                    </div>

                    {/* Schedule Tables */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* SEND Schedule */}
                        <div className="bg-white rounded-lg shadow overflow-hidden">
                            <div className="bg-orange-500 text-white p-4">
                                <h2 className="text-lg font-semibold">SEND ส่ง</h2>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-gray-100 border-b">
                                            <th className="px-4 py-3 text-left text-sm font-semibold">คิว</th>
                                            <th className="px-4 py-3 text-left text-sm font-semibold">ลูกค้า</th>
                                            <th className="px-4 py-3 text-left text-sm font-semibold">สถานะ</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {scheduleData.send.map((item, index) => (
                                            <tr key={index} className="border-b hover:bg-gray-50">
                                                <td className="px-4 py-3 text-sm font-medium">{item.queue}</td>
                                                <td className="px-4 py-3 text-sm">{item.customer}</td>
                                                <td className="px-4 py-3 text-sm">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                                                        {item.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="bg-gray-50 px-4 py-3 border-t">
                                <p className="text-sm text-gray-600">
                                    รวม: <span className="font-semibold">{scheduleData.send.length}</span> คิว
                                </p>
                            </div>
                        </div>

                        {/* RETURN Schedule */}
                        <div className="bg-white rounded-lg shadow overflow-hidden">
                            <div className="bg-blue-500 text-white p-4">
                                <h2 className="text-lg font-semibold">Return คืน</h2>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="bg-gray-100 border-b">
                                            <th className="px-4 py-3 text-left text-sm font-semibold">คิว</th>
                                            <th className="px-4 py-3 text-left text-sm font-semibold">ลูกค้า</th>
                                            <th className="px-4 py-3 text-left text-sm font-semibold">สถานะ</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {scheduleData.return.map((item, index) => (
                                            <tr key={index} className="border-b hover:bg-gray-50">
                                                <td className="px-4 py-3 text-sm font-medium">{item.queue}</td>
                                                <td className="px-4 py-3 text-sm">{item.customer}</td>
                                                <td className="px-4 py-3 text-sm">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                                                        {item.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="bg-gray-50 px-4 py-3 border-t">
                                <p className="text-sm text-gray-600">
                                    รวม: <span className="font-semibold">{scheduleData.return.length}</span> คิว
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="bg-white rounded-lg shadow p-6 mt-6">
                        <h2 className="text-lg font-semibold mb-4">สรุป</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="text-center">
                                <p className="text-gray-600 text-sm">ส่งทั้งหมด</p>
                                <p className="text-2xl font-bold text-orange-500">{scheduleData.send.length}</p>
                            </div>
                            <div className="text-center">
                                <p className="text-gray-600 text-sm">คืนทั้งหมด</p>
                                <p className="text-2xl font-bold text-blue-500">{scheduleData.return.length}</p>
                            </div>
                            <div className="text-center">
                                <p className="text-gray-600 text-sm">ส่งเสร็จสิ้น</p>
                                <p className="text-2xl font-bold text-green-500">
                                    {scheduleData.send.filter(s => s.status === 'เสร็จสิ้น').length}
                                </p>
                            </div>
                            <div className="text-center">
                                <p className="text-gray-600 text-sm">คืนเสร็จสิ้น</p>
                                <p className="text-2xl font-bold text-green-500">
                                    {scheduleData.return.filter(s => s.status === 'เสร็จสิ้น').length}
                                </p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </ProtectedRoute>
    )
}
