'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import { Tabs } from 'antd'
import CarsTab from '@/components/cars/CarsTab'
import CarModelTab from '@/components/cars/CarModelTab'
import CategoryTab from '@/components/cars/CategoryTab'

export default function CarsManagementPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [refreshKey, setRefreshKey] = useState(0)

    const handleRefresh = () => {
        setRefreshKey(prev => prev + 1)
    }

    const items = [
        {
            key: '1',
            label: 'จัดการประเภทรถ',
            children: <CategoryTab key={`category-${refreshKey}`} onRefresh={handleRefresh} />
        },
        {
            key: '2',
            label: 'จัดการรุ่นของรถ',
            children: <CarModelTab key={`carmodel-${refreshKey}`} onRefresh={handleRefresh} />
        },
        {
            key: '3',
            label: 'จัดการรถ',
            children: <CarsTab key={`cars-${refreshKey}`} onRefresh={handleRefresh} />
        }
    ]

    return (
        <>
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="lg:pl-72">
                <Navigation setSidebarOpen={setSidebarOpen} />
                <main className="py-10">
                    <div className="px-4 sm:px-6 lg:px-8">
                        <h1 className="text-2xl font-semibold text-gray-900 mb-6">จัดการรถ & ประเภท & รุ่น</h1>
                        <Tabs items={items} />
                    </div>
                </main>
            </div>
        </>
    )
}
