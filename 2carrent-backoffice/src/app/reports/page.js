'use client'

import { useState, useEffect, useRef } from 'react';
import { Table, Button, Card, Select, DatePicker, Input, Space, Tag, Tabs, Row, Col, Statistic } from 'antd';
import { DownloadOutlined, SearchOutlined, FilterOutlined, ReloadOutlined, PrinterOutlined, FileExcelOutlined } from '@ant-design/icons';
import { Sidebar } from '@/components/Sidebar';
import { Navigation } from '@/components/Navbar';
import moment from 'moment';
import 'moment/locale/th';
import * as XLSX from 'xlsx';

const { Option } = Select;
const { RangePicker } = DatePicker;
const { TabPane } = Tabs;

export default function ReportsPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('1');
    const [loading, setLoading] = useState(false);
    const [reportData, setReportData] = useState([]);
    const [dateRange, setDateRange] = useState([moment().subtract(7, 'days'), moment()]);
    const [reportType, setReportType] = useState('all');
    const [searchText, setSearchText] = useState('');

    const printRef = useRef(null);

    // สถิติข้อมูล
    const [stats, setStats] = useState({
        totalBookings: 0,
        totalRevenue: 0,
        activeBookings: 0,
        completedBookings: 0,
        overdueBookings: 0,
        damageCount: 0
    });

    useEffect(() => {
        fetchReportData();
    }, [reportType, dateRange, searchText]);

    // จำลองข้อมูลรายงาน
    const fetchReportData = () => {
        setLoading(true);

        // จำลองการเรียก API
        setTimeout(() => {
            const data = [];

            // สร้างข้อมูลจำลอง 20 รายการ
            for (let i = 1; i <= 20; i++) {
                const startDate = moment().subtract(Math.floor(Math.random() * 30), 'days');
                const duration = Math.floor(Math.random() * 7) + 1;
                const endDate = moment(startDate).add(duration, 'days');

                const status = Math.random() > 0.7 ? 'completed' : (Math.random() > 0.5 ? 'active' : 'overdue');
                const carType = ['เก๋ง', 'กระบะ', 'SUV', 'รถตู้'][Math.floor(Math.random() * 4)];
                const carModel = ['Toyota Yaris', 'Honda City', 'Isuzu D-Max', 'Toyota Fortuner', 'Toyota Commuter'][Math.floor(Math.random() * 5)];
                const pricePerDay = (800 + Math.floor(Math.random() * 20) * 100);
                const totalPrice = pricePerDay * duration;

                const record = {
                    id: i,
                    booking_code: `B${100000 + i}`,
                    customer_name: `ลูกค้า ${i}`,
                    phone: `08${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
                    car_type: carType,
                    car_model: carModel,
                    license_plate: `${Math.floor(Math.random() * 10)}กข ${1000 + Math.floor(Math.random() * 9000)} กรุงเทพ`,
                    start_date: startDate.format('YYYY-MM-DD'),
                    end_date: endDate.format('YYYY-MM-DD'),
                    duration: duration,
                    price_per_day: pricePerDay,
                    total_price: totalPrice,
                    deposit: 5000,
                    refund_amount: status === 'completed' ? (5000 - (Math.random() > 0.7 ? Math.floor(Math.random() * 10) * 300 : 0)) : null,
                    status: status,
                    has_damage: status === 'completed' && Math.random() > 0.8,
                    return_date: status === 'completed' ? moment(endDate).add(Math.random() > 0.8 ? 1 : 0, 'days').format('YYYY-MM-DD') : null,
                    payment_method: ['เงินสด', 'โอนเงิน', 'บัตรเครดิต'][Math.floor(Math.random() * 3)],
                    additional_charges: status === 'completed' && Math.random() > 0.7 ? Math.floor(Math.random() * 10) * 300 : 0,
                };

                // เพิ่มข้อมูลตาม condition
                const startInRange = moment(record.start_date).isBetween(dateRange[0], dateRange[1], null, '[]');
                const endInRange = moment(record.end_date).isBetween(dateRange[0], dateRange[1], null, '[]');
                const rangeInBooking = dateRange[0].isBetween(moment(record.start_date), moment(record.end_date), null, '[]') ||
                    dateRange[1].isBetween(moment(record.start_date), moment(record.end_date), null, '[]');

                // กรองข้อมูลตามเงื่อนไข
                let typeFilter = true;
                if (reportType === 'active') typeFilter = record.status === 'active';
                else if (reportType === 'completed') typeFilter = record.status === 'completed';
                else if (reportType === 'overdue') typeFilter = record.status === 'overdue';

                // กรองข้อมูลตาม search
                const textFilter = !searchText ||
                    record.booking_code.toLowerCase().includes(searchText.toLowerCase()) ||
                    record.customer_name.toLowerCase().includes(searchText.toLowerCase()) ||
                    record.car_model.toLowerCase().includes(searchText.toLowerCase()) ||
                    record.license_plate.toLowerCase().includes(searchText.toLowerCase());

                if ((startInRange || endInRange || rangeInBooking) && typeFilter && textFilter) {
                    data.push(record);
                }
            }

            // คำนวณสถิติ
            calculateStats(data);

            setReportData(data);
            setLoading(false);
        }, 800);
    };

    // คำนวณสถิติจากข้อมูล
    const calculateStats = (data) => {
        const newStats = {
            totalBookings: data.length,
            totalRevenue: data.reduce((sum, item) => sum + item.total_price, 0),
            activeBookings: data.filter(item => item.status === 'active').length,
            completedBookings: data.filter(item => item.status === 'completed').length,
            overdueBookings: data.filter(item => item.status === 'overdue').length,
            damageCount: data.filter(item => item.has_damage).length
        };

        setStats(newStats);
    };

    // ส่งออกรายงาน Excel
    const exportToExcel = () => {
        // สร้างข้อมูลสำหรับส่งออก
        const exportData = reportData.map(report => ({
            'รหัสการจอง': report.booking_code,
            'ชื่อลูกค้า': report.customer_name,
            'เบอร์โทร': report.phone,
            'ประเภทรถ': report.car_type,
            'รุ่นรถ': report.car_model,
            'ทะเบียน': report.license_plate,
            'วันที่เริ่มเช่า': moment(report.start_date).format('DD/MM/YYYY'),
            'วันที่สิ้นสุด': moment(report.end_date).format('DD/MM/YYYY'),
            'จำนวนวัน': report.duration,
            'ราคาต่อวัน': report.price_per_day,
            'ราคารวม': report.total_price,
            'เงินมัดจำ': report.deposit,
            'คืนเงินมัดจำ': report.refund_amount || '-',
            'สถานะ': report.status === 'completed' ? 'คืนรถแล้ว' :
                (report.status === 'active' ? 'กำลังใช้งาน' : 'เลยกำหนด'),
            'วันที่คืนรถ': report.return_date || '-',
            'วิธีการชำระเงิน': report.payment_method,
            'ค่าใช้จ่ายเพิ่มเติม': report.additional_charges
        }));

        // สร้าง worksheet
        const ws = XLSX.utils.json_to_sheet(exportData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'รายงานการเช่ารถ');

        // ส่งออกไฟล์
        XLSX.writeFile(wb, `รายงานการเช่ารถ_${moment().format('YYYY-MM-DD')}.xlsx`);
    };

    // ข้อมูลคอลัมน์สำหรับตาราง
    const bookingColumns = [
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
                    <Tag color="blue" className="mt-1">{record.car_type}</Tag>
                </div>
            ),
        },
        {
            title: 'วันที่เช่า',
            key: 'dates',
            render: (_, record) => (
                <div>
                    <div>เริ่ม: {moment(record.start_date).format('DD/MM/YYYY')}</div>
                    <div>สิ้นสุด: {moment(record.end_date).format('DD/MM/YYYY')}</div>
                    <div className="text-xs text-gray-500 mt-1">{record.duration} วัน</div>
                </div>
            ),
        },
        {
            title: 'ราคา',
            key: 'price',
            render: (_, record) => (
                <div>
                    <div>{record.price_per_day.toLocaleString()} บาท/วัน</div>
                    <div className="font-medium text-green-600">{record.total_price.toLocaleString()} บาท</div>
                </div>
            ),
        },
        {
            title: 'สถานะ',
            key: 'status',
            render: (_, record) => (
                <div>
                    {record.status === 'completed' ? (
                        <Tag color="green">คืนรถแล้ว</Tag>
                    ) : record.status === 'active' ? (
                        <Tag color="blue">กำลังใช้งาน</Tag>
                    ) : (
                        <Tag color="red">เลยกำหนด</Tag>
                    )}
                    {record.has_damage && (
                        <Tag color="orange" className="mt-1">มีความเสียหาย</Tag>
                    )}
                </div>
            ),
        },
        {
            title: 'การเงิน',
            key: 'financial',
            render: (_, record) => (
                <div>
                    <div>มัดจำ: {record.deposit.toLocaleString()} บาท</div>
                    {record.status === 'completed' && (
                        <div>
                            คืน: {record.refund_amount.toLocaleString()} บาท
                            {record.additional_charges > 0 && (
                                <div className="text-xs text-red-500">
                                    เพิ่ม: {record.additional_charges.toLocaleString()} บาท
                                </div>
                            )}
                        </div>
                    )}
                </div>
            ),
        }
    ];

    // ข้อมูลคอลัมน์สำหรับรายงานการเงิน
    const financialColumns = [
        {
            title: 'วันที่',
            dataIndex: 'date',
            key: 'date',
            render: (text) => moment(text).format('DD/MM/YYYY'),
        },
        {
            title: 'จำนวนการจอง',
            dataIndex: 'booking_count',
            key: 'booking_count',
        },
        {
            title: 'รายได้รวม',
            dataIndex: 'total_revenue',
            key: 'total_revenue',
            render: (value) => `${value.toLocaleString()} บาท`,
        },
        {
            title: 'เงินมัดจำรับ',
            dataIndex: 'total_deposit',
            key: 'total_deposit',
            render: (value) => `${value.toLocaleString()} บาท`,
        },
        {
            title: 'เงินมัดจำคืน',
            dataIndex: 'total_refund',
            key: 'total_refund',
            render: (value) => `${value.toLocaleString()} บาท`,
        },
        {
            title: 'รายได้สุทธิ',
            key: 'net_income',
            render: (_, record) => (
                <span className="font-medium text-green-600">
                    {(record.total_revenue + record.total_deposit - record.total_refund).toLocaleString()} บาท
                </span>
            ),
        }
    ];

    // ข้อมูลรายงานการเงิน
    const financialData = [
        {
            key: '1',
            date: '2023-03-01',
            booking_count: 8,
            total_revenue: 12500,
            total_deposit: 40000,
            total_refund: 35000,
        },
        {
            key: '2',
            date: '2023-03-02',
            booking_count: 5,
            total_revenue: 8000,
            total_deposit: 25000,
            total_refund: 22000,
        },
        {
            key: '3',
            date: '2023-03-03',
            booking_count: 10,
            total_revenue: 15000,
            total_deposit: 50000,
            total_refund: 42000,
        },
        {
            key: '4',
            date: '2023-03-04',
            booking_count: 7,
            total_revenue: 11000,
            total_deposit: 35000,
            total_refund: 30000,
        },
        {
            key: '5',
            date: '2023-03-05',
            booking_count: 12,
            total_revenue: 18000,
            total_deposit: 60000,
            total_refund: 55000,
        }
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
                                <h1 className="text-base font-semibold text-gray-900">รายงานข้อมูล</h1>
                                <p className="mt-2 text-sm text-gray-500">
                                    ดูรายงานการจองรถ การคืนรถ และข้อมูลการเงิน สำหรับการวิเคราะห์และตัดสินใจทางธุรกิจ
                                </p>
                            </div>
                            <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none flex gap-2">
                                <Button
                                    type="default"
                                    icon={<PrinterOutlined />}
                                    onClick={() => window.print()}
                                >
                                    พิมพ์
                                </Button>
                                <Button
                                    type="primary"
                                    icon={<FileExcelOutlined />}
                                    onClick={exportToExcel}
                                    className="bg-green-600 hover:bg-green-500"
                                >
                                    ส่งออก Excel
                                </Button>
                                <Button
                                    type="default"
                                    icon={<ReloadOutlined />}
                                    onClick={fetchReportData}
                                    loading={loading}
                                >
                                    รีเฟรช
                                </Button>
                            </div>
                        </div>

                        {/* การ์ดแสดงสถิติ */}
                        <div className="mt-8 mb-6">
                            <Row gutter={[16, 16]}>
                                <Col xs={24} sm={12} md={8}>
                                    <Card>
                                        <Statistic
                                            title="การจองทั้งหมด"
                                            value={stats.totalBookings}
                                            valueStyle={{ color: '#1890ff' }}
                                        />
                                        <div className="mt-2">
                                            <span className="text-sm">กำลังใช้งาน: <span className="text-blue-500">{stats.activeBookings}</span></span>
                                            <span className="ml-2 text-sm">คืนแล้ว: <span className="text-green-500">{stats.completedBookings}</span></span>
                                            <span className="ml-2 text-sm">เลยกำหนด: <span className="text-red-500">{stats.overdueBookings}</span></span>
                                        </div>
                                    </Card>
                                </Col>
                                <Col xs={24} sm={12} md={8}>
                                    <Card>
                                        <Statistic
                                            title="รายได้ทั้งหมด"
                                            value={stats.totalRevenue}
                                            valueStyle={{ color: '#3f8600' }}
                                            suffix="บาท"
                                            precision={0}
                                        />
                                        <div className="mt-2 text-sm">
                                            จากการจอง {stats.totalBookings} รายการ ({stats.completedBookings} รายการคืนแล้ว)
                                        </div>
                                    </Card>
                                </Col>
                                <Col xs={24} sm={12} md={8}>
                                    <Card>
                                        <Statistic
                                            title="รถที่มีความเสียหาย"
                                            value={stats.damageCount}
                                            valueStyle={{ color: '#cf1322' }}
                                        />
                                        <div className="mt-2 text-sm">
                                            คิดเป็น {stats.completedBookings ? Math.round((stats.damageCount / stats.completedBookings) * 100) : 0}% ของรถที่คืนแล้ว
                                        </div>
                                    </Card>
                                </Col>
                            </Row>
                        </div>

                        {/* ตัวกรองและค้นหา */}
                        <div className="mt-4 mb-6">
                            <Row gutter={[16, 16]} align="middle">
                                <Col xs={24} md={16}>
                                    <Space size="middle" wrap>
                                        <RangePicker
                                            value={dateRange}
                                            onChange={setDateRange}
                                            placeholder={['วันที่เริ่มต้น', 'วันที่สิ้นสุด']}
                                            className="w-full md:w-auto"
                                        />
                                        <Select
                                            value={reportType}
                                            onChange={setReportType}
                                            style={{ width: 150 }}
                                        >
                                            <Option value="all">ทั้งหมด</Option>
                                            <Option value="active">กำลังใช้งาน</Option>
                                            <Option value="completed">คืนรถแล้ว</Option>
                                            <Option value="overdue">เลยกำหนด</Option>
                                        </Select>
                                    </Space>
                                </Col>
                                <Col xs={24} md={8}>
                                    <Input
                                        placeholder="ค้นหาข้อมูล..."
                                        value={searchText}
                                        onChange={(e) => setSearchText(e.target.value)}
                                        prefix={<SearchOutlined className="text-gray-400" />}
                                        className="w-full"
                                    />
                                </Col>
                            </Row>
                        </div>

                        {/* เนื้อหารายงาน */}
                        <div className="mt-6">
                            <Tabs activeKey={activeTab} onChange={setActiveTab}>
                                <TabPane tab="รายงานการจอง" key="1">
                                    <div className="overflow-x-auto" ref={printRef}>
                                        <Table
                                            columns={bookingColumns}
                                            dataSource={reportData}
                                            rowKey="id"
                                            loading={loading}
                                            pagination={{
                                                pageSize: 10,
                                                showTotal: (total) => `ทั้งหมด ${total} รายการ`
                                            }}
                                        />
                                    </div>
                                </TabPane>
                                <TabPane tab="รายงานการเงิน" key="2">
                                    <div className="overflow-x-auto">
                                        <Table
                                            columns={financialColumns}
                                            dataSource={financialData}
                                            rowKey="key"
                                            pagination={false}
                                            summary={(pageData) => {
                                                let totalRevenue = 0;
                                                let totalDeposit = 0;
                                                let totalRefund = 0;

                                                pageData.forEach(({ total_revenue, total_deposit, total_refund }) => {
                                                    totalRevenue += total_revenue;
                                                    totalDeposit += total_deposit;
                                                    totalRefund += total_refund;
                                                });

                                                return (
                                                    <Table.Summary.Row>
                                                        <Table.Summary.Cell index={0} colSpan={2} className="font-bold">รวมทั้งหมด</Table.Summary.Cell>
                                                        <Table.Summary.Cell index={2}>{totalRevenue.toLocaleString()} บาท</Table.Summary.Cell>
                                                        <Table.Summary.Cell index={3}>{totalDeposit.toLocaleString()} บาท</Table.Summary.Cell>
                                                        <Table.Summary.Cell index={4}>{totalRefund.toLocaleString()} บาท</Table.Summary.Cell>
                                                        <Table.Summary.Cell index={5} className="font-bold text-green-600">
                                                            {(totalRevenue + totalDeposit - totalRefund).toLocaleString()} บาท
                                                        </Table.Summary.Cell>
                                                    </Table.Summary.Row>
                                                );
                                            }}
                                        />
                                    </div>
                                </TabPane>
                                <TabPane tab="ประวัติการคืนรถ" key="3">
                                    <div className="overflow-x-auto">
                                        <Table
                                            columns={bookingColumns.filter(col => col.key !== 'financial').concat([
                                                {
                                                    title: 'วันที่คืนรถ',
                                                    key: 'return_date',
                                                    render: (_, record) => record.return_date ? moment(record.return_date).format('DD/MM/YYYY') : '-'
                                                },
                                                {
                                                    title: 'รายละเอียด',
                                                    key: 'details',
                                                    render: (_, record) => (
                                                        <Button type="link">ดูรายละเอียด</Button>
                                                    )
                                                }
                                            ])}
                                            dataSource={reportData.filter(item => item.status === 'completed')}
                                            rowKey="id"
                                            loading={loading}
                                            pagination={{
                                                pageSize:
                                                    10,
                                                showTotal: (total) => `ทั้งหมด ${total} รายการ`
                                            }}
                                        />
                                    </div>
                                </TabPane>
                            </Tabs>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}