'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { UserPlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Sidebar } from '@/components/Sidebar';
import { Navigation } from '@/components/Navbar';
import { Table, Button, Space, Popconfirm, App, Modal, Form, Input, Select, DatePicker, Checkbox } from 'antd';
import dayjs from 'dayjs';
import { ShieldCheckIcon } from 'lucide-react';
import api from '@/services/axios';
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:7200/api/v1';
import { useAuth } from '@/context/AuthContext';

export default function Roles() {
    const router = useRouter();
    const { message } = App.useApp();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [Role, setRole] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isPermissionModalOpen, setIsPermissionModalOpen] = useState(false);
    const [menu, setMenu] = useState([]);
    const [editingRole, setEditingRole] = useState(null);
    const [form] = Form.useForm();
    const [editForm] = Form.useForm();
    const [permissionForm] = Form.useForm();
    const [modalLoading, setModalLoading] = useState(false);
    const [permissions, setPermissions] = useState({});
    const { logout, user } = useAuth();
    const permissionTypes = [
        { key: 1, label: "ดู" },
        { key: 2, label: "เพิ่ม" },
        { key: 3, label: "แก้ไข" },
        { key: 4, label: "ลบ" },
    ];

    useEffect(() => {
        fetchStaff();
    }, []);

    const fetchStaff = async () => {
        const data = await api.get("/admin/role")
        setRole(data.data.data);

        // try {
        //     const response = await fetch(API_URL +'/api/v1/admin/role', {
        //         method: 'get',
        //         headers: {
        //             'Content-Type': 'application/json'
        //         },
        //     });
        //     if (!response.ok) {
        //         throw new Error('Failed to fetch role data');
        //     }
        //     const resp = await response.json();
        //     if (resp.status) {
        //         setRole(resp.data);
        //     } else {
        //         message.error('เกิดข้อผิดพลาดในการดึงข้อมูลบทบาท');
        //     }
        // } catch (error) {
        //     message.error('เกิดข้อผิดพลาดในการดึงข้อมูลบทบาท');
        // } finally {
        //     setLoading(false);
        // }
    };

    const fetchMenu = async (id) => {
        try {
            const response = await fetch(API_URL + '/api/v1/admin/menu/' + id, {
                method: 'get',
                headers: {
                    'Content-Type': 'application/json'
                },
            });
            if (!response.ok) {
                throw new Error('Failed to fetch Menu data');
            }
            const resp = await response.json();
            if (resp.status) {
                const formValues = {
                    id: id,
                };

                resp.data.forEach(element => {
                    const permissionsArray = element.permissions;

                    if (Array.isArray(permissionsArray)) {
                        const permissionsObj = permissionsArray.reduce((acc, permId) => {
                            acc[permId] = true;
                            return acc;
                        }, {});

                        setPermissions(prev => ({
                            ...prev,
                            [element.menu_id]: permissionsObj,
                        }));
                    }
                });
                setMenu(resp.data);
                permissionForm.setFieldsValue(formValues);
                setIsPermissionModalOpen(true)
            } else {
                message.error('เกิดข้อผิดพลาดในการดึงข้อมูลบทบาท');
            }
        } catch (error) {
            message.error('เกิดข้อผิดพลาดในการดึงข้อมูลบทบาท');
        } finally {
            setLoading(false);
        }
    };

    const handlePermissionChange = (menuId, permKey, checked) => {
        const updated = {
            ...permissions,
            [menuId]: {
                ...(permissions[menuId] || {}),
                [permKey]: checked,
            },
        };
        setPermissions(updated);
        console.log(updated);
    };

    const showAddModal = () => {
        setIsAddModalOpen(true);
    };

    const showEditModal = (record) => {
        setEditingRole(record);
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
        setIsPermissionModalOpen(false);
        form.resetFields();
        editForm.resetFields();
        setEditingRole(null);
    };

    const handleAddSubmit = async (values) => {
        setModalLoading(true);
        try {
            const response = await api.post("/admin/role", {
                name: values.name,
                name_th: values.name_th
            })
            // Simulate API call
            // const response = await fetch(API_URL + '/api/v1/admin/role', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify({
            //         name: values.name,
            //         name_th: values.name_th
            //     })
            // });

            // if (!response.ok) {
            //     throw new Error('Failed to fetch role data');
            // }
            // const resp = await response.json();
            if (response.data.status) { 
                fetchStaff();
                // message.success('เพิ่มบทบาทเรียบร้อยแล้ว');
                setIsAddModalOpen(false);
                form.resetFields();
               
            } else {
                message.error('เกิดข้อผิดพลาดในการดึงข้อมูลบทบาท');
            }
        } catch (error) {
            message.error('เกิดข้อผิดพลาดในการเพิ่มบทบาท');
        } finally {
            setModalLoading(false);
        }
    };

    const handleEditSubmit = async (values) => {
        setModalLoading(true);
        try {
            const response = await api.patch("/admin/role/" + values.id, {   name: values.name, name_th: values.name_th })
            console.log(response);

            // Simulate API call
            // const response = await fetch(API_URL +'/api/v1/admin/role/' + values.id, {
            //     method: 'patch',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify({
            //         name: values.name,
            //         name_th: values.name_th
            //     })
            // });

            // if (!response.ok) {
            //     throw new Error('Failed to fetch role data');
            // }
            // const resp = await response.json();
            if (response.data.status) {fetchStaff();
                // message.success('แก้ไขข้อมูลบทบาทเรียบร้อยแล้ว');
                setIsEditModalOpen(false);
                editForm.resetFields();
                setEditingRole(null);
                
            } else {
                message.error('เกิดข้อผิดพลาดในการดึงข้อมูลบทบาท');
            }
        } catch (error) {
            message.error('เกิดข้อผิดพลาดในการแก้ไขข้อมูลบทบาท');
        } finally {
            setModalLoading(false);
        }
    };

    const handleDelete = async (id) => {
        console.log('assaas');
        
        // try {
            const response = await api.delete("/admin/role/" + id)
            // const response = await fetch(API_URL + '/api/v1/admin/role/' + id, {
            //     method: 'delete',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            // });

            // if (!response.ok) {
            //     throw new Error('Failed to fetch role data');
            // }
            // const resp = await response.json();

            if (response.data.status) {
                // message.success('ลบบทบาทเรียบร้อยแล้ว');
                fetchStaff();
                permissionForm.resetFields();
                setIsPermissionModalOpen(false)
            } else {
                console.error('เกิดข้อผิดพลาดในการลบบทบาท');
            }
        // } catch (error) {
        //     console.error('เกิดข้อผิดพลาดในการลบบทบาท');
        // }
    };

    const handleSubmit = async (values) => {
        try {
            const response = await api.post("/admin/role/" + values.id, { permissions: permissions })

            //    console.log(response);
            // const response = await fetch(API_URL +'/api/v1/admin/role/' + values.id, {
            //     method: 'post',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify({
            //         permissions: permissions
            //     })
            // });

            // if (!response.ok) {
            //     throw new Error('Failed to save permission data');
            // }
            // const resp = await response.json();
            console.log(response.data);

            if (response.data.status) {
                console.log('asdasasd');

                // message.success('บันทึกเรียบร้อย');
                fetchStaff();
                setIsPermissionModalOpen(false);
                logout()
            } else {
                message.error('เกิดข้อผิดพลาดในการจัดการสิทธิ์');
            }
        } catch (error) {
            message.error('เกิดข้อผิดพลาดในการจัดการสิทธิ์');
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        {
            title: 'ตำแหน่ง (EN)',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'ตำแหน่ง (TH)',
            dataIndex: 'name_th',
            key: 'name_th',
        },
        {
            title: 'จัดการ',
            key: 'action',
            render: (_, record) => (
                <Space size="middle">
                    <Button
                        type="text"
                        icon={<ShieldCheckIcon className="h-4 w-4 text-blue-600" />}
                        onClick={() => fetchMenu(record.id)}
                    />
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
                <Form.Item name="id" hidden>
                    <Input hidden />
                </Form.Item>

                <div className="grid grid-cols-2 gap-4">
                    <Form.Item
                        name="name"
                        label="ชื่อบทบาท (EN)"
                        rules={[{ required: true, message: 'กรุณากรอกชื่อบทบาท (EN)' }]}
                    >
                        <Input />
                    </Form.Item>
                    <Form.Item
                        name="name_th"
                        label="ชื่อบทบาท (TH)"
                        rules={[{ required: true, message: 'กรุณากรอกชื่อบทบาท (TH)' }]}
                    >
                        <Input />
                    </Form.Item>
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

    const StaffMenu = ({ form, onFinish, initialValues = null }) => {
        // Convert hireDate to dayjs object if it exists
        const formInitialValues = initialValues ? {
            ...initialValues,
            hireDate: initialValues.hireDate ? dayjs(initialValues.hireDate) : null,
        } : null;

        const columns = [
            {
                title: "ชื่อเมนู",
                dataIndex: "name",
                key: "name",
            },
            ...permissionTypes.map((perm) => ({
                title: perm.label,
                dataIndex: perm.key,
                key: perm.key,
                align: "center",
                render: (_, record) => (
                    <Checkbox
                        checked={permissions[record.menu_id]?.[perm.key] || false}
                        onChange={(e) =>
                            handlePermissionChange(record.menu_id, perm.key, e.target.checked)
                        }
                    />
                ),
            })),
        ];

        return (
            <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                className="mt-4"
                initialValues={formInitialValues}
            >
                <Form.Item name="id" hidden>
                    <Input hidden />
                </Form.Item>

                <div className="mt-4">
                    <Table
                        columns={columns}
                        dataSource={menu}
                        rowKey="id"
                        pagination={false}
                        className="mt-4"
                    />
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    <Button onClick={() => setIsPermissionModalOpen(false)}>
                        ยกเลิก
                    </Button>
                    <Button
                        type="primary"
                        htmlType="submit"
                        loading={loading}
                        className="bg-[#ff6f08] hover:bg-[#e66607]"
                    >
                        บันทึก
                    </Button>
                </div>
            </Form>
        );

        // return (
        //     <Form
        //         form={form}
        //         layout="vertical"
        //         onFinish={onFinish}
        //         className="mt-4"
        //         initialValues={formInitialValues}
        //     >
        //         <Form.Item name="id" hidden>
        //             <Input hidden />
        //         </Form.Item>

        //         <div className="grid grid-cols-2 gap-4">
        //             <Form.Item
        //                 name="name"
        //                 label="ชื่อบทบาท (EN)"
        //                 rules={[{ required: true, message: 'กรุณากรอกชื่อบทบาท (EN)' }]}
        //             >
        //                 <Input />
        //             </Form.Item>
        //             <Form.Item
        //                 name="name_th"
        //                 label="ชื่อบทบาท (TH)"
        //                 rules={[{ required: true, message: 'กรุณากรอกชื่อบทบาท (TH)' }]}
        //             >
        //                 <Input />
        //             </Form.Item>
        //         </div>

        //         <div className="mt-6 flex justify-end gap-3">
        //             <Button onClick={handleCancel}>
        //                 ยกเลิก
        //             </Button>
        //             <Button
        //                 type="primary"
        //                 htmlType="submit"
        //                 loading={modalLoading}
        //                 className="bg-[#ff6f08] hover:bg-[#e66607]"
        //             >
        //                 บันทึก
        //             </Button>
        //         </div>
        //     </Form>
        // );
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
                                        เพิ่มบทบาท
                                    </Button>
                                </div>
                            </div>
                            <div className="mt-8 flow-root">
                                <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                                    <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                                        <Table
                                            columns={columns}
                                            dataSource={Role}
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

                <Modal
                    title="เพิ่มสิทธิ์"
                    open={isPermissionModalOpen}
                    onCancel={handleCancel}
                    footer={null}
                    width={800}
                >
                    <StaffMenu form={permissionForm} onFinish={handleAddSubmit} />
                </Modal>

                {/* Add Staff Modal */}
                <Modal
                    title="เพิ่มบทบาท"
                    open={isAddModalOpen}
                    onCancel={handleCancel}
                    footer={null}
                    width={800}
                >
                    <StaffForm form={form} onFinish={handleAddSubmit} />
                </Modal>

                {/* Edit Staff Modal */}
                <Modal
                    title="แก้ไขบทบาท"
                    open={isEditModalOpen}
                    onCancel={handleCancel}
                    footer={null}
                    width={800}
                >
                    <StaffForm
                        form={editForm}
                        onFinish={handleEditSubmit}
                        initialValues={editingRole}
                    />
                </Modal>
            </div>
        </App>
    );
} 