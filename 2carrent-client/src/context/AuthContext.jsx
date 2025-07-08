import { createContext, useState, useContext, useEffect } from 'react';
import { login as apiLogin, register as apiRegister, getProfile } from '../services/api';
import { facebookAuth } from '../services/api';
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            console.log('🔑 Checking authentication status...');
            getProfile()
                .then(response => {
                    console.log('👤 Profile response:', response.data);
                    if (response.data.success) {
                        setUser(response.data.response);
                        localStorage.setItem('user', JSON.stringify(response.data.response));
                    } else {
                        console.log('❌ Profile check failed:', response.data.message);
                        localStorage.removeItem('token');
                        localStorage.removeItem('user');
                    }
                })
                .catch(error => {
                    console.error('❌ Error fetching profile:', error);
                    
                    // Handle different types of errors
                    if (error.data?.msg?.includes('timeout') || error.data?.msg?.includes('เวลานานเกินไป')) {
                        console.log('⏰ Request timeout - keeping user logged in');
                        // Don't logout on timeout, just log the error
                    } else if (error.data?.msg?.includes('ไม่สามารถเชื่อมต่อ') || error.data?.msg?.includes('Network')) {
                        console.log('🌐 Network error - keeping user logged in');
                        // Don't logout on network error
                    } else {
                        console.log('🚪 Authentication error - logging out');
                        localStorage.removeItem('token');
                        localStorage.removeItem('user');
                        setUser(null);
                    }
                })
                .finally(() => {
                    setLoading(false);
                });
        } else {
            setLoading(false);
        }
    }, []);

    const login = async (credentials) => {
        try {
            const response = await apiLogin(credentials);
            console.log('🔍 Login response:', response.data);
            
            if (response.data.success) {
                const { token, user } = response.data.data;
                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(user));
                setUser(user);
                return { success: true };
            }
            return { success: false, message: response.data.message };
        } catch (error) {
            console.error('❌ Login error:', error);
            return {
                success: false,
                message: error.response?.data?.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ'
            };
        }
    };

    const loginFacebook = async (response) => {
        console.log(response);
        if (response.id) {
            const result = await facebookAuth({
                token: response.accessToken,
                userInfo: {
                    email: response.email || `${response.id}@facebook.com`,
                    firstName: response.name || '',
                    lastName: response.name || '',
                    profileImage: response.picture?.data?.url || '',
                    id: response.id
                }
            });
            const data = result.data.data
            if (data) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                setUser(data.user);
                //  setUser(user);  
                return data
            } else {
                return null
            }
        }

    };

    const register = async (userData) => {
        try {
            const response = await apiRegister(userData);
            if (response.data.success) {
                return { success: true };
            }
            return { success: false, message: response.data.message };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'เกิดข้อผิดพลาดในการลงทะเบียน'
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    const value = {
        user,
        setUser,
        loading,
        login,
        loginFacebook,
        register,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;