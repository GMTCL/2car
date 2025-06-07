import { motion } from 'framer-motion';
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
  // ข้อมูลรถยอดนิยมจากฐานข้อมูลจริง
  const popularCars = [
    {
      car_model_id: 21,
      car_model_name: 'Honda City 1.0 4 Door',
      price_per_day: 1300,
      category_name: 'รถเก๋ง',
      is_active: 1,
      created_at: '2024-03-20'
    },
    {
      car_model_id: 13,
      car_model_name: 'Toyota Fortuner',
      price_per_day: 2500,
      category_name: 'SUV',
      is_active: 1,
      created_at: '2024-03-20'
    },
    {
      car_model_id: 45,
      car_model_name: 'BYD Atto 3',
      price_per_day: 2500,
      category_name: 'รถไฟฟ้า',
      is_active: 1,
      created_at: '2024-03-20'
    }
  ];

  // Feature cards animation
  const featureCards = [
    {
      icon: <FaCar className="text-white text-3xl" />,
      title: "รถคุณภาพสูง",
      description: "รถทุกคันผ่านการตรวจสอบคุณภาพ พร้อมระบบบำรุงรักษาที่เข้มงวด",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <FaMoneyBillWave className="text-white text-3xl" />,
      title: "ราคาโปร่งใส",
      description: "อัตราค่าเช่าแข่งขันได้ ไม่มีค่าใช้จ่ายแอบแฝง พร้อมโปรโมชั่นพิเศษ",
      color: "from-green-500 to-green-600"
    },
    {
      icon: <FaShieldAlt className="text-white text-3xl" />,
      title: "ประกันครอบคลุม",
      description: "ประกันภัยเต็มรูปแบบ คุ้มครองทุกความเสี่ยง ให้คุณขับอย่างสบายใจ",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: <FaHeadset className="text-white text-3xl" />,
      title: "บริการ 24/7",
      description: "ทีมงานพร้อมให้บริการช่วยเหลือตลอด 24 ชั่วโมง ทุกวันไม่มีวันหยุด",
      color: "from-orange-500 to-orange-600"
    },
  ];

  // How it works steps
  const steps = [
    {
      number: 1,
      title: 'เลือกรถและวันที่',
      description: 'เลือกรถที่คุณต้องการและระบุวันที่ต้องการเช่า จากคุณลักษณะที่หลากหลาย',
      icon: <FaCar />
    },
    {
      number: 2,
      title: 'ยืนยันการจอง',
      description: 'กรอกข้อมูลส่วนตัวและชำระเงินมัดจำเพื่อยืนยันการจอง',
      icon: <FaCheckCircle />
    },
    {
      number: 3,
      title: 'รับรถและเดินทาง',
      description: 'รับรถที่สาขาหรือให้เราส่งถึงที่ พร้อมออกเดินทางได้ทันที',
      icon: <FaThumbsUp />
    }
  ];

  // Testimonials
  const testimonials = [
    {
      id: 1,
      name: 'NIKOLAY ROGOV',
      role: 'Local Guide',
      image: 'https://randomuser.me/api/portraits/men/38.jpg',
      rating: 5,
      comment: 'good company. cars are good and reliable. will come to you again',
      location: 'Google Review'
    },
    {
      id: 2,
      name: 'จตุพร ศรีชัยชิน',
      role: '',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      rating: 5,
      comment: 'รถที่ได้มาใหม่มาก สภาพดี กลิ่นหอม ไม่มีรอยขีดข่วน ภายในสะอาดมาก ขับไปพักยากับเพื่อนๆ ราบรื่นทั้งทริป แนะนำที่นี่ค่ะ',
      location: 'Google Review'
    },
    {
      id: 3,
      name: 'Apiraya Kanchanaleartpontawee',
      role: '',
      image: 'https://randomuser.me/api/portraits/men/31.jpg',
      rating: 5,
      comment: 'รถสะอาด พนักงานบริการดี ทำกระเป๋าสตางค์หายในรถ พนักงานให้ความร่วมมือในการตามหาและส่งคืน ประทับใจมากค่ะ แนะนำให้ใช้บริการค่ะ',
      location: 'Google Review'
    }
  ];

  // Statistics
  const stats = [
    { number: '50K+', label: 'ลูกค้าพึงพอใจ', icon: <FaUsers /> },
    { number: '500+', label: 'รถในบริการ', icon: <FaCar /> },
    { number: '10+', label: 'ปีประสบการณ์', icon: <FaTrophy /> },
    { number: '98%', label: 'ความพึงพอใจ', icon: <FaStar /> }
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
          title="รถยอดนิยม"
          subtitle="รถยนต์ที่ลูกค้านิยมเช่ามากที่สุด"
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
            title="ทำไมต้องเลือกเรา"
            subtitle="มาตรฐานระดับสากล พร้อมบริการที่เหนือความคาดหมาย"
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
                <span className="text-white font-medium">โปรโมชั่นพิเศษ</span>
              </motion.div>

              {/* <motion.h2
                className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                ลด <span className="text-yellow-300">20%</span>
              </motion.h2> */}

              <motion.p
                className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                สำหรับการจองล่วงหน้า 7 วัน พร้อมประกันเต็มวงเงินฟรี
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <button className="inline-flex items-center bg-white text-orange-600 hover:bg-gray-50 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                  จองเลย
                  <FaArrowRight className="ml-2" />
                </button>
                <button className="inline-flex items-center border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                  ดูโปรโมชั่นทั้งหมด
                </button>
              </motion.div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatedSectionTitle
          title="วิธีการเช่ารถ"
          subtitle="เพียง 3 ขั้นตอนง่ายๆ คุณก็พร้อมออกเดินทางได้แล้ว"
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
              title="เสียงจากลูกค้า"
              subtitle="ความประทับใจและความไว้วางใจจากผู้ใช้บริการของเรา"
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
                  พร้อมที่จะเริ่มต้นแล้วหรือยัง?
                </motion.h2>
                <motion.p
                  className="text-xl mb-8 opacity-90 max-w-2xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  เริ่มต้นการเดินทางครั้งถัดไปของคุณกับเรา พร้อมประสบการณ์การเช่ารถที่ดีที่สุด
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
                    โทรเลย 099-185-2000
                  </a>
                  <button className="inline-flex items-center border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                    <FaEnvelope className="mr-2" />
                    ส่งข้อความถึงเรา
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