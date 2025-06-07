import { createContext, useState, useContext, useEffect } from 'react';
import { api, login as loginApi, register as registerApi, getProfile } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // เช็คว่ามีการล็อกอินอยู่หรือไม่เมื่อโหลดแอพ
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('authToken');
        
        if (token) {
          // ตรวจสอบ token กับ API
          const response = await getProfile();
          setCurrentUser(response.data.user);
          setError(null);
        }
      } catch (err) {
        console.error('Authentication error:', err);
        localStorage.removeItem('authToken');
        setError('การล็อกอินหมดอายุ กรุณาล็อกอินใหม่');
        setCurrentUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // ฟังก์ชันล็อกอิน
  const login = async (email, password, rememberMe = false) => {
    setLoading(true);
    setError(null);
    try {
      console.log('Logging in with email:', email);
      
      const loginData = { 
        email: email.trim().toLowerCase(), 
        password 
      };
      
      console.log('Login data being sent:', loginData);
      
      const response = await loginApi(loginData);
      console.log('Login response:', response.data);
      
      const { token, user } = response.data;
      
      if (rememberMe) {
        localStorage.setItem('authToken', token);
      } else {
        sessionStorage.setItem('authToken', token);
      }
      
      setCurrentUser(user);
      return user;
    } catch (err) {
      console.error('Login error details:', err);
      
      // Log more details about the error
      if (err.response) {
        console.error('Error status:', err.response.status);
        console.error('Error data:', err.response.data);
      }
      
      const errorMessage = err.response?.data?.message || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ฟังก์ชันลงทะเบียน
  const register = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      console.log('Registering user with data:', userData);
      
      // Format the data exactly as the backend expects it
      const formattedData = {
        firstName: userData.firstName.trim(),
        lastName: userData.lastName.trim(),
        email: userData.email.trim().toLowerCase(),
        password: userData.password,
        phone: userData.phone.trim()
      };
      
      console.log('Formatted registration data:', formattedData);
      
      const response = await registerApi(formattedData);
      console.log('Registration response:', response.data);
      
      const { token, user } = response.data;
      
      localStorage.setItem('authToken', token);
      setCurrentUser(user);
      return user;
    } catch (err) {
      console.error('Registration error details:', err);
      
      // Log more details about the error
      if (err.response) {
        console.error('Error status:', err.response.status);
        console.error('Error data:', err.response.data);
      }
      
      const errorMessage = err.response?.data?.message || 'เกิดข้อผิดพลาดในการลงทะเบียน';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ฟังก์ชันล็อกเอาท์
  const logout = () => {
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('authToken');
    setCurrentUser(null);
  };

  // ฟังก์ชันอัปเดตโปรไฟล์
  const updateProfile = async (profileData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.put('/auth/profile', profileData);
      setCurrentUser(response.data.user);
      return response.data.user;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'เกิดข้อผิดพลาดในการอัปเดตข้อมูล';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // ฟังก์ชันเปลี่ยนรหัสผ่าน
  const changePassword = async (currentPassword, newPassword) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.put('/auth/change-password', {
        currentPassword,
        newPassword
      });
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'เกิดข้อผิดพลาดในการเปลี่ยนรหัสผ่าน';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const value = {
    currentUser,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    changePassword
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};