'use client';

import { useState, useEffect } from 'react';
import { Spin, message } from 'antd';
import { useAuth } from '@/context/AuthContext';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const { login, user, loading: authLoading } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

     const router = useRouter();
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
           console.log(result);
           
            if (result.success) {
                  router.push('/dashboard');
                message.success('เข้าสู่ระบบสำเร็จ');
                
                // Redirect will be handled by AuthProvider
            } else {

                setLoading(false);
                setError(result.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ');
            }
        } catch (error) {
            setLoading(false);
            setError(error.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ');
            console.log("Error:", error);
        }
    };

    // Show loading spinner while checking authentication status
    if (authLoading) {
        return <LoadingSpinner message="กำลังตรวจสอบสถานะการเข้าสู่ระบบ..." />;
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-md">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        เข้าสู่ระบบ
                    </h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                            <span className="block sm:inline">{error}</span>
                        </div>
                    )}
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <label htmlFor="email" className="sr-only">ชื่อผู้ใช้</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-[#ff6f08] focus:border-[#ff6f08] focus:z-10 sm:text-sm"
                                placeholder="อีเมล"
                                value={formData.email}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">รหัสผ่าน</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-[#ff6f08] focus:border-[#ff6f08] focus:z-10 sm:text-sm"
                                placeholder="รหัสผ่าน"
                                value={formData.password}
                                onChange={handleChange}
                                disabled={loading}
                            />
                        </div>
                    </div>
                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#ff6f08] hover:bg-[#e66600] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ff6f08] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="flex items-center">
                                    <Spin size="small" className="mr-2" />
                                    กำลังเข้าสู่ระบบ...
                                </span>
                            ) : (
                                'เข้าสู่ระบบ'
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
