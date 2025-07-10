import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { FaCar, FaCalendarAlt, FaMapMarkerAlt, FaFileInvoiceDollar, FaCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { formatDate, formatCurrency } from '../utils/helpers';
import { getUserBookings, cancelUserBooking } from '../services/api';

const MyBookings = () => {
  const { user, loading } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cancellingBooking, setCancellingBooking] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user) return;
      
      setIsLoading(true);
      setError(null);
      
      // Debug: Check token and user
      const token = localStorage.getItem('token');
      console.log('🔍 Debug MyBookings:');
      console.log('   User:', user);
      console.log('   Token exists:', !!token);
      console.log('   Token preview:', token ? `${token.substring(0, 20)}...` : 'No token');
      
      try {
        const response = await getUserBookings();
        
        if (response.data.success) {
          setBookings(response.data.data);
        } else {
          setError(response.data.message || 'เกิดข้อผิดพลาดในการดึงข้อมูล');
        }
      } catch (error) {
        console.error('Error fetching bookings:', error);
        console.error('Error response:', error.response?.data);
        console.error('Error status:', error.response?.status);
        
        if (error.response?.status === 401) {
          setError('กรุณาเข้าสู่ระบบใหม่');
        } else {
          setError('ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  const handleCancelBooking = async (bookingCode) => {
    if (!confirm('คุณแน่ใจหรือไม่ที่จะยกเลิกการจองนี้?')) {
      return;
    }

    setCancellingBooking(bookingCode);
    try {
      const response = await cancelUserBooking(bookingCode);
      if (response.data.success) {
        // Update the booking status in the state
        setBookings(prevBookings => 
          prevBookings.map(booking => 
            booking.booking_code === bookingCode 
              ? { ...booking, status: 'cancelled' }
              : booking
          )
        );
        alert('ยกเลิกการจองสำเร็จ');
      } else {
        alert(response.data.message || 'เกิดข้อผิดพลาดในการยกเลิกการจอง');
      }
    } catch (error) {
      console.error('Error cancelling booking:', error);
      alert(error.response?.data?.message || 'เกิดข้อผิดพลาดในการยกเลิกการจอง');
    } finally {
      setCancellingBooking(null);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto my-12 p-6 text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-600 border-opacity-50 mx-auto"></div>
        <p className="mt-4">กำลังโหลด...</p>
      </div>
    );
  }

  if (!user && !loading) {
    return <Navigate to="/login" replace />;
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
      case 'เสร็จสิ้น':
        return 'text-green-600';
      case 'upcoming':
      case 'กำลังจะถึง':
      case 'active':
      case 'กำลังดำเนินการ':
        return 'text-blue-600';
      case 'cancelled':
      case 'ยกเลิก':
        return 'text-red-600';
      case 'pending':
      case 'รอดำเนินการ':
        return 'text-yellow-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'เสร็จสิ้น';
      case 'upcoming':
      case 'active':
        return 'กำลังดำเนินการ';
      case 'cancelled':
        return 'ยกเลิก';
      case 'pending':
        return 'รอดำเนินการ';
      default:
        return status;
    }
  };

  return (
    <div className="max-w-6xl mx-auto my-12 p-6">
      <h1 className="text-3xl font-bold mb-6">การจองของฉัน</h1>
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}
      
      {isLoading ? (
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-1/4 mx-auto"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
          </div>
        </div>
      ) : bookings.length > 0 ? (
        <div className="space-y-6">
          {bookings.map(booking => (
            <div key={booking.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-xl">{booking.car_name}</h3>
                    <p className="text-gray-600">รหัสการจอง: {booking.booking_code}</p>
                  </div>
                  <div className="flex items-center mt-2 md:mt-0">
                    <FaCircle className={`${getStatusColor(booking.status)} mr-2 text-sm`} />
                    <span className="font-medium">{getStatusText(booking.status)}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-start">
                    <FaCalendarAlt className="text-orange-600 mt-1 mr-2" />
                    <div>
                      <p className="text-sm text-gray-600">วันที่เช่า</p>
                      <p className="font-medium">
                        {formatDate(booking.pickup_date)} - {formatDate(booking.return_date)}
                      </p>
                      {booking.pickup_time && (
                        <p className="text-sm text-gray-500">
                          เวลา: {booking.pickup_time}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <FaMapMarkerAlt className="text-orange-600 mt-1 mr-2" />
                    <div>
                      <p className="text-sm text-gray-600">สถานที่รับรถ</p>
                      <p className="font-medium">{booking.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <FaFileInvoiceDollar className="text-orange-600 mt-1 mr-2" />
                    <div>
                      <p className="text-sm text-gray-600">ราคารวม</p>
                      <p className="font-medium">{formatCurrency(booking.total_price)}</p>
                      {booking.rental_days && (
                        <p className="text-sm text-gray-500">
                          {booking.rental_days} วัน
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex flex-wrap gap-2">
                  <Link 
                    to={`/booking/${booking.booking_code}`}
                    className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
                  >
                    ดูรายละเอียด
                  </Link>
                  
                  {(booking.status === 'pending' || booking.status === 'active' || booking.status === 'upcoming') && (
                    <button
                      onClick={() => handleCancelBooking(booking.booking_code)}
                      disabled={cancellingBooking === booking.booking_code}
                      className="px-4 py-2 border border-red-600 text-red-600 rounded-md hover:bg-red-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {cancellingBooking === booking.booking_code ? 'กำลังยกเลิก...' : 'ยกเลิกการจอง'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <FaCar className="text-gray-300 text-6xl mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">ยังไม่มีประวัติการจอง</h3>
          <p className="text-gray-600 mb-6">คุณยังไม่เคยจองรถกับเรา ค้นหารถเช่าและเริ่มการเดินทาง</p>
          <Link
            to="/cars"
            className="px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
          >
            ค้นหารถเช่า
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyBookings;