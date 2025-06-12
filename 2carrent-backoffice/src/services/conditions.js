import axios from './axios';
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.2carrent.com/api/v1';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});
export const serviceTestRentalConditionAPI = async () => {
    try {
        const response = await api.get('/rental-conditions/test');
        return response;
    } catch (error) {
        console.error('Error testing rental condition API:', error);
        throw error;
    }
};

// 2. ดึงรายการ "รวมในราคาเช่า"
export const serviceGetConditionIncluded = async () => {
    try {
        const response = await api.get('/rental-conditions/included');
        return response;
    } catch (error) {
        console.error('Error fetching included conditions:', error);
        throw error;
    }
};

// 2. ดึงรายการ "ไม่รวมในราคาเช่า"
export const serviceGetConditionNotIncluded = async () => {
    try {
        const response = await api.get('/rental-conditions/not_included');
        return response;
    } catch (error) {
        console.error('Error fetching not included conditions:', error);
        throw error;
    }
};

// 3. เพิ่ม "รวมในราคาเช่า"
export const serviceCreateConditionIncluded = async (item) => {
    try {
        const response = await api.post('/rental-conditions/included/items', { item });
        return response;
    } catch (error) {
        console.error('Error creating included condition:', error);
        throw error;
    }
};

// 3. เพิ่ม "ไม่รวมในราคาเช่า"
export const serviceCreateConditionNotIncluded = async (item) => {
    try {
        const response = await api.post('/rental-conditions/not_included/items', { item });
        return response;
    } catch (error) {
        console.error('Error creating not included condition:', error);
        throw error;
    }
};

// 4. แก้ไขเงื่อนไข
export const serviceUpdateCondition = async (id, item) => {
    try {
        const response = await api.put(`/rental-conditions/items/${id}`, { item });
        return response;
    } catch (error) {
        console.error('Error updating condition:', error);
        throw error;
    }
};

// 5. ลบเงื่อนไข
export const serviceDeleteCondition = async (id) => {
    try {
        const response = await api.delete(`/rental-conditions/items/${id}`);
        return response;
    } catch (error) {
        console.error('Error deleting condition:', error);
        throw error;
    }
};