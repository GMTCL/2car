'use client'

import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useState, useEffect } from 'react'

export default function DashboardPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        confirmed: 0,
        completed: 0,
        cancelled: 0
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchStats()
    }, [])

    const fetchStats = async () => {
        try {
            const token = localStorage.getItem('token')
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/bookings/stats`,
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
                    setStats(data.data)
                }
            }
        } catch (error) {
            console.error('Error fetching stats:', error)
        } finally {
            setLoading(false)
        }
    }

    const StatCard = ({ title, value, color, icon }) => (
        <div className="bg-white rounded-lg shadow p-6 border-l-4" style={{ borderLeftColor: color }}>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-600 text-sm">{title}</p>
                    <p className="text-3xl font-bold mt-2">{value}</p>
                </div>
                <div className="text-4xl opacity-20">{icon}</div>
            </div>
        </div>
    )

    return (
        <ProtectedRoute>
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="lg:pl-72">
                <Navigation setSidebarOpen={setSidebarOpen} />
                <main className="py-10 px-6">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">แดชบอร์ด</h1>
                        <p className="text-gray-600 mt-2">ยินดีต้อนรับกลับมา</p>
                    </div>

                    {loading ? (
                        <div className="text-center py-12 text-gray-500">กำลังโหลดข้อมูล...</div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                            <StatCard
                                title="ทั้งหมด"
                                value={stats.total}
                                color="#3B82F6"
                                icon="📊"
                            />
                            <StatCard
                                title="รอยืนยัน"
                                value={stats.pending}
                                color="#F59E0B"
                                icon="⏳"
                            />
                            <StatCard
                                title="ยืนยันแล้ว"
                                value={stats.confirmed}
                                color="#10B981"
                                icon="✅"
                            />
                            <StatCard
                                title="เสร็จสิ้น"
                                value={stats.completed}
                                color="#06B6D4"
                                icon="✔️"
                            />
                            <StatCard
                                title="ยกเลิก"
                                value={stats.cancelled}
                                color="#EF4444"
                                icon="❌"
                            />
                        </div>
                    )}

                    {/* Quick Links */}
                    <div className="mt-12">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">ลิงก์ด่วน</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <a
                                href="/booking"
                                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer"
                            >
                                <div className="text-3xl mb-3">📅</div>
                                <h3 className="font-semibold text-gray-900">ตารางการจอง</h3>
                                <p className="text-gray-600 text-sm mt-2">ดูและจัดการการจองทั้งหมด</p>
                            </a>
                            <a
                                href="/cars"
                                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer"
                            >
                                <div className="text-3xl mb-3">🚗</div>
                                <h3 className="font-semibold text-gray-900">จัดการรถยนต์</h3>
                                <p className="text-gray-600 text-sm mt-2">ดูและแก้ไขข้อมูลรถยนต์</p>
                            </a>
                            <a
                                href="/booking"
                                className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition cursor-pointer"
                            >
                                <div className="text-3xl mb-3">➕</div>
                                <h3 className="font-semibold text-gray-900">สร้างการจองใหม่</h3>
                                <p className="text-gray-600 text-sm mt-2">เพิ่มการจองใหม่ลงในระบบ</p>
                            </a>
                        </div>
                    </div>
                </main>
            </div>
        </ProtectedRoute>
    )
}
