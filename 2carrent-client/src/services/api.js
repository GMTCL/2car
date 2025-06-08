import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:7200/api';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Guest API functions
export const getGuestCars = (params = {}) => {
    return axios.get(`${API_URL}/v1/guest/car`, { params });
};

export const getGuestCarById = (id) => {
    return axios.get(`${API_URL}/v1/guest/car/${id}`);
};

export const getCategories = (params = {}) => {
    return axios.get(`${API_URL}/v1/guest/categories`, { params });
};

export const getCategoryById = (id) => {
    return axios.get(`${API_URL}/v1/guest/categories/${id}`);
};

// Auth API functions
export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data);
export const getProfile = () => api.get('/auth/me');
export const updateProfile = (data) => api.put('/auth/profile', data);

// Car API functions
export const getCars = (params = {}) => api.get('/admins/car', { params });
export const getCarById = (id) => api.get(`/admins/car/${id}`);
export const createCar = (data) => api.post('/admins/car', data);
export const updateCar = (id, data) => api.put(`/admins/car/${id}`, data);
export const deleteCar = (id) => api.delete(`/admins/car/${id}`);

// Booking API functions
export const getBookings = (params = {}) => api.get('/admins/booking', { params });
export const getBookingById = (id) => api.get(`/admins/booking/${id}`);
export const createBooking = (data) => api.post('/admins/booking', data);
export const updateBooking = (id, data) => api.put(`/admins/booking/${id}`, data);
export const deleteBooking = (id) => api.delete(`/admins/booking/${id}`);

// Category API functions
export const getAdminCategories = (params = {}) => api.get('/admins/category', { params });
export const getAdminCategoryById = (id) => api.get(`/admins/category/${id}`);
export const createCategory = (data) => api.post('/admins/category', data);
export const updateCategory = (id, data) => api.put(`/admins/category/${id}`, data);
export const deleteCategory = (id) => api.delete(`/admins/category/${id}`);