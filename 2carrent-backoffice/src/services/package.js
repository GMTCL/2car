import api from './axios';

// 1. ดึงรายการแพ็คเกจทั้งหมด
export const serviceGetAllPackages = async () => {
    try {
        const response = await api.get('/package');
        return response;
    } catch (error) {
        console.error('Error fetching packages:', error);
        throw error;
    }
};

// 2. ดึงรายละเอียดแพ็คเกจตาม ID
export const serviceGetPackageById = async (id) => {
    try {
        const response = await api.get(`/package/${id}`);
        return response;
    } catch (error) {
        console.error('Error fetching package by ID:', error);
        throw error;
    }
};

// 3. สร้างแพ็คเกจใหม่
export const serviceCreatePackage = async (data) => {
    try {
        const response = await api.post('/package/create', data);
        return response;
    } catch (error) {
        console.error('Error creating package:', error);
        throw error;
    }
};

// 4. แก้ไขแพ็คเกจ
export const serviceUpdatePackage = async (id, data) => {
    try {
        const response = await api.patch(`/package/${id}`, data);
        return response;
    } catch (error) {
        console.error('Error updating package:', error);
        throw error;
    }
};

// 5. ลบแพ็คเกจ
export const serviceDeletePackage = async (id) => {
    try {
        const response = await api.delete(`/package/${id}`);
        return response;
    } catch (error) {
        console.error('Error deleting package:', error);
        throw error;
    }
};
