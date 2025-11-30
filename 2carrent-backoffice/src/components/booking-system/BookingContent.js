'use client'

import React, { useEffect, useState } from 'react'
import { addMonths, subMonths } from 'date-fns'
import { convertDateToDateArray, convertDateToMonthYear } from '@/functions/ConvertDate'
import CustomButton from './CustomButton'
import CustomDropdown from './CustomDropdown'
import CustomInput from './CustomInput'
import CreateBookingModal from './CreateBookingModal'
import BookingDetailModal from './BookingDetailModal'
import { mockBookings } from '@/data/mockData'
import { useDispatch } from 'react-redux'
import { showAlertRedux } from '@/redux/alert'
import AlertConfirm from './AlertConfirm'

export default function BookingContent() {
    const [selectedDate, setselectedDate] = useState(new Date())
    const [DateArray, setDateArray] = useState([])
    const [sortBy, setsortBy] = useState(null)
    const [ScheduleData, setScheduleData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedBookingId, setSelectedBookingId] = useState(null)
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
    const dispatch = useDispatch()

    useEffect(() => {
        getDateArray()
        fetchBookings()
    }, [selectedDate, sortBy])

    const getDateArray = () => {
        const dateArray = convertDateToDateArray(selectedDate)
        setDateArray(dateArray)
    }

    const fetchBookings = async () => {
        try {
            setLoading(true)
            const token = localStorage.getItem('token')
            
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/bookings?page=1&limit=100${sortBy ? `&status=${sortBy}` : ''}`,
                {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }
            )

            if (!response.ok) {
                throw new Error('Failed to fetch bookings')
            }

            const responseData = await response.json()
            
            if (responseData.status && responseData.response) {
                // Transform API data to match component format
                const transformedBookings = responseData.response.data.map((booking, index) => ({
                    ...booking,
                    color: getColorByIndex(index),
                    carIndex: 0
                }))
                setScheduleData(transformedBookings)
            }
            
            setError(null)
        } catch (err) {
            console.error('Error fetching bookings:', err)
            setError(err.message)
            // Fallback to mock data on error
            setScheduleData(mockBookings)
        } finally {
            setLoading(false)
        }
    }

    const getColorByIndex = (index) => {
        const colors = ['#FA7976', '#57CAEB', '#33B679', '#FFB347', '#FF6B6B', '#4ECDC4', '#45B7D1']
        return colors[index % colors.length]
    }

    const handleSearch = (value) => {
        setSearchTerm(value)
    }

    const getStatusLabel = (status) => {
        const statusMap = {
            0: '⏳ รอยืนยัน',
            1: '✅ ยืนยันแล้ว',
            2: '✔️ เสร็จสิ้น',
            3: '❌ ยกเลิก'
        }
        return statusMap[status] || 'ไม่ทราบ'
    }

    const getStatusColor = (status) => {
        const colorMap = {
            0: '#FFB347',
            1: '#33B679',
            2: '#57CAEB',
            3: '#FF6B6B'
        }
        return colorMap[status] || '#999'
    }

    return (
        <div className="p-6 flex flex-col gap-6">
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                    {error}
                </div>
            )}
            
            <div className="flex flex-row justify-between items-center">
                <div className="flex flex-row gap-6 items-center">
                    <div className="text-xl font-semibold">ตารางการจอง</div>
                    <CustomButton
                        text="วันนี้"
                        fontWeight="600"
                        textColor="var(--primary)"
                        bgColor="transparent"
                        rightIconPath={'/icons/calendar-outline.png'}
                        onClick={() => {
                            setselectedDate(new Date())
                        }}
                    />
                    <div className="flex flex-row gap-2.5">
                        <img
                            src="/icons/arrow-circle-left.png"
                            className="w-5 object-contain active:opacity-70 cursor-pointer"
                            onClick={() => {
                                setselectedDate(subMonths(selectedDate, 1))
                            }}
                            alt="Previous"
                        />
                        <img
                            src="/icons/arrow-circle-right.png"
                            className="w-5 object-contain active:opacity-70 cursor-pointer"
                            onClick={() => {
                                setselectedDate(addMonths(selectedDate, 1))
                            }}
                            alt="Next"
                        />
                    </div>
                    <div className="text-lg font-medium">
                        {convertDateToMonthYear(selectedDate)}
                    </div>
                </div>
                <div className="flex flex-row gap-2.5">
                    <CustomInput
                        disabled={false}
                        backgroundColor="transparent"
                        borderColor="var(--primary)"
                        rightIconPath={'/icons/search.png'}
                        placeholder={'ค้นหา'}
                        inputColor="var(--primary)"
                        value={searchTerm}
                        onChange={(e) => handleSearch(e.target.value)}
                    />
                    <CustomDropdown
                        placeholder="ดูทั้งหมด"
                        bgColor="white"
                        borderColor="var(--primary)"
                        textColor="var(--primary)"
                        fontWeight="600"
                        paddingVertical={10}
                        rightIconPath={'/icons/arrow-down.png'}
                        data={[
                            {
                                value: null,
                                title: 'ทั้งหมด',
                            },
                            {
                                value: 0,
                                title: 'รอยืนยัน',
                            },
                            {
                                value: 1,
                                title: 'ยืนยันแล้ว',
                            },
                            {
                                value: 2,
                                title: 'เสร็จสิ้น',
                            },
                            {
                                value: 3,
                                title: 'ยกเลิก',
                            },
                        ]}
                        value={sortBy}
                        onValueChange={setsortBy}
                    />
                    <CustomButton 
                        text="สร้างการจองใหม่" 
                        leftIconPath={'/icons/add.png'}
                        onClick={() => setIsModalOpen(true)}
                    />
                </div>
            </div>

            {/* Calendar Grid - Responsive */}
            <div className="bg-white shadow rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <div className="grid gap-2 p-3" style={{ gridTemplateColumns: 'repeat(7, minmax(150px, 1fr))', minWidth: '100%' }}>
                        {/* Day headers */}
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div key={day} className="text-center font-bold p-2 bg-blue-100 rounded text-sm">
                                {day}
                            </div>
                        ))}
                        
                        {/* Calendar days with bookings */}
                        {DateArray && DateArray.length > 0 && DateArray.map((day, index) => {
                            const dayNum = typeof day === 'object' ? day.date : day
                            const dayBookings = ScheduleData.filter(booking => {
                                const startDate = new Date(booking.rental_start_date)
                                const endDate = new Date(booking.rental_end_date)
                                const currentDate = new Date(selectedDate.getFullYear(), selectedDate.getMonth(), dayNum)
                                return currentDate >= startDate && currentDate <= endDate
                            })
                            
                            return (
                                <div 
                                    key={index}
                                    className="p-2 border rounded-lg min-h-[100px] bg-white hover:bg-gray-50 overflow-y-auto text-sm"
                                >
                                    <div className="font-bold text-base mb-2 text-center">
                                        {dayNum}
                                    </div>
                                    <div className="space-y-1">
                                        {dayBookings.slice(0, 3).map((booking, idx) => (
                                            <div 
                                                key={idx}
                                                className="text-xs p-1 rounded text-white truncate cursor-pointer hover:opacity-80"
                                                style={{ backgroundColor: booking.color }}
                                                title={booking.booking_code}
                                                onClick={() => {
                                                    setSelectedBookingId(booking.booking_id)
                                                    setIsDetailModalOpen(true)
                                                }}
                                            >
                                                {booking.booking_code}
                                            </div>
                                        ))}
                                        {dayBookings.length > 3 && (
                                            <div className="text-xs text-gray-500 px-1">
                                                +{dayBookings.length - 3} more
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>

            {/* Schedule List */}
            <div className="min-h-[20vh] bg-white shadow rounded-xl flex flex-col p-3">
                <div className="font-semibold text-sm mb-4">รายการจอง ({ScheduleData.length})</div>
                {loading ? (
                    <div className="text-center py-8 text-gray-500">กำลังโหลดข้อมูล...</div>
                ) : ScheduleData.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">ไม่มีข้อมูลการจอง</div>
                ) : (
                    ScheduleData.filter(booking => {
                        if (!searchTerm) return true
                        const searchLower = searchTerm.toLowerCase()
                        return (
                            booking.booking_code?.toLowerCase().includes(searchLower) ||
                            booking.first_name?.toLowerCase().includes(searchLower) ||
                            booking.last_name?.toLowerCase().includes(searchLower) ||
                            booking.phone_number?.toLowerCase().includes(searchLower)
                        )
                    }).map((booking, index) => (
                        <div 
                            key={booking.booking_id || index}
                            className="border-b border-border py-3.5 px-7 flex items-center gap-4 cursor-pointer hover:bg-gray-50"
                            onClick={() => {
                                setSelectedBookingId(booking.booking_id)
                                setIsDetailModalOpen(true)
                            }}
                        >
                            <div 
                                className="w-4 h-4 rounded-full"
                                style={{ backgroundColor: getStatusColor(booking.status) }}
                            />
                            <div className="flex-1">
                                <div className="font-semibold">{booking.booking_code}</div>
                                <div className="text-sm text-gray-500">
                                    {booking.first_name} {booking.last_name} ({booking.rental_start_date} - {booking.rental_end_date})
                                </div>
                            </div>
                            <div className="text-sm text-gray-500">
                                {getStatusLabel(booking.status)}
                            </div>
                        </div>
                    ))
                )}
            </div>

            <AlertConfirm />

            <CreateBookingModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={(data) => {
                    fetchBookings()
                    dispatch(showAlertRedux({
                        type: 'success',
                        message: 'สร้างการจองสำเร็จ'
                    }))
                }}
            />

            <BookingDetailModal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                bookingId={selectedBookingId}
                onStatusChange={() => {
                    fetchBookings()
                    dispatch(showAlertRedux({
                        type: 'success',
                        message: 'อัปเดตสถานะสำเร็จ'
                    }))
                }}
            />
        </div>
    )
}
