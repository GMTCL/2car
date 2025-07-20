import React, { createContext, useContext, useState, useEffect } from 'react';
import { login as loginApi, register as registerApi, getProfile, facebookAuth } from '../services/api';
import { log } from '../utils/logger.js';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

  // Check authentication status on app load
    useEffect(() => {
    const checkAuth = async () => {
        const token = localStorage.getItem('token');
        if (token) {
        try {
          log('🔑 Checking authentication status...');
          const response = await getProfile();
          log('👤 Profile response:', response.data);
          setUser(response.data.user);
        } catch (error) {
          if (error.response?.status === 401) {
            log('❌ Profile check failed:', error.response.data.message);
                        localStorage.removeItem('token');
            setUser(null);
          } else if (error.code === 'ECONNABORTED') {
            log('⏰ Request timeout - keeping user logged in');
            // Keep user logged in on timeout
          } else if (error.code === 'ERR_NETWORK') {
            log('🌐 Network error - keeping user logged in');
            // Keep user logged in on network error
                    } else {
            log('🚪 Authentication error - logging out');
                        localStorage.removeItem('token');
                        setUser(null);
                    }
        }
      }
                    setLoading(false);
    };

    checkAuth();
    }, []);

    const login = async (credentials) => {
        try {
      const response = await loginApi(credentials);
      log('🔍 Login response:', response.data);
            
      if (response.data.status) {
        const { token, user } = response.data;
                localStorage.setItem('token', token);
                setUser(user);
        return { success: true, user };
      } else {
        return { success: false, message: response.data.msg };
            }
        } catch (error) {
      log(error);
      if (error.response?.data?.msg) {
        return { success: false, message: error.response.data.msg };
      } else if (error.data?.msg) {
        return { success: false, message: error.data.msg };
      } else {
        return { success: false, message: 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ' };
      }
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
            const response = await registerApi(userData);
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

export default AuthContext;