import { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { FaCar, FaCalendarAlt, FaMapMarkerAlt, FaFileInvoiceDollar, FaCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { formatDate, formatCurrency } from '../utils/helpers';

const MyBookings = () => {
  const { currentUser, loading } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!currentUser) return;
      
      setIsLoading(true);
      try {
        // จำลองการเรียก API
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // ข้อมูลตัวอย่าง
        const mockBookings = [
          {
            id: 'B123456',
            carName: 'Toyota Yaris',
            carType: 'sedan',
            pickupDate: '2023-12-10T10:00:00',
            returnDate: '2023-12-15T10:00:00',
            location: 'กรุงเทพมหานคร',
            totalPrice: 5000,
            status: 'completed',
            bookedAt: '2023-12-01T14:30:00'
          },
          {
            id: 'B789012',
            carName: 'Honda City',
            carType: 'sedan',
            pickupDate: '2024-01-05T11:00:00',
            returnDate: '2024-01-10T11:00:00',
            location: 'เชียงใหม่',
            totalPrice: 6500,
            status: 'upcoming',
            bookedAt: '2023-12-20T09:15:00'
          }
        ];
        
        setBookings(mockBookings);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBookings();
  }, [currentUser]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto my-12 p-6 text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-600 border-opacity-50 mx-auto"></div>
        <p className="mt-4">กำลังโหลด...</p>
      </div>
    );
  }

  if (!currentUser && !loading) {
    return <Navigate to="/login" replace />;
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-green-600';
      case 'upcoming':
        return 'text-blue-600';
      case 'cancelled':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'เสร็จสิ้น';
      case 'upcoming':
        return 'กำลังจะถึง';
      case 'cancelled':
        return 'ยกเลิก';
      default:
        return status;
    }
  };

  return (
    <div className="max-w-6xl mx-auto my-12 p-6">
      <h1 className="text-3xl font-bold mb-6">การจองของฉัน</h1>
      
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
                    <h3 className="font-bold text-xl">{booking.carName}</h3>
                    <p className="text-gray-600">{booking.id}</p>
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
                      <p className="font-medium">{formatDate(booking.pickupDate)} - {formatDate(booking.returnDate)}</p>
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
                      <p className="font-medium">{formatCurrency(booking.totalPrice)}</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 flex flex-wrap gap-2">
                  <Link 
                    to={`/booking/${booking.id}`}
                    className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
                  >
                    ดูรายละเอียด
                  </Link>
                  
                  {booking.status === 'upcoming' && (
                    <button
                      className="px-4 py-2 border border-red-600 text-red-600 rounded-md hover:bg-red-50 transition-colors"
                    >
                      ยกเลิกการจอง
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