'use client'

import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useState, useEffect } from 'react'
import { Provider } from 'react-redux'
import { makeStore } from '@/redux/store'
import CustomButton from '@/components/booking-system/CustomButton'
import CustomDropdown from '@/components/booking-system/CustomDropdown'
import CustomInput from '@/components/booking-system/CustomInput'
import CalendarGrid from '@/components/booking-system/CalendarGrid'
import { convertDateToDateArray, convertDateToMonthYear } from '@/functions/ConvertDate'
import { addMonths, subMonths } from 'date-fns'

export default function BookingPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [selectedDate, setselectedDate] = useState(new Date())
    const [sortBy, setsortBy] = useState(null)
    const [DateArray, setDateArray] = useState([])
    const [CalendarData, setCalendarData] = useState([])
    const [CarArray, setCarArray] = useState([])
    const [loading, setLoading] = useState(true)
    const store = makeStore()

    useEffect(() => {
        getDateArray()
        fetchCars()
        fetchBookings()
    }, [selectedDate])

    const getDateArray = () => {
        const dateArray = convertDateToDateArray(selectedDate)
        setDateArray(dateArray)
    }

    const fetchCars = async () => {
        try {
            const token = localStorage.getItem('token') || JSON.parse(localStorage.getItem('user') || '{}').token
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
                    const cars = data.response.data.map(car => ({
                        id: car.car_id,
                        name: car.car_model_name,
                        licensePlate: car.license_plate,
                        color: '#FA7976'
                    }))
                    setCarArray(cars)
                }
            }
        } catch (error) {
            console.error('Error fetching cars:', error)
        }
    }

    const fetchBookings = async () => {
        try {
            const token = localStorage.getItem('token') || JSON.parse(localStorage.getItem('user') || '{}').token
            const response = await fetch(
                `${process.env.NEXT_PUBLIC_API_URL}/api/admin/bookings?page=1&limit=100`,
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
                    const bookings = data.response.data.map((booking, index) => ({
                        id: booking.booking_id,
                        name: booking.booking_code,
                        img: '/temp/avatar.png',
                        color: ['#FA7976', '#57CAEB', '#33B679', '#FFB347', '#FF6B6B'][index % 5],
                        startDay: new Date(booking.rental_start_date).getDate(),
                        endDay: new Date(booking.rental_end_date).getDate(),
                        carIndex: 0
                    }))
                    setCalendarData(bookings)
                }
            }
            setLoading(false)
        } catch (error) {
            console.error('Error fetching bookings:', error)
            setLoading(false)
        }
    }

    return (
        <ProtectedRoute>
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="lg:pl-72">
                <Navigation setSidebarOpen={setSidebarOpen} />
                <main className="py-0">
                    <Provider store={store}>
                        <div className="p-6 flex flex-col gap-6">
                            <div className="flex flex-row justify-between items-center">
                                <div className="flex flex-row gap-6 items-center">
                                    <div className="text-xl font-semibold">ตารางการจอง</div>
                                    <CustomButton
                                        text="วันนี้"
                                        fontWeight="600"
                                        textColor="var(--primary)"
                                        bgColor="transparent"
                                        rightIconPath={"/icons/calendar-outline.png"}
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
                                        rightIconPath={"/icons/search.png"}
                                        placeholder={"ค้นหา"}
                                        inputColor="var(--primary)"
                                    />
                                    <CustomDropdown
                                        placeholder="ดูทั้งหมด"
                                        bgColor="white"
                                        borderColor="var(--primary)"
                                        textColor="var(--primary)"
                                        fontWeight="600"
                                        paddingVertical={10}
                                        rightIconPath={"/icons/arrow-down.png"}
                                        data={[
                                            {
                                                value: "all",
                                                title: "ทั้งหมด",
                                            },
                                            {
                                                value: "2025",
                                                title: "2025",
                                            },
                                            {
                                                value: "2024",
                                                title: "2024",
                                            },
                                        ]}
                                        value={sortBy}
                                        onValueChange={setsortBy}
                                    />
                                    <CustomButton text="สร้างการจองใหม่" leftIconPath={"/icons/add.png"} />
                                </div>
                            </div>

                            {loading ? (
                                <div className="text-center py-12 text-gray-500">กำลังโหลดข้อมูล...</div>
                            ) : (
                                <CalendarGrid
                                    CarArray={CarArray}
                                    CalendarData={CalendarData}
                                    DateArray={DateArray}
                                    onDataChange={(data) => {
                                        console.log('Calendar data changed:', data)
                                    }}
                                />
                            )}
                        </div>
                    </Provider>
                </main>
            </div>
        </ProtectedRoute>
    )
}
