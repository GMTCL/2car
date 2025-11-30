'use client';

import { createContext, useState, useContext, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import authService from '../services/auth.service';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isRedirecting, setIsRedirecting] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            checkAuthStatus();
        }, 100); // Small delay to prevent immediate execution
        
        return () => clearTimeout(timeoutId);
    }, []);

    useEffect(() => {
        if (!loading) {
            handleRouteProtection();
        }
    }, [loading, user, pathname]);

    const checkAuthStatus = async () => {
        try {
            const currentUser = authService.getCurrentUser();
            if (currentUser && authService.isAuthenticated()) {
                // If user data exists in localStorage and token is valid, set user
                setUser(currentUser);
                console.log('User authenticated from localStorage');
            } else {
                console.log('No current user or not authenticated');
                setUser(null);
            }
        } catch (error) {
            console.error('Error checking auth status:', error);
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const handleRouteProtection = () => {
        const isLoginPage = pathname === '/login';
        const isPublicPage = pathname === '/login' || pathname === '/register';
        
        // Prevent infinite redirects by checking if we're already redirecting
        if (loading || isRedirecting) return;
        
        // Only redirect if user is authenticated and trying to access login page
        if (user && isLoginPage) {
            // User is authenticated and trying to access login page
            console.log('Redirecting to booking - user already authenticated');
            setIsRedirecting(true);
            router.replace('/booking');
            // Reset redirect flag after a delay
            setTimeout(() => setIsRedirecting(false), 1000);
        }
        // Don't redirect to login if user is not authenticated - let them access the page
        // They will see the login form and can login from there
    };

    const login = async (email, password) => {
        try {
            setLoading(true);
            const response = await authService.login(email, password);
            
            if (response.success) {
                setUser(response.data);
                router.push('/booking');
                return { success: true };
            } else {
                return { success: false, message: response.message };
            }
        } catch (error) {
            return { 
                success: false, 
                message: error.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ'
            };
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            // Clear all authentication data
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            sessionStorage.removeItem('token');
            sessionStorage.removeItem('user');
            
            // Clear any other auth-related data
            if (typeof window !== 'undefined') {
                // Clear all auth-related cookies
                document.cookie.split(";").forEach(function(c) { 
                    document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"); 
                });
            }
            
            setUser(null);
            setLoading(false);
            
            // Force redirect to login page
            window.location.href = '/login';
        } catch (error) {
            console.error('Logout error:', error);
            // Force redirect even if there's an error
            window.location.href = '/login';
        }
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