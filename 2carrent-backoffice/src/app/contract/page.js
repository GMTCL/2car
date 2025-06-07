'use client'

import { useState } from 'react';
import { Upload, Button, message, Card, Typography, Alert, Spin, Space } from 'antd';
import { InboxOutlined, FilePdfOutlined, UploadOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'

const { Title, Text, Paragraph } = Typography;
const { Dragger } = Upload;

export default function ContractUploadPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [open, setOpen] = useState(false)
    const [fileList, setFileList] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [uploadSuccess, setUploadSuccess] = useState(false);

    // คุณสมบัติสำหรับ Upload component
    const uploadProps = {
        name: 'contract',
        multiple: false,
        maxCount: 1,
        accept: '.pdf',
        fileList,
        beforeUpload: (file) => {
            // ตรวจสอบว่าเป็นไฟล์ PDF หรือไม่
            const isPDF = file.type === 'application/pdf';
            if (!isPDF) {
                message.error('อัพโหลดได้เฉพาะไฟล์ PDF เท่านั้น');
                return Upload.LIST_IGNORE;
            }

            // ตรวจสอบขนาดไฟล์ (ไม่เกิน 10MB)
            const isLt10M = file.size / 1024 / 1024 < 10;
            if (!isLt10M) {
                message.error('ไฟล์ต้องมีขนาดไม่เกิน 10MB');
                return Upload.LIST_IGNORE;
            }

            // เพิ่มไฟล์ใน state
            setFileList([file]);
            return false; // ป้องกันการอัพโหลดอัตโนมัติ
        },
        onRemove: () => {
            setFileList([]);
            return true;
        }
    };

    // ฟังก์ชันอัพโหลดไฟล์
    const handleUpload = async () => {
        if (fileList.length === 0) {
            message.error('กรุณาเลือกไฟล์ก่อนอัพโหลด');
            return;
        }

        setUploading(true);

        // สร้าง FormData สำหรับส่งไฟล์
        const formData = new FormData();
        formData.append('contract', fileList[0]);

        try {
            // จำลองการอัพโหลดไฟล์ (ในโปรเจคจริง ควรใช้ fetch หรือ axios เพื่อส่งไฟล์ไปยัง API)
            await new Promise(resolve => setTimeout(resolve, 2000));

            // แสดงข้อความสำเร็จ
            message.success('อัพโหลดสัญญาสำเร็จ');
            setUploadSuccess(true);

            // รีเซ็ต fileList หลังจากอัพโหลดสำเร็จ
            setFileList([]);
        } catch (error) {
            console.error('Error uploading file:', error);
            message.error('เกิดข้อผิดพลาดในการอัพโหลดไฟล์');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div>
            <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
            <div className="lg:pl-72">
                <Navigation setSidebarOpen={setSidebarOpen} />
                <main className="py-10">
                    <div className="px-4 sm:px-6 lg:px-8">
                        <div className="px-4 sm:px-6 lg:px-8">
                            <div className="sm:flex sm:items-center">
                                <div className="sm:flex-auto">
                                    <h1 className="text-base font-semibold text-gray-900">อัพโหลดสัญญา</h1>
                                    <p className="mt-2 text-sm text-gray-500">
                                        อัพโหลดไฟล์สัญญาในรูปแบบ PDF เพื่อใช้เป็นสัญญาหลักของระบบ 
                                        สัญญานี้จะถูกใช้สำหรับทุกการทำธุรกรรมที่เกี่ยวข้อง
                                    </p>
                                </div>
                            </div>
                            <div className="mt-8 flow-root">
                                <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                                    <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                                        <div className="overflow-hidden shadow ring-1 ring-black/5 sm:rounded-lg p-6">
                                            {uploadSuccess ? (
                                                <Card className="mb-6">
                                                    <Space direction="vertical" size="large" style={{ width: '100%' }}>
                                                        <Alert
                                                            message="อัพโหลดสัญญาสำเร็จ"
                                                            description="สัญญาได้รับการอัพโหลดเข้าสู่ระบบเรียบร้อยแล้ว"
                                                            type="success"
                                                            showIcon
                                                            icon={<CheckCircleOutlined />}
                                                        />
                                                        <div className="text-center">
                                                            <Button 
                                                                type="primary" 
                                                                onClick={() => setUploadSuccess(false)}
                                                                className="mt-4"
                                                            >
                                                                อัพโหลดสัญญาใหม่
                                                            </Button>
                                                        </div>
                                                    </Space>
                                                </Card>
                                            ) : (
                                                <div className="space-y-6">
                                                    <Alert
                                                        message="ข้อมูลสำคัญ"
                                                        description={
                                                            <ul className="list-disc pl-5 mt-2">
                                                                <li>อัพโหลดได้เฉพาะไฟล์ PDF เท่านั้น</li>
                                                                <li>ขนาดไฟล์ต้องไม่เกิน 10MB</li>
                                                                <li>สัญญานี้จะถูกใช้เป็นสัญญาหลักสำหรับระบบทั้งหมด</li>
                                                            </ul>
                                                        }
                                                        type="info"
                                                        showIcon
                                                        className="mb-6"
                                                    />

                                                    <Dragger {...uploadProps} className="mb-6 px-6 py-8">
                                                        <p className="ant-upload-drag-icon">
                                                            <FilePdfOutlined style={{ fontSize: 48, color: '#ff4d4f' }} />
                                                        </p>
                                                        <p className="ant-upload-text">คลิกหรือลากไฟล์มาที่นี่เพื่ออัพโหลด</p>
                                                        <p className="ant-upload-hint">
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
                                        </div>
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
