import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaFire, FaClock, FaTags, FaCarSide, FaStar, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getCarImage } from '../../data/mockImg';
import { getCarSpecifications } from '../../data/CarDetail';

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
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 8,
    minutes: 45,
    seconds: 20
  });

  // Sample hot deal cars - using real car data from our system
  const hotDeals = [

    {
      id: 99, // Cross
      name: 'Toyota Cross 2023',
      image: getCarImage(99),
      originalPrice: 2500,
      discountPrice: 2500,
      discount: 0,
      location: 'กรุงเทพมหานคร',
      rating: 4.7,
      features: [t('hotDeals.features.safety'), t('hotDeals.features.leather'), t('hotDeals.features.camera')],
      type: t('car.types.crossover'),
      transmission: t('car.transmission.auto')
    }
  ];

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        const newSeconds = prevTime.seconds - 1;

        if (newSeconds >= 0) {
          return { ...prevTime, seconds: newSeconds };
        }

        const newMinutes = prevTime.minutes - 1;
        if (newMinutes >= 0) {
          return { ...prevTime, minutes: newMinutes, seconds: 59 };
        }

        const newHours = prevTime.hours - 1;
        if (newHours >= 0) {
          return { ...prevTime, hours: newHours, minutes: 59, seconds: 59 };
        }

        const newDays = prevTime.days - 1;
        if (newDays >= 0) {
          return { ...prevTime, days: newDays, hours: 23, minutes: 59, seconds: 59 };
        }

        // If countdown ends, reset or handle end of promotion
        clearInterval(timer);
        return prevTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format number to always have two digits
  const formatNumber = num => String(num).padStart(2, '0');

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
            {t('hotDeals.discount30')}
          </span>
        </motion.h2>

        <motion.p
          className="text-gray-600 text-lg max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {t('hotDeals.description')}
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
      <div className=" gap-8 max-w-sm mx-auto">
        {hotDeals.map((car, index) => (
          <motion.div
            key={car.id}
            className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-all duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
          >
            {/* Discount badge */}
            <div className="absolute top-4 right-4 bg-orange-500/10 text-orange-600 font-medium py-1 px-3 rounded-full text-sm">
              -{car.discount}%
            </div>

            {/* Car Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Car Details */}
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold text-gray-900">{car.name}</h3>
                <div className="flex items-center text-orange-500">
                  <FaStar className="mr-1" />
                  <span className="font-medium">{car.rating}</span>
                </div>
              </div>

              <div className="flex items-center text-gray-500 text-sm mb-4">
                <div className="flex items-center mr-4">
                  <FaCarSide className="mr-1" />
                  <span>{car.type}</span>
                </div>
                <div>{car.transmission}</div>
              </div>

              {/* Price */}
              <div className="mb-4">
                <div className="flex items-center">
                  {/* <span className="text-gray-400 line-through mr-2">฿{car.originalPrice}/วัน</span> */}
                  <span className="text-orange-500 font-semibold text-lg">฿{car.discountPrice}/{t('car.perDay')}</span>
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <ul className="space-y-2">
                  {car.features.map((feature, i) => (
                    <li key={i} className="text-gray-600 text-sm flex items-center">
                      <span className="w-1 h-1 bg-orange-400 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <Link
                to={`/cars/${car.id}`}
                className="block w-full bg-orange-500 hover:bg-orange-600 text-white text-center py-2.5 rounded-xl font-medium transition-colors duration-300"
              >
                {t('hotDeals.bookNow')}
              </Link>
            </div>
          </motion.div>
        ))}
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