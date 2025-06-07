import axios from 'axios';

// สร้าง instance ของ axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:7200/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor สำหรับการใส่ token ใน request header
api.interceptors.request.use(
  (config) => {
    // Check both localStorage and sessionStorage for token
    const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor สำหรับจัดการข้อผิดพลาด เช่น token หมดอายุ
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // ถ้า token หมดอายุหรือไม่ถูกต้อง
      localStorage.removeItem('authToken');
      sessionStorage.removeItem('authToken');
      // อาจจะ redirect ไปหน้า login หรือแสดงข้อความ
      window.location.href = '/login?session=expired';
    }
    return Promise.reject(error);
  }
);

// api.interceptors.response.use(
//   (response) => { 
//     return response;
//   },
//   (error) => { 
//     return Promise.reject(error);
//   }
// );

// สร้าง function สำหรับเรียกใช้ API ต่างๆ
// Cars
const getCars = (params) => api.get('/cars', { params });
const getCarById = (id) => api.get(`/cars/${id}`);
const searchCars = (params) => api.get('/cars/search', { params });
const getFeaturedCars = (params) => api.get('/cars/featured', { params });
const getCarModels = (params) => api.get('/v1/admins/car_model', { params });
const getCarModelById = (id) => api.get(`/v1/admins/car_model/${id}`);

// Bookings
const createBooking = (data) => api.post('/bookings', data);
const getUserBookings = () => api.get('/bookings/user');
const getBookingById = (id) => api.get(`/bookings/${id}`);
const cancelBooking = (id) => api.patch(`/bookings/${id}/cancel`);

// Auth
const login = (credentials) => api.post('/auth/login', credentials);
const register = (userData) => api.post('/auth/register', userData);
const forgotPassword = (email) => api.post('/auth/forgot-password', { email });
const resetPassword = (token, password) => api.post('/auth/reset-password', { token, password });
const getProfile = () => api.get('/auth/me');
const updateProfile = (data) => api.put('/auth/profile', data);

export {
  api,
  getCars,
  getCarById,
  searchCars,
  getFeaturedCars,
  getCarModels,
  getCarModelById,
  createBooking,
  getUserBookings,
  getBookingById,
  cancelBooking,
  login,
  register,
  forgotPassword,
  resetPassword,
  getProfile,
  updateProfile
};