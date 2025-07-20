import axios from './axios'

// ดึงข้อมูลไฟล์สัญญาทั้งหมด
export const getAllContracts = () => {
    return axios.get('admin/contract');
};

// อัพโหลดไฟล์สัญญา
export const uploadContract = (formData) => {
    return axios.post('admin/contract', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        }
    });
};

// อัปเดตไฟล์สัญญา
export const updateContract = (id, formData) => {
    return axios.put(`admin/contract/${id}`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        }
    });
};

// ลบไฟล์สัญญา
export const deleteContract = (id) => {
    return axios.delete(`admin/contract/${id}`);
};