import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  FaUserEdit,
  FaKey,
  FaHistory,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaTimesCircle,
  FaCar,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaPhoneAlt
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { updateProfile as apiUpdateProfile } from '../services/api';

const Profile = () => {
  const { t } = useTranslation();
  const { user, loading, setUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [passwordVisibility, setPasswordVisibility] = useState({
    current: false,
    new: false,
    confirm: false
  });

  // Mock booking data for demonstration
  const [bookings] = useState([
    {
      id: 1,
      carName: 'Toyota Camry 2023',
      startDate: '2024-01-15',
      endDate: '2024-01-20',
      status: 'completed',
      totalAmount: 15000,
      location: 'กรุงเทพมหานคร'
    },
    {
      id: 2,
      carName: 'Honda Civic 2023',
      startDate: '2024-02-10',
      endDate: '2024-02-12',
      status: 'cancelled',
      totalAmount: 6000,
      location: 'เชียงใหม่'
    },
    {
      id: 3,
      carName: 'BMW X3 2023',
      startDate: '2024-03-05',
      endDate: '2024-03-08',
      status: 'active',
      totalAmount: 24000,
      location: 'ภูเก็ต'
    }
  ]);

  // Set initial form data when user data is loaded
  useEffect(() => {
    if (user) {
      console.log('🔄 Setting form data from user:', user);
      setFormData({
        firstName: user.first_name || '',
        lastName: user.last_name || '',
        email: user.email || '',
        phone: user.phone || ''
      });
    }
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 rounded-full border-4 border-orange-200 border-t-orange-600 animate-spin mx-auto"></div>
            <div className="absolute inset-0 w-16 h-16 rounded-full border-2 border-orange-100 border-b-orange-400 animate-spin mx-auto mt-2 animation-delay-150"></div>
          </div>
          <p className="mt-6 text-lg text-gray-600 font-medium">{t('profile.loading')}</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user && !loading) {
    return <Navigate to="/login" replace />;
  }

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({
      ...passwordData,
      [name]: value
    });
  };

  const togglePasswordVisibility = (field) => {
    setPasswordVisibility({
      ...passwordVisibility,
      [field]: !passwordVisibility[field]
    });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('🔄 Updating profile with data:', formData);
      const response = await apiUpdateProfile({
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone: formData.phone
      });
      
      if (response.data.success) {
        // Update user in context
        const updatedUser = { ...user, ...response.data.data };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        setMessage({ type: 'success', text: 'อัพเดตข้อมูลสำเร็จ' });
        setIsEditing(false);
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } else {
        setMessage({ type: 'error', text: response.data.message || 'เกิดข้อผิดพลาดในการอัพเดต' });
      }
    } catch (error) {
      console.error('❌ Profile update error:', error);
      setMessage({ type: 'error', text: error.response?.data?.message || 'เกิดข้อผิดพลาดในการอัพเดต' });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: t('profile.messages.passwordMismatch') });
      return;
    }

    try {
      // Implement password change API call
      setMessage({ type: 'success', text: t('profile.messages.passwordChangeSuccess') });
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: t('profile.messages.passwordChangeError') });
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <FaCheckCircle className="mr-1" />
            {t('profile.bookingStatus.completed')}
          </span>
        );
      case 'active':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            <FaCalendarAlt className="mr-1" />
            {t('profile.bookingStatus.active')}
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <FaTimesCircle className="mr-1" />
            {t('profile.bookingStatus.cancelled')}
          </span>
        );
      default:
        return null;
    }
  };

  // Get user display name
  const getUserDisplayName = () => {
    if (user?.first_name || user?.last_name) {
      return `${user.first_name || ''} ${user.last_name || ''}`.trim();
    }
    return user?.email?.split('@')[0] || 'User';
  };

  const getUserInitial = () => {
    const name = getUserDisplayName();
    return name.charAt(0).toUpperCase();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 pt-20 via-amber-50 to-yellow-50">
      <div className="max-w-6xl mx-auto pt-8 pb-12 px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{t('profile.title')}</h1>
          <p className="text-gray-600">{t('profile.subtitle')}</p>
        </div>

        {/* Message Alert */}
        {message.text && (
          <div className={`mb-8 p-4 rounded-lg shadow-sm border-l-4 ${message.type === 'success'
              ? 'bg-green-50 border-green-400 text-green-800'
              : 'bg-red-50 border-red-400 text-red-800'
            } transition-all duration-300 ease-in-out`}>
            <div className="flex items-center">
              {message.type === 'success' ? (
                <FaCheckCircle className="mr-3 text-green-400" />
              ) : (
                <FaTimesCircle className="mr-3 text-red-400" />
              )}
              <span className="font-medium">{message.text}</span>
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
              {/* Profile Card */}
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-8 text-white text-center">
                <div className="relative inline-block">
                  <div className="w-24 h-24 rounded-full bg-white bg-opacity-20 flex items-center justify-center mx-auto mb-4 text-4xl font-bold backdrop-blur-sm border-2 border-white border-opacity-30">
                    {getUserInitial()}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-400 rounded-full border-3 border-white flex items-center justify-center">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-1">{getUserDisplayName()}</h3>
                <p className="text-orange-100 text-sm">{user?.email}</p>
                {user?.role && (
                  <span className="inline-block mt-2 px-3 py-1 bg-white bg-opacity-20 rounded-full text-xs font-medium">
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </span>
                )}
              </div>

              {/* Navigation */}
              <div className="p-6">
                <div className="space-y-2">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-200 flex items-center ${activeTab === 'profile'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md transform scale-105'
                        : 'hover:bg-gray-50 text-gray-700 hover:text-orange-600'
                      }`}
                  >
                    <FaUserEdit className="mr-3 text-lg" />
                    <span>{t('profile.tabs.profile')}</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('password')}
                    className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-200 flex items-center ${activeTab === 'password'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md transform scale-105'
                        : 'hover:bg-gray-50 text-gray-700 hover:text-orange-600'
                      }`}
                  >
                    <FaKey className="mr-3 text-lg" />
                    <span>{t('profile.tabs.password')}</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('bookings')}
                    className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-200 flex items-center ${activeTab === 'bookings'
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md transform scale-105'
                        : 'hover:bg-gray-50 text-gray-700 hover:text-orange-600'
                      }`}
                  >
                    <FaHistory className="mr-3 text-lg" />
                    <span>{t('profile.tabs.bookings')}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
              {/* Profile Info */}
              {activeTab === 'profile' && (
                <div className="p-8">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{t('profile.personalInfo.title')}</h2>
                      <p className="text-gray-600 mt-1">{t('profile.personalInfo.subtitle')}</p>
                    </div>
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${isEditing
                          ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 shadow-md hover:shadow-lg'
                        }`}
                    >
                      {isEditing ? 'ยกเลิก' : 'แก้ไข'}
                    </button>
                  </div>

                  <form onSubmit={handleProfileSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="flex items-center text-sm font-semibold text-gray-700">
                          <FaUser className="mr-2 text-orange-500" />
                          ชื่อ
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                          className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-200 ${!isEditing
                              ? 'bg-gray-50 border-gray-200 text-gray-600'
                              : 'border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 focus:outline-none'
                            }`}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="flex items-center text-sm font-semibold text-gray-700">
                          <FaUser className="mr-2 text-orange-500" />
                          นามสกุล
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleProfileChange}
                          disabled={!isEditing}
                          className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-200 ${!isEditing
                              ? 'bg-gray-50 border-gray-200 text-gray-600'
                              : 'border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 focus:outline-none'
                            }`}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-gray-700">
                        <FaEnvelope className="mr-2 text-orange-500" />
                        อีเมล
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        disabled={true} // Email should not be editable
                        className="w-full px-4 py-3 border-2 rounded-lg bg-gray-50 border-gray-200 text-gray-600"
                      />
                      <p className="text-xs text-gray-500">อีเมลไม่สามารถแก้ไขได้</p>
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-gray-700">
                        <FaPhone className="mr-2 text-orange-500" />
                        เบอร์โทรศัพท์
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleProfileChange}
                        disabled={!isEditing}
                        placeholder="0812345678"
                        className={`w-full px-4 py-3 border-2 rounded-lg transition-all duration-200 ${!isEditing
                            ? 'bg-gray-50 border-gray-200 text-gray-600'
                            : 'border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 focus:outline-none'
                          }`}
                      />
                    </div>

                    {isEditing && (
                      <div className="pt-6">
                        <button
                          type="submit"
                          className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-3 rounded-lg font-medium hover:from-orange-600 hover:to-amber-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                        >
                          บันทึกข้อมูล
                        </button>
                      </div>
                    )}
                  </form>
                </div>
              )}

              {/* Password Change */}
              {activeTab === 'password' && (
                <div className="p-8">
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">{t('profile.passwordChange.title')}</h2>
                    <p className="text-gray-600 mt-1">{t('profile.passwordChange.subtitle')}</p>
                  </div>

                  <form onSubmit={handlePasswordSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-gray-700">
                        <FaKey className="mr-2 text-orange-500" />
                        {t('profile.passwordChange.currentPassword')}
                      </label>
                      <div className="relative">
                        <input
                          type={passwordVisibility.current ? "text" : "password"}
                          name="currentPassword"
                          value={passwordData.currentPassword}
                          onChange={handlePasswordChange}
                          className="w-full px-4 py-3 pr-12 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 focus:outline-none transition-all duration-200"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => togglePasswordVisibility('current')}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-orange-500 transition-colors"
                        >
                          {passwordVisibility.current ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-gray-700">
                        <FaKey className="mr-2 text-orange-500" />
                        {t('profile.passwordChange.newPassword')}
                      </label>
                      <div className="relative">
                        <input
                          type={passwordVisibility.new ? "text" : "password"}
                          name="newPassword"
                          value={passwordData.newPassword}
                          onChange={handlePasswordChange}
                          className="w-full px-4 py-3 pr-12 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 focus:outline-none transition-all duration-200"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => togglePasswordVisibility('new')}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-orange-500 transition-colors"
                        >
                          {passwordVisibility.new ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 flex items-center">
                        <span className="w-2 h-2 bg-orange-400 rounded-full mr-2"></span>
                        {t('profile.passwordChange.passwordRequirement')}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center text-sm font-semibold text-gray-700">
                        <FaKey className="mr-2 text-orange-500" />
                        {t('profile.passwordChange.confirmPassword')}
                      </label>
                      <div className="relative">
                        <input
                          type={passwordVisibility.confirm ? "text" : "password"}
                          name="confirmPassword"
                          value={passwordData.confirmPassword}
                          onChange={handlePasswordChange}
                          className="w-full px-4 py-3 pr-12 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-200 focus:outline-none transition-all duration-200"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => togglePasswordVisibility('confirm')}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-orange-500 transition-colors"
                        >
                          {passwordVisibility.confirm ? <FaEyeSlash /> : <FaEye />}
                        </button>
                      </div>
                    </div>

                    <div className="pt-6">
                      <button
                        type="submit"
                        className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-3 rounded-lg font-medium hover:from-orange-600 hover:to-amber-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                      >
                        {t('profile.passwordChange.changeButton')}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Booking History */}
              {activeTab === 'bookings' && (
                <div className="p-8">
                  <div className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">{t('profile.bookingHistory.title')}</h2>
                    <p className="text-gray-600 mt-1">{t('profile.bookingHistory.subtitle')}</p>
                  </div>

                  {bookings.length > 0 ? (
                    <div className="space-y-4">
                      {bookings.map((booking) => (
                        <div
                          key={booking.id}
                          className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-200 bg-gradient-to-r from-white to-gray-50"
                        >
                          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                            <div className="flex items-center mb-2 md:mb-0">
                              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                                <FaCar className="text-orange-600 text-xl" />
                              </div>
                              <div>
                                <h3 className="font-bold text-lg text-gray-900">{booking.carName}</h3>
                                <div className="flex items-center text-sm text-gray-600">
                                  <FaMapMarkerAlt className="mr-1" />
                                  {booking.location}
                                </div>
                              </div>
                            </div>
                            {getStatusBadge(booking.status)}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div className="flex items-center text-gray-600">
                              <FaCalendarAlt className="mr-2 text-orange-500" />
                              <span>
                                {new Date(booking.startDate).toLocaleDateString('th-TH')} - {' '}
                                {new Date(booking.endDate).toLocaleDateString('th-TH')}
                              </span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <span className="font-medium text-orange-600">{t('profile.bookingHistory.price')}:</span>
                              <span className="ml-2 font-bold">฿{booking.totalAmount.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center text-gray-600">
                              <span className="font-medium text-orange-600">{t('profile.bookingHistory.bookingCode')}:</span>
                              <span className="ml-2 font-mono">#{booking.id.toString().padStart(6, '0')}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <FaCar className="text-gray-400 text-3xl" />
                      </div>
                      <h3 className="text-xl font-medium text-gray-900 mb-2">{t('profile.bookingHistory.noBookings')}</h3>
                      <p className="text-gray-600 mb-8">{t('profile.bookingHistory.noBookingsDesc')}</p>
                      <button
                        onClick={() => window.location.href = '/cars'}
                        className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-3 rounded-lg font-medium hover:from-orange-600 hover:to-amber-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                      >
                        {t('profile.bookingHistory.startRenting')}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;