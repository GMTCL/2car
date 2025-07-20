'use client'

import { useState, useEffect } from 'react';
import { Upload, Button, message, Card, Typography, Alert, Table, Space, Modal } from 'antd';
import { InboxOutlined, FilePdfOutlined, UploadOutlined, CheckCircleOutlined, DownloadOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import { getAllContracts, uploadContract, deleteContract, updateContract } from '@/services/contract'

const { Title } = Typography;
const { Dragger } = Upload;

export default function ContractUploadPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [fileList, setFileList] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [uploadSuccess, setUploadSuccess] = useState(false);
    const [contracts, setContracts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [deleteModal, setDeleteModal] = useState({ open: false, id: null });
    const [editModal, setEditModal] = useState({ open: false, id: null, fileList: [] });
    const [editUploading, setEditUploading] = useState(false);

    // โหลด contract ทั้งหมด
    const fetchContracts = async () => {
        setLoading(true);
        try {
            const res = await getAllContracts();
            setContracts(res.data.data || []);
        } catch (err) {
            setContracts([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContracts();
    }, []);

    // คุณสมบัติสำหรับ Upload component
    const uploadProps = {
        name: 'contract',
        multiple: false,
        maxCount: 1,
        accept: '.pdf',
        fileList,
        beforeUpload: (file) => {
            const isPDF = file.type === 'application/pdf';
            if (!isPDF) {
                message.error('อัพโหลดได้เฉพาะไฟล์ PDF เท่านั้น');
                return Upload.LIST_IGNORE;
            }
            const isLt10M = file.size / 1024 / 1024 < 10;
            if (!isLt10M) {
                message.error('ไฟล์ต้องมีขนาดไม่เกิน 10MB');
                return Upload.LIST_IGNORE;
            }
            setFileList([file]);
            return false;
        },
        onRemove: () => {
            setFileList([]);
            return true;
        }
    };

    // ฟังก์ชันอัพโหลดไฟล์ใหม่
    const handleUpload = async () => {
        if (fileList.length === 0) {
            message.error('กรุณาเลือกไฟล์ก่อนอัพโหลด');
            return;
        }
        setUploading(true);
        const formData = new FormData();
        formData.append('contract', fileList[0]);
        try {
            await uploadContract(formData);
            message.success('อัพโหลดสัญญาสำเร็จ');
            setUploadSuccess(true);
            setFileList([]);
            fetchContracts();
        } catch (error) {
            message.error('เกิดข้อผิดพลาดในการอัพโหลดไฟล์');
        } finally {
            setUploading(false);
        }
    };

    // ฟังก์ชันลบ contract
    const handleDelete = async () => {
        if (!deleteModal.id) return;
        try {
            await deleteContract(deleteModal.id);
            message.success('ลบไฟล์สัญญาสำเร็จ');
            setDeleteModal({ open: false, id: null });
            fetchContracts();
        } catch (error) {
            message.error('เกิดข้อผิดพลาดในการลบไฟล์');
        }
    };

    // ฟังก์ชันอัปเดต contract
    const handleEditUpload = async () => {
        if (!editModal.id || editModal.fileList.length === 0) {
            message.error('กรุณาเลือกไฟล์ PDF ใหม่');
            return;
        }
        setEditUploading(true);
        const formData = new FormData();
        formData.append('contract', editModal.fileList[0]);
        try {
            await updateContract(editModal.id, formData);
            message.success('อัปเดตไฟล์สัญญาสำเร็จ');
            setEditModal({ open: false, id: null, fileList: [] });
            fetchContracts();
        } catch (error) {
            message.error('เกิดข้อผิดพลาดในการอัปเดตไฟล์');
        } finally {
            setEditUploading(false);
        }
    };

    // columns สำหรับ Table
    const columns = [
        {
            title: 'ID',
            dataIndex: 'contract_id',
            key: 'contract_id',
            width: 80,
            render: (text) => <span className="text-gray-700 font-medium">{text}</span>
        },
        {
            title: 'ชื่อไฟล์',
            dataIndex: 'file_name',
            key: 'file_name',
            render: (text) => <span className="text-blue-700 font-medium">{text}</span>
        },
        {
            title: 'วันที่อัพโหลด',
            dataIndex: 'uploaded_at',
            key: 'uploaded_at',
            render: (text) => <span className="text-gray-500">{new Date(text).toLocaleString()}</span>
        },
        {
            title: 'ดาวน์โหลด',
            key: 'download',
            render: (_, record) => (
                <Button
                    type="link"
                    icon={<DownloadOutlined />}
                    href={`/api/public/contracts/${record.file_name}`}
                    target="_blank"
                    className="text-indigo-600 hover:text-indigo-800"
                >
                    ดาวน์โหลด
                </Button>
            )
        },
        {
            title: 'แก้ไข',
            key: 'edit',
            render: (_, record) => (
                <Button
                    type="link"
                    icon={<EditOutlined />}
                    className="text-indigo-600 hover:text-indigo-800"
                    onClick={() => setEditModal({ open: true, id: record.contract_id, fileList: [] })}
                >
                    แก้ไข
                </Button>
            )
        },
        {
            title: 'ลบ',
            key: 'delete',
            render: (_, record) => (
                <Button
                    type="link"
                    danger
                    icon={<DeleteOutlined />}
                    className="text-red-600 hover:text-red-800"
                    onClick={() => setDeleteModal({ open: true, id: record.contract_id })}
                >
                    ลบ
                </Button>
            )
        }
    ];

    return (
        <div>
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="lg:pl-72">
                <Navigation setSidebarOpen={setSidebarOpen} />
                <main className="py-10">
                    <div className="px-4 sm:px-6 lg:px-8">
                        <div className="sm:flex sm:items-center mb-6">
                                <div className="sm:flex-auto">
                                <h1 className="text-base font-semibold text-gray-900">ไฟล์สัญญา</h1>
                                    <p className="mt-2 text-sm text-gray-500">
                                    อัพโหลดไฟล์สัญญาในรูปแบบ PDF เพื่อใช้เป็นสัญญาหลักของระบบ สัญญานี้จะถูกใช้สำหรับทุกการทำธุรกรรมที่เกี่ยวข้อง
                                    </p>
                                </div>
                            </div>
                            <div className="mt-8 flow-root">
                                <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                                    <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                                    <div className="overflow-hidden shadow ring-1 ring-black/5 sm:rounded-lg bg-white p-6">
                                            {uploadSuccess ? (
                                            <Card className="mb-6 bg-green-50 border-green-200" bordered={false} style={{ borderRadius: 12 }}>
                                                    <Space direction="vertical" size="large" style={{ width: '100%' }}>
                                                        <Alert
                                                        message={<span className="font-semibold text-green-700">อัพโหลดสัญญาสำเร็จ</span>}
                                                        description={<span className="text-green-700">สัญญาได้รับการอัพโหลดเข้าสู่ระบบเรียบร้อยแล้ว</span>}
                                                            type="success"
                                                            showIcon
                                                            icon={<CheckCircleOutlined />}
                                                        className="bg-green-50 border-none"
                                                        />
                                                        <div className="text-center">
                                                            <Button 
                                                                type="primary" 
                                                                onClick={() => setUploadSuccess(false)}
                                                            className="mt-4 bg-indigo-600 hover:bg-indigo-500"
                                                            >
                                                                อัพโหลดสัญญาใหม่
                                                            </Button>
                                                        </div>
                                                    </Space>
                                                </Card>
                                            ) : (
                                                <div className="space-y-6">
                                                    <Alert
                                                    message={<span className="font-semibold text-indigo-700">ข้อมูลสำคัญ</span>}
                                                        description={
                                                        <ul className="list-disc pl-5 mt-2 text-gray-600">
                                                                <li>อัพโหลดได้เฉพาะไฟล์ PDF เท่านั้น</li>
                                                                <li>ขนาดไฟล์ต้องไม่เกิน 10MB</li>
                                                                <li>สัญญานี้จะถูกใช้เป็นสัญญาหลักสำหรับระบบทั้งหมด</li>
                                                            </ul>
                                                        }
                                                        type="info"
                                                        showIcon
                                                    className="mb-6 bg-indigo-50 border-indigo-100"
                                                    />

                                                <Dragger {...uploadProps} className="mb-6 px-6 py-8 bg-gray-50 rounded-lg border-2 border-dashed border-indigo-200 hover:border-indigo-400 transition-all">
                                                        <p className="ant-upload-drag-icon">
                                                        <FilePdfOutlined style={{ fontSize: 48, color: '#6366f1' }} />
                                                        </p>
                                                    <p className="ant-upload-text text-indigo-700 font-semibold">คลิกหรือลากไฟล์มาที่นี่เพื่ออัพโหลด</p>
                                                    <p className="ant-upload-hint text-gray-500">
                                                            รองรับเฉพาะไฟล์ PDF ขนาดไม่เกิน 10MB เท่านั้น
                                                        </p>
                                                        {fileList.length > 0 && (
                                                            <div className="mt-3 text-center">
                                                                <span className="text-green-600 font-medium">
                                                                    ไฟล์ที่เลือก: {fileList[0].name}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </Dragger>

                                                    <div className="text-center">
                                                        <Button
                                                            type="primary"
                                                            onClick={handleUpload}
                                                            disabled={fileList.length === 0}
                                                            loading={uploading}
                                                            icon={<UploadOutlined />}
                                                            size="large"
                                                            className="bg-indigo-600 hover:bg-indigo-500"
                                                        >
                                                            {uploading ? 'กำลังอัพโหลด...' : 'อัพโหลดสัญญา'}
                                                        </Button>
                                                    </div>
                                                </div>
                                            )}
                                        <div className="mt-10">
                                            <Title level={5} className="text-gray-800 mb-4">รายการไฟล์สัญญาทั้งหมด</Title>
                                            <div className="overflow-x-auto">
                                                <table className="min-w-full divide-y divide-gray-200">
                                                    <thead className="bg-gray-50">
                                                        <tr>
                                                            {columns.map((col) => (
                                                                <th key={col.key || col.dataIndex} className="px-4 py-3 text-left text-xs font-semibold text-gray-700">
                                                                    {col.title}
                                                                </th>
                                                            ))}
                                                        </tr>
                                                    </thead>
                                                    <tbody className="bg-white divide-y divide-gray-100">
                                                        {contracts.length > 0 ? contracts.map((row) => (
                                                            <tr key={row.contract_id} className="hover:bg-indigo-50 transition-all">
                                                                {columns.map((col) => (
                                                                    <td key={col.key || col.dataIndex} className="px-4 py-3 text-sm">
                                                                        {col.render ? col.render(row[col.dataIndex], row) : row[col.dataIndex]}
                                                                    </td>
                                                                ))}
                                                            </tr>
                                                        )) : (
                                                            <tr>
                                                                <td colSpan={columns.length} className="py-12 text-center text-gray-400">
                                                                    <div className="flex flex-col items-center justify-center">
                                                                        <InboxOutlined style={{ fontSize: 48, color: '#c7d2fe' }} />
                                                                        <div className="mt-2 text-base font-medium text-gray-500">ยังไม่มีไฟล์สัญญาในระบบ</div>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        {/* Modal ยืนยันลบ */}
                                        <Modal
                                            open={deleteModal.open}
                                            onCancel={() => setDeleteModal({ open: false, id: null })}
                                            onOk={handleDelete}
                                            okText="ยืนยันลบ"
                                            cancelText="ยกเลิก"
                                            okButtonProps={{ danger: true }}
                                            className="rounded-lg"
                                        >
                                            <div className="text-center">
                                                <DeleteOutlined className="text-red-500 text-4xl mb-2" />
                                                <div className="text-lg font-semibold mb-2">คุณต้องการลบไฟล์สัญญานี้ใช่หรือไม่?</div>
                                            </div>
                                        </Modal>
                                        {/* Modal อัปเดตไฟล์ */}
                                        <Modal
                                            open={editModal.open}
                                            onCancel={() => setEditModal({ open: false, id: null, fileList: [] })}
                                            onOk={handleEditUpload}
                                            okText={editUploading ? 'กำลังอัปเดต...' : 'อัปเดตไฟล์'}
                                            confirmLoading={editUploading}
                                            cancelText="ยกเลิก"
                                            className="rounded-lg"
                                        >
                                            <Dragger
                                                name="contract"
                                                multiple={false}
                                                maxCount={1}
                                                accept=".pdf"
                                                fileList={editModal.fileList}
                                                beforeUpload={(file) => {
                                                    const isPDF = file.type === 'application/pdf';
                                                    if (!isPDF) {
                                                        message.error('อัพโหลดได้เฉพาะไฟล์ PDF เท่านั้น');
                                                        return Upload.LIST_IGNORE;
                                                    }
                                                    const isLt10M = file.size / 1024 / 1024 < 10;
                                                    if (!isLt10M) {
                                                        message.error('ไฟล์ต้องมีขนาดไม่เกิน 10MB');
                                                        return Upload.LIST_IGNORE;
                                                    }
                                                    setEditModal((prev) => ({ ...prev, fileList: [file] }));
                                                    return false;
                                                }}
                                                onRemove={() => {
                                                    setEditModal((prev) => ({ ...prev, fileList: [] }));
                                                    return true;
                                                }}
                                                className="bg-gray-50 rounded-lg border-2 border-dashed border-indigo-200 hover:border-indigo-400 transition-all"
                                            >
                                                <p className="ant-upload-drag-icon">
                                                    <FilePdfOutlined style={{ fontSize: 48, color: '#6366f1' }} />
                                                </p>
                                                <p className="ant-upload-text text-indigo-700 font-semibold">คลิกหรือลากไฟล์ PDF ใหม่มาที่นี่เพื่ออัปเดต</p>
                                                <p className="ant-upload-hint text-gray-500">รองรับเฉพาะไฟล์ PDF ขนาดไม่เกิน 10MB เท่านั้น</p>
                                                {editModal.fileList.length > 0 && (
                                                    <div className="mt-3 text-center">
                                                        <span className="text-green-600 font-medium">
                                                            ไฟล์ที่เลือก: {editModal.fileList[0].name}
                                                        </span>
                                                    </div>
                                                )}
                                            </Dragger>
                                        </Modal>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
