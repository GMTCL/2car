'use client'

import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, DatePicker, TimePicker, Space, Tag, Divider, message, InputNumber, Checkbox, Card } from 'antd';
import { CarOutlined, ClockCircleOutlined, CheckCircleOutlined, WarningOutlined, SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import { Sidebar } from '@/components/Sidebar';
import { Navigation } from '@/components/Navbar';
import moment from 'moment';
import 'moment/locale/th';
import Pagination from '@/components/Pagination'

const { TextArea } = Input;

export default function CarReturnPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);
    const [form] = Form.useForm();
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [filterStatus, setFilterStatus] = useState('active'); // 'all', 'active', 'completed'

    // โหลดข้อมูลการจองรถเมื่อเปิดหน้า
    useEffect(() => {
        fetchBookings();
    }, [filterStatus]);

    // จำลองการดึงข้อมูลการจองรถ
    const fetchBookings = () => {
        setLoading(true);
        // จำลองการเรียก API
        setTimeout(() => {
            // สร้างข้อมูลจำลอง
            const mockData = [];
            
            // สร้างข้อมูลจำลอง 15 รายการ
            for (let i = 1; i <= 15; i++) {
                const isCompleted = Math.random() > 0.7; // 30% จะเป็นรายการที่คืนรถแล้ว
                
                // สร้างวันที่สุ่ม
                const startDate = moment().subtract(Math.floor(Math.random() * 10), 'days');
                const endDate = moment(startDate).add(Math.floor(Math.random() * 5) + 1, 'days');
                
                const booking = {
                    id: i,
                    booking_code: `BK${100000 + i}`,
                    customer_name: `คุณ${['สมชาย', 'วิภา', 'สมศักดิ์', 'นุชนารถ', 'ประเสริฐ'][Math.floor(Math.random() * 5)]} ${['ใจดี', 'รักเรียน', 'มากมี', 'ร่ำรวย', 'สุขสันต์'][Math.floor(Math.random() * 5)]}`,
                    car_model: ['Toyota Yaris', 'Honda City', 'Nissan Almera', 'Mazda 2', 'MG ZS'][Math.floor(Math.random() * 5)],
                    license_plate: `${Math.floor(Math.random() * 10)}กข ${1000 + Math.floor(Math.random() * 9000)} กรุงเทพ`,
                    start_date: startDate.format('YYYY-MM-DD'),
                    end_date: endDate.format('YYYY-MM-DD'),
                    return_date:  null,
                    status: isCompleted ? 'completed' : 'active',
                    initial_mileage: 10000 + Math.floor(Math.random() * 90000),
                    return_mileage: isCompleted ? 10000 + Math.floor(Math.random() * 90000) + Math.floor(Math.random() * 1000) : null,
                    has_damage: isCompleted ? Math.random() > 0.8 : false, // 20% โอกาสมีความเสียหาย
                    damage_description: isCompleted && Math.random() > 0.8 ? 'รอยขีดข่วนที่ประตูด้านข้าง' : null,
                    phone: `08${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
                    overdue: !isCompleted && moment().isAfter(endDate, 'day'),
                    deposit_amount: 5000 + Math.floor(Math.random() * 5) * 1000, // เงินมัดจำ 5,000 - 10,000 บาท
                    refund_amount: isCompleted ? (Math.random() > 0.8 ? 3000 + Math.floor(Math.random() * 7) * 1000 : 5000 + Math.floor(Math.random() * 5) * 1000) : null // จำนวนเงินที่คืน
                };
                
                // เพิ่มเข้า array หากตรงตามเงื่อนไข filter
                if (
                    filterStatus === 'all' || 
                    (filterStatus === 'active' && booking.status === 'active') ||
                    (filterStatus === 'completed' && booking.status === 'completed') ||
                    (filterStatus === 'overdue' && booking.overdue)
                ) {
                    mockData.push(booking);
                }
            }
            
            setBookings(mockData);
            setLoading(false);
        }, 1000);
    };

    // เปิด modal แสดงรายละเอียดการคืนรถ
    const showReturnModal = (booking) => {
        setSelectedBooking(booking);
        form.setFieldsValue({
            return_date: null,
            return_time: moment(),
            return_mileage: booking.initial_mileage + Math.floor(Math.random() * 500) + 50, // สุ่มเลขไมล์ที่ใช้ไป
            has_damage: false,
            damage_description: '',
            refund_amount: booking.deposit_amount // ตั้งค่าเริ่มต้นให้คืนเงินมัดจำเต็มจำนวน
        });
        setModalVisible(true);
    };

    // ปิด modal
    const handleCancel = () => {
        setModalVisible(false);
        setSelectedBooking(null);
        form.resetFields();
    };

    // บันทึกข้อมูลการคืนรถ
    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            
            setConfirmLoading(true);
            
            // รวมวันที่และเวลา
            const returnDateTime = moment(values.return_date)
                .hour(values.return_time.hour())
                .minute(values.return_time.minute())
                .format('YYYY-MM-DD HH:mm');
            
            // ในโปรเจคจริงควรส่งข้อมูลไปยัง API
            // จำลองการบันทึกข้อมูล
            setTimeout(() => {
                // อัพเดตข้อมูลใน state
                const updatedBookings = bookings.map(booking => {
                    if (booking.id === selectedBooking.id) {
                        return {
                            ...booking,
                            status: 'completed',
                            return_date: returnDateTime,
                            return_mileage: values.return_mileage,
                            has_damage: values.has_damage,
                            damage_description: values.has_damage ? values.damage_description : null,
                            refund_amount: values.refund_amount // บันทึกจำนวนเงินที่คืน
                        };
                    }
                    return booking;
                });
                
                setBookings(updatedBookings);
                setModalVisible(false);
                setConfirmLoading(false);
                message.success(`บันทึกการคืนรถสำหรับการจอง ${selectedBooking.booking_code} เรียบร้อยแล้ว`);
            }, 1500);
        } catch (error) {
            console.error('Validation failed:', error);
        }
    };

    // กำหนด columns สำหรับตาราง
    const columns = [
        {
            title: 'รหัสการจอง',
            dataIndex: 'booking_code',
            key: 'booking_code',
            render: (text) => <a className="font-medium text-blue-600">{text}</a>,
        },
        {
            title: 'ลูกค้า',
            dataIndex: 'customer_name',
            key: 'customer_name',
            render: (text, record) => (
                <div>
                    <div>{text}</div>
                    <div className="text-xs text-gray-500">{record.phone}</div>
                </div>
            ),
        },
        {
            title: 'รถ',
            key: 'car',
            render: (_, record) => (
                <div>
                    <div className="font-medium">{record.car_model}</div>
                    <div className="text-xs text-gray-500">{record.license_plate}</div>
                </div>
            ),
        },
        {
            title: 'วันที่เช่า',
            key: 'dates',
            render: (_, record) => (
                <div>
                    <div className="flex items-center">
                        <span>เริ่ม: </span>
                        <span className="ml-1 font-medium">{moment(record.start_date).format('DD/MM/YYYY')}</span>
                    </div>
                    <div className="flex items-center">
                        <span>สิ้นสุด: </span>
                        <span className="ml-1 font-medium">{moment(record.end_date).format('DD/MM/YYYY')}</span>
                    </div>
                    {record.overdue && record.status !== 'completed' && (
                        <Tag color="red" className="mt-1">เลยกำหนดคืน</Tag>
                    )}
                </div>
            ),
        },
        {
            title: 'สถานะ',
            key: 'status',
            render: (_, record) => (
                <span>
                    {record.status === 'completed' ? (
                        <Tag color="green" icon={<CheckCircleOutlined />}>คืนรถแล้ว</Tag>
                    ) : record.overdue ? (
                        <Tag color="red" icon={<WarningOutlined />}>เลยกำหนดคืน</Tag>
                    ) : (
                        <Tag color="blue" icon={<ClockCircleOutlined />}>กำลังใช้งาน</Tag>
                    )}
                </span>
            ),
            filters: [
                { text: 'ทั้งหมด', value: 'all' },
                { text: 'กำลังใช้งาน', value: 'active' },
                { text: 'คืนรถแล้ว', value: 'completed' },
                { text: 'เลยกำหนดคืน', value: 'overdue' }
            ],
            onFilter: (value, record) => {
                if (value === 'all') return true;
                if (value === 'active') return record.status === 'active';
                if (value === 'completed') return record.status === 'completed';
                if (value === 'overdue') return record.overdue;
                return true;
            }
        },
        {
            title: 'เลขไมล์',
            key: 'mileage',
            render: (_, record) => (
                <div>
                    {record.status === 'completed' ? (
                        <div>
                            <div>เริ่มต้น: {record.initial_mileage.toLocaleString()} กม.</div>
                            <div>คืนรถ: {record.return_mileage.toLocaleString()} กม.</div>
                            <div className="text-xs text-blue-600 font-medium">
                                ใช้ไป: {(record.return_mileage - record.initial_mileage).toLocaleString()} กม.
                            </div>
                        </div>
                    ) : (
                        <div>เริ่มต้น: {record.initial_mileage.toLocaleString()} กม.</div>
                    )}
                </div>
            ),
        },
        {
            title: 'จัดการ',
            key: 'action',
            render: (_, record) => (
                <Space size="small">
                    {record.status !== 'completed' ? (
                        <Button 
                            type="primary" 
                            onClick={() => showReturnModal(record)}
                            icon={<CarOutlined />}
                        >
                            บันทึกคืนรถ
                        </Button>
                    ) : (
                        <Button 
                            type="default"
                            onClick={() => showReturnModal(record)}
                        >
                            ดูรายละเอียด
                        </Button>
                    )}
                </Space>
            ),
        },
    ];

    return (
        <div>
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="lg:pl-72">
                <Navigation setSidebarOpen={setSidebarOpen} />
                <main className="py-10">
                    <div className="px-4 sm:px-6 lg:px-8">
                        <div className="sm:flex sm:items-center">
                            <div className="sm:flex-auto">
                                <h1 className="text-base font-semibold text-gray-900">ระบบคืนรถ</h1>
                                <p className="mt-2 text-sm text-gray-500">
                                    บันทึกข้อมูลการคืนรถจากลูกค้า ระบุเลขไมล์ วันเวลาที่รับคืน และบันทึกความเสียหาย (ถ้ามี)
                                </p>
                            </div>
                            <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                                <Button 
                                    type="default"
                                    icon={<ReloadOutlined />}
                                    onClick={fetchBookings}
                                    loading={loading}
                                >
                                    รีเฟรช
                                </Button>
                            </div>
                        </div>
                        
                        <div className="mt-4 mb-5">
                            <Space size="middle">
                                <span className="text-gray-700">กรองตาม:</span>
                                <Button 
                                    type={filterStatus === 'all' ? 'primary' : 'default'} 
                                    onClick={() => setFilterStatus('all')}
                                >
                                    ทั้งหมด
                                </Button>
                                <Button 
                                    type={filterStatus === 'active' ? 'primary' : 'default'} 
                                    onClick={() => setFilterStatus('active')}
                                >
                                    กำลังใช้งาน
                                </Button>
                                <Button 
                                    type={filterStatus === 'overdue' ? 'primary' : 'default'} 
                                    danger={filterStatus === 'overdue'}
                                    onClick={() => setFilterStatus('overdue')}
                                >
                                    เลยกำหนดคืน
                                </Button>
                                <Button 
                                    type={filterStatus === 'completed' ? 'primary' : 'default'} 
                                    onClick={() => setFilterStatus('completed')}
                                >
                                    คืนรถแล้ว
                                </Button>
                            </Space>
                        </div>
                        
                        <div className="mt-8 flow-root">
                            <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                                    <Table 
                                        columns={columns} 
                                        dataSource={bookings}
                                        rowKey="id"
                                        loading={loading}
                                        pagination={{ 
                                            pageSize: 10,
                                            showSizeChanger: true,
                                            showTotal: (total) => `ทั้งหมด ${total} รายการ`
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
            
            {/* Modal บันทึกการคืนรถ */}
            <Modal
                title={selectedBooking?.status === 'completed' ? 
                    "รายละเอียดการคืนรถ" : 
                    "บันทึกการคืนรถ"}
                open={modalVisible}
                onCancel={handleCancel}
                footer={selectedBooking?.status === 'completed' ? [
                    <Button key="back" onClick={handleCancel}>
                        ปิด
                    </Button>
                ] : [
                    <Button key="back" onClick={handleCancel}>
                        ยกเลิก
                    </Button>,
                    <Button 
                        key="submit" 
                        type="primary" 
                        loading={confirmLoading}
                        onClick={handleSubmit}
                    >
                        บันทึกข้อมูล
                    </Button>
                ]}
                width={800}
            >
                {selectedBooking && (
                    <div className="space-y-4">
                        <Card className="bg-gray-50 border-0">
                            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                                <div>
                                    <span className="text-gray-500">รหัสการจอง:</span>{" "}
                                    <span className="font-medium">{selectedBooking.booking_code}</span>
                                </div>
                                <div>
                                    <span className="text-gray-500">ลูกค้า:</span>{" "}
                                    <span className="font-medium">{selectedBooking.customer_name}</span>
                                </div>
                                <div>
                                    <span className="text-gray-500">รถ:</span>{" "}
                                    <span className="font-medium">{selectedBooking.car_model}</span>
                                </div>
                                <div>
                                    <span className="text-gray-500">ทะเบียน:</span>{" "}
                                    <span className="font-medium">{selectedBooking.license_plate}</span>
                                </div>
                                <div>
                                    <span className="text-gray-500">วันที่เริ่มเช่า:</span>{" "}
                                    <span className="font-medium">{moment(selectedBooking.start_date).format('DD/MM/YYYY')}</span>
                                </div>
                                <div>
                                    <span className="text-gray-500">วันที่สิ้นสุด:</span>{" "}
                                    <span className="font-medium">{moment(selectedBooking.end_date).format('DD/MM/YYYY')}</span>
                                </div>
                                <div>
                                    <span className="text-gray-500">เลขไมล์เริ่มต้น:</span>{" "}
                                    <span className="font-medium">{selectedBooking.initial_mileage.toLocaleString()} กม.</span>
                                </div>
                                {selectedBooking.status === 'completed' && (
                                    <div>
                                        <span className="text-gray-500">ใช้ไปทั้งหมด:</span>{" "}
                                        <span className="font-medium text-blue-600">
                                            {(selectedBooking.return_mileage - selectedBooking.initial_mileage).toLocaleString()} กม.
                                        </span>
                                    </div>
                                )}
                                <div>
                                    <span className="text-gray-500">เงินมัดจำ:</span>{" "}
                                    <span className="font-medium">{selectedBooking.deposit_amount.toLocaleString()} บาท</span>
                                </div>
                                {selectedBooking.status === 'completed' && (
                                    <div>
                                        <span className="text-gray-500">เงินที่คืน:</span>{" "}
                                        <span className="font-medium text-green-600">
                                            {selectedBooking.refund_amount.toLocaleString()} บาท
                                        </span>
                                    </div>
                                )}
                            </div>
                        </Card>
                        
                        <Divider />
                        
                        {selectedBooking.status === 'completed' ? (
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-medium mb-2">รายละเอียดการคืนรถ</h3>
                                    <Card className="bg-gray-50 border-0">
                                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                                            {/* ... ข้อมูลอื่นๆ ... */}
                                            <div className="col-span-2">
                                                <Divider className="my-2" />
                                            </div>
                                            <div>
                                                <span className="text-gray-500">เงินมัดจำที่รับไว้:</span>{" "}
                                                <span className="font-medium">{selectedBooking.deposit_amount.toLocaleString()} บาท</span>
                                            </div>
                                            <div>
                                                <span className="text-gray-500">เงินมัดจำที่คืน:</span>{" "}
                                                <span className="font-medium text-green-600">{selectedBooking.refund_amount.toLocaleString()} บาท</span>
                                            </div>
                                            {selectedBooking.deposit_amount !== selectedBooking.refund_amount && (
                                                <div className="col-span-2">
                                                    <span className="text-gray-500">หัก:</span>{" "}
                                                    <span className="font-medium text-red-600">
                                                        {(selectedBooking.deposit_amount - selectedBooking.refund_amount).toLocaleString()} บาท
                                                    </span>
                                                    {selectedBooking.has_damage && (
                                                        <span className="ml-2 text-xs text-gray-500">(เนื่องจากมีความเสียหาย)</span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </Card>
                                </div>
                            </div>
                        ) : (
                            <Form
                                form={form}
                                layout="vertical"
                                requiredMark={false}
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Form.Item
                                        name="return_date"
                                        label="วันที่คืนรถ"
                                        rules={[{ required: true, message: 'กรุณาเลือกวันที่' }]}
                                    >
                                        <DatePicker 
                                            className="w-full" 
                                            format="DD/MM/YYYY"
                                            placeholder="เลือกวันที่"
                                        />
                                    </Form.Item>
                                    
                                    <Form.Item
                                        name="return_time"
                                        label="เวลาคืนรถ"
                                        rules={[{ required: true, message: 'กรุณาเลือกเวลา' }]}
                                    >
                                        <TimePicker 
                                            className="w-full" 
                                            format="HH:mm"
                                            placeholder="เลือกเวลา"
                                        />
                                    </Form.Item>
                                </div>
                                
                                <Form.Item
                                    name="return_mileage"
                                    label="เลขไมล์ปัจจุบัน (กม.)"
                                    rules={[
                                        { required: true, message: 'กรุณาระบุเลขไมล์' },
                                        {
                                            validator: (_, value) => {
                                                if (value && value <= selectedBooking.initial_mileage) {
                                                    return Promise.reject('เลขไมล์ปัจจุบันต้องมากกว่าเลขไมล์เริ่มต้น');
                                                }
                                                return Promise.resolve();
                                            }
                                        }
                                    ]}
                                >
                                    <InputNumber 
                                        className="w-full" 
                                        min={selectedBooking?.initial_mileage + 1} 
                                        formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                        parser={value => value.replace(/\$\s?|(,*)/g, '')}
                                    />
                                </Form.Item>

                                <Divider>ข้อมูลค่ามัดจำ</Divider>

                                <div className="bg-gray-50 p-3 rounded mb-4">
                                    <div className="flex justify-between items-center">
                                        <span>
                                            <span className="text-gray-600">เงินมัดจำที่รับไว้:</span>
                                            <span className="ml-2 font-medium">{selectedBooking.deposit_amount.toLocaleString()} บาท</span>
                                        </span>
                                    </div>
                                </div>

                                <Form.Item
                                    name="refund_amount"
                                    label="จำนวนเงินมัดจำที่ต้องการคืน (บาท)"
                                    extra={
                                        <div className="text-xs text-gray-500 mt-1">
                                            <div>• ระบุจำนวนเงินที่ต้องการคืนให้ลูกค้า หลังจากตรวจสอบความเสียหายและค่าใช้จ่ายเพิ่มเติมแล้ว</div>
                                            <div>• หากไม่มีความเสียหาย ควรคืนเงินมัดจำเต็มจำนวน</div>
                                        </div>
                                    }
                                    rules={[
                                        { required: true, message: 'กรุณาระบุจำนวนเงินที่ต้องการคืน' },
                                        {
                                            validator: (_, value) => {
                                                if (value && value > selectedBooking.deposit_amount) {
                                                    return Promise.reject(`จำนวนเงินที่คืนต้องไม่เกิน ${selectedBooking.deposit_amount.toLocaleString()} บาท`);
                                                }
                                                return Promise.resolve();
                                            }
                                        }
                                    ]}
                                >
                                    <InputNumber 
                                        className="w-full" 
                                        min={0} 
                                        max={selectedBooking.deposit_amount}
                                        formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                                        parser={value => value.replace(/\$\s?|(,*)/g, '')}
                                        addonAfter="บาท"
                                    />
                                </Form.Item>
                                
                                <Form.Item
                                    name="has_damage"
                                    valuePropName="checked"
                                >
                                    <Checkbox>มีความเสียหายของรถ</Checkbox>
                                </Form.Item>
                                
                                <Form.Item
                                    name="damage_description"
                                    label="รายละเอียดความเสียหาย"
                                    dependencies={['has_damage']}
                                    rules={[
                                        ({ getFieldValue }) => ({
                                            validator(_, value) {
                                                if (getFieldValue('has_damage') && !value) {
                                                    return Promise.reject('กรุณาระบุรายละเอียดความเสียหาย');
                                                }
                                                return Promise.resolve();
                                            },
                                        }),
                                    ]}
                                >
                                    <TextArea 
                                        rows={4} 
                                        placeholder="ระบุตำแหน่งและรายละเอียดความเสียหาย"
                                    />
                                </Form.Item>
                            </Form>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}