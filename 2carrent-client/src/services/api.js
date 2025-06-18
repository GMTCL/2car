import axios from "axios";

// Create axios instance with default config
// const API_URL = import.meta.env.VITE_API_URL || "https://api.2carrent.com/api/";
// const IMAGE_BASE_URL = import.meta.env.VITE_IMAGE_BASE_URL || 'https://api.2carrent.com/public/';
const API_URL = "http://localhost:7200/api/v1/";
const IMAGE_BASE_URL = 'http://localhost:7200/public/';

const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});


// Add request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor
api.interceptors.response.use(
  (response) => {
    console.log('🔥 Response from API:', response.data);
    return response;
  },
  (error) => {
    if (error.code === "ERR_NETWORK") {
      console.error(
        "Network Error: Please check if the backend server is running"
      );
      return Promise.reject({
        data: {
          status: false,
          msg: "ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง",
        },
      });
    }
    if (error.code === "ECONNABORTED") {
      console.error("Request Timeout: Server is taking too long to respond");
      return Promise.reject({
        data: {
          status: false,
          msg: "เซิร์ฟเวอร์ใช้เวลาตอบสนองนานเกินไป กรุณาลองใหม่อีกครั้ง",
        },
      });
    }
    return Promise.reject(error);
  }
);

// Guest API functions
export const getGuestCars = (params) => api.get('/guest/car', { params });
export const getGuestCarById = (id) => api.get(`/guest/car/${id}`);
export const getCategories = (params) => api.get('/guest/categories', { params });
export const getCategoryById = (id) => api.get(`/guest/categories/${id}`);

// Auth API functions
export const login = (data) => api.post("/auth/login", data);
export const register = (data) => api.post("/auth/register", data);
export const getProfile = () => api.get("/auth/me");
export const updateProfile = (data) => api.put("/auth/profile", data);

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

// Category API functions
export const getAdminCategories = (params) =>
  api.get("/categories", { params });
export const getAdminCategoryById = (id) => api.get(`/categories/${id}`);
export const createCategory = (data) => api.post("/categories", data);
export const updateCategory = (id, data) => api.put(`/categories/${id}`, data);
export const deleteCategory = (id) => api.delete(`/categories/${id}`);

// Car Model API functions
export const getCarModels = (params) => api.get("/admins/car_model", { params });
export const getCarModelById = (id) => api.get(`/admins/car_model/${id}`);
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

// Hot Deal API function
export const getHotDeals = (params) => api.get("/admins/hot-deals", { params });
export default api;
