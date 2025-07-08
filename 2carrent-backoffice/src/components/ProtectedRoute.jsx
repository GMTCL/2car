'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

export default function ProtectedRoute({ children }) {
    const router = useRouter();
    const { user, loading } = useAuth();

    useEffect(() => {
        // ตรวจสอบเฉพาะฝั่ง client
        if (typeof window !== 'undefined') {
            const user = JSON.parse(localStorage.getItem('user'));
            if (!user || !user.token) {
                router.push('/login');
            }
        }
    }, [router]);

    if (loading) {
        return <LoadingSpinner message="กำลังตรวจสอบสิทธิ์การเข้าถึง..." />;
    }

    if (!user) {
        // This should not happen as AuthProvider should redirect to login
        // But just in case, we'll show a message
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                        ไม่มีสิทธิ์เข้าถึง
                    </h2>
                    <p className="text-gray-600">
                        กรุณาเข้าสู่ระบบเพื่อเข้าถึงหน้านี้
                    </p>
                </div>
            </div>
        );
    }

    return children;
} 