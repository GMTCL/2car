import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaCalendarAlt, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import TextAnimate from '../animation/TextAnimate';

const Hero = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [location, setLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [pickupTime, setPickupTime] = useState('10:00');
  const [returnTime, setReturnTime] = useState('10:00');

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/cars?location=${location}&pickup=${pickupDate}T${pickupTime}&return=${returnDate}T${returnTime}`);
  };

  return (
    <div className="relative bg-black  w-full py-20 md:py-25 overflow-hidden">
      {/* Hero Video Background with Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <video
          src="/preview.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute min-w-full min-h-full w-auto h-auto top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 object-cover"
        >
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl mb-2">
            <TextAnimate animation="blurInUp" by="character" once>
            {t('hero.title')}
            </TextAnimate>
            <br className="block sm:hidden" />
            <span className="text-orange-500">
              <TextAnimate animation="blurInUp" by="character" once>
                {t('hero.specialPrice')}
              </TextAnimate>
            </span>
          </h1>
          <p className="mt-4 text-xl text-white">
            <TextAnimate animation="blurInUp" by="character" once>
            {t('hero.subtitle')}
            </TextAnimate>
          </p>

          {/* Search Form */}
          <form onSubmit={handleSubmit} className="mt-8 bg-white/95 backdrop-blur-md rounded-2xl p-8 shadow-2xl transform transition-all duration-300 hover:shadow-orange-500/20 hover:scale-[1.01]">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{t('hero.searchTitle')}</h2>

            {/* Location */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">{t('booking.pickupLocation')}</label>
              <div className="relative group">
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-14 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm appearance-none cursor-pointer hover:border-orange-400"
                  required
                >
                  <option value="" className="py-2 text-gray-500">{t('hero.selectLocation')}</option>
                  <option value="กรุงเทพ-ดอนเมือง" className="py-2 hover:bg-orange-50">กรุงเทพ-ดอนเมือง</option>
                  <option value="กรุงเทพ-สวรรณภูมิ" className="py-2 hover:bg-orange-50">กรุงเทพ-สวรรณภูมิ</option>
                  <option value="หาดใหญ่" className="py-2 hover:bg-orange-50">หาดใหญ่</option>
                  <option value="พัทยา" className="py-2 hover:bg-orange-50">พัทยา</option>
                  <option value="ภูเก็ต" className="py-2 hover:bg-orange-50">ภูเก็ต</option>
                  <option value="เชียงใหม่" className="py-2 hover:bg-orange-50">เชียงใหม่</option>
                  <option value="เชียงราย" className="py-2 hover:bg-orange-50">เชียงราย</option>
                  <option value="อุดรธานี" className="py-2 hover:bg-orange-50">อุดรธานี</option>
                  <option value="อุบลราชธานี" className="py-2 hover:bg-orange-50">อุบลราชธานี</option>
                  <option value="หัวหิน" className="py-2 hover:bg-orange-50">หัวหิน</option>
                  <option value="เกาะสมุย" className="py-2 hover:bg-orange-50">เกาะสมุย</option>
                  <option value="สุราษฎร์ธานี" className="py-2 hover:bg-orange-50">สุราษฎร์ธานี</option>
                  <option value="กระบี่" className="py-2 hover:bg-orange-50">กระบี่</option>
                </select>
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex items-center">
                  <span className="bg-white/80 ring-2 ring-orange-200 group-hover:ring-orange-400 rounded-full p-1 shadow-sm transition-all duration-200">
                    <FaMapMarkerAlt className="text-orange-500 text-lg group-hover:text-orange-600 transition-colors duration-200" />
                  </span>
                </div>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
            </div>

            {/* Pickup Date and Time */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t('booking.pickupDate')}</label>
                <div className="relative group">
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full pl-14 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm text-xs sm:text-sm"
                    required
                  />
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white/80 ring-2 ring-orange-200 group-hover:ring-orange-400 rounded-full p-1 shadow-sm transition-all duration-200 flex items-center">
                    <FaCalendarAlt className="text-orange-500 text-base group-hover:text-orange-600 transition-colors duration-200" />
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t('hero.pickupTime')}</label>
                <div className="relative group">
                  <input
                    type="time"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full pl-14 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm text-xs sm:text-sm"
                    required
                  />
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white/80 ring-2 ring-orange-200 group-hover:ring-orange-400 rounded-full p-1 shadow-sm transition-all duration-200 flex items-center">
                    <FaClock className="text-orange-500 text-base group-hover:text-orange-600 transition-colors duration-200" />
                  </span>
                </div>
              </div>
            </div>

            {/* Return Date and Time */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t('booking.returnDate')}</label>
                <div className="relative group">
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    min={pickupDate}
                    className="w-full pl-14 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm text-xs sm:text-sm"
                    required
                  />
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white/80 ring-2 ring-orange-200 group-hover:ring-orange-400 rounded-full p-1 shadow-sm transition-all duration-200 flex items-center">
                    <FaCalendarAlt className="text-orange-500 text-base group-hover:text-orange-600 transition-colors duration-200" />
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">{t('hero.returnTime')}</label>
                <div className="relative group">
                  <input
                    type="time"
                    value={returnTime}
                    onChange={(e) => setReturnTime(e.target.value)}
                    className="w-full pl-14 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-400 focus:border-orange-400 focus:outline-none transition-all duration-200 bg-white/80 backdrop-blur-sm text-xs sm:text-sm"
                    required
                  />
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white/80 ring-2 ring-orange-200 group-hover:ring-orange-400 rounded-full p-1 shadow-sm transition-all duration-200 flex items-center">
                    <FaClock className="text-orange-500 text-base group-hover:text-orange-600 transition-colors duration-200" />
                  </span>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white py-4 px-6 rounded-xl font-semibold flex justify-center items-center transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] shadow-md group text-lg"
            >
              <span className="bg-white/80 ring-2 ring-orange-200 group-hover:ring-orange-400 rounded-full p-2 shadow-sm mr-3 flex items-center transition-all duration-200">
                <FaSearch className="text-orange-500 group-hover:text-orange-600 text-xl transition-colors duration-200" />
              </span>
              {t('hero.searchCars')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Hero;