'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from '@/components/Sidebar'
import { Navigation } from '@/components/Navbar'
import { PhotoIcon } from '@heroicons/react/24/solid'
import { Modal, Form, Input, Select, Upload, Button, Row, Col, message } from 'antd';
import { PlusOutlined, LoadingOutlined } from '@ant-design/icons';
import { serviceCreateCar, serviceGetCarAll, serviceGetCarById, serviceUpdateCar, serviceDeleteCar } from '../../services/car'
import { serviceGetCarModelAll } from '../../services/carmodel'
import EmptyState from '@/components/EmptyState'
import Pagination from '@/components/Pagination'

export default function Page() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [open, setOpen] = useState(false)
    const [formData, setFormData] = useState({
        car_id: '',
        car_model_id: '',
        license_plate: '',
        vin: '-',
        is_active: 0,
        image: null
    })
    const [imageUrl, setImageUrl] = useState('')
    const [isEditing, setIsEditing] = useState(false)
    const [loading, setLoading] = useState(false)
    const [fileList, setFileList] = useState([])
    const [carData, setCarData] = useState([])
    const [carModelList, setCarModelList] = useState([])
    const [searchText, setSearchText] = useState('');
    const [vinSearchText, setVinSearchText] = useState('');
    const [imageInputs, setImageInputs] = useState([{ id: Date.now(), file: null, preview: null }]);


    const [pagination, setPagination] = useState({
        current: 1,
        pageSize: 20,
        total: 0
    });
    const [filters, setFilters] = useState({
        car_model_id: undefined,
        is_active: undefined
    });


    const handleTableChange = (newPagination) => {
        onGetCar(newPagination.current, newPagination.pageSize, searchText);
    };

    useEffect(() => {
        onGetCar()
        onGetCarModel()
        
        // Cleanup function to revoke object URLs when component unmounts
        return () => {
            imageInputs.forEach(input => {
                if (input.preview && input.preview.startsWith('blob:')) {
                    URL.revokeObjectURL(input.preview);
                }
            });
        };
    }, [])

    useEffect(() => {
        onGetCar(1, pagination.pageSize, searchText);
    }, [filters.car_model_id, filters.is_active]); // track การเปลี่ยนแปลงของ filters

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            // ตรวจสอบข้อมูลที่จำเป็น
            if (!formData.car_model_id) {
                message.error('กรุณาเลือกโมเดลรถ');
                return;
            }
            if (!formData.license_plate?.trim()) {
                message.error('กรุณากรอกป้ายทะเบียน');
                return;
            }
            if (formData.license_plate.trim().length < 5) {
                message.error('ป้ายทะเบียนต้องมีความยาวอย่างน้อย 5 ตัวอักษร');
                return;
            }
            if (formData.vin?.trim() && formData.vin.trim().length < 5) {
                message.error('เลขตัวถังต้องมีความยาวอย่างน้อย 5 ตัวอักษร');
                return;
            }

            // สร้าง FormData object
            const formDataToSend = new FormData();

            // เพิ่มข้อมูลพื้นฐาน
            formDataToSend.append('car_model_id', formData.car_model_id); // ส่งเป็นตัวเลข
            formDataToSend.append('license_plate', formData.license_plate.trim());

            // เพิ่มข้อมูล VIN ถ้ามีและมีความยาวถูกต้อง
            if (formData.vin?.trim() && formData.vin.trim().length >= 5) {
                formDataToSend.append('vin', formData.vin.trim());
            } else {
                formDataToSend.append('vin', null);
            }

            // เพิ่มสถานะ (ส่งเป็น 'true' หรือ 'false' string)
            formDataToSend.append('is_active', formData.is_active ? 'true' : 'false');

            console.log('Image inputs:', imageInputs);
            imageInputs.forEach((input, index) => {
                if (input.file) {
                  // ตั้งชื่อ key เป็น 'images[]' เพื่อส่งไฟล์หลายไฟล์
                  formDataToSend.append('images[]', input.file);
                }
            });
            console.log('FormData entries:');
            for (let [key, value] of formDataToSend.entries()) {
                console.log(key, value);
            }

            let response;
            if (isEditing) {
                response = await serviceUpdateCar(formDataToSend, formData.car_id);
            } else {
                response = await serviceCreateCar(formDataToSend);
            }

            if (response?.data?.status) {
                message.success(`${isEditing ? 'แก้ไข' : 'เพิ่ม'}ข้อมูลสำเร็จ`);
                resetForm();
                setOpen(false);
                onGetCar();
            } else {
                const errorMsg = response?.data?.msg || response?.data?.errors?.[0]?.msg || "เกิดข้อผิดพลาดในการบันทึกข้อมูล";
                message.error(errorMsg);
            }
        } catch (error) {
            console.error('Error details:', error);
            const errorMsg = error.response?.data?.errors?.[0]?.msg || error.response?.data?.msg || error.message || 'เกิดข้อผิดพลาด';
            message.error(errorMsg);
        }
    }

    const beforeUpload = (file) => {
        const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
        if (!isJpgOrPng) {
            message.error('You can only upload JPG/PNG files!');
            return false;
        }
        const isLt2M = file.size / 1024 / 1024 < 2;
        if (!isLt2M) {
            message.error('Image must be smaller than 2MB!');
            return false;
        }
        return false;
    };

    // const handleChange = async (info) => {
    //     if (info.file) {
    //         try {
    //             setLoading(true);
    //             const url = URL.createObjectURL(info.file);
    //             setImageUrl(url);
    //             setFileList([info.file]);
    //         } catch (error) {
    //             // message.error('Error processing image');
    //         } finally {
    //             setLoading(false);
    //         }
    //     }
    // };

    const handleChange = (info, id) => {
        try {
            const file = info.file.originFileObj || info.file;  // originFileObj คือไฟล์จริงจาก antd Upload
            if (file) {
                const preview = URL.createObjectURL(file);
                setImageInputs(prev =>
                    prev.map(input =>
                        input.id === id ? { ...input, file, preview } : input
                    )
                );
            }
        } catch (error) {
            console.error('Error creating object URL:', error);
            message.error('เกิดข้อผิดพลาดในการประมวลผลรูปภาพ');
        }
    };

    const handleRemove = (id) => {
        setImageInputs(prev => {
            const filtered = prev.filter(input => input.id !== id);
            // Cleanup object URL to prevent memory leaks
            const removed = prev.find(input => input.id === id);
            if (removed && removed.preview && removed.preview.startsWith('blob:')) {
                URL.revokeObjectURL(removed.preview);
            }
            return filtered;
        });
    };

    const handleAddInput = () => {
        setImageInputs(prev => [...prev, { id: Date.now(), file: null }]);
    };

    // const handleSubmit = () => {
    //     const formData = new FormData();
    //     imageInputs.forEach((input, index) => {
    //         if (input.file) {
    //             formData.append(`images[${index}]`, input.file.originFileObj);
    //         }
    //     });
    //     // fetch('/api/upload', { method: 'POST', body: formData });
    //     console.log([...formData.entries()]);
    // };


    const uploadButton = (
        <div>
            <PlusOutlined />
            <div style={{ marginTop: 8 }}>Upload</div>
        </div>
    )


    const onGetCar = async (page = 1, pageSize = 20, search = '', vinSearch = '') => {
        try {
            const res = await serviceGetCarAll({
                page,
                limit: pageSize,
                search,
                vin: vinSearch,
                car_model_id: filters.car_model_id,
                is_active: filters.is_active
            })
            const { response, status } = res.data
            if (status) {
                console.log('Car data:', response.data) // เด๊ะมาเอาออก
                setCarData(response.data)
                setPagination(prev => ({
                    ...prev,
                    current: page,
                    total: response.pagination.total,
                    pageSize: response.pagination.limit
                }));
            }
        } catch (error) {
            console.log(error);
            message.error('เกิดข้อผิดพลาดในการโหลดข้อมูล');
        }
    }


    const onGetCarModel = async () => {
        try {
            const res = await serviceGetCarModelAll({ getAll: true })
            const { response, status } = res.data
            if (status) {
                setCarModelList(response.data)
            }
        } catch (error) {
            console.log(error);
        }
    }

    const onGetCarById = async (car_id) => {
        try {
            const response = await serviceGetCarById(car_id);
            const { data, status } = response.data;
            if (status) {
                // Cleanup existing object URLs before setting new ones
                imageInputs.forEach(input => {
                    if (input.preview && input.preview.startsWith('blob:')) {
                        URL.revokeObjectURL(input.preview);
                    }
                });
                
                setIsEditing(true);
                setFormData({
                    car_id: data.car_id,
                    car_model_id: data.car_model_id,
                    license_plate: data.license_plate,
                    vin: data.vin,
                    is_active: data.is_active,
                    image: data.image
                })
                if (data.image_path && data.image_path.length > 0) {
                    // Set existing images to imageInputs
                    const existingImages = data.image_path.map((path, index) => ({
                        id: Date.now() + index,
                        file: null,
                        preview: path
                    }));
                    setImageInputs(existingImages);
                } else {
                    setImageInputs([{ id: Date.now(), file: null, preview: null }]);
                }
                setOpen(true);
            }
        } catch (error) {
            console.error('Error:', error);
            message.error('Failed to fetch Car data');
        }
    };

    const onDeleteCategory = async (car_id) => {
        try {
            const response = await serviceDeleteCar(car_id)
            const { data, status } = response.data
            if (status) {
                message.success('ลบข้อมูลสำเร็จ');
                onGetCar();
            } else {
                message.error('เกิดข้อผิดพลาดในการลบข้อมูล');
            }
        } catch (error) {
            console.error('Error:', error);
            message.error('เกิดข้อผิดพลาดในการลบข้อมูล');
        }
    }

    const resetForm = () => {
        // Cleanup existing object URLs to prevent memory leaks
        imageInputs.forEach(input => {
            if (input.preview && input.preview.startsWith('blob:')) {
                URL.revokeObjectURL(input.preview);
            }
        });
        
        setFormData({
            car_id: '',
            car_model_id: '',
            license_plate: '',
            vin: '-',
            is_active: 0,
            image: null
        })
        setImageUrl('')
        setFileList([])
        setImageInputs([{ id: Date.now(), file: null, preview: null }])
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
                                        <h1 className="text-base font-semibold text-gray-900">ข้อมูลรถ</h1>
                                    </div>
                                    <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
                                        <button onClick={() => { setOpen(true) }}
                                            type="button"
                                            className="block rounded-md bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                        >
                                            + ข้อมูลรถ
                                        </button>
                                    </div>
                                </div>
                                <div className="mt-4 mb-4 flex gap-4 items-center">
                                    <Input.Search
                                        placeholder="ค้นหาด้วยเลขทะเบียน..."
                                        allowClear
                                        enterButton="ค้นหา"
                                        value={searchText}
                                        onChange={(e) => setSearchText(e.target.value)}
                                        onSearch={(value) => onGetCar(1, pagination.pageSize, value)}
                                        style={{ width: 300 }}
                                    />

                                    <Input.Search
                                        placeholder="ค้นหาด้วยเลขตัวถัง..."
                                        allowClear
                                        enterButton="ค้นหา"
                                        value={vinSearchText}
                                        onChange={(e) => setVinSearchText(e.target.value)}
                                        onSearch={(value) => onGetCar(1, pagination.pageSize, '', value)}
                                        style={{ width: 300 }}
                                    />

                                    <Select
                                        placeholder="กรองตามรุ่นรถ"
                                        allowClear
                                        style={{ width: 200 }}
                                        onChange={(value) => {
                                            setFilters(prev => ({ ...prev, car_model_id: value }));
                                        }}
                                        value={filters.car_model_id}
                                        showSearch
                                        filterOption={(input, option) =>
                                            (option?.children ?? '').toLowerCase().includes(input.toLowerCase())
                                        }
                                        optionFilterProp="children"
                                    >
                                        {carModelList.map((model) => (
                                            <Select.Option key={model.car_model_id} value={model.car_model_id}>
                                                {model.car_model_name}
                                            </Select.Option>
                                        ))}
                                    </Select>

                                    <Select
                                        placeholder="กรองตามสถานะ"
                                        allowClear
                                        style={{ width: 150 }}
                                        onChange={(value) => {
                                            setFilters(prev => ({ ...prev, is_active: value }));
                                        }}
                                        value={filters.is_active}
                                    >
                                        <Select.Option value={1}>กำลังใช้งาน</Select.Option>
                                        <Select.Option value={0}>ว่าง</Select.Option>
                                    </Select>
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
                                                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                                                                รูปภาพ
                                                            </th>
                                                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                                                                โมเดลรถ
                                                            </th>
                                                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                                                                ป้ายทะเบียน
                                                            </th>
                                                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                                                                เลขตัวถัง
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
                                                        {carData.length > 0 ? (
                                                            carData.map((Car, index) => (
                                                                <tr key={index}>
                                                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                                        {((pagination.current - 1) * pagination.pageSize) + index + 1}
                                                                    </td>
                                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                                        {Car.image_path && Car.image_path.length > 0 ? (
                                                                            <img
                                                                                src={Car.image_path[0]}
                                                                                alt="Car image"
                                                                                className="h-10 w-10 rounded-full object-cover"
                                                                                onError={(e) => {
                                                                                    e.target.style.display = 'none';
                                                                                    e.target.nextSibling.style.display = 'inline';
                                                                                }}
                                                                            />
                                                                        ) : (
                                                                            <span className="text-gray-400">No image</span>
                                                                        )}
                                                                        {Car.image_path && Car.image_path.length > 0 && (
                                                                            <span className="text-gray-400" style={{ display: 'none' }}>No image</span>
                                                                        )}
                                                                    </td>
                                                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                                        {Car.car_model_name}
                                                                    </td>
                                                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                                        {Car.license_plate}
                                                                    </td>
                                                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                                        {Car.vin || '-'}
                                                                    </td>
                                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                                        <span className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${!Car.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                                                            }`}>
                                                                            {Car.is_active ? 'กำลังใช้งาน' : 'ว่าง'}
                                                                        </span>
                                                                    </td>
                                                                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-center text-sm font-medium sm:pr-6">
                                                                        <button
                                                                            onClick={() => onGetCarById(Car.car_id)}
                                                                            className="text-indigo-600 hover:text-indigo-900 mr-4"
                                                                        >
                                                                            แก้ไข
                                                                        </button>
                                                                        <button
                                                                            onClick={() => onDeleteCategory(Car.car_id)}
                                                                            className="text-red-600 hover:text-red-900"
                                                                        >
                                                                            ลบ
                                                                        </button>
                                                                    </td>
                                                                </tr>
                                                            ))
                                                        ) : (
                                                            <EmptyState
                                                                title="ไม่พบข้อมูลรถ"
                                                                description="เริ่มต้นสร้างรรถใหม่สำหรับจัดการรถของคุณ"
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
                title={isEditing ? 'แก้ไขข้อมูลรถ' : 'เพิ่มข้อมูลรถ'}
                onCancel={() => {
                    setOpen(false)
                    resetForm()
                }}
                footer={null}
            >
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            โมเดลรถ
                        </label>
                        <Select
                            value={formData.car_model_id || undefined}
                            onChange={(value) => setFormData(prev => ({
                                ...prev,
                                car_model_id: value
                            }))}
                            style={{ width: '100%' }}
                            placeholder="เลือกโมเดลรถ"
                            required
                            showSearch
                            filterOption={(input, option) =>
                                (option?.children ?? '').toLowerCase().includes(input.toLowerCase())
                            }
                            optionFilterProp="children"
                        >
                            {carModelList.map((car) => (
                                <Select.Option
                                    key={car.car_model_name}
                                    value={car.car_model_id}
                                >
                                    {car.car_model_name}
                                </Select.Option>
                            ))}
                        </Select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            ป้ายทะเบียน
                        </label>
                        <Input
                            value={formData.license_plate}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                license_plate: e.target.value
                            }))}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">
                            เลขตัวถัง
                        </label>
                        <Input
                            value={formData.vin}
                            onChange={(e) => setFormData(prev => ({
                                ...prev,
                                vin: e.target.value
                            }))}
                            required
                        />
                    </div>

                    <Row gutter={[16, 16]} className='mb-4'>
                        {imageInputs.map((input) => (
                            <Col key={input.id} xs={12} sm={8} md={6} lg={6} xl={6}>
                                <Upload
                                    listType="picture-card"
                                    maxCount={1}
                                    beforeUpload={() => false}
                                    onChange={(info) => handleChange(info, input.id)}
                                    onRemove={() => handleRemove(input.id)}
                                    fileList={input.file ? [{
                                        uid: input.id,
                                        name: input.file.name,
                                        status: 'done',
                                        url: input.preview, // 🖼️ โชว์ภาพจริง
                                    }] : []}
                                >
                                    {!input.file && <PlusOutlined />}
                                </Upload>
                            </Col>
                        ))}
                    </Row>

                    <Button onClick={handleAddInput} icon={<PlusOutlined />}>
                        เพิ่มรูปภาพ
                    </Button>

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
                            <Select.Option value={1}>กำลังใช้งาน</Select.Option>
                            <Select.Option value={0}>ว่าง</Select.Option>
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