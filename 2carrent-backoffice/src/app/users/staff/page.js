'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { UserPlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Sidebar } from '@/components/Sidebar';
import { Navigation } from '@/components/Navbar';
import { Table, Button, Space, Popconfirm, App, Modal, Form, Input, Select, DatePicker } from 'antd';
import dayjs from 'dayjs';

// Mock data for staff
const mockStaff = [
  {
    id: 1,
    firstName: 'สมชาย',
    lastName: 'รักเรียน',
    email: 'somchai@example.com',
    phone: '0812345678',
    role: 'manager',
    position: 'ผู้จัดการฝ่ายขาย',
    department: 'sales',
    hireDate: '2023-01-15',
    address: '123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110',
    emergencyContact: 'สมหญิง รักเรียน',
    emergencyPhone: '0898765432',
    idCard: '1234567890123',
    bankAccount: '1234567890',
    bankName: 'ธนาคารกสิกรไทย',
  },
  {
    id: 2,
    firstName: 'สมหญิง',
    lastName: 'ใจดี',
    email: 'somying@example.com',
    phone: '0823456789',
    role: 'staff',
    position: 'พนักงานขาย',
    department: 'sales',
    hireDate: '2023-03-20',
    address: '456 ถนนเพชรบุรี แขวงถนนเพชรบุรี เขตราชเทวี กรุงเทพฯ 10400',
    emergencyContact: 'สมชาย ใจดี',
    emergencyPhone: '0876543210',
    idCard: '2345678901234',
    bankAccount: '2345678901',
    bankName: 'ธนาคารไทยพาณิชย์',
  },
  {
    id: 3,
    firstName: 'วิชัย',
    lastName: 'ขับรถ',
    email: 'wichai@example.com',
    phone: '0834567890',
    role: 'driver',
    position: 'พนักงานขับรถ',
    department: 'operations',
    hireDate: '2023-02-10',
    address: '789 ถนนพระราม 9 แขวงห้วยขวาง เขตห้วยขวาง กรุงเทพฯ 10310',
    emergencyContact: 'วิชุดา ขับรถ',
    emergencyPhone: '0865432109',
    idCard: '3456789012345',
    bankAccount: '3456789012',
    bankName: 'ธนาคารกรุงเทพ',
  },
];

export default function StaffPage() {
  const router = useRouter();
  const { message } = App.useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [staff, setStaff] = useState(mockStaff);
  const [loading, setLoading] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [form] = Form.useForm();
  const [editForm] = Form.useForm();
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      const response = await fetch('/api/users/staff');
      if (!response.ok) {
        throw new Error('Failed to fetch staff data');
      }
      const data = await response.json();
      setStaff(data);
    } catch (error) {
      message.error('เกิดข้อผิดพลาดในการดึงข้อมูลพนักงาน');
    } finally {
      setLoading(false);
    }
  };

  const showAddModal = () => {
    setIsAddModalOpen(true);
  };

  const showEditModal = (record) => {
    setEditingStaff(record);
    const formValues = {
      ...record,
      hireDate: record.hireDate ? dayjs(record.hireDate) : null,
    };
    editForm.setFieldsValue(formValues);
    setIsEditModalOpen(true);
  };

  const handleCancel = () => {
    setIsAddModalOpen(false);
    setIsEditModalOpen(false);
    form.resetFields();
    editForm.resetFields();
    setEditingStaff(null);
  };

  const handleAddSubmit = async (values) => {
    setModalLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newStaff = {
        id: staff.length + 1,
        ...values,
        hireDate: values.hireDate ? values.hireDate.format('YYYY-MM-DD') : null,
      };
      
      setStaff([...staff, newStaff]);
      message.success('เพิ่มพนักงานเรียบร้อยแล้ว');
      setIsAddModalOpen(false);
      form.resetFields();
    } catch (error) {
      message.error('เกิดข้อผิดพลาดในการเพิ่มพนักงาน');
    } finally {
      setModalLoading(false);
    }
  };

  const handleEditSubmit = async (values) => {
    setModalLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const updatedStaff = staff.map(item => 
        item.id === editingStaff.id 
          ? { 
              ...item, 
              ...values, 
              hireDate: values.hireDate ? values.hireDate.format('YYYY-MM-DD') : null 
            }
          : item
      );
      
      setStaff(updatedStaff);
      message.success('แก้ไขข้อมูลพนักงานเรียบร้อยแล้ว');
      setIsEditModalOpen(false);
      editForm.resetFields();
      setEditingStaff(null);
    } catch (error) {
      message.error('เกิดข้อผิดพลาดในการแก้ไขข้อมูลพนักงาน');
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setStaff(staff.filter(item => item.id !== id));
      message.success('ลบพนักงานเรียบร้อยแล้ว');
    } catch (error) {
      message.error('เกิดข้อผิดพลาดในการลบพนักงาน');
    }
  };

  const roleOptions = [
    { value: 'admin', label: 'ผู้ดูแลระบบ' },
    { value: 'manager', label: 'ผู้จัดการ' },
    { value: 'staff', label: 'พนักงานทั่วไป' },
    { value: 'driver', label: 'พนักงานขับรถ' },
    { value: 'receptionist', label: 'พนักงานต้อนรับ' },
  ];

  const departmentOptions = [
    { value: 'operations', label: 'ฝ่ายปฏิบัติการ' },
    { value: 'sales', label: 'ฝ่ายขาย' },
    { value: 'customer_service', label: 'ฝ่ายบริการลูกค้า' },
    { value: 'maintenance', label: 'ฝ่ายซ่อมบำรุง' },
    { value: 'finance', label: 'ฝ่ายการเงิน' },
  ];

  const columns = [
    {
      title: 'ชื่อ-นามสกุล',
      dataIndex: 'fullName',
      key: 'fullName',
      render: (_, record) => `${record.firstName} ${record.lastName}`,
    },
    {
      title: 'ตำแหน่ง',
      dataIndex: 'position',
      key: 'position',
    },
    {
      title: 'แผนก',
      dataIndex: 'department',
      key: 'department',
      render: (value) => departmentOptions.find(opt => opt.value === value)?.label || value,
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
      title: 'วันที่เริ่มงาน',
      dataIndex: 'hireDate',
      key: 'hireDate',
      render: (date) => new Date(date).toLocaleDateString('th-TH'),
    },
    {
      title: 'จัดการ',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="text"
            icon={<PencilIcon className="h-4 w-4 text-blue-600" />}
            onClick={() => showEditModal(record)}
          />
          <Popconfirm
            title="ยืนยันการลบ"
            description="คุณแน่ใจหรือไม่ที่จะลบพนักงานคนนี้?"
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

  const StaffForm = ({ form, onFinish, initialValues = null }) => {
    // Convert hireDate to dayjs object if it exists
    const formInitialValues = initialValues ? {
      ...initialValues,
      hireDate: initialValues.hireDate ? dayjs(initialValues.hireDate) : null,
    } : null;

    return (
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        className="mt-4"
        initialValues={formInitialValues}
      >
        <div className="grid grid-cols-2 gap-4">
          <Form.Item
            name="firstName"
            label="ชื่อ"
            rules={[{ required: true, message: 'กรุณากรอกชื่อ' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="lastName"
            label="นามสกุล"
            rules={[{ required: true, message: 'กรุณากรอกนามสกุล' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="email"
            label="อีเมล"
            rules={[
              { required: true, message: 'กรุณากรอกอีเมล' },
              { type: 'email', message: 'กรุณากรอกอีเมลให้ถูกต้อง' }
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="phone"
            label="เบอร์โทรศัพท์"
            rules={[{ required: true, message: 'กรุณากรอกเบอร์โทรศัพท์' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="role"
            label="ตำแหน่ง"
            rules={[{ required: true, message: 'กรุณาเลือกตำแหน่ง' }]}
          >
            <Select options={roleOptions} />
          </Form.Item>

          <Form.Item
            name="department"
            label="แผนก"
            rules={[{ required: true, message: 'กรุณาเลือกแผนก' }]}
          >
            <Select options={departmentOptions} />
          </Form.Item>

          <Form.Item
            name="position"
            label="ตำแหน่งงาน"
            rules={[{ required: true, message: 'กรุณากรอกตำแหน่งงาน' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="hireDate"
            label="วันที่เริ่มงาน"
            rules={[{ required: true, message: 'กรุณาเลือกวันที่เริ่มงาน' }]}
          >
            <DatePicker className="w-full" format="DD/MM/YYYY" />
          </Form.Item>

          <Form.Item
            name="address"
            label="ที่อยู่"
            rules={[{ required: true, message: 'กรุณากรอกที่อยู่' }]}
            className="col-span-2"
          >
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item
            name="emergencyContact"
            label="ชื่อผู้ติดต่อฉุกเฉิน"
            rules={[{ required: true, message: 'กรุณากรอกชื่อผู้ติดต่อฉุกเฉิน' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="emergencyPhone"
            label="เบอร์โทรฉุกเฉิน"
            rules={[{ required: true, message: 'กรุณากรอกเบอร์โทรฉุกเฉิน' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="idCard"
            label="เลขบัตรประชาชน"
            rules={[
              { required: true, message: 'กรุณากรอกเลขบัตรประชาชน' },
              { len: 13, message: 'เลขบัตรประชาชนต้องมี 13 หลัก' }
            ]}
          >
            <Input maxLength={13} />
          </Form.Item>

          <Form.Item
            name="bankAccount"
            label="เลขบัญชีธนาคาร"
            rules={[{ required: true, message: 'กรุณากรอกเลขบัญชีธนาคาร' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="bankName"
            label="ชื่อธนาคาร"
            rules={[{ required: true, message: 'กรุณากรอกชื่อธนาคาร' }]}
          >
            <Input />
          </Form.Item>

          {!initialValues && (
            <>
              <Form.Item
                name="password"
                label="รหัสผ่าน"
                rules={[{ required: true, message: 'กรุณากรอกรหัสผ่าน' }]}
              >
                <Input.Password />
              </Form.Item>

              <Form.Item
                name="confirmPassword"
                label="ยืนยันรหัสผ่าน"
                dependencies={['password']}
                rules={[
                  { required: true, message: 'กรุณายืนยันรหัสผ่าน' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('รหัสผ่านไม่ตรงกัน'));
                    },
                  }),
                ]}
              >
                <Input.Password />
              </Form.Item>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button onClick={handleCancel}>
            ยกเลิก
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={modalLoading}
            className="bg-[#ff6f08] hover:bg-[#e66607]"
          >
            บันทึก
          </Button>
        </div>
      </Form>
    );
  };

  return (
    <App>
      <div>
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <div className="lg:pl-72">
          <Navigation setSidebarOpen={setSidebarOpen} />
          <main className="py-10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="sm:flex sm:items-center">
                <div className="sm:flex-auto">
                  <h1 className="text-xl font-semibold text-gray-900">จัดการพนักงาน</h1>
                  <p className="mt-2 text-sm text-gray-700">
                    รายการพนักงานทั้งหมดในระบบ
                  </p>
                </div>
                <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                  <Button
                    type="primary"
                    icon={<UserPlusIcon className="h-4 w-4" />}
                    onClick={showAddModal}
                    className="bg-[#ff6f08] hover:bg-[#e66607]"
                  >
                    เพิ่มพนักงาน
                  </Button>
                </div>
              </div>
              <div className="mt-8 flow-root">
                <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                  <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                    <Table
                      columns={columns}
                      dataSource={staff}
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

        {/* Add Staff Modal */}
        <Modal
          title="เพิ่มพนักงานใหม่"
          open={isAddModalOpen}
          onCancel={handleCancel}
          footer={null}
          width={800}
        >
          <StaffForm form={form} onFinish={handleAddSubmit} />
        </Modal>

        {/* Edit Staff Modal */}
        <Modal
          title="แก้ไขข้อมูลพนักงาน"
          open={isEditModalOpen}
          onCancel={handleCancel}
          footer={null}
          width={800}
        >
          <StaffForm 
            form={editForm} 
            onFinish={handleEditSubmit} 
            initialValues={editingStaff}
          />
        </Modal>
      </div>
    </App>
  );
} 