"use client";
import { useState, useEffect } from "react";
import { Sidebar } from '@/components/Sidebar';
import { Navigation } from '@/components/Navbar';
import { Modal, Form, Input, InputNumber, message } from 'antd';
import {
  serviceGetAllPackages,
  serviceCreatePackage,
  serviceUpdatePackage,
  serviceDeletePackage
} from '../../services/package'; // ปรับ path ให้ตรงกับโปรเจกต์ของคุณ

export default function PackagePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [packages, setPackages] = useState([]);
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [isEditing, setIsEditing] = useState(false);
  const [editingPackage, setEditingPackage] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resp = await serviceGetAllPackages();
        setPackages(resp.data.data);
      } catch (error) {
        console.error('Error:', error);
        message.error('โหลดข้อมูลแพ็คเกจล้มเหลว');
      }
    };
    fetchData();
  }, []);

  const handleAddPackage = () => {
    setIsEditing(false);
    setEditingPackage(null);
    form.resetFields();
    setOpen(true);
  };

  const handleEditPackage = (pkg) => {
    setIsEditing(true);
    setEditingPackage(pkg);
    form.setFieldsValue({
      id: pkg.id,
      name: pkg.name,
      price: pkg.price,
      details: pkg.details,
    });
    setOpen(true);
  };

  const handleDeletePackage = (pkg) => {
    Modal.confirm({
      title: 'ยืนยันการลบ',
      content: `คุณต้องการลบแพ็คเกจ "${pkg.name}" ใช่หรือไม่?`,
      okText: 'ยืนยัน',
      cancelText: 'ยกเลิก',
      onOk: async () => {
        try {
          const res = await serviceDeletePackage(pkg.id);
          console.log('Delete response:', res.data); // ดูตรงนี้ว่าคืนอะไรกลับมา
          if (res.data.status === 'success') {
            setPackages(packages.filter(p => p.id !== pkg.id));
            message.success('ลบแพ็คเกจสำเร็จ');
          } else {
            message.error('ลบแพ็คเกจไม่สำเร็จ');
          }
        } catch (error) {
          console.error('Delete error:', error.response?.data || error.message);
          message.error('เกิดข้อผิดพลาดระหว่างลบแพ็คเกจ');
        }
      },
    });
  };

  const handleSubmit = async (values) => {
    try {
      if (isEditing) {
        await serviceUpdatePackage(values.id, {
          name: values.name,
          price: values.price,
          details: values.details,
        });
        message.success('แก้ไขแพ็คเกจสำเร็จ');
      } else {
        await serviceCreatePackage({
          name: values.name,
          price: values.price,
          details: values.details,
        });
        message.success('เพิ่มแพ็คเกจสำเร็จ');
      }
      window.location.reload(); // หรือใช้ refetchData แทนถ้าไม่ต้อง reload
    } catch (error) {
      message.error('เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง');
    }
  };

  return (
    <div>
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="lg:pl-72">
        <Navigation setSidebarOpen={setSidebarOpen} />
        <main className="py-10">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="sm:flex sm:items-center">
              <div className="sm:flex-auto">
                <h1 className="text-base font-semibold text-gray-900">จัดการแพ็คเกจ</h1>
                <p className="mt-2 text-sm text-gray-500">
                  จัดการแพ็คเกจการเช่ารถระยะยาวสำหรับลูกค้าแต่ละประเภท
                </p>
              </div>
              <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                <button
                  onClick={handleAddPackage}
                  className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                >
                  + เพิ่มแพ็คเกจ
                </button>
              </div>
            </div>

            <div className="mt-8 flow-root">
              <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 sm:rounded-lg">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">ชื่อแพ็คเกจ</th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">ราคา</th>
                          <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">รายละเอียด</th>
                          <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                            <span className="sr-only">การจัดการ</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {packages.map((pkg) => (
                          <tr key={pkg.id}>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm text-gray-900 sm:pl-6">{pkg.name}</td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">{pkg.price}</td>
                            <td className="px-3 py-4 text-sm text-gray-500">{pkg.details}</td>
                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                              <button
                                onClick={() => handleEditPackage(pkg)}
                                className="text-indigo-600 hover:text-indigo-900 mr-4"
                              >
                                แก้ไข
                              </button>
                              <button
                                onClick={() => handleDeletePackage(pkg)}
                                className="text-red-600 hover:text-red-900"
                              >
                                ลบ
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <Modal
        title={isEditing ? "แก้ไขแพ็คเกจ" : "เพิ่มแพ็คเกจ"}
        open={open}
        onCancel={() => {
          setOpen(false);
          form.resetFields();
        }}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            name: '',
            price: 0,
            details: '',
          }}
        >
          <Form.Item name="id" label="ID">
            <Input disabled />
          </Form.Item>

          <Form.Item
            name="name"
            label="ชื่อแพ็คเกจ"
            rules={[{ required: true, message: 'กรุณากรอกชื่อแพ็คเกจ' }]}
          >
            <Input placeholder="กรอกชื่อแพ็คเกจ" />
          </Form.Item>

          <Form.Item
            name="price"
            label="ราคา (บาท/เดือน)"
            rules={[{ required: true, message: 'กรุณากรอกราคา' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={value => value.replace(/(,*)/g, '')}
              min={0}
              placeholder="กรอกราคา"
            />
          </Form.Item>

          <Form.Item
            name="details"
            label="รายละเอียด"
            rules={[{ required: true, message: 'กรุณากรอกรายละเอียด' }]}
          >
            <Input.TextArea rows={4} placeholder="กรอกรายละเอียดแพ็คเกจ" />
          </Form.Item>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                form.resetFields();
              }}
              className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-gray-300 hover:bg-gray-50"
            >
              ยกเลิก
            </button>
            <button
              type="submit"
              className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              {isEditing ? 'บันทึก' : 'เพิ่ม'}
            </button>
          </div>
        </Form>
      </Modal>
    </div>
  );
}
