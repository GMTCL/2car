'use client';

import { createContext, useState, useContext, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import authService from '../services/auth.service';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        checkAuthStatus();
    }, []);

    useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    setUser(JSON.parse(storedUser));
  }
}, []);
    // useEffect(() => {
    //     if (!loading) {
    //         handleRouteProtection();
    //     }
    // }, [loading, user, pathname]);

    const checkAuthStatus = async () => {
        try {
            const currentUser = authService.getCurrentUser();
            if (currentUser && authService.isAuthenticated()) {
                // Verify token is still valid by calling profile endpoint
                try {
                    const profileResponse = await authService.getProfile();
                    if (profileResponse.success) {
                        setUser(currentUser);
                    } else {
                        // Token is invalid, clear it
                        authService.logout();
                        setUser(null);
                    }
                } catch (error) {
                    // Token is invalid, clear it
                    authService.logout();
                    setUser(null);
                }
            } else {
                setUser(null);
            }
        } catch (error) {
            console.error('Error checking auth status:', error);
            authService.logout();
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const handleRouteProtection = () => {
        const isLoginPage = pathname === '/login';
         console.log(">>>>>>>>>>>>>>>>>>>>>>");
         console.log(user);
         
        if (!user && !isLoginPage) {
            // User is not authenticated and trying to access protected route
            router.push('/login');
        } else if (user && isLoginPage) {
            // User is authenticated and trying to access login page
            router.push('/dashboard');
        }
    };

    const login = async (email, password) => {
        try {
            // setLoading(true);
            const response = await authService.login(email, password);
            
            if (response.success) {
                setUser(response.data);
                // router.push('/dashboard');
                return { success: true };
            } else {
                return { success: false, message: response.message };
            }
        } catch (error) {
            return { 
                success: false, 
                message: error.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ'
            };
        }
    };

    const logout = () => {
        authService.logout();
        setUser(null);
        router.push('/login');
         handleRouteProtection();
    };

    const value = {
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user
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