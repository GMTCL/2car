'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PencilIcon, TrashIcon, EyeIcon } from '@heroicons/react/24/outline';
import { Sidebar } from '@/components/Sidebar';
import { Navigation } from '@/components/Navbar';
import { Table, Button, Space, Popconfirm, Modal, Form, Input, Select, DatePicker, Tag, App } from 'antd';
import dayjs from 'dayjs';

// Mock data for customers
const mockCustomers = [
  {
    id: 1,
    firstName: 'สมชาย',
    lastName: 'รักรถ',
    email: 'somchai@example.com',
    phone: '0812345678',
    status: 'active',
    memberSince: '2023-01-15',
    address: '123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110',
    idCard: '1234567890123',
    licenseNumber: '1234567890',
    licenseExpiry: '2025-01-15',
    totalRentals: 5,
    lastRental: '2024-02-15',
  },
  {
    id: 2,
    firstName: 'สมหญิง',
    lastName: 'ใจดี',
    email: 'somying@example.com',
    phone: '0823456789',
    status: 'inactive',
    memberSince: '2023-03-20',
    address: '456 ถนนเพชรบุรี แขวงถนนเพชรบุรี เขตราชเทวี กรุงเทพฯ 10400',
    idCard: '2345678901234',
    licenseNumber: '2345678901',
    licenseExpiry: '2024-12-20',
    totalRentals: 2,
    lastRental: '2023-12-20',
  },
];

export default function CustomersPage() {
  const router = useRouter();
  const { message } = App.useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [customers, setCustomers] = useState(mockCustomers);
  const [loading, setLoading] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [viewingCustomer, setViewingCustomer] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await fetch('/api/users/customers');
      if (!response.ok) {
        throw new Error('Failed to fetch customers data');
      }
      const data = await response.json();
      setCustomers(data);
    } catch (error) {
      message.error('เกิดข้อผิดพลาดในการดึงข้อมูลลูกค้า');
    } finally {
      setLoading(false);
    }
  };

  const showEditModal = (record) => {
    setEditingCustomer(record);
    setIsEditModalOpen(true);
  };

  const showViewModal = (record) => {
    setViewingCustomer(record);
    setIsViewModalOpen(true);
  };

  const handleCancel = () => {
    setIsEditModalOpen(false);
    setIsViewModalOpen(false);
    setEditingCustomer(null);
    setViewingCustomer(null);
  };

  const handleEditSubmit = async (values) => {
    setModalLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedCustomers = customers.map(item => 
        item.id === editingCustomer.id 
          ? { ...item, status: values.status }
          : item
      );
      
      setCustomers(updatedCustomers);
      message.success('แก้ไขสถานะลูกค้าเรียบร้อยแล้ว');
      setIsEditModalOpen(false);
      setEditingCustomer(null);
    } catch (error) {
      message.error('เกิดข้อผิดพลาดในการแก้ไขสถานะลูกค้า');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCustomers(customers.filter(item => item.id !== id));
      message.success('ลบลูกค้าเรียบร้อยแล้ว');
    } catch (error) {
      message.error('เกิดข้อผิดพลาดในการลบลูกค้า');
    }
  };

  const statusOptions = [
    { value: 'active', label: 'ใช้งานได้', color: 'green' },
    { value: 'inactive', label: 'ระงับการใช้งาน', color: 'red' },
    { value: 'pending', label: 'รอการยืนยัน', color: 'orange' },
  ];

  const columns = [
    {
      title: 'ชื่อ-นามสกุล',
      dataIndex: 'fullName',
      key: 'fullName',
      render: (_, record) => `${record.firstName} ${record.lastName}`,
    },
    {
      title: 'อีเมล',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'เบอร์โทรศัพท์',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'สถานะ',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const statusOption = statusOptions.find(opt => opt.value === status);
        return (
          <Tag color={statusOption?.color}>
            {statusOption?.label || status}
          </Tag>
        );
      },
    },
    {
      title: 'วันที่สมัคร',
      dataIndex: 'memberSince',
      key: 'memberSince',
      render: (date) => new Date(date).toLocaleDateString('th-TH'),
    },
    {
      title: 'จำนวนการเช่า',
      dataIndex: 'totalRentals',
      key: 'totalRentals',
    },
    {
      title: 'จัดการ',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<EyeIcon className="h-4 w-4 text-blue-600" />}
            onClick={() => showViewModal(record)}
          />
          <Button
            type="text"
            icon={<PencilIcon className="h-4 w-4 text-blue-600" />}
            onClick={() => showEditModal(record)}
          />
          <Popconfirm
            title="ยืนยันการลบ"
            description="คุณแน่ใจหรือไม่ที่จะลบลูกค้าคนนี้?"
            onConfirm={() => handleDelete(record.id)}
            okText="ยืนยัน"
            cancelText="ยกเลิก"
          >
            <Button
              type="text"
              icon={<TrashIcon className="h-4 w-4 text-red-600" />}
            />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const StatusEditForm = ({ onFinish, initialValues = null }) => {
    const [form] = Form.useForm();

    useEffect(() => {
      if (initialValues) {
        form.setFieldsValue({
          status: initialValues.status,
        });
      }
    }, [initialValues, form]);

    return (
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        className="mt-4"
        initialValues={initialValues}
      >
        <Form.Item
          name="status"
          label="สถานะ"
          rules={[{ required: true, message: 'กรุณาเลือกสถานะ' }]}
        >
          <Select options={statusOptions} />
        </Form.Item>
      </Form>
    );
  };

  const ViewCustomerModal = () => {
    if (!viewingCustomer) return null;

    return (
      <Modal
        title="รายละเอียดลูกค้า"
        open={isViewModalOpen}
        onCancel={handleCancel}
        footer={[
          <Button key="close" onClick={handleCancel}>
            ปิด
          </Button>,
        ]}
        width={800}
      >
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="font-semibold">ชื่อ-นามสกุล</p>
            <p>{`${viewingCustomer.firstName} ${viewingCustomer.lastName}`}</p>
          </div>
          <div>
            <p className="font-semibold">อีเมล</p>
            <p>{viewingCustomer.email}</p>
          </div>
          <div>
            <p className="font-semibold">เบอร์โทรศัพท์</p>
            <p>{viewingCustomer.phone}</p>
          </div>
          <div>
            <p className="font-semibold">สถานะ</p>
            <Tag color={statusOptions.find(opt => opt.value === viewingCustomer.status)?.color}>
              {statusOptions.find(opt => opt.value === viewingCustomer.status)?.label}
            </Tag>
          </div>
          <div>
            <p className="font-semibold">เลขบัตรประชาชน</p>
            <p>{viewingCustomer.idCard}</p>
          </div>
          <div>
            <p className="font-semibold">เลขใบขับขี่</p>
            <p>{viewingCustomer.licenseNumber}</p>
          </div>
          <div>
            <p className="font-semibold">วันหมดอายุใบขับขี่</p>
            <p>{new Date(viewingCustomer.licenseExpiry).toLocaleDateString('th-TH')}</p>
          </div>
          <div>
            <p className="font-semibold">วันที่สมัคร</p>
            <p>{new Date(viewingCustomer.memberSince).toLocaleDateString('th-TH')}</p>
          </div>
          <div>
            <p className="font-semibold">จำนวนการเช่า</p>
            <p>{viewingCustomer.totalRentals}</p>
          </div>
          <div>
            <p className="font-semibold">การเช่าล่าสุด</p>
            <p>{viewingCustomer.lastRental ? new Date(viewingCustomer.lastRental).toLocaleDateString('th-TH') : '-'}</p>
          </div>
          <div className="col-span-2">
            <p className="font-semibold">ที่อยู่</p>
            <p>{viewingCustomer.address}</p>
          </div>
        </div>
      </Modal>
    );
  };

  return (
    <div>
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="lg:pl-72">
        <Navigation sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="py-10">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="sm:flex sm:items-center">
              <div className="sm:flex-auto">
                <h1 className="text-2xl font-semibold text-gray-900">จัดการผู้ใช้งานทั่วไป</h1>
                <p className="mt-2 text-sm text-gray-700">
                  รายการผู้ใช้งานทั่วไปทั้งหมดในระบบ
                </p>
              </div>
            </div>

            <div className="mt-8 flow-root">
              <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                  <Table
                    columns={columns}
                    dataSource={customers}
                    rowKey="id"
                    loading={loading}
                    pagination={{
                      pageSize: 10,
                      showSizeChanger: true,
                      showTotal: (total) => `ทั้งหมด ${total} รายการ`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Edit Status Modal */}
      <Modal
        title="แก้ไขสถานะลูกค้า"
        open={isEditModalOpen}
        onCancel={handleCancel}
        footer={null}
        width={400}
      >
        <StatusEditForm onFinish={handleEditSubmit} initialValues={editingCustomer} />
        <div className="mt-6 flex justify-end gap-3">
          <Button onClick={handleCancel}>ยกเลิก</Button>
          <Button
            type="primary"
            onClick={() => {
              const form = document.querySelector('form');
              if (form) {
                form.requestSubmit();
              }
            }}
            loading={modalLoading}
          >
            บันทึก
          </Button>
        </div>
      </Modal>

      {/* View Customer Modal */}
      <ViewCustomerModal />
    </div>
  );
} 