'use client';

import { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Popconfirm, message, Space, Tag } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { serviceGetLocationAll, serviceCreateLocation, serviceUpdateLocation, serviceDeleteLocation } from '@/services/location';
import { Sidebar } from '@/components/Sidebar';
import { Navigation } from '@/components/Navbar';

export default function LocationPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [form] = Form.useForm();
    const [editingId, setEditingId] = useState(null);
    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 10,
        total: 0
    });

    const fetchLocations = async (page = 1, limit = 10) => {
        try {
            setLoading(true);
            const response = await serviceGetLocationAll({ page, limit });
            if (response?.data?.status === 'success') {
                const locationData = response.data.data.data || [];
                const paginationData = response.data.data.pagination || {};
                
                setData(locationData);
                setPagination({
                    current: paginationData.page || 1,
                    pageSize: paginationData.limit || 10,
                    total: paginationData.total || 0
                });
            } else {
                message.error('ไม่สามารถดึงข้อมูลสถานที่ได้');
            }
        } catch (error) {
            console.error('Error fetching locations:', error);
            if (error.response) {
                message.error(error.response.data.message || 'เกิดข้อผิดพลาดในการดึงข้อมูล');
            } else if (error.request) {
                message.error('ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้');
            } else {
                message.error('เกิดข้อผิดพลาดในการดึงข้อมูล');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLocations();
    }, []);

    const showModal = (record = null) => {
        if (record) {
            setEditingId(record.location_id);
            form.setFieldsValue({
                location_name: record.location_name,
                is_active: record.is_active === 1
            });
        } else {
            setEditingId(null);
            form.resetFields();
        }
        setModalVisible(true);
    };

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            const submitData = {
                ...values,
                is_active: values.is_active ? 1 : 0
            };

            if (editingId) {
                const response = await serviceUpdateLocation(editingId, submitData);
                if (response?.data?.status === 'success') {
                    message.success('อัพเดทสถานที่สำเร็จ');
                    fetchLocations(pagination.current);
                } else {
                    message.error(response?.data?.message || 'ไม่สามารถอัพเดทสถานที่ได้');
                }
            } else {
                const response = await serviceCreateLocation(submitData);
                if (response?.data?.status === 'success') {
                    message.success('เพิ่มสถานที่สำเร็จ');
                    fetchLocations(1);
                } else {
                    message.error(response?.data?.message || 'ไม่สามารถเพิ่มสถานที่ได้');
                }
            }
            setModalVisible(false);
        } catch (error) {
            console.error('Error:', error);
            if (error.response) {
                message.error(error.response.data.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล');
            } else if (error.request) {
                message.error('ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้');
            } else {
                message.error('เกิดข้อผิดพลาดในการบันทึกข้อมูล');
            }
        }
    };

    const handleDelete = async (id) => {
        try {
            const response = await serviceDeleteLocation(id);
            if (response?.data?.status === 'success') {
                message.success('ลบสถานที่สำเร็จ');
                fetchLocations(pagination.current);
            } else {
                message.error(response?.data?.message || 'ไม่สามารถลบสถานที่ได้');
            }
        } catch (error) {
            console.error('Error:', error);
            if (error.response) {
                message.error(error.response.data.message || 'เกิดข้อผิดพลาดในการลบข้อมูล');
            } else if (error.request) {
                message.error('ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้');
            } else {
                message.error('เกิดข้อผิดพลาดในการลบข้อมูล');
            }
        }
    };

    const columns = [
        {
            title: 'ชื่อสถานที่',
            dataIndex: 'location_name',
            key: 'location_name',
            sorter: true,
        },
        {
            title: 'สถานะ',
            dataIndex: 'is_active',
            key: 'is_active',
            render: (is_active) => (
                <Tag color={is_active === 1 ? 'green' : 'red'}>
                    {is_active === 1 ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                </Tag>
            ),
        },
        {
            title: 'การจัดการ',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button
                        type="primary"
                        icon={<EditOutlined />}
                        onClick={() => showModal(record)}
                        className="bg-[#ff6f08] hover:bg-[#e66600]"
                    >
                        แก้ไข
                    </Button>
                    <Popconfirm
                        title="คุณต้องการลบสถานที่นี้ใช่หรือไม่?"
                        onConfirm={() => handleDelete(record.location_id)}
                        okText="ใช่"
                        cancelText="ไม่"
                    >
                        <Button
                            type="primary"
                            danger
                            icon={<DeleteOutlined />}
                        >
                            ลบ
                        </Button>
                    </Popconfirm>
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
                                <h1 className="text-base font-semibold text-gray-900">จัดการสถานที่</h1>
                                <p className="mt-2 text-sm text-gray-500">
                                    จัดการสถานที่สำหรับการรับและคืนรถ
                                </p>
                            </div>
                            <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                                <Button
                                    type="primary"
                                    icon={<PlusOutlined />}
                                    onClick={() => showModal()}
                                    className="bg-[#ff6f08] hover:bg-[#e66600]"
                                >
                                    เพิ่มสถานที่
                                </Button>
                            </div>
                        </div>

                        <div className="mt-8 flow-root">
                            <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                                    <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                                        <Table
                                            columns={columns}
                                            dataSource={data}
                                            rowKey="location_id"
                                            loading={loading}
                                            pagination={pagination}
                                            onChange={(pagination) => {
                                                fetchLocations(pagination.current, pagination.pageSize);
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            <Modal
                title={editingId ? 'แก้ไขสถานที่' : 'เพิ่มสถานที่'}
                open={modalVisible}
                onOk={handleSubmit}
                onCancel={() => setModalVisible(false)}
                okText={editingId ? 'อัพเดท' : 'สร้าง'}
                cancelText="ยกเลิก"
                okButtonProps={{ className: 'bg-[#ff6f08] hover:bg-[#e66600]' }}
            >
                <Form
                    form={form}
                    layout="vertical"
                >
                    <Form.Item
                        name="location_name"
                        label="ชื่อสถานที่"
                        rules={[{ required: true, message: 'กรุณากรอกชื่อสถานที่!' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="is_active"
                        label="สถานะ"
                        valuePropName="checked"
                        initialValue={true}
                    >
                        <Input type="checkbox" />
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
} 