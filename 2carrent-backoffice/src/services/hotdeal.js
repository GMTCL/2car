import axios from './axios';
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.2carrent.com/api/v1';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

export const serviceCreateHotDeal = async (payload) => {
    try {
        const response = await api.post(
            '/api/v1/admin/hotdeal',
            payload
        );
        return response;
    } catch (error) {
        console.error('Error creating hot deal:', error);
        throw error;
    }
};

export const serviceGetHotDeals = async () => {
    try {
        const response = await axios.get('/api/v1/admin/hotdeal');
        return response;
    } catch (error) {
        console.error('Error fetching hot deals:', error);
        throw error;
    }
};


export const serviceGetHotDealById = async (hotDealId, token) => {
    try {
        const response = await api.get(
            `/admins/hot-deals/${hotDealId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        return response;
    } catch (error) {
        console.error('Error fetching hot deal by ID:', error);
        throw error;
    }
};


export const serviceUpdateHotDeal = async (hotDealId, data, token) => {
    try {
        const response = await api.patch(
            `/admins/hot-deals/${hotDealId}`,
            data,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        return response;
    } catch (error) {
        console.error('Error updating hot deal:', error);
        throw error;
    }
};


export const serviceDeleteHotDeal = async (hotDealId) => {
    try {
        const response = await axios.delete(`/api/v1/admin/hotdeal/${hotDealId}`);
        return response;
    } catch (error) {
        console.error('Error deleting hot deal:', error);
        throw error;
    }
};
