import React from 'react';
import { Button, Space } from 'antd';

export default function StatusFilter({ currentStatus, onStatusChange }) {
    return (
        <div className="mt-4 mb-5">
            <Space size="middle">
                <span className="text-gray-700">กรองตาม:</span>
                <Button 
                    type={currentStatus === 'all' ? 'primary' : 'default'} 
                    onClick={() => onStatusChange('all')}
                >
                    ทั้งหมด
                </Button>
                <Button 
                    type={currentStatus === 'active' ? 'primary' : 'default'} 
                    onClick={() => onStatusChange('active')}
                >
                    กำลังใช้งาน
                </Button>
                <Button 
                    type={currentStatus === 'overdue' ? 'primary' : 'default'} 
                    danger={currentStatus === 'overdue'}
                    onClick={() => onStatusChange('overdue')}
                >
                    เลยกำหนดคืน
                </Button>
                <Button 
                    type={currentStatus === 'completed' ? 'primary' : 'default'} 
                    onClick={() => onStatusChange('completed')}
                >
                    คืนรถแล้ว
                </Button>
            </Space>
        </div>
    );
}