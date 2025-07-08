'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import { PhotoIcon } from '@heroicons/react/24/solid'
import { Modal, Form, Input, Select, Upload, message } from 'antd';
import { PlusOutlined, LoadingOutlined } from '@ant-design/icons';
import { serviceCreateCategory, serviceGetCategoryAll, serviceUpdateCategory, serviceGetCategoryById, serviceDeleteCategory } from '../../services/categories'

export default function Page() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [open, setOpen] = useState(false)
    const [formData, setFormData] = useState({
        category_id: '',
        category_name: '',
        is_active: 1,
        image: null
    })
    const [imageUrl, setImageUrl] = useState('')
    const [isEditing, setIsEditing] = useState(false)
    const [loading, setLoading] = useState(false)
    const [fileList, setFileList] = useState([])
    const [categoryData, setCategoryData] = useState([])
    const [categoryId, setCategoryId] = useState('')

    useEffect(() => {
        onGetCategory()
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            // Validate image upload
            if (!isEditing && (!fileList[0] || !(fileList[0] instanceof File))) {
                message.error('กรุณาอัพโหลดรูปภาพ');
                return;
            }

            let body = {
                category_name: formData.category_name,
                is_active: parseInt(formData.is_active)
            }

            // Only add image if it exists and is a File
            if (fileList[0] && fileList[0] instanceof File) {
                body.image = fileList[0];
            }

            let response;
            if (isEditing) {
                response = await serviceUpdateCategory(body, formData.category_id);
            } else {
                response = await serviceCreateCategory(body);
            }

            if (response?.data?.status) {
                message.success(`${isEditing ? 'แก้ไข' : 'เพิ่ม'}ข้อมูลสำเร็จ`);
                resetForm();
                setOpen(false);
                onGetCategory();
            } else {
                message.error(response?.data?.msg || "เกิดข้อผิดพลาดในการบันทึกข้อมูล");
            }
        } catch (error) {
            console.error('Submit Error Details:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status,
                statusText: error.response?.statusText
            });

            if (error.response?.status === 500) {
                message.error('เกิดข้อผิดพลาดในเซิร์ฟเวอร์ กรุณาลองใหม่อีกครั้ง');
            } else if (error.response?.status === 400) {
                message.error(error.response?.data?.msg || 'ข้อมูลไม่ถูกต้อง');
            } else if (error.response?.status === 401) {
                message.error('ไม่มีสิทธิ์ในการบันทึกข้อมูล');
            } else {
                message.error(error?.response?.data?.msg || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล');
            }
        }
    }

    const beforeUpload = (file) => {
        const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
        if (!isJpgOrPng) {
            message.error('คุณสามารถอัพโหลดไฟล์ JPG/PNG เท่านั้น!');
            return false;
        }
        const isLt2M = file.size / 1024 / 1024 < 2;
        if (!isLt2M) {
            message.error('รูปภาพต้องมีขนาดไม่เกิน 2MB!');
            return false;
        }
        return false;
    };

    const handleChange = async (info) => {
        if (info.file) {
            try {
                setLoading(true);
                const url = URL.createObjectURL(info.file);
                setImageUrl(url);
                setFileList([info.file]);
            } catch (error) {
                message.error('เกิดข้อผิดพลาดในการประมวลผลรูปภาพ');
            } finally {
                setLoading(false);
            }
        }
    };

    const uploadButton = (
        <div>
            {loading ? <LoadingOutlined /> : <PlusOutlined />}
            <div style={{ marginTop: 8 }}>อัพโหลดรูปภาพ</div>
        </div>
    )

    const onGetCategory = async () => {
        try {
            console.log('Fetching categories...');
            const response = await serviceGetCategoryAll()
            console.log('Categories response:', response);
            const { data, status } = response.data
            console.log('Categories data:', data);
            console.log('Categories status:', status);
            if (status) {
                setCategoryData(data)
            } else {
                console.error('Categories API returned false status');
            }
        } catch (error) {
            console.error('Error fetching categories:', error);
            console.error('Error details:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status,
                statusText: error.response?.statusText
            });
        }
    }

    const onGetCategoryById = async (category_id) => {
        try {
            const response = await serviceGetCategoryById(category_id);
            const { data, status } = response.data;
            if (status) {
                setIsEditing(true);
                setFormData({
                    category_id: data.category_id,
                    category_name: data.category_name,
                    is_active: data.is_active,
                    image: data.image
                })
                if (data.image_path) {
                    setImageUrl(data.image_path);
                }
                setOpen(true);
            }
        } catch (error) {
            console.error('Get Category Error Details:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status,
                statusText: error.response?.statusText
            });

            if (error.response?.status === 500) {
                message.error('เกิดข้อผิดพลาดในเซิร์ฟเวอร์ กรุณาลองใหม่อีกครั้ง');
            } else if (error.response?.status === 404) {
                message.error('ไม่พบข้อมูลที่ต้องการแก้ไข');
            } else {
                message.error(error.response?.data?.msg || 'เกิดข้อผิดพลาดในการดึงข้อมูล');
            }
        }
    };

    const onDeleteCategory = async (category_id) => {
        try {
            const confirmed = window.confirm('คุณต้องการลบประเภทรถนี้ใช่หรือไม่?');
            if (!confirmed) return;

            const response = await serviceDeleteCategory(category_id)
            const { status } = response.data
            if (status) {
                message.success('ลบข้อมูลสำเร็จ');
                onGetCategory();
            } else {
                message.error('เกิดข้อผิดพลาดในการลบข้อมูล');
            }
        } catch (error) {
            console.error('Delete Error Details:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status,
                statusText: error.response?.statusText
            });

            if (error.response?.status === 500) {
                message.error('เกิดข้อผิดพลาดในเซิร์ฟเวอร์ กรุณาลองใหม่อีกครั้ง');
            } else if (error.response?.status === 404) {
                message.error('ไม่พบข้อมูลที่ต้องการลบ');
            } else if (error.response?.status === 401) {
                message.error('ไม่มีสิทธิ์ในการลบข้อมูล');
            } else {
                message.error(error.response?.data?.msg || 'เกิดข้อผิดพลาดในการลบข้อมูล');
            }
        }
    }

    const resetForm = () => {
        setFormData({
            category_id: '',
            category_name: '',
            is_active: 1,
            image: null
        })
        setImageUrl('')
        setFileList([])
        setIsEditing(false)
    };

    return (
        <>
            <div>
                <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
                <div className="lg:pl-72">
                    <Navigation setSidebarOpen={setSidebarOpen} />
                    <main className="py-10">
                        <div className="px-4 sm:px-6 lg:px-8">
                            <div className="px-4 sm:px-6 lg:px-8">
                                <div className="sm:flex sm:items-center">
                                    <div className="sm:flex-auto">
                                        <h1 className="text-base font-semibold text-gray-900">ประเภทรถ</h1>
                                    </div>
                                    <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                                        <button onClick={() => { setOpen(true) }}
                                            type="button"
                                            className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                        >
                                            + เพิ่มประเภทรถ
                                        </button>
                                    </div>
                                </div>
                                <div className="mt-8 flow-root">
                                    <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                                        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                                            <div className="overflow-hidden shadow ring-1 ring-black/5 sm:rounded-lg">
                                                <table className="min-w-full divide-y divide-gray-300">
                                                    <thead className="bg-gray-50">
                                                        <tr>
                                                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6 w-30">
                                                                ลำดับที่
                                                            </th>
                                                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                                                                ชื่อ
                                                            </th>
                                                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                                                                รูปภาพ
                                                            </th>
                                                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                                                                สถานะ
                                                            </th>
                                                            <th scope="col" className="px-3 py-3.5  text-sm font-semibold text-gray-900 w-52">
                                                                จัดการ
                                                            </th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="divide-y divide-gray-200 bg-white">
                                                        {categoryData.length > 0 ? (
                                                            categoryData.map((category, index) => (
                                                                <tr key={index}>
                                                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                                        {index + 1}
                                                                    </td>
                                                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                                        {category.category_name}
                                                                    </td>
                                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                                        {category.image_path ? (
                                                                            <img
                                                                                src={category.image_path}
                                                                                alt={category.image_path}
                                                                                className="h-10 w-10 rounded-full object-cover"
                                                                            />
                                                                        ) : (
                                                                            <span className="text-gray-400">No image</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                                        <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${category.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                                            }`}>
                                                                            {category.is_active ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                                                                        </span>
                                                                    </td>
                                                                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-center text-sm font-medium sm:pr-6">
                                                                        <button
                                                                            onClick={() => onGetCategoryById(category.category_id)}
                                                                            className="text-indigo-600 hover:text-indigo-900 mr-4"
                                                                        >
                                                                            แก้ไข
                                                                        </button>
                                                                        <button
                                                                            onClick={() => onDeleteCategory(category.category_id)}
                                                                            className="text-red-600 hover:text-red-900"
                                                                        >
                                                                            ลบ
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            ))
                                                        ) : (
                                                            <tr>
                                                                <td colSpan="5" className="py-8 text-center">
                                                                    <div className="flex flex-col items-center justify-center text-gray-500">
                                                                        <svg
                                                                            className="w-12 h-12 mb-4"
                                                                            fill="none"
                                                                            stroke="currentColor"
                                                                            viewBox="0 0 24 24"
                                                                        >
                                                                            <path
                                                                                strokeLinecap="round"
                                                                                strokeLinejoin="round"
                                                                                strokeWidth={2}
                                                                                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                                                            />
                                                                        </svg>
                                                                        <p className="text-lg font-medium mb-1">
                                                                            ไม่พบข้อมูล
                                                                        </p>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>

            <Modal
                open={open}
                title={isEditing ? 'แก้ไขประเภทรถ' : 'เพิ่มประเภทรถ'}
                onCancel={() => {
                    setOpen(false)
                    resetForm()
                }}
                footer={null}
            >
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            ชื่อประเภทรถ <span className="text-red-500">*</span>
                        </label>
                        <Input
                            value={formData.category_name}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                category_name: e.target.value
                            }))}
                            required
                            placeholder="กรอกชื่อประเภทรถ"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            รูปภาพ {!isEditing && <span className="text-red-500">*</span>}
                        </label>
                        <Upload
                            name="avatar"
                            listType="picture-card"
                            className="avatar-uploader"
                            showUploadList={false}
                            beforeUpload={beforeUpload}
                            onChange={handleChange}
                        >
                            {imageUrl ? (
                                <img src={imageUrl} alt="avatar" style={{ width: '100%' }} />
                            ) : (
                                uploadButton
                            )}
                        </Upload>
                        {!isEditing && !imageUrl && (
                            <div className="text-red-500 text-sm mt-1">
                                กรุณาอัพโหลดรูปภาพ
                            </div>
                        )}
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            สถานะ
                        </label>
                        <Select
                            value={formData.is_active}
                            onChange={(value) => setFormData(prev => ({
                                ...prev,
                                is_active: value
                            }))}
                            style={{ width: '100%' }}
                        >
                            <Select.Option value={1}>เปิดใช้งาน</Select.Option>
                            <Select.Option value={0}>ปิดใช้งาน</Select.Option>
                        </Select>
                    </div>

                    <div className="flex justify-end gap-2">
                        <button
                            type="button"
                            onClick={() => {
                                setOpen(false)
                                resetForm()
                            }}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                        >
                            ยกเลิก
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700"
                        >
                            {isEditing ? 'บันทึกการแก้ไข' : 'เพิ่มข้อมูล'}
                        </button>
                    </div>
                </form>
            </Modal>
        </>
    )
}