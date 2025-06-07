import React from 'react';
import { Table, Button, Space, Tag } from 'antd';
import { CarOutlined, ClockCircleOutlined, CheckCircleOutlined, WarningOutlined } from '@ant-design/icons';
import moment from 'moment';
import 'moment/locale/th';

export default function BookingList({ bookings, loading, onReturnClick }) {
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
                            onClick={() => onReturnClick(record)}
                            icon={<CarOutlined />}
                        >
                            บันทึกคืนรถ
                        </Button>
                    ) : (
                        <Button 
                            type="default"
                            onClick={() => onReturnClick(record)}
                        >
                            ดูรายละเอียด
                        </Button>
                    )}
                </Space>
            ),
        },
    ];

    return (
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
    );
}