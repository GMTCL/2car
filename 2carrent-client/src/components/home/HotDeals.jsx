import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaFire, FaClock, FaTags, FaCarSide, FaStar, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getCarImage } from '../../data/mockImg';
import { getCarSpecifications } from '../../data/CarDetail';
import { getHotDeals } from '../../services/api';
import dayjs from 'dayjs';

const styles = `
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
  }
  
  @keyframes float-delayed {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
  }
  
  @keyframes gradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  
  .animate-float-delayed {
    animation: float-delayed 6s ease-in-out infinite;
    animation-delay: 3s;
  }
  
  .animate-gradient {
    background-size: 200% auto;
    animation: gradient 8s linear infinite;
  }
  
  .animate-pulse-delayed {
    animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    animation-delay: 2s;
  }
`;

const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

const HotDeals = () => {
  const { t } = useTranslation();
  const [hotDeals, setHotDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  
  // Use ref to track current deals without causing re-renders
  const hotDealsRef = useRef([]);

  // Function to get time left for a deal
  const getTimeLeftForDeal = (startDate, endDate) => {
    const now = dayjs();
    const start = dayjs(startDate);
    const end = dayjs(endDate);
    
    console.log('🔥 getTimeLeftForDeal:', {
      now: now.format('YYYY-MM-DD HH:mm:ss'),
      start: start.format('YYYY-MM-DD HH:mm:ss'),
      end: end.format('YYYY-MM-DD HH:mm:ss'),
      nowBeforeStart: now.isBefore(start),
      nowAfterEnd: now.isAfter(end)
    });
    
    // If not started yet, return time until start
    if (now.isBefore(start)) {
      return start.diff(now, "second");
    }
    
    // If already ended, return 0
    if (now.isAfter(end)) {
      return 0;
    }
    
    // If currently active, return time until end
    return end.diff(now, "second");
  };

  // Function to parse seconds into time units
  const parseTime = (seconds) => {
    const days = Math.floor(seconds / (24 * 60 * 60));
    const hours = Math.floor((seconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((seconds % (60 * 60)) / 60);
    const secs = seconds % 60;
    return { days, hours, minutes, seconds: secs };
  };

  // Fetch hot deals from API
  const fetchHotDeals = async () => {
    try {
      setLoading(true);
      const response = await getHotDeals({ is_active: 1 });
      console.log('🔥 Full API Response:', response);
      
      // Ensure we have a valid array of deals
      let deals = [];
      console.log('🔥 Response structure:', {
        hasResponse: !!response,
        hasData: !!response?.data,
        hasSuccess: !!response?.data?.success,
        dataType: typeof response?.data,
        isDataArray: Array.isArray(response?.data),
        dataDataType: typeof response?.data?.data,
        isDataDataArray: Array.isArray(response?.data?.data)
      });
      
      if (response?.data?.success && Array.isArray(response.data.data)) {
        deals = response.data.data;
        console.log('🔥 Using response.data.data (success case)');
      } else if (Array.isArray(response?.data)) {
        deals = response.data;
        console.log('🔥 Using response.data (direct array)');
      } else {
        console.log('🔥 No valid deals data found, using empty array');
        deals = [];
      }
      
      console.log('🔥 Raw deals data:', deals);
      console.log('🔥 Raw deals data type:', typeof deals);
      console.log('🔥 Raw deals data (expanded):', JSON.stringify(deals, null, 2));

      // Filter only active deals (currently running)
      const now = dayjs();
      const activeDeals = deals.filter(deal => {
        if (!deal || !deal.start_date || !deal.end_date) {
          console.log('🔥 Invalid deal data:', deal);
          return false;
        }
        
        const startDate = dayjs(deal.start_date);
        const endDate = dayjs(deal.end_date);
        const isActive = now.isAfter(startDate) && now.isBefore(endDate);
        console.log(`🔥 Deal ${deal.hot_deal_id}: start=${startDate.format()}, end=${endDate.format()}, now=${now.format()}, isActive=${isActive}`);
        return isActive;
      });
      console.log('🔥 Active (currently running) deals:', activeDeals);

      // Sort deals by hot_deal_id (latest first)
      const sortedDeals = activeDeals.sort((a, b) => b.hot_deal_id - a.hot_deal_id);
      console.log('🔥 Sorted active deals:', sortedDeals);
      
      // Debug: Show which deals are selected
      if (sortedDeals.length > 0) {
        console.log('🔥 Selected active deals:', sortedDeals.map(deal => ({
          id: deal.hot_deal_id,
          discount: deal.discount_percentage,
          start_date: deal.start_date,
          end_date: deal.end_date,
          car_models: deal.car_models?.length || 0,
          is_active: deal.is_active
        })));
      } else {
        console.log('🔥 No active deals found!');
      }
      
      setHotDeals(sortedDeals);
      hotDealsRef.current = sortedDeals; // Update ref
    } catch (error) {
      console.error('🔥 Error fetching hot deals:', error);
      setHotDeals([]);
      hotDealsRef.current = [];
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log('🔥 HotDeals component mounted, fetching data...');
    fetchHotDeals();
  }, []);

  // Countdown timer effect - fixed to prevent infinite loop
  useEffect(() => {
    const interval = setInterval(() => {
      const currentDeals = hotDealsRef.current;
      if (currentDeals.length === 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      
      // Find the deal with the earliest end time (closest to expiring)
      const earliestEndDeal = currentDeals.reduce((earliest, current) => {
        const earliestEnd = dayjs(earliest.end_date);
        const currentEnd = dayjs(current.end_date);
        return currentEnd.isBefore(earliestEnd) ? current : earliest;
      });
      
      const timeLeftSeconds = getTimeLeftForDeal(
        earliestEndDeal.start_date,
        earliestEndDeal.end_date
      );
      if (timeLeftSeconds > 0) {
        const newTimeLeft = parseTime(timeLeftSeconds);
        setTimeLeft(newTimeLeft);
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(interval);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Format number to always have two digits
  const formatNumber = num => String(num).padStart(2, '0');

  // If no active hot deals, show fallback content
  if (loading) {
    console.log('🔥 Rendering: Loading state');
    return (
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">{t('hotDeals.loading')}</p>
        </div>
      </section>
    );
  }

  console.log('🔥 Rendering: Not loading, hotDeals length:', hotDeals.length);
  console.log('🔥 Current hotDeals state:', hotDeals);

  if (hotDeals.length === 0) {
    console.log('🔥 Rendering: No deals state');
    return (
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center">
          <div className="inline-flex items-center px-6 py-2.5 bg-orange-500/10 text-orange-600 rounded-full mb-6">
            <FaFire className="mr-2 text-lg" />
            <span className="font-medium text-base">ไม่พบ Hot Deal ที่กำลังดำเนินการ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            ไม่พบโปรโมชั่นที่กำลังดำเนินการ
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-12">
            ขณะนี้ยังไม่มีโปรโมชั่นพิเศษที่กำลังดำเนินการ กรุณาตรวจสอบอีกครั้งในภายหลัง
          </p>
          <Link
            to="/cars"
            className="inline-flex items-center bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-xl font-medium transition-colors duration-300"
          >
            {t('hotDeals.browseAllCars')} <FaArrowRight className="ml-2" />
          </Link>
        </div>
      </section>
    );
  }

  // Get the highest discount percentage from active deals
  const maxDiscount = Math.max(...hotDeals.map(deal => deal.discount_percentage));
  console.log('🔥 Rendering: Hot deals found, maxDiscount:', maxDiscount);
  console.log('🔥 Hot deals to render:', hotDeals);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative overflow-hidden">
      {/* Header */}
      <div className="text-center mb-16 relative">
        <motion.div
          className="inline-flex items-center px-6 py-2.5 bg-orange-500/10 text-orange-600 rounded-full mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 200, damping: 10 }}
        >
          <FaFire className="mr-2 text-lg" />
          <span className="font-medium text-base">{t('hotDeals.limitedDeals')}</span>
        </motion.div>

        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gray-900">
            {t('hotDeals.specialPriceCars')}
          </span>
          <br />
          <span className="text-orange-500">
            {t('hotDeals.discountUpTo', { discount: maxDiscount })}
          </span>
          {hotDeals.length > 1 && (
            <div className="text-lg sm:text-xl text-gray-600 mt-2">
              พบ {hotDeals.length} โปรโมชั่นพิเศษ
            </div>
          )}
        </motion.h2>

        <motion.p
          className="text-gray-600 text-lg max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {hotDeals.length > 1 
            ? `${t('hotDeals.description')} พบ ${hotDeals.length} โปรโมชั่นพิเศษที่กำลังดำเนินการ`
            : t('hotDeals.description')
          }
        </motion.p>

        {/* Countdown Timer */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 sm:gap-6 mb-16 relative max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          {/* Subtle background effect */}
          <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-orange-50 rounded-full blur-3xl opacity-30"></div>

          {[
            { value: timeLeft.days, label: t('hotDeals.countdown.days') },
            { value: timeLeft.hours, label: t('hotDeals.countdown.hours') },
            { value: timeLeft.minutes, label: t('hotDeals.countdown.minutes') },
            { value: timeLeft.seconds, label: t('hotDeals.countdown.seconds') }
          ].map((item, index) => (
            <motion.div
              key={item.label}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="w-16 h-16 sm:w-28 sm:h-28 bg-white rounded-xl sm:rounded-2xl shadow-sm overflow-hidden border border-orange-100">
                <div className="relative h-full flex flex-col items-center justify-center">
                  <motion.div
                    key={item.value}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="text-2xl sm:text-5xl font-bold text-orange-500"
                  >
                    {formatNumber(item.value)}
                  </motion.div>
                  <div className="text-xs sm:text-sm text-orange-400 font-medium mt-0.5 sm:mt-2">{item.label}</div>
                </div>
              </div>
              {index < 3 && (
                <div className="absolute -right-1 sm:-right-3 top-1/2 transform -translate-y-1/2 w-0.5 h-4 sm:h-6 bg-orange-100"></div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Hot Deal Cars */}
      <div className="space-y-16 max-w-6xl mx-auto">
        {hotDeals.map((deal, dealIndex) => {
          console.log(`🔥 Rendering deal ${dealIndex}:`, deal);
          console.log(`🔥 Deal ${dealIndex} car_models:`, deal.car_models);
          
          return (
            <div key={`deal-${deal.hot_deal_id}`} className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-3xl p-8">
              {/* Deal Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center px-6 py-2.5 bg-orange-500/10 text-orange-600 rounded-full mb-4">
                  <FaFire className="mr-2 text-lg" />
                  <span className="font-medium text-base">โปรโมชั่น #{deal.hot_deal_id}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  ส่วนลดพิเศษ {deal.discount_percentage}%
                </h3>
                <p className="text-gray-600">
                  หมดอายุ: {dayjs(deal.end_date).format("DD/MM/YYYY HH:mm")}
                </p>
              </div>
              
              {/* Car Grid for this deal */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* If no car_models, show a fallback card */}
                {(!deal.car_models || deal.car_models.length === 0) ? (
                  <motion.div
                    key={`${deal.hot_deal_id}-fallback`}
                    className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-all duration-300"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: dealIndex * 0.1 }}
                    whileHover={{ y: -4 }}
                  >
                    {/* Discount badge */}
                    <div className="absolute top-4 right-4 bg-orange-500/10 text-orange-600 font-medium py-1 px-3 rounded-full text-sm">
                      -{deal.discount_percentage}%
                    </div>

                    {/* Car Image */}
                    <div className="relative h-48 overflow-hidden bg-gray-100 flex items-center justify-center">
                      <div className="text-gray-400 text-center">
                        <FaCarSide className="text-4xl mx-auto mb-2" />
                        <p>No car image available</p>
                      </div>
                    </div>

                    {/* Car Details */}
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-xl font-semibold text-gray-900">{deal.hot_deal_name || 'Hot Deal'}</h3>
                        <div className="flex items-center text-orange-500">
                          <FaStar className="mr-1" />
                          <span className="font-medium">4.7</span>
                        </div>
                      </div>

                      <div className="flex items-center text-gray-500 text-sm mb-4">
                        <div className="flex items-center mr-4">
                          <FaCarSide className="mr-1" />
                          <span>Special Offer</span>
                        </div>
                        <div>Limited Time</div>
                      </div>

                      {/* Price */}
                      <div className="mb-4">
                        <div className="flex items-center">
                          <span className="text-orange-500 font-semibold text-lg">
                            Special Price
                          </span>
                        </div>
                      </div>

                      {/* Features */}
                      <div className="mb-6">
                        <ul className="space-y-2">
                          {[
                            t('hotDeals.features.safety'),
                            t('hotDeals.features.leather'),
                            t('hotDeals.features.camera')
                          ].map((feature, i) => (
                            <li key={i} className="text-gray-600 text-sm flex items-center">
                              <span className="w-1 h-1 bg-orange-400 rounded-full mr-2"></span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Action Button */}
                      <Link
                        to="/cars"
                        className="block w-full bg-orange-500 hover:bg-orange-600 text-white text-center py-2.5 rounded-xl font-medium transition-colors duration-300"
                      >
                        {t('hotDeals.bookNow')}
                      </Link>
                    </div>
                  </motion.div>
                ) : (
                  // Render car models for this deal
                  deal.car_models?.map((carModel, carIndex) => {
                    console.log(`🔥 Rendering car ${carIndex} in deal ${dealIndex}:`, carModel);
                    
                    return (
                      <motion.div
                        key={`${deal.hot_deal_id}-${carModel.car_model_id}`}
                        className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-all duration-300"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: (dealIndex + carIndex) * 0.1 }}
                        whileHover={{ y: -4 }}
                      >
                        {/* Discount badge */}
                        <div className="absolute top-4 right-4 bg-orange-500/10 text-orange-600 font-medium py-1 px-3 rounded-full text-sm">
                          -{deal.discount_percentage}%
                        </div>

                        {/* Car Image */}
                        <div className="relative h-48 overflow-hidden">
                          <img
                            src={carModel.cover_image || getCarImage(carModel.car_model_id)}
                            alt={carModel.car_model_name}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </div>

                        {/* Car Details */}
                        <div className="p-6">
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="text-xl font-semibold text-gray-900">{carModel.car_model_name}</h3>
                            <div className="flex items-center text-orange-500">
                              <FaStar className="mr-1" />
                              <span className="font-medium">4.7</span>
                            </div>
                          </div>

                          <div className="flex items-center text-gray-500 text-sm mb-4">
                            <div className="flex items-center mr-4">
                              <FaCarSide className="mr-1" />
                              <span>{carModel.category_id || t('car.types.sedan')}</span>
                            </div>
                            <div>{carModel.transmission || t('car.transmission.auto')}</div>
                          </div>

                          {/* Price */}
                          <div className="mb-4">
                            <div className="flex items-center">
                              <span className="text-orange-500 font-semibold text-lg">
                                ฿{carModel.price_per_day}/{t('car.perDay')}
                              </span>
                            </div>
                          </div>

                          {/* Features */}
                          <div className="mb-6">
                            <ul className="space-y-2">
                              {[
                                t('hotDeals.features.safety'),
                                t('hotDeals.features.leather'),
                                t('hotDeals.features.camera')
                              ].map((feature, i) => (
                                <li key={i} className="text-gray-600 text-sm flex items-center">
                                  <span className="w-1 h-1 bg-orange-400 rounded-full mr-2"></span>
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Action Button */}
                          <Link
                            to={`/cars/${carModel.car_model_id}`}
                            className="block w-full bg-orange-500 hover:bg-orange-600 text-white text-center py-2.5 rounded-xl font-medium transition-colors duration-300"
                          >
                            {t('hotDeals.bookNow')}
                          </Link>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* View All Button */}
      <div className="text-center mt-12">
        <Link
          to="/cars"
          className="inline-flex items-center border border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-6 py-2.5 rounded-xl font-medium transition-colors duration-300"
        >
          {t('hotDeals.viewAllPromotions')} <FaArrowRight className="ml-2" />
        </Link>
      </div>
    </section>
  );
};

export default HotDeals; 