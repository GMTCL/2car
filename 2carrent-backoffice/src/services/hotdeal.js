import axios from './axios';
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.2carrent.com/api/v1';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

export const serviceCreateHotDeal = async (data, token) => {
    try {
        const response = await api.post(
            '/admins/hot-deals',
            data
            // {
            //     headers: {
            //         Authorization: `Bearer ${token}`
            //     }
            // }
        );
        return response;
    } catch (error) {
        console.error('Error creating hot deal:', error);
        throw error;
    }
};

export const serviceGetHotDeals = async (params = {}, token) => {
    try {
        const response = await api.get(
            '/admins/hot-deals',
            {
                params,
                // headers: {
                //     Authorization: `Bearer ${token}`
                // }
            }
        );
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
            // {
            //     headers: {
            //         Authorization: `Bearer ${token}`
            //     }
            // }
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
            // {
            //     headers: {
            //         Authorization: `Bearer ${token}`
            //     }
            // }
        );
        return response;
    } catch (error) {
        console.error('Error updating hot deal:', error);
        throw error;
    }
};


export const serviceDeleteHotDeal = async (hotDealId, token) => {
    try {
        const response = await api.delete(
            `/admins/hot-deals/${hotDealId}`,
            // {
            //     headers: {
            //         Authorization: `Bearer ${token}`
            //     }
            // }
        );
        return response;
    } catch (error) {
        console.error('Error deleting hot deal:', error);
        throw error;
    }
};
