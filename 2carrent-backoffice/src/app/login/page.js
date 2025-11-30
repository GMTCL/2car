'use client';

import { useState, useEffect } from 'react';
import { Spin, message } from 'antd';
import { useAuth } from '@/context/AuthContext';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function LoginPage() {
    const { login, user, loading: authLoading } = useAuth();
    const [formData, setFormData] = useState({
        email: '',  
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // ถ้า login แล้ว redirect ไป dashboard ทันที
    useEffect(() => {
        if (user) {
            // User is already authenticated, redirect will be handled by AuthProvider
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
    
        try {
            console.log('formData', formData);
            console.log('email', formData.email);
            console.log('password', formData.password);
            
            const result = await login(formData.email, formData.password);
            
            if (result.success) {
                message.success('เข้าสู่ระบบสำเร็จ');
                // Redirect will be handled by AuthProvider
            } else {
                setError(result.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ');
            }
        } catch (error) {
            setError(error.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ');
            console.log("Error:", error);
        } finally {
            setLoading(false);
        }
    };

    // Show loading spinner while checking authentication status
    if (authLoading) {
        return <LoadingSpinner message="กำลังตรวจสอบสถานะการเข้าสู่ระบบ..." />;
    }

    return (
        <div className="fixed inset-0 bg-gradient-to-br from-orange-500 to-orange-600 overflow-hidden flex items-center justify-center px-4">
            {/* Card with logo and form */}
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden">
                {/* Logo section */}
                <div className="bg-gradient-to-b from-orange-50 to-white px-12 pt-12 pb-8 flex flex-col items-center">
                    <div className="flex justify-center mb-6 bg-white rounded-full p-6 border-4 border-orange-100">
                        <img 
                            src="/logo.png" 
                            alt="2CarRent Logo" 
                            className="h-40 w-auto"
                        />
                    </div>
                    <p className="text-center text-gray-700 text-base font-medium">
                        ระบบจัดการแอดมิน
                    </p>
                </div>

                {/* Form content */}
                <div className="px-12 py-10">
                    <form className="space-y-8" onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm" role="alert">
                                <span className="block">{error}</span>
                            </div>
                        )}

                        <div className="space-y-6">
                            <div>
                                <label htmlFor="email" className="block text-base font-medium text-gray-700 mb-3">
                                    อีเมล
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    className="w-full px-5 py-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500 text-base"
                                    placeholder="กรุณากรอกอีเมล"
                                    value={formData.email}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-base font-medium text-gray-700 mb-3">
                                    รหัสผ่าน
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    className="w-full px-5 py-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-500 text-base"
                                    placeholder="กรุณากรอกรหัสผ่าน"
                                    value={formData.password}
                                    onChange={handleChange}
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 px-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold text-lg rounded-lg hover:from-orange-600 hover:to-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center">
                                    <Spin size="small" className="mr-2" />
                                    กำลังเข้าสู่ระบบ...
                                </span>
                            ) : (
                                'เข้าสู่ระบบ'
                            )}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <p className="text-gray-600 text-base">
                            ระบบจัดการ 2CarRent
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
