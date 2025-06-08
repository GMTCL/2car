import { createContext, useState, useContext, useEffect } from 'react';
import { login as apiLogin, register as apiRegister, getProfile } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            getProfile()
                .then(response => {
                    if (response.data.status) {
                        setUser(response.data.response);
                    }
                })
                .catch(error => {
                    console.error('Error fetching profile:', error);
                    localStorage.removeItem('token');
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
            if (response.data.status) {
                const { token, user } = response.data.response;
                localStorage.setItem('token', token);
                setUser(user);
                return { success: true };
            }
            return { success: false, message: response.data.msg };
        } catch (error) {
            return { 
                success: false, 
                message: error.response?.data?.msg || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ'
            };
        }
    };

    const register = async (userData) => {
        try {
            const response = await apiRegister(userData);
            if (response.data.status) {
                return { success: true };
            }
            return { success: false, message: response.data.msg };
        } catch (error) {
            return { 
                success: false, 
                message: error.response?.data?.msg || 'เกิดข้อผิดพลาดในการลงทะเบียน'
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    const value = {
        user,
        loading,
        login,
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