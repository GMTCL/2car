import axios from "axios";
import { log } from '../utils/logger.js';

// Create axios instance with default config

// Development API URL (localhost)
// const API_URL = "http://localhost:7200/api/v1";
// const IMAGE_BASE_URL = 'http://localhost:7200/public/';

// Production API URL (commented out)
const API_URL = "https://api.2carrent.com/api/v1";
const IMAGE_BASE_URL = 'https://api.2carrent.com/public/';

// Debug: Log the API URL to help troubleshoot
log('🔧 API_URL:', API_URL);
log('🔧 Using production API');

const api = axios.create({
  baseURL: API_URL,
  timeout: 30000, // Increase timeout to 30 seconds for production
  headers: {
    "Content-Type": "application/json",
  },
  // Add retry configuration
  retry: 3,
  retryDelay: 1000,
});

// Add request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      log('🔧 API Request - Token added:', `${token.substring(0, 20)}...`);
    } else {
      log('🔧 API Request - No token found');
    }
    log('🔧 API Request - URL:', config.url);
    log('🔧 API Request - Method:', config.method);
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor
api.interceptors.response.use(
  (response) => {
    log('🔥 Response from API:', response.data);
    return response;
  },
  (error) => {
    console.error('API Error:', error.message);
    console.error('API Error Response:', error.response?.data);
    console.error('API Error Status:', error.response?.status);
    
    // Handle network errors
    if (error.code === "ERR_NETWORK") {
      console.error("Network Error: Please check if the backend server is running");
      return Promise.reject({
        data: {
          status: false,
          msg: "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต",
        },
      });
    }
    
    // Handle timeout errors
    if (error.code === "ECONNABORTED") {
      console.error("Request Timeout: Server is taking too long to respond");
      return Promise.reject({
        data: {
          status: false,
          msg: "การเชื่อมต่อใช้เวลานานเกินไป กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ตและลองใหม่อีกครั้ง",
        },
      });
    }
    
    // Handle server errors with specific status codes
    if (error.response) {
      const { status, data } = error.response;
      
      switch (status) {
        case 400:
          return Promise.reject({
            data: {
              status: false,
              msg: data?.msg || "ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบข้อมูลที่ส่ง",
            },
          });
        case 401:
          // Clear invalid token
          localStorage.removeItem("token");
          return Promise.reject({
            data: {
              status: false,
              msg: "เซสชันหมดอายุ กรุณาเข้าสู่ระบบใหม่",
            },
          });
        case 403:
          return Promise.reject({
            data: {
              status: false,
              msg: "ไม่มีสิทธิ์เข้าถึงข้อมูลนี้",
            },
          });
        case 404:
          return Promise.reject({
            data: {
              status: false,
              msg: "ไม่พบข้อมูลที่ต้องการ",
            },
          });
        case 500:
          return Promise.reject({
            data: {
              status: false,
              msg: "เกิดข้อผิดพลาดในเซิร์ฟเวอร์ กรุณาลองใหม่อีกครั้ง",
            },
          });
        default:
          return Promise.reject({
            data: {
              status: false,
              msg: data?.msg || "เกิดข้อผิดพลาดที่ไม่คาดคิด กรุณาลองใหม่อีกครั้ง",
            },
          });
      }
    }
    
    // Handle unknown errors
    return Promise.reject({
      data: {
        status: false,
        msg: "เกิดข้อผิดพลาดที่ไม่คาดคิด กรุณาลองใหม่อีกครั้ง",
      },
    });
  }
);

// Guest API functions
export const getGuestCars = (params) => api.get('/guest/cars', { params });
export const getGuestCarById = (id) => api.get(`/guest/cars/${id}`);
export const getCategories = (params) => api.get('/guest/categories', { params });
export const getCategoryById = (id) => api.get(`/guest/categories/${id}`);

// Auth API functions
export const login = (data) => api.post("/auth/login", data);
export const register = (data) => api.post("/auth/register", data);
export const getProfile = () => api.get("/auth/me");
export const updateProfile = (data) => api.put("/auth/profile", data);
export const getUserBookings = () => api.get("/auth/bookings");
export const getUserBookingByCode = (bookingCode) => api.get(`/auth/bookings/${bookingCode}`);
export const cancelUserBooking = (bookingCode) => api.put(`/auth/bookings/${bookingCode}/cancel`);

// Car API functions
export const getCars = (params) => api.get("/cars", { params });
export const getCarById = (id) => api.get(`/cars/${id}`);
export const createCar = (data) => api.post('/cars', data);
export const updateCar = (id, data) => api.put(`/cars/${id}`, data);
export const deleteCar = (id) => api.delete(`/cars/${id}`);

// Booking API functions
export const getBookings = (params) => api.get("/bookings", { params });
export const getBookingById = (id) => api.get(`/bookings/${id}`);
export const createBooking = (data) => api.post("/bookings", data);
export const updateBooking = (id, data) => api.put(`/bookings/${id}`, data);
export const deleteBooking = (id) => api.delete(`/bookings/${id}`);

// Guest Booking API functions
export const createGuestBooking = (data) => api.post("/guest/bookings/create", data);
export const checkCarAvailability = (data) => api.post("/guest/bookings/check-availability", data);
export const getBookingByCode = (code) => api.get(`/guest/bookings/${code}`);
export const calculateBookingPrice = (data) => api.post("/guest/bookings/calculate-price", data);

// Category API functions
export const getAdminCategories = (params) =>
  api.get("/categories", { params });
export const getAdminCategoryById = (id) => api.get(`/categories/${id}`);
export const createCategory = (data) => api.post("/categories", data);
export const updateCategory = (id, data) => api.put(`/categories/${id}`, data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`);

// Car Model API functions
export const getCarModels = (params) => api.get("/guest/cars", { params });
export const getCarModelById = (id) => api.get(`/guest/cars/${id}`);
export const createCarModel = (data) => api.post("/admins/car_model", data);
export const updateCarModel = (id, data) => api.put(`/admins/car_model/${id}`, data);
export const deleteCarModel = (id) => api.delete(`/admins/car_model/${id}`);

// Google Auth API function
export const googleAuth = (data) => api.post("/auth/google", data);
export const facebookAuth = (data) => api.post("/auth/facebook", data);

//Condition API functions
export const getConditionsIncluded = (params) => api.get('/rental-conditions/included', { params });
export const getConditionsNotIncluded = (params) => api.get('/rental-conditions/not_included', { params });

// Image API functions
export const getImage = (path) => `${IMAGE_BASE_URL}${path}`;

// Hot Deal API functions
export const getHotDeals = (params) => api.get("/guest/hot-deals", { params });
export const getAdminHotDeals = (params) => api.get("/admins/hot-deals", { params });
export default api;
