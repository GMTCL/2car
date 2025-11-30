'use client'

import { useState, useEffect } from 'react'
import { Modal, Input, Select, Upload, message, Button } from 'antd'
import { PlusOutlined, LoadingOutlined } from '@ant-design/icons'
import { serviceCreateCarModel, serviceGetCarModelAll, serviceGetCarModelById, serviceUpdateCarModel, serviceDeleteCarModel } from '@/services/carmodel'
import { serviceGetCategoryAll } from '@/services/categories'

export default function CarModelTab({ onRefresh }) {
    const [open, setOpen] = useState(false)
    const [formData, setFormData] = useState({
        car_model_id: '',
        car_model_name: '',
        is_active: 1,
        price_per_day: 0,
        category_id: undefined,
        image: null
    })
    const [imageUrl, setImageUrl] = useState('')
    const [isEditing, setIsEditing] = useState(false)
    const [loading, setLoading] = useState(false)
    const [fileList, setFileList] = useState([])
    const [carModelData, setCarModelData] = useState([])
    const [categoryList, setCategoryList] = useState([])
    const [searchText, setSearchText] = useState('')

    useEffect(() => {
        onGetCarModel()
        onGetCategory()
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (!formData.car_model_name || !formData.category_id || !formData.price_per_day) {
                message.error('กรุณากรอกข้อมูลให้ครบถ้วน')
                return
            }

            if (!isEditing && (!fileList[0] || !(fileList[0] instanceof File))) {
                message.error('กรุณาอัพโหลดรูปภาพ')
                return
            }

            let body = {
                car_model_name: formData.car_model_name,
                price_per_day: parseFloat(formData.price_per_day),
                is_active: parseInt(formData.is_active),
                category_id: formData.category_id
            }

            if (fileList[0] && fileList[0] instanceof File) {
                body.image = fileList[0]
            }

            let response
            if (isEditing) {
                response = await serviceUpdateCarModel(body, formData.car_model_id)
            } else {
                response = await serviceCreateCarModel(body)
            }

            if (response?.data?.status) {
                message.success(`${isEditing ? 'แก้ไข' : 'เพิ่ม'}ข้อมูลสำเร็จ`)
                resetForm()
                setOpen(false)
                onGetCarModel()
            } else {
                message.error(response?.data?.msg || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล')
            }
        } catch (error) {
            message.error(error?.response?.data?.msg || 'เกิดข้อผิดพลาด')
        }
    }

    const beforeUpload = (file) => {
        const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
        if (!isJpgOrPng) {
            message.error('คุณสามารถอัพโหลดไฟล์ JPG/PNG เท่านั้น!')
            return false
        }
        const isLt2M = file.size / 1024 / 1024 < 2
        if (!isLt2M) {
            message.error('รูปภาพต้องมีขนาดไม่เกิน 2MB!')
            return false
        }
        return false
    }

    const handleChange = async (info) => {
        if (info.file) {
            try {
                setLoading(true)
                const url = URL.createObjectURL(info.file)
                setImageUrl(url)
                setFileList([info.file])
            } catch (error) {
                message.error('เกิดข้อผิดพลาดในการประมวลผลรูปภาพ')
            } finally {
                setLoading(false)
            }
        }
    }

    const uploadButton = (
        <div>
            {loading ? <LoadingOutlined /> : <PlusOutlined />}
            <div style={{ marginTop: 8 }}>อัพโหลดรูปภาพ</div>
        </div>
    )

    const onGetCarModel = async () => {
        try {
            const response = await serviceGetCarModelAll()
            const { data, status } = response.data
            if (status && data) {
                setCarModelData(Array.isArray(data) ? data : [])
            } else {
                setCarModelData([])
            }
        } catch (error) {
            console.error('Error fetching car models:', error)
            setCarModelData([])
        }
    }

    const onGetCarModelById = async (car_model_id) => {
        try {
            const response = await serviceGetCarModelById(car_model_id)
            const { data, status } = response.data
            if (status) {
                setIsEditing(true)
                setFormData({
                    car_model_id: data.car_model_id,
                    car_model_name: data.car_model_name,
                    is_active: data.is_active,
                    price_per_day: data.price_per_day,
                    category_id: data.category_id,
                    image: data.image
                })
                if (data.image_path) {
                    setImageUrl(data.image_path)
                }
                setOpen(true)
            }
        } catch (error) {
            message.error('เกิดข้อผิดพลาดในการดึงข้อมูล')
        }
    }

    const onDeleteCarModel = async (car_model_id) => {
        try {
            const confirmed = window.confirm('คุณต้องการลบรุ่นรถนี้ใช่หรือไม่?')
            if (!confirmed) return

            const response = await serviceDeleteCarModel(car_model_id)
            const { status } = response.data
            if (status) {
                message.success('ลบข้อมูลสำเร็จ')
                onGetCarModel()
            } else {
                message.error('เกิดข้อผิดพลาดในการลบข้อมูล')
            }
        } catch (error) {
            message.error(error?.response?.data?.msg || 'เกิดข้อผิดพลาดในการลบข้อมูล')
        }
    }

    const onGetCategory = async () => {
        try {
            const response = await serviceGetCategoryAll()
            const { data, status } = response.data
            if (status && data) {
                setCategoryList(Array.isArray(data) ? data : [])
            } else {
                setCategoryList([])
            }
        } catch (error) {
            console.error('Error fetching categories:', error)
            setCategoryList([])
        }
    }

    const resetForm = () => {
        setFormData({
            car_model_id: '',
            car_model_name: '',
            is_active: 1,
            price_per_day: 0,
            category_id: undefined,
            image: null
        })
        setImageUrl('')
        setFileList([])
        setIsEditing(false)
    }

    return (
        <>
            <div className="sm:flex sm:items-center mb-6">
                <div className="sm:flex-auto">
                    <h2 className="text-lg font-semibold text-gray-900">รุ่นของรถ</h2>
                </div>
                <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                    <button
                        onClick={() => setOpen(true)}
                        type="button"
                        className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
                    >
                        + เพิ่มรุ่นของรถ
                    </button>
                </div>
            </div>

            <div className="overflow-hidden shadow ring-1 ring-black/5 sm:rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                    <thead className="bg-gray-50">
                        <tr>
                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                                ลำดับที่
                            </th>
                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                                ชื่อรุ่น
                            </th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                                ประเภท
                            </th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                                ราคา/วัน
                            </th>
                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                                สถานะ
                            </th>
                            <th scope="col" className="px-3 py-3.5 text-sm font-semibold text-gray-900">
                                จัดการ
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                        {carModelData.length > 0 ? (
                            carModelData.map((model, index) => (
                                <tr key={index}>
                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                        {index + 1}
                                    </td>
                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                        {model.car_model_name}
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                        {categoryList.find(c => c.category_id === model.category_id)?.category_name || '-'}
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                        {model.price_per_day?.toLocaleString()} บาท
                                    </td>
                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                        <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${model.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {model.is_active ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                                        </span>
                                    </td>
                                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-center text-sm font-medium sm:pr-6">
                                        <button
                                            onClick={() => onGetCarModelById(model.car_model_id)}
                                            className="text-indigo-600 hover:text-indigo-900 mr-4"
                                        >
                                            แก้ไข
                                        </button>
                                        <button
                                            onClick={() => onDeleteCarModel(model.car_model_id)}
                                            className="text-red-600 hover:text-red-900"
                                        >
                                            ลบ
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="py-8 text-center text-gray-500">
                                    ไม่พบข้อมูล
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Modal
                open={open}
                title={isEditing ? 'แก้ไขรุ่นของรถ' : 'เพิ่มรุ่นของรถ'}
                onCancel={() => {
                    setOpen(false)
                    resetForm()
                }}
                footer={null}
            >
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            ชื่อรุ่นของรถ <span className="text-red-500">*</span>
                        </label>
                        <Input
                            value={formData.car_model_name}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                car_model_name: e.target.value
                            }))}
                            required
                            placeholder="กรอกชื่อรุ่นของรถ"
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            ประเภทรถ <span className="text-red-500">*</span>
                        </label>
                        <Select
                            value={formData.category_id}
                            onChange={(value) => setFormData(prev => ({
                                ...prev,
                                category_id: value
                            }))}
                            placeholder="เลือกประเภทรถ"
                            style={{ width: '100%' }}
                        >
                            {categoryList.map(cat => (
                                <Select.Option key={cat.category_id} value={cat.category_id}>
                                    {cat.category_name}
                                </Select.Option>
                            ))}
                        </Select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            ราคาต่อวัน <span className="text-red-500">*</span>
                        </label>
                        <Input
                            type="number"
                            value={formData.price_per_day}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                price_per_day: e.target.value
                            }))}
                            required
                            placeholder="กรอกราคาต่อวัน"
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
