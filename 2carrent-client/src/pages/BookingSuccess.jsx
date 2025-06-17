import { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  FaCheckCircle,
  FaCar,
  FaCalendarAlt,
  FaCreditCard,
  FaDownload,
  FaPrint,
  FaWhatsapp,
  FaFacebookMessenger,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClock,
  FaGift,
  FaUser,
  FaIdCard,
  FaStar,
  FaShieldAlt,
  FaHeadset,
  FaHome,
  FaShare
} from 'react-icons/fa';

const BookingSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const bookingData = location.state;
  const [showShareOptions, setShowShareOptions] = useState(false);

  // ถ้าไม่มีข้อมูลการจอง ให้ redirect ไปหน้าหลัก
  useEffect(() => {
    if (!bookingData) {
      navigate('/');
    }
  }, [bookingData, navigate]);

  if (!bookingData) {
    return null;
  }

  const {
    bookingRef,
    carName,
    pickupDate,
    returnDate,
    totalDays,
    totalPrice,
    customerName,
    customerEmail,
    customerPhone,
    addOns = {},
    promotionApplied,
    discount = 0
  } = bookingData;

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });
  };

  const handleDownloadReceipt = () => {
    // Simulate download
    const element = document.createElement('a');
    const file = new Blob([`
      ${t('bookingSuccess.receipt.title')}
      ${t('bookingSuccess.receipt.bookingNumber')}: ${bookingRef}
      ${t('bookingSuccess.receipt.customerName')}: ${customerName}
      ${t('bookingSuccess.receipt.bookedCar')}: ${carName}
      ${t('bookingSuccess.receipt.rentalDate')}: ${formatDateTime(pickupDate)} - ${formatDateTime(returnDate)}
      ${t('bookingSuccess.receipt.totalPayment')}: ฿${totalPrice.toLocaleString()}
    `], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `booking-${bookingRef}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const shareBookingInfo = () => {
    if (navigator.share) {
      navigator.share({
        title: t('bookingSuccess.share.shareTitle'),
        text: t('bookingSuccess.share.shareText', { carName, bookingRef }),
        url: window.location.href,
      });
    } else {
      setShowShareOptions(!showShareOptions);
    }
  };

  // Add print handler function
  const handlePrint = () => {
    const printContent = document.getElementById('booking-confirmation');
    const originalContent = document.body.innerHTML;
    document.body.innerHTML = printContent.outerHTML;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br mt-20 from-green-50 via-white to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-r from-green-400 to-green-600 rounded-full mb-6 shadow-lg">
            <FaCheckCircle className="text-white text-4xl" />
          </div>
          <motion.h1
            className="text-3xl md:text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {t('bookingSuccess.page.title')}
          </motion.h1>
          <motion.p
            className="text-xl text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {t('bookingSuccess.page.subtitle')}
          </motion.p>
        </motion.div>

        {/* Booking Details Card */}
        <motion.div
          id="booking-confirmation"
          className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden mb-8 print:shadow-none print:border-none print:rounded-none"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-600 to-orange-700 p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-2">{t('bookingSuccess.page.bookingConfirmation')}</h2>
                <p className="opacity-90">{t('bookingSuccess.page.bookingDetails')}</p>
              </div>
              <div className="text-right">
                <div className="text-sm opacity-90">{t('bookingSuccess.page.bookingNumber')}</div>
                <div className="text-2xl font-bold">{bookingRef}</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Customer Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-lg font-bold mb-4 flex items-center text-gray-900">
                  <FaUser className="mr-2 text-orange-500" />
                  {t('bookingSuccess.customerInfo.title')}
                </h3>
                <div className="space-y-3 text-gray-700">
                  <div className="flex items-center">
                    <FaIdCard className="mr-3 text-gray-400" />
                    <span>{customerName}</span>
                  </div>
                  <div className="flex items-center">
                    <FaEnvelope className="mr-3 text-gray-400" />
                    <span>{customerEmail}</span>
                  </div>
                  <div className="flex items-center">
                    <FaPhone className="mr-3 text-gray-400" />
                    <span>{customerPhone}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-4 flex items-center text-gray-900">
                  <FaCar className="mr-2 text-orange-500" />
                  {t('bookingSuccess.carInfo.title')}
                </h3>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <div className="font-semibold text-lg text-gray-900 mb-2">{carName}</div>
                  <div className="text-gray-600">{t('bookingSuccess.carInfo.rentalDays', { days: totalDays })}</div>
                </div>
              </div>
            </div>

            {/* Rental Details */}
            <div className="border-t border-gray-200 pt-8 mb-8">
              <h3 className="text-lg font-bold mb-6 flex items-center text-gray-900">
                <FaCalendarAlt className="mr-2 text-orange-500" />
                {t('bookingSuccess.rentalDetails.title')}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                  <div className="text-blue-600 font-medium mb-2">{t('bookingSuccess.rentalDetails.pickupDate')}</div>
                  <div className="text-lg font-bold text-blue-800">{formatDateTime(pickupDate)}</div>
                  <div className="text-blue-600 text-sm mt-1">{t('bookingSuccess.rentalDetails.pickupTime')}</div>
                </div>

                <div className="bg-red-50 p-6 rounded-xl border border-red-200">
                  <div className="text-red-600 font-medium mb-2">{t('bookingSuccess.rentalDetails.returnDate')}</div>
                  <div className="text-lg font-bold text-red-800">{formatDateTime(returnDate)}</div>
                  <div className="text-red-600 text-sm mt-1">{t('bookingSuccess.rentalDetails.returnTime')}</div>
                </div>
              </div>

              <div className="mt-6 bg-orange-50 p-6 rounded-xl border border-orange-200">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-orange-600 font-medium">{t('bookingSuccess.rentalDetails.location.title')}</div>
                    <div className="text-lg font-bold text-orange-800">{t('bookingSuccess.rentalDetails.location.branch')}</div>
                    <div className="text-orange-600 text-sm">{t('bookingSuccess.rentalDetails.location.address')}</div>
                  </div>
                  <FaMapMarkerAlt className="text-2xl text-orange-500" />
                </div>
              </div>
            </div>

            {/* Add-ons & Summary */}
            <div className="border-t border-gray-200 pt-8">
              <h3 className="text-lg font-bold mb-6 flex items-center text-gray-900">
                <FaCreditCard className="mr-2 text-orange-500" />
                {t('bookingSuccess.paymentSummary.title')}
              </h3>

              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t('bookingSuccess.paymentSummary.carRental', { days: totalDays })}</span>
                    <span className="font-medium">฿{((totalPrice + discount - (addOns ? Object.values(addOns).reduce((sum, selected, index) => selected ? sum + ([200, 150, 300, 1500][index] * totalDays) : sum, 0) : 0)) || 0).toLocaleString()}</span>
                  </div>

                  {/* Add-ons */}
                  {addOns && Object.keys(addOns).some(key => addOns[key]) && (
                    <>
                      <div className="text-sm font-medium text-gray-900 mt-4 mb-2">{t('bookingSuccess.paymentSummary.addOns')}</div>
                      {Object.entries(addOns).map(([key, selected], index) => {
                        if (selected) {
                          const services = [
                            t('bookingSuccess.addOnServices.insurance'),
                            t('bookingSuccess.addOnServices.gps'),
                            t('bookingSuccess.addOnServices.childSeat'),
                            t('bookingSuccess.addOnServices.driver')
                          ];
                          const prices = [200, 150, 300, 1500];
                          return (
                            <div key={key} className="flex justify-between text-sm">
                              <span className="text-gray-600">{services[index]} {t('bookingSuccess.paymentSummary.addOnDays', { days: totalDays })}</span>
                              <span>฿{(prices[index] * totalDays).toLocaleString()}</span>
                            </div>
                          );
                        }
                        return null;
                      })}
                    </>
                  )}

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>{t('bookingSuccess.paymentSummary.discount', { code: promotionApplied || '' })}</span>
                      <span>-฿{discount.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="border-t border-gray-300 pt-3 mt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>{t('bookingSuccess.paymentSummary.total')}</span>
                      <span className="text-orange-600">฿{totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 mb-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center text-gray-900">
            <FaClock className="mr-3 text-blue-500" />
            {t('bookingSuccess.nextSteps.title')}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-xl border border-blue-200">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaEnvelope className="text-blue-600 text-2xl" />
              </div>
              <h4 className="font-bold text-blue-800 mb-2">{t('bookingSuccess.nextSteps.step1.title')}</h4>
              <p className="text-blue-600 text-sm">{t('bookingSuccess.nextSteps.step1.description')}</p>
            </div>

            <div className="text-center p-6 bg-green-50 rounded-xl border border-green-200">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaIdCard className="text-green-600 text-2xl" />
              </div>
              <h4 className="font-bold text-green-800 mb-2">{t('bookingSuccess.nextSteps.step2.title')}</h4>
              <p className="text-green-600 text-sm">{t('bookingSuccess.nextSteps.step2.description')}</p>
            </div>

            <div className="text-center p-6 bg-orange-50 rounded-xl border border-orange-200">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaHeadset className="text-orange-600 text-2xl" />
              </div>
              <h4 className="font-bold text-orange-800 mb-2">{t('bookingSuccess.nextSteps.step3.title')}</h4>
              <p className="text-orange-600 text-sm">{t('bookingSuccess.nextSteps.step3.description')}</p>
            </div>
          </div>
        </motion.div>

        {/* Important Notes */}
        <motion.div
          className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-3xl border border-yellow-200 p-8 mb-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center">
            <FaShieldAlt className="mr-2" />
            {t('bookingSuccess.importantNotes.title')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-yellow-800">
            <div>
              <h4 className="font-semibold mb-2">{t('bookingSuccess.importantNotes.cancellation.title')}</h4>
              <p className="text-sm">
                {t('bookingSuccess.importantNotes.cancellation.description')}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">{t('bookingSuccess.importantNotes.changes.title')}</h4>
              <p className="text-sm">
                {t('bookingSuccess.importantNotes.changes.description')}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="text-center space-y-6"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <FaHome className="mr-2" />
              {t('bookingSuccess.actions.backToHome')}
            </Link>

            <Link
              to="/cars"
              className="inline-flex items-center border-2 border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              <FaCar className="mr-2" />
              {t('bookingSuccess.actions.bookMore')}
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={handlePrint}
              className="flex items-center text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200"
            >
              <FaPrint className="mr-2" />
              {t('bookingSuccess.actions.printConfirmation')}
            </button>

            <button
              onClick={handleDownloadReceipt}
              className="flex items-center text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200"
            >
              <FaDownload className="mr-2" />
              {t('bookingSuccess.actions.downloadReceipt')}
            </button>

            <button
              onClick={shareBookingInfo}
              className="flex items-center text-gray-600 hover:text-gray-800 font-medium transition-colors duration-200"
            >
              <FaShare className="mr-2" />
              {t('bookingSuccess.actions.shareBooking')}
            </button>
          </div>

          {/* Share Options */}
          {showShareOptions && (
            <motion.div
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200 max-w-md mx-auto"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <h4 className="font-bold mb-4">{t('bookingSuccess.share.title')}</h4>
              <div className="flex justify-center space-x-4">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(t('bookingSuccess.share.shareText', { carName, bookingRef }))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors duration-200"
                  title={t('bookingSuccess.share.whatsapp')}
                >
                  <FaWhatsapp className="text-xl" />
                </a>
                <a
                  href={`https://m.me/?text=${encodeURIComponent(t('bookingSuccess.share.shareText', { carName, bookingRef }))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors duration-200"
                  title={t('bookingSuccess.share.messenger')}
                >
                  <FaFacebookMessenger className="text-xl" />
                </a>
                <a
                  href={`mailto:?subject=${encodeURIComponent(t('bookingSuccess.share.emailSubject'))}&body=${encodeURIComponent(t('bookingSuccess.share.emailBody', { carName, bookingRef }))}`}
                  className="p-3 bg-gray-500 text-white rounded-full hover:bg-gray-600 transition-colors duration-200"
                  title={t('bookingSuccess.share.email')}
                >
                  <FaEnvelope className="text-xl" />
                </a>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Customer Review Prompt */}
        <motion.div
          className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-3xl border border-purple-200 p-8 text-center mt-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
        >
          <div className="max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-purple-800 mb-4 flex items-center justify-center">
              <FaStar className="mr-2 text-yellow-500" />
              {t('bookingSuccess.review.title')}
            </h3>
            <p className="text-purple-700 mb-6">
              {t('bookingSuccess.review.description')}
            </p>
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105">
              <FaGift className="mr-2 inline" />
              {t('bookingSuccess.review.button')}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

// Add print styles
const printStyles = `
  @media print {
    body * {
      visibility: hidden;
    }
    #booking-confirmation,
    #booking-confirmation * {
      visibility: visible;
    }
    #booking-confirmation {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
    }
  }
`;

// Add style tag to document
const styleSheet = document.createElement("style");
styleSheet.innerText = printStyles;
document.head.appendChild(styleSheet);

export default BookingSuccess;