import React from 'react';
import { Alert } from 'antd';

class ChartErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Chart Error:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <Alert
                    message="ไม่สามารถแสดงกราฟได้"
                    description="เกิดข้อผิดพลาดในการโหลดข้อมูลกราฟ กรุณาลองใหม่อีกครั้ง"
                    type="warning"
                    showIcon
                />
            );
        }

        return this.props.children;
    }
}

export default ChartErrorBoundary; 