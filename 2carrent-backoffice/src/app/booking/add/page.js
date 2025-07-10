'use client'

import { useState, useEffect } from 'react';
import { DatePicker, message, Button, Card, Tag, Empty, Space, Row, Col, Spin, Select, Steps, Typography, TimePicker, Alert, Input, Modal, Radio, Form } from 'antd';
import { SearchOutlined, CalendarOutlined, CarOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { Sidebar } from '@/components/Sidebar';
import { Navigation } from '@/components/Navbar';
import moment from 'moment';
import 'moment/locale/th';
import { serviceGetCarModelByCategory } from '../../../services/carmodel';
import { serviceGetCategoryAll } from '../../../services/categories';
import { serviceFilterCarModel } from '../../../services/carmodel';
import { serviceFilterCheckAvailability } from '../../../services/booking';
import Image from 'next/image';
import dayjs from 'dayjs';
import { serviceCreateBooking } from '../../../services/booking';

const { RangePicker } = DatePicker;
const { Option } = Select;
const { Title, Text } = Typography;

export default function AvailableCarsPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [cars, setCars] = useState([]);
    const [availableCars, setAvailableCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searching, setSearching] = useState(false);

    // ค่าที่ผู้ใช้เลือก
    const [selectedCarModel, setSelectedCarModel] = useState(null);
    const [dateRange, setDateRange] = useState([null, null]);
    const [startTime, setStartTime] = useState(null);
    const [endTime, setEndTime] = useState(null);
    const [category, setCategory] = useState([]);

    const [carModels, setCarModels] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    // เพิ่ม state สำหรับตรวจสอบขนาดหน้าจอ
    const [isMobile, setIsMobile] = useState(false);
    const [selectCategoty, setSelectCategory] = useState(null)
    const [searchModelText, setSearchModelText] = useState('');

    // เพิ่ม state สำหรับ modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [bookingForm, setBookingForm] = useState({
        first_name: '',
        last_name: '',
        address: '',
        id_type: 'id_card',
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
        car_model_id: '',
    });
    const [selectedCar, setSelectedCar] = useState(null);

    // ตรวจสอบขนาดหน้าจอเมื่อโหลดหน้าและเมื่อ resize
    useEffect(() => {
        const checkIfMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkIfMobile(); // ตรวจสอบครั้งแรกเมื่อโหลดหน้า
        window.addEventListener('resize', checkIfMobile);
        return () => {
            window.removeEventListener('resize', checkIfMobile);
        };
    }, []);

    useEffect(() => {
        onGetCarTegory()
    }, []);

    useEffect(() => {
        console.log('selectCategoty', selectCategoty);

        if (selectCategoty) {
            onGetCarModel(selectCategoty)
        }
    }, [selectCategoty]);

    const onGetCarTegory = async () => {
        try {
            const responses = await serviceGetCategoryAll({ getAll: true });
            const { data, status } = responses.data
            if (status) {
                setCategory(data)
            }
        } catch (error) {
            console.log(error)
        }
        finally {
            setLoading(false)
        }
    }

    const onGetCarModel = async (category_id) => {
        try {
            setLoading(true);
            const responses = await serviceGetCarModelByCategory(category_id);
            console.log('show response', responses.data);
            const { data, status } = responses.data;
            if (status) {
                setCarModels(data);
            } else {
                message.error('ไม่สามารถดึงข้อมูลรุ่นรถได้');
            }
        } catch (error) {
            console.error('Error getting car models:', error);
            message.error('เกิดข้อผิดพลาดในการดึงข้อมูลรุ่นรถ');
        } finally {
            setLoading(false);
        }
    }

    // แก้ไขฟังก์ชัน handleCarModelSelect
    const handleCarModelSelect = (car) => {
        setSelectedCarModel(car);
        handleSearch(car.car_model_id);
    };

    // เพิ่มฟังก์ชันนี้ด้วยเพื่อให้ปุ่ม "เริ่มค้นหาใหม่" ทำงานได้
    const handleReset = () => {
        // รีเซ็ตข้อมูลทั้งหมด
        setSelectedCarModel(null);
        setDateRange([null, null]);
        setStartTime(null);
        setEndTime(null);
        setSearchModelText('');
        setAvailableCars([]);

        // กลับไปขั้นตอนแรก
        setCurrentStep(0);
    };

    // แก้ไขฟังก์ชัน handleSearch
    const handleSearch = async (car_model_id) => {
        setSearching(true);
        let body = {
            car_model_id: car_model_id,
            rental_start_date: dateRange?.[0]?.format('YYYY-MM-DD'), // Start date
            rental_end_date: dateRange?.[1]?.format('YYYY-MM-DD'),   // End date
            pickup_time: startTime?.format('HH:mm:ss'),             // Pickup time
            return_time: endTime?.format('HH:mm:ss')                // Return time
        };
        const responses = await serviceFilterCheckAvailability(body);
        const { data, status } = responses.data
        if (status) {
            setAvailableCars(data?.available_cars);
        }

        // ตัวอย่างข้อมูลที่ได้จาก API
        // const mockAvailableCars = [
        //     {
        //         id: 1,
        //         model: selectedCarModel,
        //         type: 'เก๋ง',
        //         license_plate: '1กก 1234 กรุงเทพ',
        //         color: 'ขาว',
        //         price_per_day: 1500,
        //         image: '/images/car-placeholder.jpg'
        //     },
        //     {
        //         id: 2,
        //         model: selectedCarModel,
        //         type: 'เก๋ง',
        //         license_plate: '2ขข 5678 กรุงเทพ',
        //         color: 'ดำ',
        //         price_per_day: 1600,
        //         image: '/images/car-placeholder.jpg'
        //     }
        // ];
        // setAvailableCars(mockAvailableCars);
        setSearching(false);
        setCurrentStep(2);

    };

    const handleBookCar = (car) => {
        // เก็บข้อมูลรถที่เลือก
        setSelectedCar(car);

        // คำนวณจำนวนวันเช่า - ปรับปรุงวิธีการคำนวณ
        const startDate = moment(dateRange[0].format('YYYY-MM-DD'));
        const endDate = moment(dateRange[1].format('YYYY-MM-DD'));
        const rentalDays = endDate.diff(startDate, 'days') + 1; // +1 เพราะนับรวมวันแรก

        // คำนวณราคาเช่าทั้งหมด
        const totalRentalPrice = rentalDays * car.price_per_day;

        setBookingForm({
            // ข้อมูลเดิม
            first_name: '',
            last_name: '',
            address: '',
            id_type: 'id_card',
            id_card_number: '',
            id_card_expiry_date: '',
            driver_license_number: '',
            driver_license_expiry_date: '',
            phone_number: '',
            pickup_time: startTime?.format('HH:mm:ss') || '',
            return_time: endTime?.format('HH:mm:ss') || '',
            pickup_location: '',
            booking_id: undefined,
            rental_start_date: dateRange?.[0]?.format('YYYY-MM-DD') || '',
            rental_end_date: dateRange?.[1]?.format('YYYY-MM-DD') || '',
            rental_days: rentalDays, // ใช้ค่าที่คำนวณใหม่
            delivery_fee: 0,
            return_location: '',
            deposit_fee: car.deposit_fee || 5000, // ดึงค่ามัดจำจากข้อมูลรถถ้ามี
            notes: '',
            car_id: car.car_id,
            location_id: 1,
            total_price: totalRentalPrice, // เพิ่มฟิลด์ใหม่เก็บราคารวม
            price_per_day: car.price_per_day, // เพิ่มฟิลด์นี้
            car_model_id: selectedCarModel.car_model_id
        });

        setIsModalOpen(true);
    };

    // เพิ่มฟังก์ชันนี้สำหรับปุ่มในขั้นตอนเลือกวันเวลา
    const handleDateTimeSelect = () => {
        if (dateRange && dateRange.length === 2 && startTime && endTime) {
            setCurrentStep(1);
        }
    };

    const handleModalOk = async () => {
        // ตรวจสอบความถูกต้องของข้อมูล
        if (!bookingForm.first_name || !bookingForm.last_name || !bookingForm.phone_number) {
            message.error('กรุณากรอกข้อมูลสำคัญให้ครบถ้วน')
            return;
        }

        try {
            console.log('ส่งข้อมูลการจอง:', bookingForm);
            // ตัวอย่างการเรียก API
            const response = await serviceCreateBooking(bookingForm);
            const { data, status } = response.data
            if (status) {
                message.success(`จองรถสำเร็จ! รถ: ${selectedCar?.car_model_name} ทะเบียน: ${selectedCar.license_plate}`)
                setIsModalOpen(false);
                handleReset();
            }
        } catch (error) {
            console.error('เกิดข้อผิดพลาดในการจอง:', error);
            message.error('เกิดข้อผิดพลาดในการจอง กรุณาลองใหม่อีกครั้ง')
        }
    };

    const handleModalCancel = () => {
        setIsModalOpen(false);
    };

    // ขั้นตอนการค้นหา (เรียงใหม่)
    const steps = [
        {
            title: 'เลือกวันและเวลา',
            content: (
                <div className="p-4 bg-white rounded-lg shadow">
                    <Title level={4} className="mb-4">เลือกวันและเวลาที่ต้องการเช่า</Title>

                    <div className="mb-6">
                        <div className="mb-2 font-medium">เลือกช่วงวันที่</div>
                        {isMobile ? (
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">วันเริ่มต้น</label>
                                    <DatePicker
                                        className="w-full"
                                        format="DD/MM/YYYY"
                                        value={dateRange?.[0]}
                                        onChange={(date) => {
                                            const newRange = [...(dateRange || [null, null])];
                                            newRange[0] = date;
                                            setDateRange(newRange);
                                        }}
                                        disabledDate={(current) => current && current < moment().startOf('day')}
                                        placeholder="วันเริ่มต้น"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-600 mb-1">วันสิ้นสุด</label>
                                    <DatePicker
                                        className="w-full"
                                        format="DD/MM/YYYY"
                                        value={dateRange?.[1]}
                                        onChange={(date) => {
                                            const newRange = [...(dateRange || [null, null])];
                                            newRange[1] = date;
                                            setDateRange(newRange);
                                        }}
                                        disabledDate={(current) => {
                                            const startDate = dateRange?.[0];
                                            return (current && current < moment().startOf('day')) ||
                                                (startDate && current && current < startDate);
                                        }}
                                        placeholder="วันสิ้นสุด"
                                    />
                                </div>
                            </div>
                        ) : (
                            <RangePicker
                                className="w-full"
                                format="DD/MM/YYYY"
                                value={dateRange}
                                onChange={(dates) => setDateRange(dates)}
                                disabledDate={(current) => current && current < moment().startOf('day')}
                                placeholder={['วันเริ่มต้น', 'วันสิ้นสุด']}
                            />
                        )}
                    </div>

                    <Row gutter={16} className="mb-6">
                        <Col span={24} sm={12}>
                            <div className="mb-2 font-medium">เวลาเริ่มต้น</div>
                            <TimePicker
                                className="w-full"
                                format="HH:mm"
                                value={startTime}
                                onChange={setStartTime}
                                placeholder="เวลาเริ่มต้น"
                                minuteStep={30}
                            />
                        </Col>
                        <Col span={24} sm={12} className={isMobile ? "mt-4" : ""}>
                            <div className="mb-2 font-medium">เวลาสิ้นสุด</div>
                            <TimePicker
                                className="w-full"
                                format="HH:mm"
                                value={endTime}
                                onChange={setEndTime}
                                placeholder="เวลาสิ้นสุด"
                                minuteStep={30}
                            />
                        </Col>
                    </Row>

                    <Button
                        type="primary"
                        icon={<CalendarOutlined />}
                        onClick={handleDateTimeSelect}  // เพิ่มฟังก์ชันใหม่
                        disabled={!dateRange || dateRange.length < 2 || !startTime || !endTime}
                        className="bg-indigo-600 hover:bg-indigo-500 w-full sm:w-auto"
                    >
                        ถัดไป: เลือกรุ่นรถ
                    </Button>
                </div>
            )
        },
        {
            title: 'เลือกรุ่นรถ',
            // คงเนื้อหาเดิม แต่ปรับปุ่มและข้อความ
            content: (
                <div className="p-4 bg-white rounded-lg shadow">
                    <Title level={4} className="mb-4">เลือกรุ่นรถที่ต้องการ</Title>
                    <div className="mb-4">
                        <Text>วันที่เลือก: <Tag color="green">
                            {dateRange?.[0]?.format('DD/MM/YYYY')} - {dateRange?.[1]?.format('DD/MM/YYYY')}
                        </Tag></Text>
                        <Text className="ml-4">เวลา: <Tag color="orange">
                            {startTime?.format('HH:mm')} - {endTime?.format('HH:mm')}
                        </Tag></Text>
                        <Button
                            type="link"
                            onClick={() => setCurrentStep(0)}
                            className="ml-2"
                        >
                            เปลี่ยน
                        </Button>
                    </div>

                    {/* คงเนื้อหาการเลือกรถตามเดิม */}
                    <div className='grid grid-cols-1 md:grid-cols-4 gap-3 mb-4'>
                        <Select
                            onChange={(value) => {
                                setSelectCategory(value);
                                setSearchModelText(''); // รีเซ็ตข้อความค้นหาเมื่อเปลี่ยนหมวดหมู่
                            }}
                            style={{ width: '100%' }}
                            placeholder="เลือกประเภทรถ"
                            required
                            showSearch
                            filterOption={(input, option) =>
                                (option?.children ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            optionFilterProp="children"
                        >
                            {category.map((category) => (
                                <Select.Option
                                    key={category.category_id}
                                    value={category.category_id}
                                >
                                    {category.category_name}
                                </Select.Option>
                            ))}
                        </Select>
                        {
                            selectCategoty &&
                            <div className="md:col-span-1">
                                <Input
                                    placeholder='ค้นหารุ่นรถ'
                                    value={searchModelText}
                                    onChange={(e) => setSearchModelText(e.target.value)}
                                    allowClear
                                    prefix={<SearchOutlined className="text-gray-400" />}
                                />
                            </div>
                        }
                    </div>

                    {selectCategoty && carModels.length === 0 ? (
                        <div className="py-10 text-center text-gray-500">
                            <Spin spinning={loading} />
                            {!loading && <div>ไม่พบรุ่นรถในหมวดหมู่นี้</div>}
                        </div>
                    ) : selectCategoty ? (
                        <>
                            {/* คำนวณรุ่นรถที่กรองแล้ว */}
                            {(() => {
                                const filteredModels = carModels.filter(model =>
                                    !searchModelText || model.car_model_name.toLowerCase().includes(searchModelText.toLowerCase())
                                );

                                return (
                                    <>
                                        {searchModelText && (
                                            <div className="mb-3 text-sm text-gray-500">
                                                พบ {filteredModels.length} รุ่นรถที่ตรงกับ {searchModelText}
                                            </div>
                                        )}

                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                                            {filteredModels.length > 0 ? (
                                                filteredModels.map(model => (
                                                    <Card
                                                        key={model.car_model_id}
                                                        hoverable
                                                        className={selectedCarModel?.car_model_name === model.car_model_name ? 'border-2 border-blue-500' : ''}
                                                        onClick={() => handleCarModelSelect(model)}
                                                        cover={
                                                            <div className="h-36 bg-gray-100 flex items-center justify-center overflow-hidden">
                                                                {model.image_path && (Array.isArray(model.image_path) ? model.image_path.length > 0 : typeof model.image_path === 'string' && model.image_path.trim()) ? (
                                                                    <Image
                                                                        width={512}
                                                                        height={512}
                                                                        alt={model.car_model_name}
                                                                        src={Array.isArray(model.image_path) ? model.image_path[0] : model.image_path}
                                                                        className="h-full w-full object-cover"
                                                                        onError={(e) => {
                                                                            e.target.onerror = null;
                                                                            e.target.style.display = 'none';
                                                                            e.target.parentNode.innerHTML = '<div class="flex items-center justify-center h-full"><CarOutlined style={{ fontSize: 48, color: "#d9d9d9" }} /></div>';
                                                                        }}
                                                                    />
                                                                ) : (
                                                                    <div className="flex flex-col items-center justify-center text-gray-400 w-full h-full">
                                                                        <CarOutlined style={{ fontSize: 48 }} />
                                                                        <span className="mt-2 text-xs">ไม่มีรูปภาพ</span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        }
                                                    >
                                                        <div className="text-center font-medium">{model.car_model_name}</div>
                                                    </Card>
                                                ))
                                            ) : (
                                                // แก้ไขตรงนี้เพื่อให้แสดงตรงกลาง
                                                <>
                                                    <div className="hidden sm:block sm:col-span-1"></div>
                                                    <div className="col-span-1 sm:col-span-2 md:col-span-3 py-8 text-center text-gray-500">
                                                        ไม่พบรุ่นรถที่ตรงกับการค้นหา {searchModelText}
                                                    </div>
                                                    <div className="hidden sm:block sm:col-span-1"></div>
                                                </>
                                            )}
                                        </div>
                                    </>
                                );
                            })()}
                        </>
                    ) : (
                        <div className="py-10 text-center text-gray-500">
                            กรุณาเลือกประเภทรถเพื่อดูรุ่นรถที่มีให้บริการ
                        </div>
                    )}
                </div>
            )
        },
        {
            title: 'ผลการค้นหา',
            // content คงเดิม
            content: (
                <div>
                    <div className="p-4 mb-4 bg-white rounded-lg shadow">
                        <Title level={4} className="mb-4">รถที่ว่างตามที่ค้นหา</Title>
                        <div className="mb-4">
                            <div className="space-y-2">
                                <div><Text strong>รุ่นรถ:</Text> <Tag color="blue">{selectedCarModel?.car_model_name}</Tag></div>
                                <div>
                                    <Text strong>วันที่:</Text> <Tag color="green">
                                        {dateRange?.[0]?.format('DD/MM/YYYY')} - {dateRange?.[1]?.format('DD/MM/YYYY')}
                                    </Tag>
                                </div>
                                <div>
                                    <Text strong>เวลา:</Text> <Tag color="orange">
                                        {startTime?.format('HH:mm')} - {endTime?.format('HH:mm')}
                                    </Tag>
                                </div>
                            </div>
                            <Button
                                type="link"
                                onClick={() => setCurrentStep(1)}
                                className="mt-2"
                            >
                                เปลี่ยนเงื่อนไขการค้นหา
                            </Button>
                        </div>
                    </div>
                    {availableCars.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                            {availableCars.map(car => (
                                <Card
                                    key={car.car_id}
                                    hoverable
                                    cover={
                                        <div className="h-36 bg-gray-100 flex items-center justify-center overflow-hidden">
                                            {car.car_model_image_path && (Array.isArray(car.car_model_image_path) ? car.car_model_image_path.length > 0 : typeof car.car_model_image_path === 'string' && car.car_model_image_path.trim()) ? (
                                                <Image
                                                    width={512}
                                                    height={512}
                                                    alt={car.car_model_name}
                                                    src={Array.isArray(car.car_model_image_path) ? car.car_model_image_path[0] : car.car_model_image_path}
                                                    className="h-full w-full object-cover"
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        e.target.style.display = 'none';
                                                        e.target.parentNode.innerHTML = '<div class="flex items-center justify-center h-full"><CarOutlined style={{ fontSize: 48, color: "#d9d9d9" }} /></div>';
                                                    }}
                                                />
                                            ) : (
                                                <div className="flex flex-col items-center justify-center text-gray-400 w-full h-full">
                                                    <CarOutlined style={{ fontSize: 48 }} />
                                                    <span className="mt-2 text-xs">ไม่มีรูปภาพ</span>
                                                </div>
                                            )}
                                        </div>
                                    }
                                    actions={[
                                        <Button
                                            type="primary"
                                            key="book"
                                            onClick={() => handleBookCar(car)}
                                            className="bg-indigo-600 hover:bg-indigo-500"
                                        >
                                            จองรถคันนี้
                                        </Button>
                                    ]}
                                >
                                    <div className="flex flex-col gap-2">
                                        <div className="font-medium text-lg text-gray-900" title={car.car_model_name}>
                                            {car.car_model_name}
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <div className="text-gray-500 text-sm">ทะเบียน: {car.license_plate}</div>
                                            <div className="text-lg font-medium text-blue-600">
                                                {car.price_per_day.toLocaleString()} บาท/วัน
                                            </div>
                                        </div>
                                        <div className="flex items-center text-sm text-gray-500">
                                            <CarOutlined className="mr-1" />
                                            <span>สถานะ: {car.is_active ? 'พร้อมให้บริการ' : 'ไม่พร้อมให้บริการ'}</span>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <Empty
                            description="ไม่พบรถว่างตามเงื่อนไขที่กำหนด กรุณาเปลี่ยนรุ่นรถหรือช่วงเวลา"
                            className="bg-white p-8 rounded-lg shadow"
                        />
                    )}
                </div>
            )
        }
    ];

    useEffect(() => {
        if (bookingForm.rental_start_date && bookingForm.rental_end_date && selectedCar) {
            // คำนวณจำนวนวันเช่าใหม่เมื่อวันที่เปลี่ยน
            const startDate = moment(bookingForm.rental_start_date);
            const endDate = moment(bookingForm.rental_end_date);
            const days = endDate.diff(startDate, 'days') + 1;
            const totalPrice = days * selectedCar.price_per_day;

            setBookingForm(prev => ({
                ...prev,
                rental_days: days,
                total_price: totalPrice
            }));
        }
    }, [bookingForm.rental_start_date, bookingForm.rental_end_date, selectedCar]);

    return (
        <div>
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="lg:pl-72">
                <Navigation setSidebarOpen={setSidebarOpen} />
                <main className="py-10">
                    <div className="px-4 sm:px-6 lg:px-8">
                        <div className="sm:flex sm:items-center mb-6">
                            <div className="sm:flex-auto">
                                <h1 className="text-base font-semibold text-gray-900">ค้นหารถที่ว่าง</h1>
                                <p className="mt-2 text-sm text-gray-500">
                                    เลือกรุ่นรถและช่วงเวลาที่ต้องการเช่าเพื่อดูรถที่ว่าง
                                </p>
                            </div>
                            {currentStep > 0 && (
                                <div className="mt-4 sm:ml-16 sm:mt-0">
                                    <Button
                                        onClick={handleReset}
                                        className="flex items-center"
                                    >
                                        เริ่มค้นหาใหม่
                                    </Button>
                                </div>
                            )}
                        </div>

                        <Steps
                            current={currentStep}
                            className="mb-8"
                            responsive
                            items={steps.map(item => ({ title: item.title }))}
                        />

                        {loading ? (
                            <div className="flex justify-center items-center py-12">
                                <Spin size="large" />
                            </div>
                        ) : (
                            <div className="mt-4">
                                {steps[currentStep].content}
                            </div>
                        )}
                    </div>
                </main>
            </div>
            {/* เพิ่ม Modal สำหรับการจอง */}
            <Modal
                maskClosable={false}
                title={`จองรถ ${selectedCar?.car_model_name || ''} ทะเบียน ${selectedCar?.license_plate || ''}`}
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                width={800}
                footer={[
                    <Button key="cancel" onClick={handleModalCancel}>
                        ยกเลิก
                    </Button>,
                    <Button key="submit" type="primary" className="bg-indigo-600" onClick={handleModalOk}>
                        ยืนยันการจอง
                    </Button>,
                ]}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* ข้อมูลส่วนตัว */}
                    <div className="space-y-4">
                        <h3 className="font-medium text-lg border-b pb-2">ข้อมูลส่วนตัว</h3>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">ชื่อ *</label>
                            <Input
                                value={bookingForm.first_name}
                                onChange={(e) => setBookingForm(prev => ({ ...prev, first_name: e.target.value }))}
                                placeholder="ชื่อ"
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">นามสกุล *</label>
                            <Input
                                value={bookingForm.last_name}
                                onChange={(e) => setBookingForm(prev => ({ ...prev, last_name: e.target.value }))}
                                placeholder="นามสกุล"
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">ที่อยู่</label>
                            <Input.TextArea
                                value={bookingForm.address}
                                onChange={(e) => setBookingForm(prev => ({ ...prev, address: e.target.value }))}
                                placeholder="ที่อยู่"
                                className="mt-1"
                                rows={3}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">ประเภทเอกสาร</label>
                            <Radio.Group
                                value={bookingForm.id_type}
                                onChange={(e) => setBookingForm(prev => ({ ...prev, id_type: e.target.value }))}
                                className="mt-1"
                            >
                                <Radio value="id_card">บัตรประชาชน</Radio>
                                <Radio value="passport">พาสปอร์ต</Radio>
                            </Radio.Group>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                {bookingForm.id_type === 'id_card' ? 'เลขบัตรประชาชน' : 'เลขพาสปอร์ต'}
                            </label>
                            <Input
                                value={bookingForm.id_card_number}
                                onChange={(e) => setBookingForm(prev => ({ ...prev, id_card_number: e.target.value }))}
                                placeholder={bookingForm.id_type === 'id_card' ? 'เลขบัตรประชาชน' : 'เลขพาสปอร์ต'}
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                {bookingForm.id_type === 'id_card' ? 'วันหมดอายุบัตรประชาชน' : 'วันหมดอายุพาสปอร์ต'}
                            </label>
                            <DatePicker
                                value={bookingForm.id_card_expiry_date ? dayjs(bookingForm.id_card_expiry_date) : null}
                                onChange={(date) => setBookingForm(prev => ({
                                    ...prev,
                                    id_card_expiry_date: date ? date.format('YYYY-MM-DD') : ''
                                }))}
                                format="DD/MM/YYYY"
                                placeholder="วันหมดอายุ"
                                className="mt-1 w-full"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">เลขที่ใบขับขี่ *</label>
                            <Input
                                value={bookingForm.driver_license_number}
                                onChange={(e) => setBookingForm(prev => ({ ...prev, driver_license_number: e.target.value }))}
                                placeholder="เลขที่ใบขับขี่"
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                วันหมดอายุใบขับขี่
                            </label>
                            <DatePicker
                                value={bookingForm.driver_license_expiry_date ? dayjs(bookingForm.driver_license_expiry_date) : null}
                                onChange={(date) => setBookingForm(prev => ({
                                    ...prev,
                                    driver_license_expiry_date: date ? date.format('YYYY-MM-DD') : ''
                                }))}
                                format="DD/MM/YYYY"
                                placeholder="วันหมดอายุ"
                                className="mt-1 w-full"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">เบอร์โทรศัพท์ *</label>
                            <Input
                                value={bookingForm.phone_number}
                                onChange={(e) => setBookingForm(prev => ({ ...prev, phone_number: e.target.value }))}
                                placeholder="เบอร์โทรศัพท์"
                                className="mt-1"
                            />
                        </div>
                    </div>

                    {/* ข้อมูลการเช่า */}
                    <div className="space-y-4">
                        <h3 className="font-medium text-lg border-b pb-2">ข้อมูลการเช่า</h3>

                        <div className="bg-gray-50 p-3 rounded-md mb-4">
                            {/* ส่วนข้อมูลระยะเวลาและราคาต่อวัน (คงเดิม) */}
                            <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-gray-200">
                                <div>
                                    <p className="text-gray-500 text-sm">ระยะเวลาเช่า</p>
                                    <div className="flex items-center">
                                        <Input
                                            type="number"
                                            min="1"
                                            value={bookingForm.rental_days}
                                            onChange={(e) => {
                                                const days = parseInt(e.target.value) || 0;
                                                const totalPrice = days * (bookingForm.price_per_day || selectedCar?.price_per_day || 0);
                                                setBookingForm(prev => ({
                                                    ...prev,
                                                    rental_days: days,
                                                    total_price: totalPrice
                                                }));
                                            }}
                                            className="w-16 mr-2"
                                            disabled={true} // ล็อคไม่ให้แก้ไขจำนวนวัน
                                        />
                                        <span>วัน</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-gray-500 text-sm">ราคาต่อวัน</p>
                                    <div className="flex items-center justify-end">
                                        <Input
                                            type="number"
                                            min="0"
                                            value={bookingForm.price_per_day || selectedCar?.price_per_day}
                                            onChange={(e) => {
                                                const pricePerDay = parseInt(e.target.value) || 0;
                                                const totalPrice = bookingForm.rental_days * pricePerDay;
                                                setBookingForm(prev => ({
                                                    ...prev,
                                                    price_per_day: pricePerDay,
                                                    total_price: totalPrice
                                                }));
                                            }}
                                            className="w-24 text-right mr-1"
                                        />
                                        <span>บาท</span>
                                    </div>
                                </div>
                            </div>

                            {/* เพิ่มค่ามัดจำและค่าส่งรถ */}
                            <div className="grid grid-cols-2 gap-4 mt-3 pt-3 border-t border-gray-200">
                                <div>
                                    <p className="text-gray-500 text-sm">ค่ามัดจำ (ไม่รวมในราคา)</p>
                                    <div className="flex items-center">
                                        <Input
                                            type="number"
                                            min="0"
                                            value={bookingForm.deposit_fee}
                                            onChange={(e) => {
                                                const depositFee = parseInt(e.target.value) || 0;
                                                setBookingForm(prev => ({
                                                    ...prev,
                                                    deposit_fee: depositFee
                                                }));
                                            }}
                                            className="w-24 mr-1"
                                        />
                                        <span>บาท</span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm">ค่าส่งรถ</p>
                                    <div className="flex items-center">
                                        <Input
                                            type="number"
                                            min="0"
                                            value={bookingForm.delivery_fee}
                                            onChange={(e) => {
                                                const deliveryFee = parseInt(e.target.value) || 0;
                                                setBookingForm(prev => ({
                                                    ...prev,
                                                    delivery_fee: deliveryFee
                                                }));
                                            }}
                                            className="w-24 mr-1"
                                        />
                                        <span>บาท</span>
                                    </div>
                                </div>
                            </div>

                            {/* สรุปราคารวม */}
                            <div className="grid grid-cols-1 gap-2 mt-3 pt-3 border-t border-gray-200">
                                <div className="flex justify-between items-center">
                                    <div className="font-medium">ค่าเช่ารถ ({bookingForm.rental_days} วัน)</div>
                                    <div className="font-medium text-right">
                                        {bookingForm.total_price !== undefined
                                            ? bookingForm.total_price.toLocaleString()
                                            : (bookingForm.rental_days * (bookingForm.price_per_day || selectedCar?.price_per_day || 0)).toLocaleString()} บาท
                                    </div>
                                </div>
                                <div className="flex justify-between items-center">
                                    <div className="font-medium">ค่าส่งรถ</div>
                                    <div className="font-medium text-right">
                                        {bookingForm.delivery_fee.toLocaleString()} บาท
                                    </div>
                                </div>
                                <div className="flex justify-between items-center pt-2 border-t mt-2">
                                    <div className="font-medium">รวมทั้งสิ้น</div>
                                    <div className="font-medium text-lg text-indigo-600">
                                        {(bookingForm.total_price + bookingForm.delivery_fee).toLocaleString()} บาท
                                    </div>
                                </div>
                                <div className="flex justify-between items-center pt-2 border-t mt-2 border-dashed">
                                    <div className="font-medium">ค่ามัดจำ <span className="text-xs text-gray-500">(ชำระเมื่อรับรถ)</span></div>
                                    <div className="font-medium text-orange-500">
                                        {bookingForm.deposit_fee.toLocaleString()} บาท
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">วันเริ่มเช่า</label>
                                <DatePicker
                                    value={bookingForm.rental_start_date ? dayjs(bookingForm.rental_start_date) : null}
                                    onChange={(date) => setBookingForm(prev => ({
                                        ...prev,
                                        rental_start_date: date ? date.format('YYYY-MM-DD') : ''
                                    }))}
                                    format="DD/MM/YYYY"
                                    disabled={true} // ล็อคไว้เพราะเลือกมาแล้วจากหน้าค้นหา
                                    className="mt-1 w-full"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">วันคืนรถ</label>
                                <DatePicker
                                    value={bookingForm.rental_end_date ? dayjs(bookingForm.rental_end_date) : null}
                                    onChange={(date) => setBookingForm(prev => ({
                                        ...prev,
                                        rental_end_date: date ? date.format('YYYY-MM-DD') : ''
                                    }))}
                                    format="DD/MM/YYYY"
                                    disabled={true} // ล็อคไว้เพราะเลือกมาแล้วจากหน้าค้นหา
                                    className="mt-1 w-full"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">เวลารับรถ</label>
                                <TimePicker
                                    value={bookingForm.pickup_time ? dayjs(bookingForm.pickup_time, 'HH:mm:ss') : null}
                                    onChange={(time) => setBookingForm(prev => ({
                                        ...prev,
                                        pickup_time: time ? time.format('HH:mm:ss') : ''
                                    }))}
                                    format="HH:mm"
                                    className="mt-1 w-full"
                                    disabled={true} // ล็อคไว้เพราะเลือกมาแล้วจากหน้าค้นหา
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">เวลาคืนรถ</label>
                                <TimePicker
                                    value={bookingForm.return_time ? dayjs(bookingForm.return_time, 'HH:mm:ss') : null}
                                    onChange={(time) => setBookingForm(prev => ({
                                        ...prev,
                                        return_time: time ? time.format('HH:mm:ss') : ''
                                    }))}
                                    format="HH:mm"
                                    className="mt-1 w-full"
                                    disabled={true} // ล็อคไว้เพราะเลือกมาแล้วจากหน้าค้นหา
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">สถานที่รับรถ *</label>
                            <Input
                                value={bookingForm.pickup_location}
                                onChange={(e) => setBookingForm(prev => ({ ...prev, pickup_location: e.target.value }))}
                                placeholder="สถานที่รับรถ"
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">สถานที่คืนรถ *</label>
                            <Input
                                value={bookingForm.return_location}
                                onChange={(e) => setBookingForm(prev => ({ ...prev, return_location: e.target.value }))}
                                placeholder="สถานที่คืนรถ"
                                className="mt-1"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700">หมายเหตุ</label>
                            <Input.TextArea
                                value={bookingForm.notes}
                                onChange={(e) => setBookingForm(prev => ({ ...prev, notes: e.target.value }))}
                                placeholder="หมายเหตุหรือความต้องการเพิ่มเติม"
                                className="mt-1"
                                rows={3}
                            />
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
}