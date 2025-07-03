import { Spin } from 'antd';

export default function LoadingSpinner({ message = "กำลังโหลด..." }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="text-center">
                <Spin size="large" />
                <p className="mt-4 text-gray-600">{message}</p>
            </div>
        </div>
    );
} 