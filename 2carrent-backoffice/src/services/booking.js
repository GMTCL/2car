import axios from './axios'


export const serviceGetBookingAll = async (options = {}) => {
    try {
        console.log('🔍 serviceGetBookingAll - options:', options);
        const { page, limit, search, getAll = false } = options;
        const params = getAll ? { all: true } : { page, limit, search };
        console.log('🔍 serviceGetBookingAll - params:', params);
        
        const response = await axios.get('/admins/booking', { params });
        console.log('✅ serviceGetBookingAll - response:', response.data);
        return response;
    } catch (error) {
        console.error('❌ serviceGetBookingAll - error:', error);
        throw error;
    }
}

export const serviceGetBookingById = async (booking_id) => {
    try {
        console.log('🔍 serviceGetBookingById - booking_id:', booking_id);
        const response = await axios.get(`/admins/booking/${booking_id}`);
        console.log('✅ serviceGetBookingById - response:', response.data);
        return response;
    } catch (error) {
        console.error('❌ serviceGetBookingById - error:', error);
        throw error;
    }
}

export const serviceCreateBooking = async (body) => {
    try {
        console.log('🔍 serviceCreateBooking - body:', body);
        const response = await axios.post(`/admins/booking`, body);
        console.log('✅ serviceCreateBooking - response:', response.data);
        return response;
    } catch (error) {
        console.error('❌ serviceCreateBooking - error:', error);
        throw error;
    }
}

export const serviceUpdateBooking = async (body, booking_id) => {
    const formData = new FormData();
    for (const key in body) {
        formData.append(key, body[key]);
    }
    try {
        const response = await axios.patch(`/booking/${booking_id}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}

export const serviceDeleteBooking = async (booking_id) => {
    try {
        const response = await axios.delete(`/booking/${booking_id}`);
        return response;
    } catch (error) {
        console.error('Error sending slip:', error);
        throw error;
    }
}

// New methods for booking status management
export const serviceGetPendingBookings = async (options = {}) => {
    try {
        console.log('🔍 serviceGetPendingBookings - options:', options);
        const { page, limit, search } = options;
        const params = { page, limit, search };
        console.log('🔍 serviceGetPendingBookings - params:', params);
        
        const response = await axios.get('/admins/booking/pending/list', { params });
        console.log('✅ serviceGetPendingBookings - response:', response.data);
        return response;
    } catch (error) {
        console.error('❌ serviceGetPendingBookings - error:', error);
        throw error;
    }
}

export const serviceApproveBooking = async (booking_id, admin_notes = '') => {
    try {
        console.log('🔍 serviceApproveBooking - booking_id:', booking_id);
        const response = await axios.post(`/admins/booking/${booking_id}/approve`, {
            admin_notes
        });
        console.log('✅ serviceApproveBooking - response:', response.data);
        return response;
    } catch (error) {
        console.error('❌ serviceApproveBooking - error:', error);
        throw error;
    }
}

export const serviceRejectBooking = async (booking_id, admin_notes = '', rejection_reason = '') => {
    try {
        console.log('🔍 serviceRejectBooking - booking_id:', booking_id);
        const response = await axios.post(`/admins/booking/${booking_id}/reject`, {
            admin_notes,
            rejection_reason
        });
        console.log('✅ serviceRejectBooking - response:', response.data);
        return response;
    } catch (error) {
        console.error('❌ serviceRejectBooking - error:', error);
        throw error;
    }
}

export const serviceCompleteBooking = async (booking_id, admin_notes = '') => {
    try {
        console.log('🔍 serviceCompleteBooking - booking_id:', booking_id);
        const response = await axios.post(`/admins/booking/${booking_id}/complete`, {
            admin_notes
        });
        console.log('✅ serviceCompleteBooking - response:', response.data);
        return response;
    } catch (error) {
        console.error('❌ serviceCompleteBooking - error:', error);
        throw error;
    }
}

export const serviceCancelBooking = async (booking_id, admin_notes = '', cancellation_reason = '') => {
    try {
        console.log('🔍 serviceCancelBooking - booking_id:', booking_id);
        const response = await axios.post(`/admins/booking/${booking_id}/cancel`, {
            admin_notes,
            cancellation_reason
        });
        console.log('✅ serviceCancelBooking - response:', response.data);
        return response;
    } catch (error) {
        console.error('❌ serviceCancelBooking - error:', error);
        throw error;
    }
}

export const serviceUpdateBookingStatus = async (booking_id, status, admin_notes = '') => {
    try {
        console.log('🔍 serviceUpdateBookingStatus - booking_id:', booking_id, 'status:', status);
        const response = await axios.patch(`/admins/booking/${booking_id}/status`, {
            status,
            admin_notes
        });
        console.log('✅ serviceUpdateBookingStatus - response:', response.data);
        return response;
    } catch (error) {
        console.error('❌ serviceUpdateBookingStatus - error:', error);
        throw error;
    }
}

export const serviceGetBookingStats = async () => {
    try {
        console.log('🔍 serviceGetBookingStats');
        const response = await axios.get('/admins/booking/stats');
        console.log('✅ serviceGetBookingStats - response:', response.data);
        return response;
    } catch (error) {
        console.error('❌ serviceGetBookingStats - error:', error);
        throw error;
    }
}

// แก้ไขเป็นเวอร์ชันจำลองข้อมูล (Mock Data) ที่รองรับการจองหลายรายการในวันเดียวกัน
export const serviceGetCarBookings = async (car_id) => {
    try {
        // จำลองเวลารอการตอบกลับ
        await new Promise(resolve => setTimeout(resolve, 500));

        // สร้างวันที่ปัจจุบัน
        const currentDate = new Date();
        const currentMonth = currentDate.getMonth();
        const currentYear = currentDate.getFullYear();

        // สร้างข้อมูลจำลองสำหรับการจองในเดือนปัจจุบัน
        const mockBookings = [
            // การจองปกติหลายวัน
            {
                booking_id: 1001,
                car_id: car_id,
                customer_name: 'คุณสมชาย ใจดี',
                rental_start_date: new Date(currentYear, currentMonth, 5).toISOString(),
                rental_end_date: new Date(currentYear, currentMonth, 8).toISOString(),
                pickup_time: '09:00',
                return_time: '18:00',
                booking_code: 'BK001',
                status: 'confirmed'
            },
            {
                booking_id: 1002,
                car_id: car_id,
                customer_name: 'คุณสุดา รักดี',
                rental_start_date: new Date(currentYear, currentMonth, 12).toISOString(),
                rental_end_date: new Date(currentYear, currentMonth, 15).toISOString(),
                pickup_time: '10:00',
                return_time: '17:00',
                booking_code: 'BK002',
                status: 'confirmed'
            },

            // จองวันเดียวกันแต่คนละช่วงเวลา - วันที่ 20
            {
                booking_id: 1003,
                car_id: car_id,
                customer_name: 'คุณมานะ พยายาม',
                rental_start_date: new Date(currentYear, currentMonth, 20).toISOString(),
                rental_end_date: new Date(currentYear, currentMonth, 20).toISOString(),
                pickup_time: '09:00',
                return_time: '13:00', // ช่วงเช้า
                booking_code: 'BK003-1',
                status: 'confirmed'
            },
            {
                booking_id: 1004,
                car_id: car_id,
                customer_name: 'คุณวิภา สุขสันต์',
                rental_start_date: new Date(currentYear, currentMonth, 20).toISOString(),
                rental_end_date: new Date(currentYear, currentMonth, 20).toISOString(),
                pickup_time: '14:00',
                return_time: '19:00', // ช่วงบ่าย
                booking_code: 'BK003-2',
                status: 'confirmed'
            },

            // จองวันเดียวกันแต่คนละช่วงเวลา - วันที่ 25
            {
                booking_id: 1005,
                car_id: car_id,
                customer_name: 'คุณทรงพล วงศ์สกุล',
                rental_start_date: new Date(currentYear, currentMonth, 25).toISOString(),
                rental_end_date: new Date(currentYear, currentMonth, 25).toISOString(),
                pickup_time: '08:00',
                return_time: '12:00', // ช่วงเช้า
                booking_code: 'BK004-1',
                status: 'confirmed'
            },
            {
                booking_id: 1006,
                car_id: car_id,
                customer_name: 'คุณนงนุช ใจงาม',
                rental_start_date: new Date(currentYear, currentMonth, 25).toISOString(),
                rental_end_date: new Date(currentYear, currentMonth, 25).toISOString(),
                pickup_time: '13:00',
                return_time: '17:00', // ช่วงบ่าย
                booking_code: 'BK004-2',
                status: 'confirmed'
            },
            {
                booking_id: 1007,
                car_id: car_id,
                customer_name: 'คุณสมศรี คงทน',
                rental_start_date: new Date(currentYear, currentMonth, 25).toISOString(),
                rental_end_date: new Date(currentYear, currentMonth, 25).toISOString(),
                pickup_time: '18:00',
                return_time: '22:00', // ช่วงเย็น
                booking_code: 'BK004-3',
                status: 'confirmed'
            },

            // เพิ่มการจองในเดือนถัดไป
            {
                booking_id: 1008,
                car_id: car_id,
                customer_name: 'คุณวีระ ชัยมงคล',
                rental_start_date: new Date(currentYear, currentMonth + 1, 3).toISOString(),
                rental_end_date: new Date(currentYear, currentMonth + 1, 7).toISOString(),
                pickup_time: '10:00',
                return_time: '18:00',
                booking_code: 'BK005',
                status: 'confirmed'
            }
        ];

        // สร้าง response แบบเดียวกับ API จริง
        return {
            status: true,
            message: 'Car bookings retrieved successfully',
            data: mockBookings
        };
    } catch (error) {
        console.error('Error fetching car bookings:', error);
        return {
            status: false,
            message: 'Failed to retrieve car bookings',
            data: []
        };
    }
};


export const serviceFilterCheckAvailability = async (body) => {
    try {
        console.log('🔍 serviceFilterCheckAvailability - body:', body);
        const response = await axios.post(`/admins/booking/check-availability`, body);
        console.log('✅ serviceFilterCheckAvailability - response:', response.data);
        return response;
    } catch (error) {
        console.error('❌ serviceFilterCheckAvailability - error:', error);
        throw error;
    }
}


