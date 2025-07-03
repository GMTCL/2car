'use client';

import { useEffect, useState } from 'react';
import { Card, Form, Input, Button, message, Upload, Space, Typography } from 'antd';
import { UploadOutlined, ArrowLeftOutlined, UserOutlined } from '@ant-design/icons';
import { serviceGetProfile, serviceUpdateProfile } from '@/services/profile';
import { useRouter } from 'next/navigation';

const { Title } = Typography;

const ProfilePage = () => {
    const router = useRouter();
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [profile, setProfile] = useState(null);
    const [fileList, setFileList] = useState([]);
    const [isInitialized, setIsInitialized] = useState(false);

    useEffect(() => {
        if (!isInitialized) {
            fetchProfile();
            setIsInitialized(true);
        }
    }, [isInitialized]);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const response = await serviceGetProfile();
            if (response.data.status) {
                const profileData = response.data.data;
                setProfile(profileData);
                form.setFieldsValue({
                    first_name: profileData.first_name,
                    last_name: profileData.last_name,
                });
                
                if (profileData.profile_image) {
                    setFileList([{
                        uid: '-1',
                        name: 'profile_image',
                        status: 'done',
                        url: profileData.profile_image,
                    }]);
                }
            }
        } catch (error) {
            message.error('ไม่สามารถดึงข้อมูลโปรไฟล์ได้');
        } finally {
            setLoading(false);
        }
    };

    const onFinish = async (values) => {
        try {
            setLoading(true);
            if (fileList.length > 0 && fileList[0].originFileObj) {
                values.profile_image = fileList[0].originFileObj;
            }
            
            const response = await serviceUpdateProfile(values);
            if (response.data.status) {
                message.success('อัพเดทโปรไฟล์สำเร็จ');
                setProfile(prev => ({
                    ...prev,
                    ...values,
                    profile_image: response.data.data.profile_image
                }));
            }
        } catch (error) {
            message.error('ไม่สามารถอัพเดทโปรไฟล์ได้');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = ({ fileList: newFileList }) => {
        setFileList(newFileList);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto">
                <Space direction="vertical" size="large" className="w-full">
                    <div className="flex items-center justify-between">
                        <Button 
                            icon={<ArrowLeftOutlined />} 
                            onClick={() => router.back()}
                            className="hover:bg-gray-100"
                        >
                            กลับ
                        </Button>
                        <Title level={2} className="m-0">
                            <UserOutlined className="mr-2" />
                            โปรไฟล์
                        </Title>
                        <div style={{ width: 100 }}></div>
                    </div>

                    <Card 
                        className="shadow-md hover:shadow-lg transition-shadow duration-300"
                        loading={loading}
                    >
                        <Form
                            form={form}
                            layout="vertical"
                            onFinish={onFinish}
                            initialValues={profile}
                            className="max-w-2xl mx-auto"
                        >
                            <Form.Item
                                label="อีเมล"
                                name="email"
                            >
                                <Input 
                                    disabled 
                                    value={profile?.email}
                                    className="bg-gray-50"
                                />
                            </Form.Item>

                            <Form.Item
                                label="ชื่อ"
                                name="first_name"
                                rules={[{ required: true, message: 'กรุณากรอกชื่อ' }]}
                            >
                                <Input 
                                    placeholder="กรอกชื่อ"
                                    className="hover:border-blue-400 focus:border-blue-400"
                                />
                            </Form.Item>

                            <Form.Item
                                label="นามสกุล"
                                name="last_name"
                                rules={[{ required: true, message: 'กรุณากรอกนามสกุล' }]}
                            >
                                <Input 
                                    placeholder="กรอกนามสกุล"
                                    className="hover:border-blue-400 focus:border-blue-400"
                                />
                            </Form.Item>

                            <Form.Item
                                label="รูปโปรไฟล์"
                                name="profile_image"
                            >
                                <Upload
                                    listType="picture"
                                    maxCount={1}
                                    fileList={fileList}
                                    onChange={handleChange}
                                    beforeUpload={() => false}
                                    className="upload-list-inline"
                                    accept="image/*"
                                >
                                    <Button 
                                        icon={<UploadOutlined />}
                                        className="hover:bg-blue-50"
                                    >
                                        อัพโหลดรูป
                                    </Button>
                                </Upload>
                            </Form.Item>

                            <Form.Item className="text-center">
                                <Button 
                                    type="primary" 
                                    htmlType="submit" 
                                    loading={loading}
                                    className="min-w-[120px] bg-blue-500 hover:bg-blue-600"
                                >
                                    บันทึก
                                </Button>
                            </Form.Item>
                        </Form>
                    </Card>
                </Space>
            </div>
        </div>
    );
};

export default ProfilePage; 