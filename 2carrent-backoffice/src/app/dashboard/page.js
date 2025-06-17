'use client';
import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import ProtectedRoute from '@/components/ProtectedRoute';
import { Card, Statistic, Table, Calendar, Badge, Progress, Spin, Empty, DatePicker } from 'antd';
import { Column, Pie } from '@ant-design/plots';
import {
    CarOutlined,
    DollarOutlined,
    LineChartOutlined,
    CalendarOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
    UserOutlined,
    ArrowUpOutlined,
    ArrowDownOutlined
} from '@ant-design/icons';
import moment from 'moment';

export default function DashboardPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [dateRange, setDateRange] = useState([moment().subtract(30, 'days'), moment()]);
    const [data, setData] = useState({
        stats: {},
        carUtilization: [],
        bookings: [],
        revenueByDate: [],
        bookingsByCarType: []
    });

    useEffect(() => {
        // Simulate fetching data
        setTimeout(() => {
            const mockData = generateMockData();
            setData(mockData);
            setLoading(false);
        }, 1500);
    }, [dateRange]);

    const generateMockData = () => {
        // Generate mock statistics
        const totalBookings = Math.floor(Math.random() * 300) + 100;
        const completedBookings = Math.floor(totalBookings * (Math.random() * 0.5 + 0.4));
        const activeBookings = Math.floor(totalBookings * (Math.random() * 0.3));
        const pendingBookings = totalBookings - completedBookings - activeBookings;

        const totalRevenue = Math.floor(Math.random() * 500000) + 100000;
        const prevRevenue = Math.floor(totalRevenue * (Math.random() * 0.4 + 0.7));
        const revenueChange = ((totalRevenue - prevRevenue) / prevRevenue) * 100;

        const totalCars = Math.floor(Math.random() * 50) + 20;
        const availableCars = Math.floor(totalCars * (Math.random() * 0.6 + 0.2));

        // Generate mock bookings
        const bookings = [];
        for (let i = 0; i < 5; i++) {
            const startDate = moment().add(Math.floor(Math.random() * 7), 'days');
            const endDate = moment(startDate).add(Math.floor(Math.random() * 5) + 1, 'days');

            bookings.push({
                id: `B${10000 + i}`,
                customerName: `ลูกค้า ${i + 1}`,
                carModel: ['Toyota Yaris', 'Honda City', 'Toyota Fortuner', 'Isuzu D-Max', 'MG ZS'][Math.floor(Math.random() * 5)],
                startDate: startDate.format('YYYY-MM-DD'),
                endDate: endDate.format('YYYY-MM-DD'),
                status: ['upcoming', 'active'][Math.floor(Math.random() * 2)],
                amount: Math.floor(Math.random() * 5000) + 1000,
            });
        }

        // Generate mock revenue by date
        const revenueByDate = [];
        for (let i = 0; i < 30; i++) {
            const date = moment().subtract(30 - i, 'days');
            revenueByDate.push({
                date: date.format('YYYY-MM-DD'),
                revenue: Math.floor(Math.random() * 20000) + 5000,
            });
        }

        // Generate mock car utilization
        const carTypes = ['เก๋ง', 'กระบะ', 'SUV', 'รถตู้'];
        const carUtilization = carTypes.map(type => ({
            type,
            totalCars: Math.floor(Math.random() * 15) + 5,
            inUse: Math.floor(Math.random() * 10) + 1,
        }));

        // Generate mock bookings by car type
        const bookingsByCarType = carTypes.map(type => ({
            type,
            value: Math.floor(Math.random() * 100) + 20,
        }));

        return {
            stats: {
                totalBookings,
                completedBookings,
                activeBookings,
                pendingBookings,
                totalRevenue,
                revenueChange,
                totalCars,
                availableCars,
            },
            carUtilization,
            bookings,
            revenueByDate,
            bookingsByCarType,
        };
    };

    const handleDateRangeChange = (dates) => {
        setDateRange(dates);
        setLoading(true);
    };

    const columns = [
        {
            title: 'รหัสการจอง',
            dataIndex: 'id',
            key: 'id',
        },
        {
            title: 'ลูกค้า',
            dataIndex: 'customerName',
            key: 'customerName',
        },
        {
            title: 'รุ่นรถ',
            dataIndex: 'carModel',
            key: 'carModel',
        },
        {
            title: 'วันที่เริ่ม',
            dataIndex: 'startDate',
            key: 'startDate',
            render: (text) => moment(text).format('DD/MM/YYYY'),
        },
        {
            title: 'วันที่สิ้นสุด',
            dataIndex: 'endDate',
            key: 'endDate',
            render: (text) => moment(text).format('DD/MM/YYYY'),
        },
        {
            title: 'สถานะ',
            dataIndex: 'status',
            key: 'status',
            render: (status) => (
                <span>
                    {status === 'active' ? (
                        <Badge status="processing" text="กำลังใช้งาน" />
                    ) : (
                        <Badge status="warning" text="รอรับรถ" />
                    )}
                </span>
            ),
        },
        {
            title: 'จำนวนเงิน',
            dataIndex: 'amount',
            key: 'amount',
            render: (amount) => `${amount.toLocaleString()} บาท`,
        },
    ];

    const revenueConfig = {
        data: data.revenueByDate,
        xField: 'date',
        yField: 'revenue',
        seriesField: 'date',
        colorField: 'date',
        color: ['#6366F1'],
        meta: {
            revenue: {
                alias: 'รายได้ (บาท)',
                formatter: (value) => `${value.toLocaleString()} บาท`,
            },
            date: {
                alias: 'วันที่',
                formatter: (value) => moment(value).format('DD/MM/YYYY'),
            },
        },
        tooltip: {
            customContent: (title, items) => {
                return (
                    <div className="custom-tooltip">
                        <div className="tooltip-title">{moment(title).format('DD/MM/YYYY')}</div>
                        <div className="tooltip-value">
                            รายได้: {items[0]?.data?.revenue.toLocaleString()} บาท
                        </div>
                    </div>
                );
            },
        },
        xAxis: {
            label: {
                formatter: (text) => moment(text).format('DD/MM'),
            },
        },
    };

    const pieConfig = {
        data: data.bookingsByCarType,
        angleField: 'value',
        colorField: 'type',
        radius: 0.8,
        label: {
            type: 'outer',
            content: '{name} {percentage}',
            style: {
                fontSize: 14,
                textAlign: 'center',
            },
        },
        legend: {
            position: 'bottom',
        },
        interactions: [
            {
                type: 'element-active',
            },
        ],
    };

    if (loading) {
        return (
            <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255, 255, 255, 0.8)' }}>
                <Spin size="large" tip="กำลังโหลดข้อมูล..." />
            </div>
        );
    }

    return (
        <ProtectedRoute>
            <div>
                <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
                <div className="lg:pl-72">
                    <Navigation setSidebarOpen={setSidebarOpen} />
                    <main className="py-10">
                        <div className="px-4 sm:px-6 lg:px-8">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                                <h1 className="text-2xl font-semibold text-gray-900 mb-4 sm:mb-0">แดชบอร์ด</h1>
                                <DatePicker.RangePicker
                                    value={dateRange}
                                    onChange={handleDateRangeChange}
                                    className="w-full sm:w-auto"
                                    format="DD/MM/YYYY"
                                />
                            </div>

                            {/* Summary Stats Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                                <Card>
                                    <Statistic
                                        title="การจองทั้งหมด"
                                        value={data.stats.totalBookings}
                                        prefix={<CalendarOutlined />}
                                        valueStyle={{ color: '#3f8600' }}
                                    />
                                    <div className="mt-2">
                                        <span className="text-sm text-gray-500">
                                            สำเร็จแล้ว: {data.stats.completedBookings} ({Math.round((data.stats.completedBookings / data.stats.totalBookings) * 100)}%)
                                        </span>
                                    </div>
                                </Card>

                                <Card>
                                    <Statistic
                                        title="รายได้รวม"
                                        value={data.stats.totalRevenue}
                                        precision={0}
                                        valueStyle={{ color: data.stats.revenueChange >= 0 ? '#3f8600' : '#cf1322' }}
                                        prefix={<DollarOutlined />}
                                        suffix="บาท"
                                    />
                                    <div className="mt-2">
                                        <span className="text-sm">
                                            {data.stats.revenueChange >= 0 ? (
                                                <span className="text-green-600">
                                                    <ArrowUpOutlined /> {data.stats.revenueChange.toFixed(2)}%
                                                </span>
                                            ) : (
                                                <span className="text-red-600">
                                                    <ArrowDownOutlined /> {Math.abs(data.stats.revenueChange).toFixed(2)}%
                                                </span>
                                            )}
                                            <span className="text-gray-500 ml-1">จากช่วงก่อนหน้า</span>
                                        </span>
                                    </div>
                                </Card>

                                <Card>
                                    <Statistic
                                        title="ความพร้อมให้บริการ"
                                        value={`${data.stats.availableCars}/${data.stats.totalCars}`}
                                        prefix={<CarOutlined />}
                                    />
                                    <div className="mt-2">
                                        <Progress
                                            percent={Math.round((data.stats.availableCars / data.stats.totalCars) * 100)}
                                            size="small"
                                            status="active"
                                        />
                                    </div>
                                </Card>

                                <Card>
                                    <Statistic
                                        title="การจองที่กำลังดำเนินการ"
                                        value={data.stats.activeBookings}
                                        prefix={<ClockCircleOutlined />}
                                        valueStyle={{ color: '#1890ff' }}
                                    />
                                    <div className="mt-2">
                                        <span className="text-sm text-gray-500">
                                            รอดำเนินการ: {data.stats.pendingBookings}
                                        </span>
                                    </div>
                                </Card>
                            </div>

                            {/* Main Dashboard Content */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                {/* Left Column */}
                                <div className="lg:col-span-2 space-y-6">
                                    {/* Revenue Chart */}
                                    <Card title="รายได้" className="h-80">
                                        {data.revenueByDate.length > 0 ? (
                                            <Column {...revenueConfig} />
                                        ) : (
                                            <Empty description="ไม่มีข้อมูลรายได้" />
                                        )}
                                    </Card>

                                    {/* Upcoming Bookings */}
                                    <Card
                                        title="การจองที่กำลังจะมาถึง"
                                        extra={<a href="/booking">ดูทั้งหมด</a>}
                                    >
                                        <Table
                                            columns={columns}
                                            dataSource={data.bookings}
                                            pagination={false}
                                            rowKey="id"
                                            size="small"
                                        />
                                    </Card>
                                </div>

                                {/* Right Column */}
                                <div className="space-y-6">
                                    {/* Pie Chart */}
                                    <Card title="การจองตามประเภทรถ" className="h-80">
                                        {data.bookingsByCarType.length > 0 ? (
                                            <Pie {...pieConfig} />
                                        ) : (
                                            <Empty description="ไม่มีข้อมูลการจอง" />
                                        )}
                                    </Card>

                                    {/* Car Utilization */}
                                    <Card title="การใช้งานรถ">
                                        {data.carUtilization.map((item) => (
                                            <div key={item.type} className="mb-4">
                                                <div className="flex justify-between mb-1">
                                                    <span>{item.type}</span>
                                                    <span>{item.inUse}/{item.totalCars} คัน</span>
                                                </div>
                                                <Progress
                                                    percent={Math.round((item.inUse / item.totalCars) * 100)}
                                                    size="small"
                                                    status={
                                                        Math.round((item.inUse / item.totalCars) * 100) > 80
                                                            ? 'exception'
                                                            : 'normal'
                                                    }
                                                />
                                            </div>
                                        ))}
                                    </Card>

                                    {/* Calendar View */}
                                    <Card title="ปฏิทินการจอง" className="calendar-card">
                                        <Calendar
                                            fullscreen={false}
                                            cellRender={(date) => {
                                                const dateStr = date.format('YYYY-MM-DD');

                                                const bookingsForDate = data.bookings.filter(booking => {
                                                    // เช็คว่าวันที่ปัจจุบันอยู่ในช่วงวันที่จองหรือไม่
                                                    return dateStr >= booking.startDate && dateStr <= booking.endDate;
                                                });

                                                if (bookingsForDate.length === 0) return null;

                                                return (
                                                    <div className="events">
                                                        <Badge
                                                            count={bookingsForDate.length}
                                                            style={{ backgroundColor: '#6366F1' }}
                                                        />
                                                    </div>
                                                );
                                            }}
                                        />
                                    </Card>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}