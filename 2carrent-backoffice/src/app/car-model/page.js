'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import { PhotoIcon } from '@heroicons/react/24/solid'
import { Modal, Form, Input, Select, Upload, message } from 'antd';
import { PlusOutlined, LoadingOutlined } from '@ant-design/icons';
import { serviceCreateCarModel, serviceGetCarModelAll, serviceGetCarModelById, serviceUpdateCarModel, serviceDeleteCarModel } from '../../services/carmodel'
import { serviceGetCategoryAll } from '../../services/categories'
import EmptyState from '@/components/EmptyState'
import Pagination from '@/components/Pagination'

export default function Page() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [open, setOpen] = useState(false)
    const [fileMuti, setFileMuti] = useState([])
    const [fileUrlMuti, setUrlFileMuti] = useState([])
    const [formData, setFormData] = useState({
        car_model_id: '',
        car_model_name: '',
        is_active: 1,
        price_per_day: 0,
        category_id: undefined,
        image: null,
        imageMuti: null
    })
    const [imageUrl, setImageUrl] = useState('')
    const [isEditing, setIsEditing] = useState(false)
    const [loading, setLoading] = useState(false)
    const [fileList, setFileList] = useState([])
    const [carModelData, setCarModelData] = useState([])
    const [categoryList, setCategoryList] = useState([])
    const [searchText, setSearchText] = useState('');
    const [refreshKey, setRefreshKey] = useState(0) // Add refresh key for forcing re-renders

    // Helper function to clean malformed URLs
    const cleanImageUrl = (url) => {
        if (!url) return null;
        
        // If URL contains malformed pattern, extract the correct part
        if (url.includes('publichttp://localhost:7200')) {
            const match = url.match(/\/car_model\/[^"]+/);
            if (match) {
                return `http://localhost:7200${match[0]}`;
            }
        }
        
        return url;
    };

    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 20,
        total: 0
    });

    const handleTableChange = (newPagination) => {
        console.log('handleTableChange called with:', newPagination);
        onGetCarModel(newPagination.current, newPagination.pageSize, searchText);
    };

    useEffect(() => {
        onGetCarModel()
        onGetCategory()
    }, [])

    // Monitor carModelData changes
    useEffect(() => {
        console.log('carModelData changed:', carModelData);
    }, [carModelData]);

    // Monitor pagination changes
    useEffect(() => {
        console.log('pagination changed:', pagination);
    }, [pagination]);

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            // Validate required fields
            if (!formData.car_model_name || !formData.category_id || !formData.price_per_day) {
                message.error('กรุณากรอกข้อมูลให้ครบถ้วน');
                return;
            }

            // Validate image for new car model
            if (!isEditing && (!fileList[0] || !(fileList[0] instanceof File))) {
                message.error('กรุณาอัพโหลดรูปภาพ');
                return;
            }

            let body = {
                car_model_name: formData.car_model_name,
                price_per_day: parseFloat(formData.price_per_day),
                is_active: parseInt(formData.is_active),
                category_id: formData.category_id,
                image: fileList[0] && fileList[0] instanceof File ? fileList[0] : null,
                imageMuti: fileMuti.filter(file => file instanceof File)
            }
            
            console.log('Submitting form with body:', body);
            
            let response;
            if (isEditing) {
                response = await serviceUpdateCarModel(body, formData.car_model_id);
            } else {
                response = await serviceCreateCarModel(body);
            }
            console.log('Submit response:', response);

            if (response?.data?.status) {
                message.success(`${isEditing ? 'แก้ไข' : 'เพิ่ม'}ข้อมูลสำเร็จ`);
                resetForm();
                setOpen(false);
                
                // Force refresh the data with current pagination
                console.log('Refreshing data after successful update...');
                // Add a small delay to ensure backend has time to process
                setTimeout(async () => {
                    try {
                        // Force refresh with current parameters
                        const currentPage = pagination.current;
                        const currentPageSize = pagination.pageSize;
                        const currentSearch = searchText;
                        
                        console.log('Refreshing with params:', { currentPage, currentPageSize, currentSearch });
                        
                        // Clear current data first to force re-render
                        setCarModelData([]);
                        
                        // Then fetch new data
                        await onGetCarModel(currentPage, currentPageSize, currentSearch);
                        console.log('Data refresh completed');
                        
                        // Force a re-render by updating the refresh key
                        setRefreshKey(prev => prev + 1);
                        
                        // Double-check the data was updated
                        setTimeout(() => {
                            console.log('Final carModelData after refresh:', carModelData);
                        }, 200);
                    } catch (refreshError) {
                        console.error('Error refreshing data:', refreshError);
                        message.error('เกิดข้อผิดพลาดในการโหลดข้อมูลใหม่');
                    }
                }, 1000); // Increased delay to ensure backend processing
            } else {
                message.error(response?.data?.msg || "เกิดข้อผิดพลาดในการบันทึกข้อมูล")
            }
        } catch (error) {
            console.error('Error in handleSubmit:', error)
            message.error(error?.response?.data?.msg || 'เกิดข้อผิดพลาด')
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

                console.log(info.file);

                setFileList([info.file]);

            } catch (error) {
                message.error('เกิดข้อผิดพลาดในการประมวลผลรูปภาพ');
            } finally {
                setLoading(false);
            }
        }
    };


const handleRemoveImage = (indexToRemove) => {
  setFileMuti((prev) => prev.filter((_, index) => index !== indexToRemove));
  setUrlFileMuti((prev) => prev.filter((_, index) => index !== indexToRemove));
};

    const handleChangemultiple = async (data) => {
        const file = data.file;
        const url = URL.createObjectURL(file);
        console.log(url);

        setFileMuti(prev => {
            const newList = [file, ...prev];
            console.log('Preview in same step:', newList);
            return newList;
        });

        setUrlFileMuti(prev => {
            const newList = [url, ...prev];
            console.log('Preview in same step:', newList);
            return newList;
        });
    };

    const uploadButton = (
        <div>
            {loading ? <LoadingOutlined /> : <PlusOutlined />}
            <div style={{ marginTop: 8 }}>อัพโหลดรูปภาพ</div>
        </div>
    )

    const onGetCarModel = async (page = 1, pageSize = 20, search = '') => {
        try {
            console.log('Fetching car models with params:', { page, pageSize, search });
            const res = await serviceGetCarModelAll({ page, limit: pageSize, search })
            console.log('Get car models response:', res);
            
            // Handle different response structures
            let response, status;
            if (res.data && res.data.response && res.data.status !== undefined) {
                response = res.data.response;
                status = res.data.status;
            } else if (res.data && res.data.data) {
                response = { data: res.data.data, pagination: res.data.pagination };
                status = true;
            } else {
                response = res.data;
                status = res.status === 200;
            }
            
            if (status) {
                console.log('Setting car model data:', response.data);
                // Ensure response.data is an array
                const dataToSet = Array.isArray(response.data) ? response.data : [];
                console.log('Data to set:', dataToSet);
                
                // Log each car model's image data
                dataToSet.forEach((model, index) => {
                    const cleanedCoverImage = cleanImageUrl(model.cover_image);
                    const cleanedImagePath = model.image_path && model.image_path.length > 0 ? cleanImageUrl(model.image_path[0]) : null;
                    const coverImageUrl = cleanedCoverImage ? `${cleanedCoverImage}?v=${model.car_model_id}` : null;
                    const imagePathUrl = cleanedImagePath ? `${cleanedImagePath}?v=${model.car_model_id}` : null;
                    
                    console.log(`Car model ${index}:`, {
                        id: model.car_model_id,
                        name: model.car_model_name,
                        cover_image: model.cover_image,
                        image_path: model.image_path,
                        cleaned_cover_image: cleanedCoverImage,
                        cleaned_image_path: cleanedImagePath,
                        cover_image_url: coverImageUrl,
                        image_path_url: imagePathUrl,
                        cover_image_valid: cleanedCoverImage && !cleanedCoverImage.includes('publichttp'),
                        image_path_valid: cleanedImagePath && !cleanedImagePath.includes('publichttp')
                    });
                });
                
                console.log('Current carModelData before update:', carModelData);
                setCarModelData(dataToSet)
                setPagination(prev => {
                    const newPagination = {
                        ...prev,
                        current: page,
                        total: response.pagination?.total || 0,
                        pageSize: response.pagination?.limit || pageSize
                    };
                    console.log('New pagination:', newPagination);
                    return newPagination;
                });
                console.log('Updated pagination:', {
                    current: page,
                    total: response.pagination?.total || 0,
                    pageSize: response.pagination?.limit || pageSize
                });
                // Check if data was actually updated
                setTimeout(() => {
                    console.log('Final carModelData state:', carModelData);
                    console.log('Final pagination state:', pagination);
                }, 100);
            }
        } catch (error) {
            console.log('Error in onGetCarModel:', error);
            message.error('เกิดข้อผิดพลาดในการโหลดข้อมูล');
        }
    }

    const onGetCategory = async () => {
        try {
            const response = await serviceGetCategoryAll()
            const { data, status } = response.data
            if (status) {
                setCategoryList(data)
            }
        } catch (error) {
            console.log(error);
        }
    }

    const onGetCategoryById = async (car_model_id) => {
        try {
            const response = await serviceGetCarModelById(car_model_id);
            const { data, status } = response.data;
            if (status) {
                setIsEditing(true);
                setFormData({
                    car_model_id: data.car_model_id,
                    car_model_name: data.car_model_name,
                    is_active: data.is_active,
                    price_per_day: data.price_per_day,
                    category_id: data.category_id,
                    image: data.image
                })
                
                // ใช้ cover_image สำหรับรูปหลัก - backend already provides full URL
                if (data.cover_image) {
                    setImageUrl(data.cover_image);
                }
                
                // จัดการ image_path สำหรับรูปหลายรูป (ถ้ามี) - backend already provides full URL
                if (data.image_path) {
                    // Backend now returns image_path as an array of full URLs
                    if (Array.isArray(data.image_path)) {
                        setUrlFileMuti(data.image_path);
                    } else {
                        // Fallback for single image
                        setUrlFileMuti([data.image_path]);
                    }
                }
                
                setOpen(true);
            }
        } catch (error) {
            console.error('Error:', error);
            message.error('Failed to fetch CarModel data');
        }
    };

    const onDeleteCategory = async (car_model_id) => {
        try {
            console.log('Attempting to delete car_model_id:', car_model_id);
            const response = await serviceDeleteCarModel(car_model_id)
            console.log('Delete response:', response);
            
            // Handle different response structures
            let status = false;
            if (response.data && response.data.status !== undefined) {
                status = response.data.status;
            } else if (response.status === 200) {
                status = true;
            }
            
            if (status) {
                message.success('ลบข้อมูลสำเร็จ');
                console.log('Delete successful, refreshing data...');
                
                // Calculate if we need to go to previous page
                const currentPage = pagination.current;
                const currentPageSize = pagination.pageSize;
                const totalAfterDelete = pagination.total - 1;
                const maxPage = Math.ceil(totalAfterDelete / currentPageSize);
                
                // If current page has no more items and it's not the first page, go to previous page
                const newPage = (currentPage > maxPage && maxPage > 0) ? maxPage : currentPage;
                
                console.log('Refreshing with page:', newPage, 'total after delete:', totalAfterDelete);
                
                // Force a small delay to ensure the delete operation is completed
                setTimeout(async () => {
                    try {
                        console.log('Starting data refresh...');
                        await onGetCarModel(newPage, currentPageSize, searchText);
                        console.log('Data refreshed successfully');
                        // Check if data was actually updated
                        setTimeout(() => {
                            console.log('Final carModelData state:', carModelData);
                            console.log('Final pagination state:', pagination);
                        }, 100);
                    } catch (refreshError) {
                        console.error('Error refreshing data:', refreshError);
                        message.error('เกิดข้อผิดพลาดในการโหลดข้อมูลใหม่');
                    }
                }, 100);
            } else {
                const errorMsg = response.data?.msg || 'เกิดข้อผิดพลาดในการลบข้อมูล';
                message.error(errorMsg);
            }
        } catch (error) {
            console.error('Error in onDeleteCategory:', error);
            message.error('เกิดข้อผิดพลาดในการลบข้อมูล');
        }
    }

    const resetForm = () => {
        setFormData({
            car_model_id: '',
            car_model_name: '',
            category_id: undefined,
            price_per_day: 0,
            is_active: 1,
            image: null,
            imageMuti: null
        })
        setImageUrl('')
        setFileList([])
        setUrlFileMuti([])
        setFileMuti([])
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
                                        <h1 className="text-base font-semibold text-gray-900">รุ่นของรถ</h1>
                                    </div>
                                    <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                                        <button onClick={() => { setOpen(true) }}
                                            type="button"
                                            className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                        >
                                            + รุ่นของรถ
                                        </button>
                                    </div>
                                </div>
                                <div className="mt-4 mb-4">
                                    <Input.Search
                                        placeholder="ค้นหาด้วยชื่อรุ่นรถ..."
                                        allowClear
                                        enterButton="ค้นหา"
                                        value={searchText}
                                        onChange={(e) => {
                                            const value = e.target.value;
                                            setSearchText(value);
                                            if (!value) {
                                                onGetCarModel(1, pagination.pageSize, '');
                                            }
                                        }}
                                        onSearch={(value) => {
                                            onGetCarModel(1, pagination.pageSize, value);
                                        }}
                                        style={{ width: 300 }}
                                    />
                                </div>
                                <div className="mt-8 flow-root">
                                    <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                                        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                                            <div className="overflow-hidden shadow ring-1 ring-black/5 sm:rounded-lg">
                                                <table key={refreshKey} className="min-w-full divide-y divide-gray-300">
                                                    <thead className="bg-gray-50">
                                                        <tr>
                                                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6 w-30">
                                                                ลำดับที่
                                                            </th>
                                                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                                                                รูปภาพ
                                                            </th>
                                                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                                                                ชื่อรุ่นรถ
                                                            </th>
                                                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                                                                ประเภทรถ
                                                            </th>
                                                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                                                                ราคาต่อวัน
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
                                                        {carModelData.length > 0 ? (
                                                            carModelData.map((CarModel, index) => (
                                                                <tr key={index}>
                                                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                                        {((pagination.current - 1) * pagination.pageSize) + index + 1}
                                                                    </td>
                                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                                        {CarModel.cover_image ? (
                                                                            <img
                                                                                src={`${cleanImageUrl(CarModel.cover_image)}?v=${CarModel.car_model_id}`}
                                                                                alt={CarModel.car_model_name}
                                                                                className="h-10 w-10 rounded-full object-cover"
                                                                                onLoad={() => console.log('Cover image loaded successfully:', cleanImageUrl(CarModel.cover_image))}
                                                                                onError={(e) => {
                                                                                    console.error('Cover image failed to load:', cleanImageUrl(CarModel.cover_image));
                                                                                    e.target.style.display = 'none';
                                                                                    e.target.nextSibling.style.display = 'inline';
                                                                                }}
                                                                            />
                                                                        ) : CarModel.image_path && CarModel.image_path.length > 0 ? (
                                                                            <img
                                                                                src={`${cleanImageUrl(CarModel.image_path[0])}?v=${CarModel.car_model_id}`}
                                                                                alt={CarModel.car_model_name}
                                                                                className="h-10 w-10 rounded-full object-cover"
                                                                                onLoad={() => console.log('Image path loaded successfully:', cleanImageUrl(CarModel.image_path[0]))}
                                                                                onError={(e) => {
                                                                                    console.error('Image path failed to load:', cleanImageUrl(CarModel.image_path[0]));
                                                                                    e.target.style.display = 'none';
                                                                                    e.target.nextSibling.style.display = 'inline';
                                                                                }}
                                                                            />
                                                                        ) : (
                                                                            <span className="text-gray-400">No image</span>
                                                                        )}
                                                                        <span className="text-gray-400" style={{display: 'none'}}>No image</span>
                                                                    </td>
                                                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                                        {CarModel.car_model_name}
                                                                    </td>
                                                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                                        {CarModel.category_name || '-'}
                                                                    </td>
                                                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                                        {CarModel.price_per_day?.toLocaleString('th-TH', {
                                                                            style: 'currency',
                                                                            currency: 'THB'
                                                                        })}
                                                                    </td>
                                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                                        <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${CarModel.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                                            {CarModel.is_active ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                                                                        </span>
                                                                    </td>
                                                                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-center text-sm font-medium sm:pr-6">
                                                                        <button
                                                                            onClick={() => onGetCategoryById(CarModel.car_model_id)}
                                                                            className="text-indigo-600 hover:text-indigo-900 mr-4"
                                                                        >
                                                                            แก้ไข
                                                                        </button>
                                                                        <button
                                                                            onClick={() => onDeleteCategory(CarModel.car_model_id)}
                                                                            className="text-red-600 hover:text-red-900"
                                                                        >
                                                                            ลบ
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            ))
                                                        ) : (
                                                            <EmptyState
                                                                title="ไม่พบข้อมูลรุ่นของรถ"
                                                                description="เริ่มต้นสร้างรุ่นของรถใหม่สำหรับจัดการรุ่นของรถของคุณ"
                                                                colSpan={7}
                                                            />
                                                        )}
                                                    </tbody>
                                                </table>
                                                <Pagination
                                                    pagination={pagination}
                                                    onChange={handleTableChange}
                                                />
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
                title={isEditing ? 'แก้ไขรุ่นรถ' : 'เพิ่มรุ่นรถ'}
                onCancel={() => {
                    setOpen(false)
                    resetForm()
                }}
                footer={null}
            >
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            ชื่อรุ่นรถ <span className="text-red-500">*</span>
                        </label>
                        <Input
                            value={formData.car_model_name}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                car_model_name: e.target.value
                            }))}
                            required
                            placeholder="กรอกชื่อรุ่นรถ"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            ประเภทรถ <span className="text-red-500">*</span>
                        </label>
                        <Select
                            value={formData.category_id || undefined}
                            onChange={(value) => setFormData(prev => ({
                                ...prev,
                                category_id: value
                            }))}
                            style={{ width: '100%' }}
                            placeholder="เลือกประเภทรถ"
                            required
                            showSearch
                            filterOption={(input, option) =>
                                (option?.children ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            optionFilterProp="children"
                        >
                            {categoryList.map((category) => (
                                <Select.Option
                                    key={category.category_id}
                                    value={category.category_id}
                                >
                                    {category.category_name}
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
                                price_per_day: parseFloat(e.target.value) || 0
                            }))}
                            required
                            placeholder="กรอกราคาต่อวัน"
                            min={0}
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
                            อัพโหลดรูปภาพ  รูปภาพ {!isEditing && <span className="text-red-500">*</span>}
                        </label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: "space-between" }}>
                            <Upload
                                name="avatar"
                                listType="picture-card"
                                className="avatar-uploader"
                                showUploadList={false}
                                beforeUpload={beforeUpload}
                                multiple
                                onChange={handleChangemultiple}
                            >
                                {uploadButton}
                            </Upload>
                            {fileUrlMuti.map((url, index) => (
                                <div key={index} style={{ position: "relative" }}>
                                    <div
                                        style={{
                                            position: 'absolute',
                                           padding:"0 7px ",
                                            display: 'flex',
                                            background: '#f76d6d',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            borderRadius: '40px',
                                            color: '#fff',
                                            right: '-10px',
                                            top: '-10px',
                                            cursor: 'pointer',
                                        }}
                                        onClick={() => {
                                            handleRemoveImage(index)
                                        }}
                                    >
                                        ลบ
                                    </div>
                                    <img
                                        src={url}
                                        alt={`preview-${index}`}
                                        style={{
                                            width: 100,
                                            height: 100,
                                            objectFit: 'cover',
                                            borderRadius: 8,
                                            border: '1px solid #d9d9d9'
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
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