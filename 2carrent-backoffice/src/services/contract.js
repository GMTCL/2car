import axios from 'axios';

// ดึงข้อมูลไฟล์สัญญาล่าสุด (มีไฟล์เดียวในระบบ)
export const serviceGetContract = () => {
    return axios.get(`${process.env.NEXT_PUBLIC_API_URL}/contract`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    });
};

// อัพโหลดหรืออัพเดทไฟล์สัญญา
export const serviceUploadContract = (formData) => {
    return axios.post(`${process.env.NEXT_PUBLIC_API_URL}/contract`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    });
};