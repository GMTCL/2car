import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL + "/api/v1" || 'http://localhost:7200/api/v1';

// Create axios instance with default config
const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add request interceptor to add token to requests
api.interceptors.request.use(
    (config) => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user?.token) {
            config.headers.Authorization = `Bearer ${user.token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

class AuthService {
    async login(email, password) {
        try {

            const response = await api.post('/admins/auth/login', {
                email,
                password
            });

            // Handle admin auth response format
            if (response.data.status === true && response.data.data) {
                const userData = {
                    token: response.data.data.token,
                    ...response.data.data.user_data
                };
                // Store user data and token
                localStorage.setItem('user', JSON.stringify(userData));
                // Set default authorization header
                api.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`;
                
                return {
                    success: true,
                    data: userData
                };
            }

            return {
                success: false,
                message: response.data.msg || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ'
            };
        } catch (error) {
            throw error.response?.data || {
                success: false,
                message: 'เกิดข้อผิดพลาดในการเชื่อมต่อกับเซิร์ฟเวอร์'
            };
        }
    }

    async logout() {
        try {
            // Call logout API to remove token from server
            await api.post('/auth/logout');
        } catch (error) {
            console.error('Logout API error:', error);
            // Continue with local cleanup even if API call fails
        } finally {
            // Always clear local storage and headers
            localStorage.removeItem('user');
            localStorage.removeItem('token');
            sessionStorage.removeItem('user');
            sessionStorage.removeItem('token');
            delete api.defaults.headers.common['Authorization'];
            
            // Clear any auth-related cookies
            if (typeof document !== 'undefined') {
                document.cookie.split(";").forEach(function(c) { 
                    document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
                });
            }
        }
    }

    getCurrentUser() {
        const userStr = localStorage.getItem('user');
        if (!userStr) return null;
        try {
            return JSON.parse(userStr);
        } catch (error) {
            return null;
        }
    }

    isAuthenticated() {
        const user = this.getCurrentUser();
        return !!user?.token;
    }

    async getProfile() {
        try {
            const response = await api.get('/auth/me');
            return response.data;
        } catch (error) {
            throw error.response?.data || {
                success: false,
                message: 'เกิดข้อผิดพลาดในการดึงข้อมูลผู้ใช้'
            };
        }
    }
}

export default new AuthService(); 