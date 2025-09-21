import { useTranslation } from 'react-i18next';
import Hero from '../components/home/Hero';
import HotDeals from '../components/home/HotDeals';
import AnimatedSectionTitle from '../components/animation/AnimatedSectionTitle';
import StaggeredList from '../components/animation/StaggeredList';
import ScrollReveal from '../components/animation/ScrollReveal';
import AnimatedCarCard from '../components/cars/CarCard';
import { FocusCards } from '../components/ui/focus-cards';
import GoogleReviewsWidget from 'google-reviews-widget';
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
import { CardContainer, CardBody, CardItem } from '../components/animation/ThreeDCard';

const Home = () => {
  const { t } = useTranslation();

  // ข้อมูลรถยอดนิยมจากฐานข้อมูลจริง - เพิ่มรถหลายคัน
  const popularCars = [
    {
      car_model_id: 21,
      title: 'Honda City 1.0 4 Door',
      src: '/car-mock-popular/honda.png',
      price: 1300,
      category: t('car.types.sedan'),
      description: 'รถยนต์ขนาดเล็กประหยัดน้ำมัน เหมาะสำหรับการเดินทางในเมือง',
      reviews: 156,
      is_active: 1,
      created_at: '2024-03-20'
    },
    {
      car_model_id: 13,
      title: 'Tank 300',
      src: '/car-mock-popular/tank300.jpg',
      price: 2500,
      category: t('car.types.suv'),
      description: 'รถยนต์ SUV ขนาดใหญ่ ทรงพลัง เหมาะสำหรับครอบครัวและการเดินทางไกล',
      reviews: 89,
      is_active: 1,
      created_at: '2024-03-20'
    },
    {
      car_model_id: 45,
      title: 'BYD Atto 3',
      src: '/car-mock-popular/BYD-Atto3.png',
      price: 2500,
      category: t('car.types.electric'),
      description: 'รถยนต์ไฟฟ้าล้ำสมัย ประหยัดพลังงาน ดีต่อสิ่งแวดล้อม',
      reviews: 234,
      is_active: 1,
      created_at: '2024-03-20'
    },
    {
      car_model_id: 22,
      title: 'Toyota Camry 2.5 Hybrid',
      src: '/car-mock-popular/honda.png', // ใช้รูปเดิมก่อน
      price: 3200,
      category: t('car.types.sedan'),
      description: 'รถยนต์หรูหราไฮบริด ประหยัดน้ำมัน มีความสะดวกสบายสูง',
      reviews: 187,
      is_active: 1,
      created_at: '2024-03-20'
    },
    {
      car_model_id: 23,
      title: 'Honda CR-V 1.6 Turbo',
      src: '/car-mock-popular/tank300.jpg', // ใช้รูปเดิมก่อน
      price: 2800,
      category: t('car.types.suv'),
      description: 'SUV พรีเมียม ขับเคลื่อน 4 ล้อ เหมาะสำหรับครอบครัวใหญ่',
      reviews: 143,
      is_active: 1,
      created_at: '2024-03-20'
    },
    {
      car_model_id: 24,
      title: 'Tesla Model 3',
      src: '/car-mock-popular/BYD-Atto3.png', // ใช้รูปเดิมก่อน
      price: 4500,
      category: t('car.types.electric'),
      description: 'รถยนต์ไฟฟ้าล้ำสมัยจาก Tesla เทคโนโลยี AI ขับเคลื่อนอัตโนมัติ',
      reviews: 298,
      is_active: 1,
      created_at: '2024-03-20'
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

  // Statistics
  const stats = [
    { number: '50K+', label: t('home.stats.satisfiedCustomers'), icon: <FaUsers /> },
    { number: '500+', label: t('home.stats.carsInService'), icon: <FaCar /> },
    { number: '10+', label: t('home.stats.yearsExperience'), icon: <FaTrophy /> },
    { number: '98%', label: t('home.stats.satisfactionRate'), icon: <FaStar /> }
  ];

  return (
    <div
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
        <div className="absolute inset-0 bg-white opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            {stats.map((stat, index) => (
              <div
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Cars Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSectionTitle
            title={t('home.sections.popularCars.title')}
            subtitle={t('home.sections.popularCars.subtitle')}
            className="text-center mb-10"
          />
          
          <FocusCards cards={popularCars} />
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-white"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSectionTitle
            title={t('home.sections.whyChooseUs.title')}
            subtitle={t('home.sections.whyChooseUs.subtitle')}
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featureCards.map((feature, index) => (
              <CardContainer key={index} className="group">
                <CardBody className="bg-white rounded-3xl shadow-xl border border-orange-100 p-8 h-full hover:shadow-2xl transition-all duration-500">
                  <CardItem translateZ={40} className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300 text-white text-3xl shadow-lg`}>
                    {feature.icon}
                  </CardItem>
                  <CardItem translateZ={20} className="text-xl font-bold mb-4 text-gray-900 group-hover:text-orange-600 transition-colors duration-300">
                    {feature.title}
                  </CardItem>
                  <CardItem translateZ={10} className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </CardItem>
                </CardBody>
              </CardContainer>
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
              <div
                className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <FaGift className="text-white mr-2" />
                <span className="text-white font-medium">{t('home.promotion.specialPromotion')}</span>
              </div>

              <p
                className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {t('home.promotion.description')}
              </p>

              <div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <a
                  href="/cars"
                  className="inline-flex items-center bg-white text-orange-600 hover:bg-gray-50 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  {t('home.promotion.bookNow')}
                  <FaArrowRight className="ml-2" />
                </a>
                <button className="inline-flex items-center border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                  {t('home.promotion.viewAllPromotions')}
                </button>
              </div>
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

        {/* Timeline/Beam Style */}
        <div className="relative flex flex-col items-center md:flex-row md:justify-between md:items-start mt-16">
          {/* SVG Beam/Line */}
          <svg className="hidden md:block absolute top-1/2 left-0 w-full h-8 -z-10" height="32" width="100%" viewBox="0 0 1000 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="120" y1="16" x2="880" y2="16" stroke="#FDBA74" strokeWidth="6" strokeLinecap="round" strokeDasharray="16 16" />
          </svg>

          {steps.map((step, idx) => (
            <div key={step.number} className="flex flex-col items-center w-full md:w-1/3 group mb-12 md:mb-0">
              {/* Circle with icon */}
              <div className={`relative z-10 flex items-center justify-center w-24 h-24 rounded-full shadow-xl border-4 border-orange-400 bg-white text-orange-600 text-4xl font-bold mb-6 transition-transform duration-300 group-hover:scale-110 ${idx === 1 ? 'bg-gradient-to-r from-orange-400 to-orange-600 text-white border-orange-600' : ''}`}
                style={{ boxShadow: idx === 1 ? '0 0 32px 0 #FDBA74' : undefined }}
                  >
                {step.icon}
                {/* Step number badge */}
                <span className="absolute -top-3 -right-3 bg-yellow-400 text-black text-xs font-bold rounded-full w-8 h-8 flex items-center justify-center border-2 border-white shadow">{step.number}</span>
                  </div>
              {/* Title & Description */}
              <h3 className="text-xl font-bold mb-2 text-gray-900 text-center group-hover:text-orange-600 transition-colors duration-300">{step.title}</h3>
              <p className="text-gray-600 leading-relaxed max-w-xs text-center">{step.description}</p>
                </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <ScrollReveal direction="scale">
        <section className="bg-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-white"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSectionTitle
              title={t('home.sections.testimonials.title')}
              subtitle={t('home.sections.testimonials.subtitle')}
            />

            {/* Google Reviews Widget */}
            <div className="mt-16 flex justify-center">
              <GoogleReviewsWidget instanceId="mO95A1Fq51gnvaCWOacH" />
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
                <h2
                  className="text-4xl md:text-5xl font-bold mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  {t('home.cta.title')}
                </h2>
                <p
                  className="text-xl mb-8 opacity-90 max-w-2xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  {t('home.cta.description')}
                </p>
                <div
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;