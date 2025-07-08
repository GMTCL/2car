import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { createGuestBooking, checkCarAvailability, calculateBookingPrice } from '../services/api';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  FaCar,
  FaCalendarAlt,
  FaInfoCircle,
  FaUser,
  FaIdCard,
  FaPhone,
  FaEnvelope,
  FaCcVisa,
  FaCcMastercard,
  FaShieldAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaLock,
  FaCreditCard,
  FaUniversity,
  FaQrcode,
  FaGift,
  FaArrowLeft,
  FaClock,
  FaMapMarkerAlt,
  FaHeadset,
  FaPercent,
  FaEye,
  FaSpinner,
  FaTags
} from 'react-icons/fa';

const Booking = () => {
  const { t } = useTranslation();
  const { carId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { carName, carPrice, pickupDate, returnDate, totalDays } = location.state || {};

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    idNumber: '',
    paymentMethod: 'credit',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    agreement: false,
    promotionCode: '',
    addOns: {
      insurance: false,
      gps: false,
      childSeat: false,
      driver: false
    }
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPromotionCode, setShowPromotionCode] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [promotionApplied, setPromotionApplied] = useState('');

  // Additional services
  const addOnServices = [
    {
      id: 'childSeat',
      name: t('booking.addOns.childSeat.name'),
      price: 0,
      description: t('booking.addOns.childSeat.description'),
      icon: FaShieldAlt
    },
  ];

  // ถ้าไม่มีข้อมูลรถที่ส่งมากับ state ให้ redirect ไปหน้ารายละเอียดรถ
  // if (!carName || !pickupDate || !returnDate) {
  //   return (
  //     <div className="min-h-screen bg-gray-50 flex items-center justify-center">
  //       <motion.div
  //         className="text-center max-w-md mx-auto px-6"
  //         initial={{ opacity: 0, y: 20 }}
  //         animate={{ opacity: 1, y: 0 }}
  //         transition={{ duration: 0.6 }}
  //       >
  //         <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
  //           <FaTimesCircle className="text-4xl text-red-500" />
  //         </div>
  //         <h1 className="text-3xl font-bold mb-4 text-gray-900">ข้อมูลการจองไม่ครบถ้วน</h1>
  //         <p className="mb-8 text-gray-600 leading-relaxed">
  //           กรุณาย้อนกลับไปเลือกรถและวันที่ต้องการเช่าอีกครั้ง
  //         </p>
  //         <motion.button
  //           onClick={() => navigate(`/cars/${carId}`)}
  //           className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
  //           whileHover={{ scale: 1.05 }}
  //           whileTap={{ scale: 0.95 }}
  //         >
  //           กลับไปหน้ารายละเอียดรถ
  //         </motion.button>
  //       </motion.div>
  //     </div>
  //   );
  // }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name.startsWith('addOns.')) {
      const addOnId = name.split('.')[1];
      setFormData({
        ...formData,
        addOns: {
          ...formData.addOns,
          [addOnId]: checked
        }
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === 'checkbox' ? checked : value
      });
    }

    // ลบ error เมื่อมีการแก้ไขข้อมูล
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: null
      });
    }
  };

  const applyPromotionCode = () => {
    const code = formData.promotionCode.toUpperCase();

    // จำลองการตรวจสอบรหัสโปรโมชั่น
    if (code === 'SAVE10') {
      const baseTotal = (carPrice * totalDays) + calculateAddOnTotal();
      setDiscount(baseTotal * 0.1);
      setPromotionApplied(t('booking.promotion.codes.save10'));
    } else if (code === 'SAVE20') {
      const baseTotal = (carPrice * totalDays) + calculateAddOnTotal();
      setDiscount(baseTotal * 0.2);
      setPromotionApplied(t('booking.promotion.codes.save20'));
    } else if (code === 'NEWUSER') {
      setDiscount(500);
      setPromotionApplied(t('booking.promotion.codes.newUser'));
    } else {
      setDiscount(0);
      setPromotionApplied('');
      alert(t('booking.promotion.invalidCode'));
    }
  };

  const calculateAddOnTotal = () => {
    return addOnServices.reduce((total, service) => {
      return formData.addOns[service.id] ? total + (service.price * totalDays) : total;
    }, 0);
  };

  const calculateTotal = () => {
    const carTotal = carPrice * totalDays;
    const addOnTotal = calculateAddOnTotal();
    return carTotal + addOnTotal - discount;
  };

  const validateForm = () => {
    const newErrors = {};

    // ตรวจสอบข้อมูลส่วนตัว
    if (!formData.firstName.trim()) newErrors.firstName = t('booking.personalInfo.errors.firstName');
    if (!formData.lastName.trim()) newErrors.lastName = t('booking.personalInfo.errors.lastName');
    if (!formData.email.trim()) {
      newErrors.email = t('booking.personalInfo.errors.email');
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t('booking.personalInfo.errors.emailInvalid');
    }
    if (!formData.phone.trim()) {
      newErrors.phone = t('booking.personalInfo.errors.phone');
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[- ]/g, ''))) {
      newErrors.phone = t('booking.personalInfo.errors.phoneInvalid');
    }
    if (!formData.idNumber.trim()) newErrors.idNumber = t('booking.personalInfo.errors.idNumber');

    // ตรวจสอบข้อมูลบัตรเครดิต/เดบิต
    if (formData.paymentMethod === 'credit') {
      if (!formData.cardNumber.trim()) {
        newErrors.cardNumber = t('booking.payment.creditCard.errors.cardNumber');
      } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/[- ]/g, ''))) {
        newErrors.cardNumber = t('booking.payment.creditCard.errors.cardNumberInvalid');
      }
      if (!formData.cardName.trim()) newErrors.cardName = t('booking.payment.creditCard.errors.cardName');
      if (!formData.expiry.trim()) {
        newErrors.expiry = t('booking.payment.creditCard.errors.expiry');
      } else if (!/^\d{2}\/\d{2}$/.test(formData.expiry)) {
        newErrors.expiry = t('booking.payment.creditCard.errors.expiryInvalid');
      }
      if (!formData.cvv.trim()) {
        newErrors.cvv = t('booking.payment.creditCard.errors.cvv');
      } else if (!/^\d{3,4}$/.test(formData.cvv)) {
        newErrors.cvv = t('booking.payment.creditCard.errors.cvvInvalid');
      }
    }

    // ตรวจสอบการยอมรับเงื่อนไข
    if (!formData.agreement) {
      newErrors.agreement = t('booking.terms.error');
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ตรวจสอบข้อมูล
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // เลื่อนไปยัง error แรก
      const firstErrorField = document.querySelector(`[name="${Object.keys(newErrors)[0]}"]`);
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // แสดง loading
    setIsSubmitting(true);

    try {
      // ส่งข้อมูลการจองไปยัง API
      const bookingData = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone_number: formData.phone,
        id_card_number: formData.idNumber,
        id_type: 'id_card',
        pickup_time: '10:00:00', // Default time
        return_time: '10:00:00', // Default time
        pickup_location: 'กรุงเทพมหานคร', // Default location
        car_model_id: parseInt(carId),
        rental_start_date: pickupDate,
        rental_end_date: returnDate,
        addons: Object.keys(formData.addOns).filter(key => formData.addOns[key]).map(key => ({
          type: key,
          name: key === 'childSeat' ? 'Child Seat' : key,
          price: key === 'childSeat' ? 300 : 0,
          quantity: 1
        })),
        promotion_code: formData.promotionCode || null
      };

      const response = await createGuestBooking(bookingData);
      
      if (response.data.status) {
        navigate('/booking-success', {
          state: {
            bookingRef: response.data.data.booking_code,
            carName,
            pickupDate,
            returnDate,
            totalDays,
            totalPrice: response.data.data.total_price,
            customerName: `${formData.firstName} ${formData.lastName}`,
            customerEmail: formData.email,
            customerPhone: formData.phone,
            addOns: formData.addOns,
            promotionApplied,
            discount: response.data.data.discount || 0
          }
        });
      } else {
        alert('เกิดข้อผิดพลาดในการจอง: ' + response.data.msg);
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert('เกิดข้อผิดพลาดในการจอง กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center">
            <motion.button
              onClick={() => navigate(-1)}
              className="mr-4 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05, x: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaArrowLeft className="text-gray-600" />
            </motion.button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{t('booking.page.title')}</h1>
              <p className="text-gray-600 mt-1">{t('booking.page.subtitle')}</p>
            </div>
          </div>

          <div className="flex items-center text-orange-600 bg-orange-50 px-4 py-2 rounded-xl">
            <FaHeadset className="mr-2" />
            <span className="font-medium">{t('booking.page.help')}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking form */}
          <div className="lg:col-span-2 space-y-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal information */}
              <motion.div
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h2 className="text-2xl font-bold mb-6 flex items-center text-gray-900">
                  <div className="bg-orange-100 p-3 rounded-full mr-4">
                    <FaUser className="text-orange-600 text-xl" />
                  </div>
                  {t('booking.personalInfo.title')}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">{t('booking.personalInfo.firstName')}</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 ${errors.firstName ? 'border-red-500' : ''}`}
                      placeholder={t('booking.personalInfo.placeholders.firstName')}
                    />
                    {errors.firstName && (
                      <motion.p
                        className="text-red-500 text-sm mt-1 flex items-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <FaTimesCircle className="mr-1" />
                        {t('booking.personalInfo.errors.firstName')}
                      </motion.p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">{t('booking.personalInfo.lastName')}</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 ${errors.lastName ? 'border-red-500' : ''}`}
                      placeholder={t('booking.personalInfo.placeholders.lastName')}
                    />
                    {errors.lastName && (
                      <motion.p
                        className="text-red-500 text-sm mt-1 flex items-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <FaTimesCircle className="mr-1" />
                        {t('booking.personalInfo.errors.lastName')}
                      </motion.p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">{t('booking.personalInfo.email')}</label>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 ${errors.email ? 'border-red-500' : ''}`}
                        placeholder={t('booking.personalInfo.placeholders.email')}
                      />
                      <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                    {errors.email && (
                      <motion.p
                        className="text-red-500 text-sm mt-1 flex items-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <FaTimesCircle className="mr-1" />
                        {errors.email}
                      </motion.p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">{t('booking.personalInfo.phone')}</label>
                    <div className="relative">
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 ${errors.phone ? 'border-red-500' : ''}`}
                        placeholder={t('booking.personalInfo.placeholders.phone')}
                      />
                      <FaPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                    {errors.phone && (
                      <motion.p
                        className="text-red-500 text-sm mt-1 flex items-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <FaTimesCircle className="mr-1" />
                        {errors.phone}
                      </motion.p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-gray-700 mb-2 font-medium">{t('booking.personalInfo.idNumber')}</label>
                    <div className="relative">
                      <input
                        type="text"
                        name="idNumber"
                        value={formData.idNumber}
                        onChange={handleChange}
                        className={`w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 ${errors.idNumber ? 'border-red-500' : ''}`}
                        placeholder={t('booking.personalInfo.placeholders.idNumber')}
                      />
                      <FaIdCard className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                    {errors.idNumber && (
                      <motion.p
                        className="text-red-500 text-sm mt-1 flex items-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <FaTimesCircle className="mr-1" />
                        {t('booking.personalInfo.errors.idNumber')}
                      </motion.p>
                    )}
                  </div>
                </div>
              </motion.div>

              {/* Additional Services */}
              <motion.div
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h2 className="text-2xl font-bold mb-6 flex items-center text-gray-900">
                  <div className="bg-orange-100 p-3 rounded-full mr-4">
                    <FaGift className="text-orange-600 text-xl" />
                  </div>
                  {t('booking.addOns.title')}
                  <span className="ml-3 bg-orange-100 text-orange-600 text-sm px-3 py-1 rounded-full">
                    {t('booking.addOns.subtitle')}
                  </span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addOnServices.map((service, index) => (
                    <motion.div
                      key={service.id}
                      className={`relative p-6 border-2 rounded-xl transition-all duration-300 cursor-pointer ${formData.addOns[service.id]
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 hover:border-orange-300 hover:shadow-md'
                        }`}
                      onClick={() => handleChange({
                        target: {
                          name: `addOns.${service.id}`,
                          type: 'checkbox',
                          checked: !formData.addOns[service.id]
                        }
                      })}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      {service.popular && (
                        <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                          ยอดนิยม
                        </div>
                      )}

                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center">
                          <div className={`p-2 rounded-lg mr-3 ${formData.addOns[service.id] ? 'bg-orange-500' : 'bg-gray-200'}`}>
                            <service.icon className={`text-lg ${formData.addOns[service.id] ? 'text-white' : 'text-gray-600'}`} />
                          </div>
                          <span className="font-semibold text-lg">{t(`booking.addOns.${service.id}.name`)}</span>
                        </div>
                        <input
                          type="checkbox"
                          name={`addOns.${service.id}`}
                          checked={formData.addOns[service.id]}
                          onChange={handleChange}
                          className="w-5 h-5 text-orange-600 rounded"
                        />
                      </div>

                      <p className="text-sm text-gray-600 mb-3 leading-relaxed">{t(`booking.addOns.${service.id}.description`)}</p>

                      <div className="flex items-center justify-between">
                        <div className="text-orange-600 font-bold text-lg">
                          {t(`booking.addOns.${service.id}.pricePerDay`, { price: service.price.toLocaleString() })}
                        </div>
                        <div className="text-sm text-gray-500">
                          {t(`booking.addOns.${service.id}.total`, { total: (service.price * totalDays).toLocaleString() })}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Promotion Code */}
              <motion.div
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold flex items-center text-gray-900">
                    <div className="bg-orange-100 p-3 rounded-full mr-4">
                      <FaTags className="text-orange-600 text-xl" />
                    </div>
                    {t('booking.promotion.title')}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowPromotionCode(!showPromotionCode)}
                    className="flex items-center text-orange-600 hover:text-orange-700 font-medium transition-colors duration-200"
                  >
                    <FaPercent className="mr-2" />
                    {t(showPromotionCode ? 'booking.promotion.hideCode' : 'booking.promotion.showCode')}
                  </button>
                </div>

                {showPromotionCode && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-gray-200 pt-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
                      <div className="sm:col-span-3">
                        <label className="block text-gray-700 mb-2 font-medium">{t('booking.promotion.codeLabel')}</label>
                        <input
                          type="text"
                          name="promotionCode"
                          value={formData.promotionCode}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 uppercase"
                          placeholder={t('booking.promotion.codePlaceholder')}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={applyPromotionCode}
                        className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 h-fit"
                      >
                        {t('booking.promotion.applyButton')}
                      </button>
                    </div>

                    {promotionApplied && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4"
                      >
                        <div className="flex items-center text-green-700">
                          <FaCheckCircle className="mr-2" />
                          <span className="font-medium">{t('booking.promotion.successMessage', { code: promotionApplied })}</span>
                        </div>
                        <p className="text-green-600 text-sm mt-1">
                          {t('booking.promotion.savings', { amount: discount.toLocaleString() })}
                        </p>
                      </motion.div>
                    )}

                    <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <h4 className="font-medium text-blue-800 mb-2">{t('booking.promotion.availableCodes')}</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                        <div className="bg-white p-2 rounded-lg border border-blue-100">
                          <span className="font-mono font-bold">SAVE10</span> - {t('booking.promotion.codes.save10').replace('SAVE10 - ', '')}
                        </div>
                        <div className="bg-white p-2 rounded-lg border border-blue-100">
                          <span className="font-mono font-bold">SAVE20</span> - {t('booking.promotion.codes.save20').replace('SAVE20 - ', '')}
                        </div>
                        <div className="bg-white p-2 rounded-lg border border-blue-100">
                          <span className="font-mono font-bold">NEWUSER</span> - {t('booking.promotion.codes.newUser').replace('NEWUSER - ', '')}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>

              {/* Payment Information */}
              <motion.div
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <h2 className="text-2xl font-bold mb-6 flex items-center text-gray-900">
                  <div className="bg-orange-100 p-3 rounded-full mr-4">
                    <FaLock className="text-orange-600 text-xl" />
                  </div>
                  {t('booking.payment.title')}
                  <div className="ml-4 flex items-center text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
                    <FaShieldAlt className="mr-1" />
                    {t('booking.payment.securityBadge')}
                  </div>
                </h2>

                <div className="space-y-4 mb-6">
                  <motion.label
                    className={`flex items-center p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 ${formData.paymentMethod === 'credit'
                        ? 'border-orange-500 bg-orange-50 shadow-md'
                        : 'border-gray-200 hover:border-orange-300 hover:shadow-sm'
                      }`}
                    whileHover={{ scale: 1.01 }}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="credit"
                      checked={formData.paymentMethod === 'credit'}
                      onChange={handleChange}
                      className="w-5 h-5 text-orange-600 mr-4"
                    />
                    <div className="flex items-center flex-1">
                      <div className="bg-blue-100 p-3 rounded-full mr-4">
                        <FaCreditCard className="text-blue-600 text-xl" />
                      </div>
                      <div className="flex-1">
                        <span className="font-semibold text-lg">{t('booking.payment.creditCard.title')}</span>
                        <div className="flex items-center mt-1">
                          <FaCcVisa className="text-blue-700 text-2xl mr-1" />
                          <FaCcMastercard className="text-red-500 text-2xl mr-3" />
                          <span className="text-sm text-gray-500">{t('booking.payment.creditCard.security')}</span>
                        </div>
                      </div>
                      {formData.paymentMethod === 'credit' && (
                        <div className="text-green-600">
                          <FaCheckCircle className="text-xl" />
                        </div>
                      )}
                    </div>
                  </motion.label>

                  <motion.label
                    className={`flex items-center p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 ${formData.paymentMethod === 'transfer'
                        ? 'border-orange-500 bg-orange-50 shadow-md'
                        : 'border-gray-200 hover:border-orange-300 hover:shadow-sm'
                      }`}
                    whileHover={{ scale: 1.01 }}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="transfer"
                      checked={formData.paymentMethod === 'transfer'}
                      onChange={handleChange}
                      className="w-5 h-5 text-orange-600 mr-4"
                    />
                    <div className="flex items-center flex-1">
                      <div className="bg-green-100 p-3 rounded-full mr-4">
                        <FaUniversity className="text-green-600 text-xl" />
                      </div>
                      <div className="flex-1">
                        <span className="font-semibold text-lg">{t('booking.payment.bankTransfer.title')}</span>
                        <p className="text-sm text-gray-500 mt-1">{t('booking.payment.bankTransfer.description')}</p>
                      </div>
                      {formData.paymentMethod === 'transfer' && (
                        <div className="text-green-600">
                          <FaCheckCircle className="text-xl" />
                        </div>
                      )}
                    </div>
                  </motion.label>

                  <motion.label
                    className={`flex items-center p-6 border-2 rounded-xl cursor-pointer transition-all duration-300 ${formData.paymentMethod === 'promptpay'
                        ? 'border-orange-500 bg-orange-50 shadow-md'
                        : 'border-gray-200 hover:border-orange-300 hover:shadow-sm'
                      }`}
                    whileHover={{ scale: 1.01 }}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="promptpay"
                      checked={formData.paymentMethod === 'promptpay'}
                      onChange={handleChange}
                      className="w-5 h-5 text-orange-600 mr-4"
                    />
                    <div className="flex items-center flex-1">
                      <div className="bg-purple-100 p-3 rounded-full mr-4">
                        <FaQrcode className="text-purple-600 text-xl" />
                      </div>
                      <div className="flex-1">
                        <span className="font-semibold text-lg">{t('booking.payment.promptpay.title')}</span>
                        <p className="text-sm text-gray-500 mt-1">{t('booking.payment.promptpay.description')}</p>
                      </div>
                      {formData.paymentMethod === 'promptpay' && (
                        <div className="text-green-600">
                          <FaCheckCircle className="text-xl" />
                        </div>
                      )}
                    </div>
                  </motion.label>
                </div>

                {/* Credit Card Form */}
                {formData.paymentMethod === 'credit' && (
                  <motion.div
                    className="border-t border-gray-200 pt-6"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                      <div className="flex items-center text-blue-700">
                        <FaLock className="mr-2" />
                        <span className="font-medium">{t('booking.payment.creditCard.secureMessage')}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-gray-700 mb-2 font-medium">{t('booking.payment.creditCard.cardNumber')}</label>
                        <div className="relative">
                          <input
                            type="text"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleChange}
                            placeholder={t('booking.payment.creditCard.cardNumberPlaceholder')}
                            className={`w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 ${errors.cardNumber ? 'border-red-500' : ''}`}
                          />
                          <FaCreditCard className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        </div>
                        {errors.cardNumber && (
                          <motion.p
                            className="text-red-500 text-sm mt-1 flex items-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            <FaTimesCircle className="mr-1" />
                            {errors.cardNumber}
                          </motion.p>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-gray-700 mb-2 font-medium">{t('booking.payment.creditCard.cardName')}</label>
                        <input
                          type="text"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleChange}
                          placeholder={t('booking.payment.creditCard.cardNamePlaceholder')}
                          className={`w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 uppercase ${errors.cardName ? 'border-red-500' : ''}`}
                        />
                        {errors.cardName && (
                          <motion.p
                            className="text-red-500 text-sm mt-1 flex items-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            <FaTimesCircle className="mr-1" />
                            {errors.cardName}
                          </motion.p>
                        )}
                      </div>

                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">{t('booking.payment.creditCard.expiry')}</label>
                        <div className="relative">
                          <input
                            type="text"
                            name="expiry"
                            value={formData.expiry}
                            onChange={handleChange}
                            placeholder={t('booking.payment.creditCard.expiryPlaceholder')}
                            className={`w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 ${errors.expiry ? 'border-red-500' : ''}`}
                          />
                          <FaCalendarAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        </div>
                        {errors.expiry && (
                          <motion.p
                            className="text-red-500 text-sm mt-1 flex items-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            <FaTimesCircle className="mr-1" />
                            {errors.expiry}
                          </motion.p>
                        )}
                      </div>

                      <div>
                        <label className="block text-gray-700 mb-2 font-medium">{t('booking.payment.creditCard.cvv')}</label>
                        <div className="relative">
                          <input
                            type="text"
                            name="cvv"
                            value={formData.cvv}
                            onChange={handleChange}
                            placeholder={t('booking.payment.creditCard.cvvPlaceholder')}
                            className={`w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-colors duration-200 ${errors.cvv ? 'border-red-500' : ''}`}
                          />
                          <FaEye className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        </div>
                        {errors.cvv && (
                          <motion.p
                            className="text-red-500 text-sm mt-1 flex items-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            <FaTimesCircle className="mr-1" />
                            {errors.cvv}
                          </motion.p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Bank Transfer Info */}
                {formData.paymentMethod === 'transfer' && (
                  <motion.div
                    className="border-t border-gray-200 pt-6"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
                      <h3 className="font-bold mb-4 flex items-center text-blue-800 text-lg">
                        <FaUniversity className="mr-2" />
                        {t('booking.payment.bankTransfer.accountInfo')}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white p-4 rounded-lg border border-blue-100">
                          <h4 className="font-semibold text-gray-900 mb-2">{t('booking.payment.bankTransfer.bankName')}</h4>
                          <div className="space-y-1 text-gray-700">
                            <p><strong>{t('booking.payment.bankTransfer.accountName')}:</strong> {t('booking.payment.bankTransfer.companyName')}</p>
                            <p><strong>{t('booking.payment.bankTransfer.accountNumber')}:</strong> 123-4-56789-0</p>
                            <p><strong>{t('booking.payment.bankTransfer.accountType')}:</strong> {t('booking.payment.bankTransfer.savings')}</p>
                          </div>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-blue-100">
                          <h4 className="font-semibold text-gray-900 mb-2">{t('booking.payment.bankTransfer.transferMethod')}</h4>
                          <div className="space-y-1 text-gray-700 text-sm">
                            <p>1. {t('booking.payment.bankTransfer.step1')}</p>
                            <p>2. {t('booking.payment.bankTransfer.step2')}</p>
                            <p>3. {t('booking.payment.bankTransfer.step3')}</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-sm text-yellow-800 flex items-center">
                          <FaClock className="mr-2" />
                          <strong>{t('booking.payment.bankTransfer.important')}:</strong> {t('booking.payment.bankTransfer.timeLimit')}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* PromptPay QR */}
                {formData.paymentMethod === 'promptpay' && (
                  <motion.div
                    className="border-t border-gray-200 pt-6"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200 text-center">
                      <h3 className="font-bold mb-4 flex items-center justify-center text-purple-800 text-lg">
                        <FaQrcode className="mr-2" />
                        {t('booking.payment.promptpay.scanTitle')}
                      </h3>
                      <div className="w-48 h-48 bg-white mx-auto rounded-lg border-2 border-purple-200 flex items-center justify-center mb-4 shadow-md">
                        <div className="text-center">
                          <FaQrcode className="text-6xl text-purple-400 mb-2" />
                          <p className="text-purple-600 text-sm">{t('booking.payment.promptpay.qrMessage')}</p>
                        </div>
                      </div>
                      <div className="bg-white p-4 rounded-lg border border-purple-100">
                        <p className="text-lg font-bold text-purple-700">
                          {t('booking.payment.promptpay.amount', { amount: calculateTotal().toLocaleString() })}
                        </p>
                        <p className="text-sm text-purple-600 mt-1">
                          {t('booking.payment.promptpay.scanInstruction')}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>

              {/* Terms and agreement */}
              <motion.div
                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="flex items-start mb-6">
                  <div className="flex items-center h-5 mt-1">
                    <input
                      id="agreement"
                      name="agreement"
                      type="checkbox"
                      checked={formData.agreement}
                      onChange={handleChange}
                      className="h-5 w-5 text-orange-600 rounded border-2 border-gray-300"
                    />
                  </div>
                  <div className="ml-4">
                    <label htmlFor="agreement" className={`text-sm ${errors.agreement ? 'text-red-500' : 'text-gray-700'}`}>
                      {t('booking.terms.agreementText')}{' '}
                      <a href="#" className="text-orange-600 hover:text-orange-700 underline font-medium">
                        {t('booking.terms.termsLink')}
                      </a>{' '}
                      {t('booking.terms.and')}{' '}
                      <a href="#" className="text-orange-600 hover:text-orange-700 underline font-medium">
                        {t('booking.terms.privacyLink')}
                      </a>{' '}
                      {t('booking.terms.companyText')}
                    </label>
                    {errors.agreement && (
                      <motion.p
                        className="text-red-500 text-sm mt-2 flex items-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <FaTimesCircle className="mr-1" />
                        {t('booking.terms.error')}
                      </motion.p>
                    )}
                  </div>
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 disabled:from-gray-400 disabled:to-gray-500 text-white py-4 px-8 rounded-2xl font-bold text-lg flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
                  whileHover={!isSubmitting ? { scale: 1.02, y: -2 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                >
                  {isSubmitting ? (
                    <>
                      <FaSpinner className="animate-spin mr-3 text-xl" />
                      {t('booking.submit.processing')}
                    </>
                  ) : (
                    <>
                      <FaLock className="mr-3 text-xl" />
                      {t('booking.submit.button')}
                    </>
                  )}
                </motion.button>

                <div className="mt-4 text-center">
                  <p className="text-sm text-gray-500 flex items-center justify-center">
                    <FaShieldAlt className="mr-2 text-green-500" />
                    {t('booking.submit.securityMessage')}
                  </p>
                </div>
              </motion.div>
            </form>
          </div>

          {/* Order summary */}
          <div>
            <motion.div
              className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 sticky top-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center text-gray-900">
                <FaInfoCircle className="mr-3 text-orange-600" />
                {t('booking.summary.title')}
              </h2>

              <div className="border-b border-gray-200 pb-6 mb-6">
                <div className="flex items-start mb-4">
                  <div className="bg-orange-100 p-3 rounded-full mr-4">
                    <FaCar className="text-orange-600 text-xl" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900">{carName}</h3>
                    <p className="text-gray-600">{t('booking.summary.rentalDays', { days: totalDays })}</p>
                  </div>
                </div>

                <div className="space-y-3 text-gray-700">
                  <div className="flex items-center">
                    <FaCalendarAlt className="text-orange-500 mr-3" />
                    <div>
                      <p className="text-sm">
                        <span className="font-medium">{t('booking.summary.pickupDate')}:</span>{' '}
                        {new Date(pickupDate).toLocaleDateString('th-TH', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                      <p className="text-sm">
                        <span className="font-medium">{t('booking.summary.returnDate')}:</span>{' '}
                        {new Date(returnDate).toLocaleDateString('th-TH', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-700">{t('booking.summary.carRental', { days: totalDays })}</span>
                  <span className="font-medium">฿{(carPrice * totalDays).toLocaleString()}</span>
                </div>

                {/* Add-ons */}
                {Object.keys(formData.addOns).some(key => formData.addOns[key]) && (
                  <div className="space-y-2 border-t border-gray-200 pt-4">
                    <h4 className="font-medium text-gray-900">{t('booking.summary.addOns')}:</h4>
                    {addOnServices.map(service => {
                      if (formData.addOns[service.id]) {
                        return (
                          <div key={service.id} className="flex justify-between text-sm">
                            <span className="text-gray-600">{t(`booking.addOns.${service.id}.name`)} ({totalDays} {t('booking.summary.days')})</span>
                            <span>฿{(service.price * totalDays).toLocaleString()}</span>
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                )}

                <div className="flex justify-between text-gray-600">
                  <span>{t('booking.summary.basicInsurance')}</span>
                  <span className="text-green-600 font-medium">{t('booking.summary.included')}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>{t('booking.summary.discount', { code: promotionApplied })}</span>
                    <span>-฿{discount.toLocaleString()}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 pt-6">
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-900">{t('booking.summary.total')}</span>
                  <span className="text-2xl font-bold text-orange-600">
                    ฿{calculateTotal().toLocaleString()}
                  </span>
                </div>
                {discount > 0 && (
                  <p className="text-sm text-green-600 text-right mt-1">
                    {t('booking.summary.savings', { amount: discount.toLocaleString() })}
                  </p>
                )}
              </div>

              <div className="mt-6 bg-gray-50 p-4 rounded-xl">
                <div className="flex items-center text-gray-600 text-sm">
                  <FaInfoCircle className="mr-2" />
                  <span>{t('booking.summary.vatIncluded')}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;