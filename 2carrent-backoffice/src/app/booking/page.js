'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import ProtectedRoute from '@/components/ProtectedRoute';
import { Modal, Input, Select, message, DatePicker, TimePicker, Radio, Calendar, Badge, Tooltip, Popover, Tabs, Button, Tag } from 'antd';
import { ClockCircleOutlined, UserOutlined, CheckCircleOutlined, CloseCircleOutlined, ExclamationCircleOutlined, EyeOutlined } from '@ant-design/icons';
import { 
    serviceCreateBooking, 
    serviceGetBookingAll, 
    serviceGetBookingById, 
    serviceUpdateBooking, 
    serviceDeleteBooking, 
    serviceGetCarBookings,
    serviceGetPendingBookings,
    serviceApproveBooking,
    serviceRejectBooking,
    serviceCompleteBooking,
    serviceCancelBooking,
    serviceGetBookingStats
} from '../../services/booking'
import { serviceGetCategoryAll } from '../../services/categories'
import { serviceGetCarModelByCategory } from '../../services/carmodel'
import { serviceGetCarByCarModel } from '../../services/car'
import EmptyState from '@/components/EmptyState'
import moment from 'moment'
import dayjs from 'dayjs';
import Pagination from '@/components/Pagination'
import { useRouter } from 'next/navigation'

const { TabPane } = Tabs;

export default function Page() {
    const router = useRouter()
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [open, setOpen] = useState(false)
    const [activeTab, setActiveTab] = useState('all')
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        address: '',
        id_type: 'id_card', // เพิ่มประเภทเอกสาร (id_card หรือ passport)
        id_card_number: '',
        id_card_expiry_date: '',
        driver_license_number: '',
        driver_license_expiry_date: '',
        phone_number: '',
        pickup_time: '',
        return_time: '',
        pickup_location: '',
        booking_id: undefined,
        rental_start_date: '',
        rental_end_date: '',
        rental_days: 0,
        delivery_fee: 0,
        return_location: '',
        deposit_fee: 0,
        notes: '',
        car_id: '',
        location_id: 1,
    })
    const [isEditing, setIsEditing] = useState(false)
    const [isPreview, setIsPreview] = useState(false)
    const [bookingData, setbookingData] = useState([])
    const [pendingBookings, setPendingBookings] = useState([])
    const [categoryData, setCategoryData] = useState([])
    const [carModelData, setCarModelData] = useState([])
    const [carList, setCarList] = useState([])
    const [searchText, setSearchText] = useState('');
    const [pendingSearchText, setPendingSearchText] = useState('');
    const [carBookings, setCarBookings] = useState([]);
    const [showCalendar, setShowCalendar] = useState(false);
    const [isLoadingBookings, setIsLoadingBookings] = useState(false);
    const [bookingStats, setBookingStats] = useState({
        total: 0,
        pending: 0,
        confirmed: 0,
        completed: 0,
        cancelled: 0
    });

    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 20,
        total: 0
    });

    const [pendingPagination, setPendingPagination] = useState({
        current: 1,
        pageSize: 20,
        total: 0
    });

    const handleTableChange = (newPagination) => {
        onGetbooking(newPagination.current, newPagination.pageSize, searchText);
    };

    const handlePendingTableChange = (newPagination) => {
        onGetPendingBookings(newPagination.current, newPagination.pageSize, pendingSearchText);
    };

    useEffect(() => {
        onGetbooking()
        onGetCategory()
        onGetPendingBookings()
        onGetBookingStats()
    }, [])

    useEffect(() => {
        if (formData?.category_id) {
            ongetCarModelByCategoty(formData.category_id)
        }
    }, [formData.category_id])

    useEffect(() => {
        if (formData?.car_model_id) {
            ongetCarByCarModel(formData.car_model_id)
        }
    }, [formData.car_model_id])

    const onGetCategory = async () => {
        try {
            const response = await serviceGetCategoryAll()
            const { data, status } = response.data
            if (status) {
                setCategoryData(data)
            }
        } catch (error) {
            console.log(error);
        }
    }

    const ongetCarModelByCategoty = async (category_id) => {
        try {
            const response = await serviceGetCarModelByCategory(category_id)
            const { data, status } = response.data
            if (status) {
                setCarModelData(data)
            }
        } catch (error) {
            console.log(error);
        }
    }

    const ongetCarByCarModel = async (car_model_id) => {
        try {
            const response = await serviceGetCarByCarModel(car_model_id)
            const { data, status } = response.data
            if (status) {
                setCarList(data)
            }
        } catch (error) {
            console.log(error);
        }
    }

    const fetchCarBookings = async (car_id) => {
        try {
            setIsLoadingBookings(true);
            const response = await serviceGetCarBookings(car_id);
            if (response.status) {
                setCarBookings(response.data);
                setShowCalendar(true);
            } else {
                message.error(response.message || 'ไม่สามารถดึงข้อมูลการจองได้');
            }
        } catch (error) {
            console.error('Error fetching car bookings:', error);
            message.error('เกิดข้อผิดพลาดในการดึงข้อมูลการจอง');
        } finally {
            setIsLoadingBookings(false);
        }
    };

    const onGetBookingStats = async () => {
        try {
            const response = await serviceGetBookingStats();
            if (response.data.status) {
                setBookingStats(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching booking stats:', error);
        }
    };

    const onGetPendingBookings = async (page = 1, pageSize = 20, search = '') => {
        try {
            console.log('🔍 onGetPendingBookings - params:', { page, pageSize, search });
            const res = await serviceGetPendingBookings({ page, limit: pageSize, search });
            console.log('🔍 onGetPendingBookings - response:', res.data);
            
            const { response, status } = res.data;
            if (status) {
                console.log('✅ onGetPendingBookings - data:', response.data);
                setPendingBookings(response.data);
                setPendingPagination(prev => ({
                    ...prev,
                    current: page,
                    total: response.pagination.total,
                    pageSize: response.pagination.limit
                }));
            } else {
                console.error('❌ onGetPendingBookings - status false:', res.data);
                message.error('ไม่สามารถดึงข้อมูลการจองที่รอการอนุมัติได้');
            }
        } catch (error) {
            console.error('❌ onGetPendingBookings - error:', error);
            message.error('เกิดข้อผิดพลาดในการดึงข้อมูลการจองที่รอการอนุมัติ');
        }
    };

    const handleApproveBooking = async (booking_id) => {
        try {
            const response = await serviceApproveBooking(booking_id);
            if (response.data.status) {
                message.success('อนุมัติการจองเรียบร้อยแล้ว');
                onGetPendingBookings();
                onGetBookingStats();
            } else {
                message.error(response.data.message || 'เกิดข้อผิดพลาดในการอนุมัติ');
            }
        } catch (error) {
            console.error('Error approving booking:', error);
            message.error('เกิดข้อผิดพลาดในการอนุมัติการจอง');
        }
    };

    const handleRejectBooking = async (booking_id) => {
        try {
            const response = await serviceRejectBooking(booking_id);
            if (response.data.status) {
                message.success('ปฏิเสธการจองเรียบร้อยแล้ว');
                onGetPendingBookings();
                onGetBookingStats();
            } else {
                message.error(response.data.message || 'เกิดข้อผิดพลาดในการปฏิเสธ');
            }
        } catch (error) {
            console.error('Error rejecting booking:', error);
            message.error('เกิดข้อผิดพลาดในการปฏิเสธการจอง');
        }
    };

    const handleCompleteBooking = async (booking_id) => {
        try {
            const response = await serviceCompleteBooking(booking_id);
            if (response.data.status) {
                message.success('เสร็จสิ้นการจองเรียบร้อยแล้ว');
                onGetbooking();
                onGetBookingStats();
            } else {
                message.error(response.data.message || 'เกิดข้อผิดพลาดในการเสร็จสิ้น');
            }
        } catch (error) {
            console.error('Error completing booking:', error);
            message.error('เกิดข้อผิดพลาดในการเสร็จสิ้นการจอง');
        }
    };

    const handleCancelBooking = async (booking_id) => {
        try {
            const response = await serviceCancelBooking(booking_id);
            if (response.data.status) {
                message.success('ยกเลิกการจองเรียบร้อยแล้ว');
                onGetbooking();
                onGetBookingStats();
            } else {
                message.error(response.data.message || 'เกิดข้อผิดพลาดในการยกเลิก');
            }
        } catch (error) {
            console.error('Error cancelling booking:', error);
            message.error('เกิดข้อผิดพลาดในการยกเลิกการจอง');
        }
    };

    const getStatusBadge = (status) => {
        switch (parseInt(status)) {
            case 0:
                return <Tag color="orange" icon={<ClockCircleOutlined />}>รอการอนุมัติ</Tag>;
            case 1:
                return <Tag color="green" icon={<CheckCircleOutlined />}>อนุมัติแล้ว</Tag>;
            case 2:
                return <Tag color="blue" icon={<CheckCircleOutlined />}>เสร็จสิ้น</Tag>;
            case 3:
                return <Tag color="red" icon={<CloseCircleOutlined />}>ยกเลิก</Tag>;
            default:
                return <Tag color="default">ไม่ทราบสถานะ</Tag>;
        }
    };

    const getStatusActions = (booking) => {
        const status = parseInt(booking.status);
        const actions = [];

        switch (status) {
            case 0: // Pending
                actions.push(
                    <Button
                        key="approve"
                        type="primary"
                        size="small"
                        icon={<CheckCircleOutlined />}
                        onClick={() => handleApproveBooking(booking.booking_id)}
                        style={{ marginRight: 8 }}
                    >
                        อนุมัติ
                    </Button>,
                    <Button
                        key="reject"
                        danger
                        size="small"
                        icon={<CloseCircleOutlined />}
                        onClick={() => handleRejectBooking(booking.booking_id)}
                    >
                        ปฏิเสธ
                    </Button>
                );
                break;
            case 1: // Confirmed
                actions.push(
                    <Button
                        key="complete"
                        type="primary"
                        size="small"
                        icon={<CheckCircleOutlined />}
                        onClick={() => handleCompleteBooking(booking.booking_id)}
                        style={{ marginRight: 8 }}
                    >
                        เสร็จสิ้น
                    </Button>,
                    <Button
                        key="cancel"
                        danger
                        size="small"
                        icon={<CloseCircleOutlined />}
                        onClick={() => handleCancelBooking(booking.booking_id)}
                    >
                        ยกเลิก
                    </Button>
                );
                break;
            case 2: // Completed
                actions.push(
                    <Tag color="blue" icon={<CheckCircleOutlined />}>
                        เสร็จสิ้นแล้ว
                    </Tag>
                );
                break;
            case 3: // Cancelled
                actions.push(
                    <Tag color="red" icon={<CloseCircleOutlined />}>
                        ยกเลิกแล้ว
                    </Tag>
                );
                break;
        }

        return actions;
    };

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await serviceCreateBooking(formData)
            const { data, status } = response
            if (status) {
                resetForm();
                setOpen(false);
                onGetbooking();
            }
        } catch (error) {
            console.error('Error:', error)
            message.error('เกิดข้อผิดพลาด')
        }
    }

    const onGetbooking = async (page = 1, pageSize = 20, search) => {
        try {
            console.log('🔍 onGetbooking - params:', { page, pageSize, search });
            const res = await serviceGetBookingAll({ page, limit: pageSize, search })
            console.log('🔍 onGetbooking - response:', res.data);
            
            const { response, status } = res.data
            if (status) {
                console.log('✅ onGetbooking - data:', response.data);
                setbookingData(response.data)
                setPagination(prev => ({
                    ...prev,
                    current: page,
                    total: response.pagination.total,
                    pageSize: response.pagination.limit
                }));
            } else {
                console.error('❌ onGetbooking - status false:', res.data);
                message.error('ไม่สามารถดึงข้อมูลการจองได้');
            }
        } catch (error) {
            console.error('❌ onGetbooking - error:', error);
            message.error('เกิดข้อผิดพลาดในการดึงข้อมูลการจอง');
        }
    }

    const onGetBookingById = async (booking_id) => {
        try {
            const response = await serviceGetBookingById(booking_id);
            const { data, status } = response.data;
            if (status) {
                setIsPreview(true);
                setFormData({
                    booking_id: data.booking_id,
                    first_name: data.first_name,
                    last_name: data.last_name,
                    address: data.address,
                    id_card_number: data.id_card_number,
                    id_card_expiry_date: data.id_card_expiry_date,
                    driver_license_number: data.driver_license_number,
                    driver_license_expiry_date: data.driver_license_expiry_date,
                    phone_number: data.phone_number,
                    category_id: data.category_id,
                    car_model_id: data.car_model_id,
                    car_id: data.car_id,
                    rental_start_date: data.rental_start_date,
                    rental_end_date: data.rental_end_date,
                    pickup_time: data.pickup_time,
                    return_time: data.return_time,
                    pickup_location: data.pickup_location,
                    return_location: data.return_location,
                    deposit_fee: data.deposit_fee,
                    delivery_fee: data.delivery_fee,
                    notes: data.notes
                });
                setOpen(true);
            }
        } catch (error) {
            console.error('Error:', error);
            message.error('Failed to fetch booking data');
        }
    };

    const resetForm = () => {
        setFormData({
            first_name: '',
            last_name: '',
            address: '',
            id_type: 'id_card', // รีเซ็ตเป็นบัตรประชาชนเป็นค่าเริ่มต้น
            id_card_number: '',
            id_card_expiry_date: '',
            driver_license_number: '',
            driver_license_expiry_date: '',
            phone_number: '',
            pickup_time: '',
            pickup_location: '',
            booking_id: undefined,
            rental_start_date: '',
            rental_end_date: '',
            rental_days: 0,
            delivery_fee: 0,
            return_location: '',
            deposit_fee: 0,
            notes: '',
            car_id: '',
            location_id: 1,
        });
        setIsEditing(false);
    };

    const renderBookingTable = (bookings, pagination, onTableChange, searchText, onSearch) => (
        <div className="mt-8 flow-root">
            <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                    <div className="overflow-hidden shadow ring-1 ring-black/5 sm:rounded-lg">
                        <table className="min-w-full divide-y divide-gray-300">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="py-3.5 pl-4 pr-3 text-sm font-semibold text-gray-900 sm:pl-6 w-30">
                                        ลำดับที่
                                    </th>
                                    <th scope="col" className="px-3 py-3.5 text-sm font-semibold text-gray-900">
                                        booking code
                                    </th>
                                    <th scope="col" className="py-3.5 pl-4 pr-3 text-sm font-semibold text-gray-900 sm:pl-6">
                                        ชื่อลูกค้า
                                    </th>
                                    <th scope="col" className="px-3 py-3.5 text-sm font-semibold text-gray-900">
                                        สถานะ
                                    </th>
                                    <th scope="col" className="py-3.5 pl-4 pr-3 text-sm font-semibold text-gray-900 sm:pl-6">
                                        วัน
                                    </th>
                                    <th scope="col" className="px-3 py-3.5 text-sm font-semibold text-gray-900 w-52">
                                        วันที่จอง
                                    </th>
                                    <th scope="col" className="px-3 py-3.5 text-sm font-semibold text-gray-900 w-52">
                                        วันรับรถ
                                    </th>
                                    <th scope="col" className="px-3 py-3.5 text-sm font-semibold text-gray-900 w-52">
                                        วันคืนรถ
                                    </th>
                                    <th scope="col" className="px-3 py-3.5 text-sm font-semibold text-gray-900">
                                        รวม
                                    </th>
                                    <th scope="col" className="px-3 py-3.5 text-sm font-semibold text-gray-900 w-52">
                                        จัดการ
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                                {bookings.length > 0 ? (
                                    bookings.map((booking, index) => (
                                        <tr key={index}>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                {index + 1}
                                            </td>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                {booking.booking_code}
                                            </td>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                {booking.first_name} {booking.last_name}
                                            </td>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                {getStatusBadge(booking.status)}
                                            </td>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                {booking.rental_days}
                                            </td>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                {moment(booking.created_at).format("DD-MM-YYYY")}
                                            </td>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                {moment(booking.rental_start_date).format("DD-MM-YYYY")}
                                            </td>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                {moment(booking.rental_end_date).format("DD-MM-YYYY")}
                                            </td>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                {booking.total_price}
                                            </td>
                                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-center text-sm font-medium sm:pr-6">
                                                <div className="flex items-center justify-center space-x-2">
                                                    <button
                                                        onClick={() => onGetBookingById(booking.booking_id)}
                                                        className="text-indigo-600 hover:text-indigo-900"
                                                        title="ดูรายละเอียด"
                                                    >
                                                        <EyeOutlined />
                                                    </button>
                                                    {getStatusActions(booking)}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <EmptyState
                                        title="ไม่พบข้อมูลการจอง"
                                        description="ยังไม่มีการจองในระบบ"
                                        colSpan={10}
                                    />
                                )}
                            </tbody>
                        </table>
                        <Pagination
                            pagination={pagination}
                            onChange={onTableChange}
                        />
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <ProtectedRoute>
            <div>
                <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
                <div className="lg:pl-72">
                    <Navigation setSidebarOpen={setSidebarOpen} />
                    <main className="py-10">
                        <div className="px-4 sm:px-6 lg:px-8">
                            <div className="px-4 sm:px-6 lg:px-8">
                                <div className="sm:flex sm:items-center">
                                    <div className="sm:flex-auto">
                                        <h1 className="text-base font-semibold text-gray-900">การจอง & การเช่า</h1>
                                        <div className="mt-2 flex space-x-4">
                                            <div className="text-sm text-gray-500">
                                                ทั้งหมด: <span className="font-semibold">{bookingStats.total}</span>
                                            </div>
                                            <div className="text-sm text-orange-500">
                                                รอการอนุมัติ: <span className="font-semibold">{bookingStats.pending}</span>
                                            </div>
                                            <div className="text-sm text-green-500">
                                                อนุมัติแล้ว: <span className="font-semibold">{bookingStats.confirmed}</span>
                                            </div>
                                            <div className="text-sm text-blue-500">
                                                เสร็จสิ้น: <span className="font-semibold">{bookingStats.completed}</span>
                                            </div>
                                            <div className="text-sm text-red-500">
                                                ยกเลิก: <span className="font-semibold">{bookingStats.cancelled}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                                        <button onClick={() => { router.push('/booking/add') }} type="button"
                                            className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                        >
                                            + การจอง & การเช่า
                                        </button>
                                    </div>
                                </div>

                                <Tabs 
                                    activeKey={activeTab} 
                                    onChange={setActiveTab}
                                    className="mt-6"
                                    items={[
                                        {
                                            key: 'all',
                                            label: (
                                                <span>
                                                    การจองทั้งหมด
                                                    <Badge count={bookingStats.total} style={{ marginLeft: 8 }} />
                                                </span>
                                            ),
                                            children: (
                                                <div className="mt-4 mb-4">
                                                    <Input.Search
                                                        placeholder="ค้นหาด้วย ชื่อ, นามสกุล, เบอร์โทร หรือ รหัสการจอง..."
                                                        allowClear
                                                        enterButton="ค้นหา"
                                                        value={searchText}
                                                        onChange={(e) => {
                                                            const value = e.target.value;
                                                            setSearchText(value);
                                                            if (!value) {
                                                                onGetbooking(1, pagination.pageSize, '');
                                                            }
                                                        }}
                                                        onSearch={(value) => {
                                                            onGetbooking(1, pagination.pageSize, value);
                                                        }}
                                                        style={{ width: 400 }}
                                                    />
                                                </div>,
                                                renderBookingTable(bookingData, pagination, handleTableChange, searchText, (value) => onGetbooking(1, pagination.pageSize, value))
                                            )
                                        },
                                        {
                                            key: 'pending',
                                            label: (
                                                <span>
                                                    รอการอนุมัติ
                                                    <Badge count={bookingStats.pending} style={{ marginLeft: 8, backgroundColor: '#fa8c16' }} />
                                                </span>
                                            ),
                                            children: (
                                                <div className="mt-4 mb-4">
                                                    <Input.Search
                                                        placeholder="ค้นหาการจองที่รอการอนุมัติ..."
                                                        allowClear
                                                        enterButton="ค้นหา"
                                                        value={pendingSearchText}
                                                        onChange={(e) => {
                                                            const value = e.target.value;
                                                            setPendingSearchText(value);
                                                            if (!value) {
                                                                onGetPendingBookings(1, pendingPagination.pageSize, '');
                                                            }
                                                        }}
                                                        onSearch={(value) => {
                                                            onGetPendingBookings(1, pendingPagination.pageSize, value);
                                                        }}
                                                        style={{ width: 400 }}
                                                    />
                                                </div>,
                                                renderBookingTable(pendingBookings, pendingPagination, handlePendingTableChange, pendingSearchText, (value) => onGetPendingBookings(1, pendingPagination.pageSize, value))
                                            )
                                        }
                                    ]}
                                />
                            </div>
                        </div>
                    </main>
                </div>
            </div>

            <Modal
                open={open}
                title={isPreview ? 'ข้อมูลการจอง' : (isEditing ? 'แก้ไขการจอง' : 'เพิ่มการจอง')}
                onCancel={() => {
                    setOpen(false)
                    resetForm()
                    setIsPreview(false)
                }}
                width={900}
                footer={
                    isPreview ? (
                        <div className="flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    setOpen(false);
                                    resetForm();
                                    setIsPreview(false);
                                }}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                            >
                                ปิด
                            </button>
                        </div>
                    ) : null
                }
            >
                {isPreview ? (
                    <div className="space-y-6">
                        <div className="border-b border-gray-900/10 pb-4">
                            <h2 className="text-base font-semibold leading-7 text-gray-900 mb-4 flex items-center">
                                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full mr-2">
                                    {formData.booking_code}
                                </span>
                                ข้อมูลส่วนตัว
                            </h2>
                            <div className="bg-gray-50 rounded-lg p-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500">ชื่อ-นามสกุล</label>
                                        <p className="mt-1 text-sm font-medium">{formData.first_name} {formData.last_name}</p>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500">เบอร์โทรศัพท์</label>
                                        <p className="mt-1 text-sm font-medium">{formData.phone_number}</p>
                                    </div>
                                    <div className="col-span-1 md:col-span-2">
                                        <label className="block text-xs font-medium text-gray-500">ที่อยู่</label>
                                        <p className="mt-1 text-sm">{formData.address}</p>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500">
                                            {formData.id_type === 'id_card' ? 'ประเภทเอกสาร' : 'ประเภทเอกสาร'}
                                        </label>
                                        <p className="mt-1 text-sm">
                                            {formData.id_type === 'id_card' ? 'บัตรประชาชน' : 'พาสปอร์ต'}
                                        </p>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500">
                                            {formData.id_type === 'id_card' ? 'เลขบัตรประชาชน' : 'เลขพาสปอร์ต'}
                                        </label>
                                        <p className="mt-1 text-sm">{formData.id_card_number}</p>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500">
                                            {formData.id_type === 'id_card' ? 'วันหมดอายุบัตรประชาชน' : 'วันหมดอายุพาสปอร์ต'}
                                        </label>
                                        <p className="mt-1 text-sm">{moment(formData.id_card_expiry_date).format('DD/MM/YYYY')}</p>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500">วันหมดอายุบัตร</label>
                                        <p className="mt-1 text-sm">{moment(formData.id_card_expiry_date).format('DD/MM/YYYY')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="border-b border-gray-900/10 pb-4">
                            <h2 className="text-base font-semibold leading-7 text-gray-900 mb-4 flex items-center">
                                <span className="p-1 bg-indigo-100 text-indigo-700 rounded-md mr-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                </span>
                                ข้อมูลการเช่า
                            </h2>
                            <div className="bg-gray-50 rounded-lg p-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2">
                                        <div className="flex justify-between items-center bg-white rounded-md p-3 border border-gray-200">
                                            <div>
                                                <label className="block text-xs font-medium text-gray-500">ระยะเวลาเช่า</label>
                                                <p className="mt-1 text-base font-semibold text-indigo-600">{formData.rental_days} วัน</p>
                                            </div>
                                            <div className="text-right">
                                                <label className="block text-xs font-medium text-gray-500">ราคารวม</label>
                                                <p className="mt-1 text-lg font-semibold text-green-600">{Number(formData.total_price || 0).toLocaleString()} บาท</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500">วันที่เริ่มเช่า</label>
                                        <p className="mt-1 text-sm font-medium">{moment(formData.rental_start_date).format('DD/MM/YYYY')}</p>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500">วันที่คืนรถ</label>
                                        <p className="mt-1 text-sm font-medium">{moment(formData.rental_end_date).format('DD/MM/YYYY')}</p>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500">เวลารับรถ</label>
                                        <p className="mt-1 text-sm">{formData.pickup_time}</p>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500">เวลาคืนรถ</label>
                                        <p className="mt-1 text-sm">{formData.return_time}</p>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500">สถานที่รับรถ</label>
                                        <p className="mt-1 text-sm">{formData.pickup_location}</p>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-500">สถานที่คืนรถ</label>
                                        <p className="mt-1 text-sm">{formData.return_location}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 border-b border-gray-900/10 pb-4">
                            <div>
                                <div className="bg-amber-50 rounded-lg p-4">
                                    <label className="block text-xs font-medium text-amber-700">ค่ามัดจำ</label>
                                    <p className="mt-1 text-lg font-semibold text-amber-700">{Number(formData.deposit_fee).toLocaleString()} บาท</p>
                                </div>
                            </div>
                            <div>
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <label className="block text-xs font-medium text-gray-500">ค่าส่ง</label>
                                    <p className="mt-1 text-lg font-semibold text-gray-700">{Number(formData.delivery_fee).toLocaleString()} บาท</p>
                                </div>
                            </div>
                        </div>

                        {formData.notes && (
                            <div className="border-t border-gray-200 pt-4">
                                <label className="block text-xs font-medium text-gray-500">หมายเหตุ</label>
                                <p className="mt-1 text-sm bg-gray-50 p-3 rounded-md italic">{formData.notes}</p>
                            </div>
                        )}
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* ข้อมูลส่วนตัว - ฝั่งซ้าย */}
                            <div className="space-y-4">
                                <div className="border-b border-gray-900/10 pb-4">
                                    <h2 className="text-base font-semibold leading-7 text-gray-900 mb-4">ข้อมูลส่วนตัว</h2>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">ชื่อ</label>
                                            <Input
                                                className="mt-1"
                                                value={formData.first_name}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    first_name: e.target.value
                                                }))}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">นามสกุล</label>
                                            <Input
                                                className="mt-1"
                                                value={formData.last_name}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    last_name: e.target.value
                                                }))}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">ที่อยู่</label>
                                            <Input
                                                className="mt-1"
                                                value={formData.address}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    address: e.target.value
                                                }))}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">ประเภทเอกสาร</label>
                                            <Radio.Group
                                                value={formData.id_type}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    id_type: e.target.value
                                                }))}
                                            >
                                                <Radio value="id_card">บัตรประชาชน</Radio>
                                                <Radio value="passport">พาสปอร์ต</Radio>
                                            </Radio.Group>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">
                                                {formData.id_type === 'id_card' ? 'เลขบัตรประชาชน' : 'เลขพาสปอร์ต'}
                                            </label>
                                            <Input
                                                className="mt-1"
                                                value={formData.id_card_number}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    id_card_number: e.target.value
                                                }))}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">
                                                {formData.id_type === 'id_card' ? 'วันหมดอายุบัตรประชาชน' : 'วันหมดอายุพาสปอร์ต'}
                                            </label>
                                            <DatePicker
                                                className="mt-1 w-full"
                                                value={formData.id_card_expiry_date ? dayjs(formData.id_card_expiry_date) : null}
                                                onChange={(date) => setFormData(prev => ({
                                                    ...prev,
                                                    id_card_expiry_date: date ? date.format('YYYY-MM-DD') : ''
                                                }))}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">เลขที่ใบขับขี่</label>
                                            <Input
                                                className="mt-1"
                                                value={formData.driver_license_number}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    driver_license_number: e.target.value
                                                }))}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">วันหมดอายุใบขับขี่</label>
                                            <DatePicker
                                                className="mt-1 w-full"
                                                value={formData.driver_license_expiry_date ? dayjs(formData.driver_license_expiry_date) : null}
                                                onChange={(date) => setFormData(prev => ({
                                                    ...prev,
                                                    driver_license_expiry_date: date ? date.format('YYYY-MM-DD') : ''
                                                }))}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">เบอร์โทรศัพท์</label>
                                            <Input
                                                className="mt-1"
                                                value={formData.phone_number}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    phone_number: e.target.value
                                                }))}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* ข้อมูลการเช่า - ฝั่งขวา */}
                            <div className="space-y-4">
                                <div className="border-b border-gray-900/10 pb-4">
                                    <h2 className="text-base font-semibold leading-7 text-gray-900 mb-4">ข้อมูลการเช่า</h2>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">ประเภทรถ</label>
                                            <Select
                                                className="mt-1 w-full"
                                                value={formData.category_id}
                                                onChange={(value) => setFormData(prev => ({
                                                    ...prev,
                                                    category_id: value
                                                }))}
                                                required
                                                showSearch
                                                filterOption={(input, option) =>
                                                    (option?.children ?? '').toLowerCase().includes(input.toLowerCase())
                                                }
                                                optionFilterProp="children"
                                            >
                                                {categoryData.map((category) => (
                                                    <Select.Option key={category.category_id} value={category.category_id}>
                                                        {category.category_name}
                                                    </Select.Option>
                                                ))}
                                            </Select>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">รุ่นของรถ</label>
                                            <Select
                                                className="mt-1 w-full"
                                                value={formData.car_model_id}
                                                onChange={(value) => setFormData(prev => ({
                                                    ...prev,
                                                    car_model_id: value
                                                }))}
                                                required
                                                showSearch
                                                filterOption={(input, option) =>
                                                    (option?.children ?? '').toLowerCase().includes(input.toLowerCase())
                                                }
                                                optionFilterProp="children"
                                            >
                                                {carModelData.map((car) => (
                                                    <Select.Option key={car.car_model_id} value={car.car_model_id}>
                                                        {car.car_model_name}
                                                    </Select.Option>
                                                ))}
                                            </Select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">เลือกรถ</label>
                                            <Select
                                                className="mt-1 w-full"
                                                value={formData.car_id}
                                                onChange={(value) => {
                                                    setFormData(prev => ({
                                                        ...prev,
                                                        car_id: value
                                                    }));
                                                    // เมื่อเลือกรถแล้ว ให้ดึงข้อมูลการจอง
                                                    if (value) {
                                                        fetchCarBookings(value);
                                                    } else {
                                                        setShowCalendar(false);
                                                    }
                                                }}
                                                required
                                                showSearch
                                                filterOption={(input, option) =>
                                                    (option?.children ?? '').toLowerCase().includes(input.toLowerCase())
                                                }
                                                optionFilterProp="children"
                                            >
                                                {carList.map((car) => (
                                                    <Select.Option key={car.car_id} value={car.car_id}>
                                                        {car.license_plate}
                                                    </Select.Option>
                                                ))}
                                            </Select>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">วันที่เริ่มเช่า</label>
                                                <DatePicker
                                                    className="mt-1 w-full"
                                                    value={formData.rental_start_date ? dayjs(formData.rental_start_date) : null}
                                                    onChange={(date) => setFormData(prev => ({
                                                        ...prev,
                                                        rental_start_date: date ? date.format('YYYY-MM-DD') : ''
                                                    }))}
                                                    disabledDate={(current) => {
                                                        // ไม่ให้เลือกวันที่มีการจองแล้ว
                                                        return carBookings.some(booking => {
                                                            const startDate = moment(booking.rental_start_date);
                                                            const endDate = moment(booking.rental_end_date);
                                                            const currentDate = moment(current);
                                                            return currentDate.isBetween(startDate, endDate, null, '[]');
                                                        });
                                                    }}
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">วันที่คืนรถ</label>
                                                <DatePicker
                                                    className="mt-1 w-full"
                                                    value={formData.rental_end_date ? dayjs(formData.rental_end_date) : null}
                                                    onChange={(date) => setFormData(prev => ({
                                                        ...prev,
                                                        rental_end_date: date ? date.format('YYYY-MM-DD') : ''
                                                    }))}
                                                    disabledDate={(current) => {
                                                        // ไม่ให้เลือกวันที่มีการจองแล้ว
                                                        return carBookings.some(booking => {
                                                            const startDate = moment(booking.rental_start_date);
                                                            const endDate = moment(booking.rental_end_date);
                                                            const currentDate = moment(current);
                                                            return currentDate.isBetween(startDate, endDate, null, '[]');
                                                        });
                                                    }}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">เวลารับรถ</label>
                                                <TimePicker
                                                    className="mt-1 w-full"
                                                    value={formData.pickup_time ? dayjs(formData.pickup_time, 'HH:mm') : null}
                                                    onChange={(time) => setFormData(prev => ({
                                                        ...prev,
                                                        pickup_time: time ? time.format('HH:mm') : ''
                                                    }))}
                                                    format="HH:mm"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">เวลาคืนรถ</label>
                                                <TimePicker
                                                    className="mt-1 w-full"
                                                    value={formData.return_time ? dayjs(formData.return_time, 'HH:mm') : null}
                                                    onChange={(time) => setFormData(prev => ({
                                                        ...prev,
                                                        return_time: time ? time.format('HH:mm') : ''
                                                    }))}
                                                    format="HH:mm"
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">สถานที่รับรถ</label>
                                            <Input
                                                className="mt-1"
                                                value={formData.pickup_location}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    pickup_location: e.target.value
                                                }))}
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">สถานที่คืนรถ</label>
                                            <Input
                                                className="mt-1"
                                                value={formData.return_location}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    return_location: e.target.value
                                                }))}
                                                required
                                            />
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">ค่ามัดจำ</label>
                                                <Input
                                                    className="mt-1"
                                                    type="number"
                                                    value={formData.deposit_fee}
                                                    onChange={(e) => setFormData(prev => ({
                                                        ...prev,
                                                        deposit_fee: parseFloat(e.target.value)
                                                    }))}
                                                    required
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">ค่าส่ง</label>
                                                <Input
                                                    className="mt-1"
                                                    type="number"
                                                    value={formData.delivery_fee}
                                                    onChange={(e) => setFormData(prev => ({
                                                        ...prev,
                                                        delivery_fee: parseFloat(e.target.value)
                                                    }))}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">หมายเหตุ</label>
                                            <Input.TextArea
                                                className="mt-1"
                                                value={formData.notes}
                                                onChange={(e) => setFormData(prev => ({
                                                    ...prev,
                                                    notes: e.target.value
                                                }))}
                                                rows={3}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {showCalendar && (
                            <div className="mt-4 mb-4 border rounded-lg p-4 bg-white">
                                <h3 className="text-sm font-medium text-gray-700 mb-2">ตารางการจองของรถคันนี้</h3>
                                {isLoadingBookings ? (
                                    <div className="flex justify-center items-center p-10">
                                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-500"></div>
                                    </div>
                                ) : (
                                    <Calendar
                                        fullscreen={false}
                                        dateCellRender={(date) => {
                                            // หาการจองทั้งหมดในวันนี้
                                            const bookingsOnDate = carBookings.filter(booking => {
                                                const startDate = moment(booking.rental_start_date).startOf('day');
                                                const endDate = moment(booking.rental_end_date).endOf('day');
                                                return moment(date).isBetween(startDate, endDate, null, '[]');
                                            });

                                            // หาช่วงเวลาที่มีคนจองไปแล้ว
                                            const bookedTimeSlots = bookingsOnDate.map(booking => ({
                                                start: booking.pickup_time,
                                                end: booking.return_time,
                                                bookingCode: booking.booking_code,
                                                customerName: booking.customer_name
                                            }));

                                            // สร้างช่วงเวลาที่ว่างในวัน (เริ่มจาก 6:00 - 23:00)
                                            const timeSlots = [];
                                            const startHour = 6;
                                            const endHour = 23;

                                            if (bookingsOnDate.length === 0) {
                                                // ถ้าไม่มีการจองเลย ให้แสดงเวลาว่างทั้งวัน
                                                timeSlots.push({
                                                    start: `${startHour}:00`,
                                                    end: `${endHour}:00`,
                                                    available: true
                                                });
                                            } else if (bookingsOnDate.length > 0) {
                                                // ถ้ามีการจองแล้ว ให้คำนวณเวลาที่ยังว่างอยู่
                                                // เรียงลำดับการจองตามเวลาเริ่มต้น
                                                const sortedBookings = [...bookingsOnDate].sort((a, b) => {
                                                    return moment(a.pickup_time, 'HH:mm').diff(moment(b.pickup_time, 'HH:mm'));
                                                });

                                                // ตรวจสอบเวลาว่างก่อนการจองแรก
                                                const firstBookingStart = moment(sortedBookings[0].pickup_time, 'HH:mm');
                                                const dayStart = moment(`${startHour}:00`, 'HH:mm');

                                                if (firstBookingStart.isAfter(dayStart)) {
                                                    timeSlots.push({
                                                        start: dayStart.format('HH:mm'),
                                                        end: firstBookingStart.format('HH:mm'),
                                                        available: true
                                                    });
                                                }

                                                // ตรวจสอบช่วงเวลาว่างระหว่างการจองแต่ละรายการ
                                                for (let i = 0; i < sortedBookings.length - 1; i++) {
                                                    const currentBookingEnd = moment(sortedBookings[i].return_time, 'HH:mm');
                                                    const nextBookingStart = moment(sortedBookings[i + 1].pickup_time, 'HH:mm');

                                                    if (nextBookingStart.isAfter(currentBookingEnd)) {
                                                        timeSlots.push({
                                                            start: currentBookingEnd.format('HH:mm'),
                                                            end: nextBookingStart.format('HH:mm'),
                                                            available: true
                                                        });
                                                    }
                                                }

                                                // ตรวจสอบเวลาว่างหลังการจองสุดท้าย
                                                const lastBookingEnd = moment(sortedBookings[sortedBookings.length - 1].return_time, 'HH:mm');
                                                const dayEnd = moment(`${endHour}:00`, 'HH:mm');

                                                if (lastBookingEnd.isBefore(dayEnd)) {
                                                    timeSlots.push({
                                                        start: lastBookingEnd.format('HH:mm'),
                                                        end: dayEnd.format('HH:mm'),
                                                        available: true
                                                    });
                                                }
                                            }

                                            // ถ้าไม่มีการจองในวันนี้ แสดงเพียง Badge เล็กๆ ที่บอกว่าว่างทั้งวัน
                                            if (bookingsOnDate.length === 0) {
                                                return (
                                                    <div>
                                                        <Popover
                                                            content={
                                                                <div className="max-h-60 overflow-auto p-2">
                                                                    <div className="text-center bg-green-50 p-2 rounded-md mb-2">
                                                                        <p className="text-green-600 font-medium">ว่างทั้งวัน</p>
                                                                        <p className="text-xs text-gray-500 mt-1">6:00 - 23:00</p>
                                                                    </div>
                                                                </div>
                                                            }
                                                            title={`ตารางวันที่ ${moment(date).format('DD/MM/YYYY')}`}
                                                            trigger="click"
                                                        >
                                                            <Badge
                                                                status="success"
                                                                text={<span className="text-xs text-green-600">ว่าง</span>}
                                                            />
                                                        </Popover>
                                                    </div>
                                                );
                                            }

                                            // สร้าง content ที่แสดงทั้งการจองที่มีอยู่และช่วงเวลาที่ว่างอยู่
                                            const content = (
                                                <div className="max-h-60 overflow-auto">
                                                    <div className="mb-3">
                                                        <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">การจองที่มีอยู่แล้ว</h4>
                                                        {bookingsOnDate.map((booking, index) => (
                                                            <div key={index} className="mb-2 pb-2 border-b border-gray-100 last:border-0">
                                                                <div className="text-xs text-gray-700 font-semibold">{booking.booking_code}</div>
                                                                <div className="text-xs flex items-center mt-1">
                                                                    <UserOutlined className="mr-1 text-blue-500" />
                                                                    {booking.customer_name}
                                                                </div>
                                                                <div className="text-xs flex items-center mt-1">
                                                                    <ClockCircleOutlined className="mr-1 text-red-500" />
                                                                    <span className="font-medium">{booking.pickup_time} - {booking.return_time}</span>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    {timeSlots.length > 0 && (
                                                        <div className="mt-3">
                                                            <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">ช่วงเวลาที่สามารถจองได้</h4>
                                                            {timeSlots.map((slot, index) => (
                                                                <div
                                                                    key={index}
                                                                    className="bg-green-50 rounded-md p-2 mb-2 cursor-pointer hover:bg-green-100"
                                                                    onClick={() => {
                                                                        // เมื่อกดเลือกช่วงเวลา จะกำหนดค่าเวลาเริ่มต้นและสิ้นสุดให้กับฟอร์ม
                                                                        setFormData(prev => ({
                                                                            ...prev,
                                                                            pickup_time: slot.start,
                                                                            return_time: slot.end,
                                                                            rental_start_date: moment(date).format('YYYY-MM-DD'),
                                                                            rental_end_date: moment(date).format('YYYY-MM-DD')
                                                                        }));
                                                                    }}
                                                                >
                                                                    <div className="flex items-center justify-between">
                                                                        <div className="flex items-center">
                                                                            <ClockCircleOutlined className="mr-1 text-green-600" />
                                                                            <span className="text-xs font-medium">{slot.start} - {slot.end}</span>
                                                                        </div>
                                                                        <span className="text-xs text-green-600 font-medium">เลือก</span>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            );

                                            return (
                                                <div>
                                                    <Popover
                                                        content={content}
                                                        title={`ตารางวันที่ ${moment(date).format('DD/MM/YYYY')}`}
                                                        trigger="click"
                                                    >
                                                        <Badge
                                                            count={bookingsOnDate.length}
                                                            style={{ backgroundColor: bookingsOnDate.length >= 3 ? '#f5222d' : '#faad14' }}
                                                        />
                                                    </Popover>
                                                </div>
                                            );
                                        }}
                                        disabledDate={(current) => {
                                            // Logic สำหรับการป้องกันการเลือกวันที่ซ้ำซ้อนในการสร้างการจองใหม่
                                            // ตรวจสอบวันที่ผ่านมาแล้ว
                                            if (current && current < moment().startOf('day')) {
                                                return true;
                                            }

                                            // ถ้าเป็นการแก้ไข การจองเดิม ให้พิจารณาเฉพาะการจองอื่นๆ
                                            if (isEditing && formData.booking_id) {
                                                const otherBookings = carBookings.filter(b => b.booking_id !== formData.booking_id);

                                                // ตรวจสอบว่ามีการจองเต็มวันหรือไม่
                                                const fullDayBookings = otherBookings.filter(booking => {
                                                    const startDate = moment(booking.rental_start_date).startOf('day');
                                                    const endDate = moment(booking.rental_end_date).endOf('day');
                                                    const hasMultipleDays = !startDate.isSame(endDate, 'day');

                                                    // ถ้าจองหลายวัน ถือว่าเต็มวัน
                                                    if (hasMultipleDays) {
                                                        return moment(current).isBetween(startDate, endDate, null, '[]');
                                                    }

                                                    return false;
                                                });

                                                // ถ้ามีการจองเต็มวัน ไม่ให้เลือกวันนี้
                                                if (fullDayBookings.length > 0) {
                                                    return true;
                                                }

                                                // ถ้าการจองในวันเดียวกันมีมากกว่า 3 รายการแล้ว ไม่ให้เลือกเพิ่ม
                                                const sameDayBookings = otherBookings.filter(booking => {
                                                    return moment(current).isSame(moment(booking.rental_start_date), 'day');
                                                });

                                                return sameDayBookings.length >= 3;
                                            }

                                            // สำหรับการจองใหม่
                                            // ถ้ามีการจองเต็มวันแล้ว ไม่ให้เลือก
                                            const fullDayBookings = carBookings.filter(booking => {
                                                const startDate = moment(booking.rental_start_date);
                                                const endDate = moment(booking.rental_end_date);
                                                const hasMultipleDays = !startDate.isSame(endDate, 'day');

                                                if (hasMultipleDays) {
                                                    return moment(current).isBetween(startDate, endDate, null, '[]');
                                                }

                                                return false;
                                            });

                                            if (fullDayBookings.length > 0) {
                                                return true;
                                            }

                                            // ถ้ามีการจองมากกว่า 3 รายการในวันเดียวกันแล้ว ไม่ให้เลือกเพิ่ม
                                            const sameDayBookings = carBookings.filter(booking => {
                                                return moment(current).isSame(moment(booking.rental_start_date), 'day');
                                            });

                                            return sameDayBookings.length >= 3;
                                        }}
                                    />
                                )}
                            </div>
                        )}

                        <div className="mt-6 flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    setOpen(false);
                                    resetForm();
                                }}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                            >
                                ยกเลิก
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700"
                            >
                                {isEditing ? 'บันทึกการแก้ไข' : 'เพิ่มข้อมูล'}
                            </button>
                        </div>
                    </form>
                )}
            </Modal>
        </ProtectedRoute>
    )
}