import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Hero from '../components/home/Hero';
import HotDeals from '../components/home/HotDeals';
import AnimatedSectionTitle from '../components/animation/AnimatedSectionTitle';
import StaggeredList from '../components/animation/StaggeredList';
import ScrollReveal from '../components/animation/ScrollReveal';
import AnimatedCarCard from '../components/cars/CarCard';
import { getCarImage } from '../data/mockImg';
import { getCarSpecifications } from '../data/CarDetail';
import {
  FaCar,
  FaMoneyBillWave,
  FaShieldAlt,
  FaHeadset,
  FaStar,
  FaQuoteLeft,
  FaArrowRight,
  FaCheckCircle,
  FaGift,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaUsers,
  FaTrophy,
  FaThumbsUp,
  FaPhoneAlt
} from 'react-icons/fa';

const Home = () => {
  const { t } = useTranslation();

  // ข้อมูลรถยอดนิยมจากฐานข้อมูลจริง
  const popularCars = [
    {
      car_model_id: 21,
      car_model_name: 'Honda City 1.0 4 Door',
      price_per_day: 1300,
      category_name: t('car.types.sedan'),
      is_active: 1,
      created_at: '2024-03-20',
      cover_image: '21.png'
    },
    {
      car_model_id: 13,
      car_model_name: 'Toyota Fortuner',
      price_per_day: 2500,
      category_name: t('car.types.suv'),
      is_active: 1,
      created_at: '2024-03-20',
      cover_image: '13.png'
    },
    {
      car_model_id: 45,
      car_model_name: 'BYD Atto 3',
      price_per_day: 2500,
      category_name: t('car.types.electric'),
      is_active: 1,
      created_at: '2024-03-20',
      cover_image: '45.png'
    }
  ];

  // Feature cards animation
  const featureCards = [
    {
      icon: <FaCar className="text-white text-3xl" />,
      title: t('home.features.quality.title'),
      description: t('home.features.quality.description'),
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <FaMoneyBillWave className="text-white text-3xl" />,
      title: t('home.features.price.title'),
      description: t('home.features.price.description'),
      color: "from-green-500 to-green-600"
    },
    {
      icon: <FaShieldAlt className="text-white text-3xl" />,
      title: t('home.features.insurance.title'),
      description: t('home.features.insurance.description'),
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: <FaHeadset className="text-white text-3xl" />,
      title: t('home.features.service.title'),
      description: t('home.features.service.description'),
      color: "from-orange-500 to-orange-600"
    },
  ];

  // How it works steps
  const steps = [
    {
      number: 1,
      title: t('home.steps.step1.title'),
      description: t('home.steps.step1.description'),
      icon: <FaCar />
    },
    {
      number: 2,
      title: t('home.steps.step2.title'),
      description: t('home.steps.step2.description'),
      icon: <FaCheckCircle />
    },
    {
      number: 3,
      title: t('home.steps.step3.title'),
      description: t('home.steps.step3.description'),
      icon: <FaThumbsUp />
    }
  ];

  // Testimonials
  const testimonials = [
    {
      id: 1,
      name: 'NIKOLAY ROGOV',
      role: t('home.testimonials.role1'),
      image: 'https://randomuser.me/api/portraits/men/38.jpg',
      rating: 5,
      comment: t('home.testimonials.comment1'),
      location: t('home.testimonials.location')
    },
    {
      id: 2,
      name: 'จตุพร ศรีชัยชิน',
      role: '',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      rating: 5,
      comment: t('home.testimonials.comment2'),
      location: t('home.testimonials.location')
    },
    {
      id: 3,
      name: 'Apiraya Kanchanaleartpontawee',
      role: '',
      image: 'https://randomuser.me/api/portraits/men/31.jpg',
      rating: 5,
      comment: t('home.testimonials.comment3'),
      location: t('home.testimonials.location')
    }
  ];

  // Statistics
  const stats = [
    { number: '50K+', label: t('home.stats.satisfiedCustomers'), icon: <FaUsers /> },
    { number: '500+', label: t('home.stats.carsInService'), icon: <FaCar /> },
    { number: '10+', label: t('home.stats.yearsExperience'), icon: <FaTrophy /> },
    { number: '98%', label: t('home.stats.satisfactionRate'), icon: <FaStar /> }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overflow-hidden"
    >
      <Hero />

      {/* Hot Deals Section */}
      <HotDeals />

      {/* Statistics Section */}
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-50 to-transparent opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full mb-4">
                  <div className="text-white text-xl">{stat.icon}</div>
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Popular Cars Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatedSectionTitle
          title={t('home.sections.popularCars.title')}
          subtitle={t('home.sections.popularCars.subtitle')}
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularCars.map((car, index) => (
            <AnimatedCarCard key={car.car_model_id} car={car} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSectionTitle
            title={t('home.sections.whyChooseUs.title')}
            subtitle={t('home.sections.whyChooseUs.subtitle')}
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featureCards.map((feature, index) => (
              <ScrollReveal
                key={index}
                direction="up"
                delay={index * 0.1}
              >
                <motion.div
                  className="group bg-white rounded-3xl shadow-lg border border-gray-100 p-8 h-full hover:shadow-2xl transition-all duration-500"
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Promotion Banner */}
      <ScrollReveal>
        <section className="relative bg-gradient-to-r from-orange-600 via-orange-700 to-orange-800 py-20 overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/80 to-transparent"></div>

          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-white rounded-full filter blur-3xl"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <motion.div
                className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <FaGift className="text-white mr-2" />
                <span className="text-white font-medium">{t('home.promotion.specialPromotion')}</span>
              </motion.div>

              <motion.p
                className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {t('home.promotion.description')}
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <button className="inline-flex items-center bg-white text-orange-600 hover:bg-gray-50 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                  {t('home.promotion.bookNow')}
                  <FaArrowRight className="ml-2" />
                </button>
                <button className="inline-flex items-center border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                  {t('home.promotion.viewAllPromotions')}
                </button>
              </motion.div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatedSectionTitle
          title={t('home.sections.howItWorks.title')}
          subtitle={t('home.sections.howItWorks.subtitle')}
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <ScrollReveal
              key={step.number}
              direction="up"
              delay={index * 0.2}
            >
              <motion.div
                className="relative text-center group"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                {/* Connection Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-orange-300 to-orange-500 transform -translate-x-6"></div>
                )}

                <div className="relative">
                  <motion.div
                    className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white text-2xl font-bold mb-6 shadow-lg group-hover:shadow-xl"
                    whileHover={{
                      scale: 1.1,
                      boxShadow: "0 20px 40px rgba(234, 88, 12, 0.3)"
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  >
                    <div className="text-3xl">{step.icon}</div>
                  </motion.div>

                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-black font-bold text-sm">
                    {step.number}
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4 text-gray-900">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">{step.description}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <ScrollReveal direction="scale">
        <section className="bg-gradient-to-br from-gray-50 to-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSectionTitle
              title={t('home.sections.testimonials.title')}
              subtitle={t('home.sections.testimonials.subtitle')}
            />

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 hover:shadow-2xl transition-all duration-500"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="flex items-center mb-6">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-gray-600 text-sm">{testimonial.role}</p>
                      <div className="flex items-center mt-1">
                        <FaMapMarkerAlt className="text-orange-500 text-xs mr-1" />
                        <span className="text-gray-500 text-xs">{testimonial.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 text-lg" />
                    ))}
                  </div>

                  <div className="relative">
                    <FaQuoteLeft className="absolute -top-2 -left-2 text-orange-200 text-2xl" />
                    <p className="text-gray-700 leading-relaxed italic pl-8">
                      "{testimonial.comment}"
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Contact CTA */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-3xl shadow-2xl overflow-hidden">
            <div className="px-8 py-16 md:px-16 text-center text-white relative">
              <div className="absolute inset-0 bg-black opacity-10"></div>
              <div className="relative">
                <motion.h2
                  className="text-4xl md:text-5xl font-bold mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  {t('home.cta.title')}
                </motion.h2>
                <motion.p
                  className="text-xl mb-8 opacity-90 max-w-2xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  {t('home.cta.description')}
                </motion.p>
                <motion.div
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  <a href="tel:0991852000" className="inline-flex items-center bg-white text-orange-600 hover:bg-gray-50 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                    <FaPhoneAlt className="mr-2" />
                    {t('home.cta.callNow')} 099-185-2000
                  </a>
                  <button className="inline-flex items-center border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                    <FaEnvelope className="mr-2" />
                    {t('home.cta.sendMessage')}
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;