import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaBuilding, 
  FaHandshake, 
  FaChartLine, 
  FaShieldAlt, 
  FaCar, 
  FaCalendarAlt,
  FaUserTie,
  FaClock,
  FaFileContract,
  FaTags,
  FaArrowRight,
  FaPhoneAlt,
  FaEnvelope
} from 'react-icons/fa';

const CorporateRental = () => {
  // Corporate packages
  const corporatePackages = [
    {
      id: 'basic',
      title: 'แพ็คเกจพื้นฐาน',
      description: 'เหมาะสำหรับธุรกิจขนาดเล็กที่ต้องการความคล่องตัว',
      price: 'เริ่มต้น 18,000 บาท/เดือน',
      features: [
        'รถเช่าระยะยาว 1-3 คัน',
        'บริการบำรุงรักษาตามระยะ',
        'ประกันภัยชั้น 1',
        'รถทดแทนกรณีซ่อม'
      ],
      highlight: false
    },
    {
      id: 'professional',
      title: 'แพ็คเกจมืออาชีพ',
      description: 'สำหรับองค์กรที่ต้องการความเป็นมืออาชีพ',
      price: 'เริ่มต้น 45,000 บาท/เดือน',
      features: [
        'รถเช่าระยะยาว 3-10 คัน',
        'รถหลากหลายรุ่นให้เลือก',
        'บริการคนขับ (เพิ่มเติม)',
        'ระบบติดตามยานพาหนะ GPS',
        'รายงานการใช้งานประจำเดือน',
        'ประกันภัยชั้น 1 พรีเมียม'
      ],
      highlight: true
    },
    {
      id: 'enterprise',
      title: 'แพ็คเกจองค์กร',
      description: 'โซลูชั่นสำหรับองค์กรขนาดใหญ่',
      price: 'ติดต่อสอบถามราคาพิเศษ',
      features: [
        'รถเช่ามากกว่า 10 คันขึ้นไป',
        'ปรับแต่งแพ็คเกจตามความต้องการ',
        'บริการจัดการฟลีทแบบครบวงจร',
        'ระบบรายงานอัจฉริยะ',
        'ทีมงานดูแลลูกค้าองค์กรโดยเฉพาะ'
      ],
      highlight: false
    }
  ];

  // Benefits of corporate rental
  const benefits = [
    {
      icon: <FaChartLine className="text-orange-500 text-3xl" />,
      title: 'ประหยัดต้นทุนองค์กร',
      description: 'ลดภาระค่าใช้จ่ายในการซื้อรถใหม่ การบำรุงรักษา และค่าเสื่อมราคา'
    },
    {
      icon: <FaShieldAlt className="text-orange-500 text-3xl" />,
      title: 'ลดความเสี่ยง',
      description: 'ไม่ต้องกังวลกับความเสี่ยงด้านมูลค่ารถยนต์ที่ลดลงและค่าซ่อมบำรุงที่ไม่คาดคิด'
    },
    {
      icon: <FaHandshake className="text-orange-500 text-3xl" />,
      title: 'ความยืดหยุ่นสูง',
      description: 'ปรับเปลี่ยนจำนวนรถตามความต้องการธุรกิจที่เปลี่ยนแปลง'
    },
    {
      icon: <FaClock className="text-orange-500 text-3xl" />,
      title: 'ประหยัดเวลา',
      description: 'มีทีมงานดูแลเรื่องการบำรุงรักษา ต่อทะเบียน และประกันภัย'
    }
  ];

  // Fleet options
  const fleetOptions = [
    {
      id: 1,
      name: 'รถเก๋งสำหรับผู้บริหาร',
      image: 'https://www.primecarsrentalthailand.com/wp-content/uploads/2020/11/%E0%B8%A3%E0%B8%96%E0%B8%A2%E0%B8%99%E0%B8%AB%E0%B8%A3%E0%B8%B9-%E0%B8%A3%E0%B8%96%E0%B8%9C%E0%B8%B9%E0%B9%89%E0%B8%9A%E0%B8%A3%E0%B8%B4%E0%B8%AB%E0%B8%B2%E0%B8%A3-Mercedes-Benz-S-Class-%E0%B8%A3%E0%B8%B8%E0%B9%88%E0%B8%99-S560e-AMG-e1615104614397.jpg',
      description: 'รถระดับผู้บริหาร เน้นความหรูหรา สะดวกสบาย และภาพลักษณ์ที่ดี',
      examples: ['Toyota Camry', 'Honda Accord', 'Mercedes-Benz E-Class', 'BMW 5 Series']
    },
    {
      id: 2,
      name: 'รถตู้สำหรับทีมงาน',
      image: 'https://img.th.my-best.com/contents/289bade61898141aab3fda5a06474c94.jpg?ixlib=rails-4.3.1&q=70&lossless=0&w=1200&h=900&fit=crop&s=846def55ff81ce99afbb5fdf75947274',
      description: 'เหมาะสำหรับการเดินทางเป็นทีม รองรับผู้โดยสารได้มาก พร้อมพื้นที่เก็บสัมภาระ',
      examples: ['Toyota Commuter', 'Hyundai H1', 'Volkswagen Caravelle']
    },
    {
      id: 3,
      name: 'รถอเนกประสงค์',
      image: 'https://www.carsome.co.th/news/wp-content/uploads/news/toyota-fortuner-ppv-dddd.jpg',
      description: 'รถอเนกประสงค์สำหรับธุรกิจที่ต้องการความคล่องตัวในการใช้งานหลากหลายรูปแบบ',
      examples: ['Toyota Fortuner', 'Honda CR-V', 'Ford Everest', 'Mitsubishi Pajero Sport']
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-white"
    >
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=2000&q=80" 
            alt="Corporate Fleet"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-900/70"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 md:pr-12">
              <div className="inline-flex items-center px-4 py-2 bg-orange-600/20 border border-orange-500/30 rounded-full mb-6">
                <FaBuilding className="text-orange-500 mr-2" />
                <span className="text-orange-300 font-medium">สำหรับนิติบุคคล</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                บริการเช่ารถสำหรับ<span className="text-orange-500">นิติบุคคล</span> ตอบโจทย์ทุกความต้องการธุรกิจ
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                โซลูชั่นการเช่ารถแบบครบวงจรสำหรับองค์กรทุกขนาด ช่วยลดต้นทุน เพิ่มประสิทธิภาพ และมอบความคล่องตัวให้ธุรกิจของคุณ
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/contact?subject=corporate"
                  className="inline-flex items-center justify-center bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg"
                >
                  <FaPhoneAlt className="mr-2" />
                  ติดต่อฝ่ายลูกค้าองค์กร
                </Link>
                <button className="inline-flex items-center justify-center border-2 border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300">
                  ดูแพ็คเกจองค์กร
                </button>
              </div>
            </div>
            
            <div className="md:w-1/2 mt-12 md:mt-0">
              <motion.div 
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-xl font-semibold mb-5 flex items-center">
                  <FaUserTie className="mr-2 text-orange-500" />
                  รับข้อเสนอพิเศษสำหรับองค์กร
                </h3>
                
                <form className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-300 mb-1 block">ชื่อบริษัท</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="ชื่อบริษัทของคุณ"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-300 mb-1 block">ชื่อผู้ติดต่อ</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="ชื่อ-นามสกุล"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-300 mb-1 block">ตำแหน่ง</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="ตำแหน่งของคุณ"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-300 mb-1 block">อีเมล</label>
                      <input 
                        type="email" 
                        className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="email@company.com"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-300 mb-1 block">เบอร์โทรศัพท์</label>
                      <input 
                        type="tel" 
                        className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="099-999-9999"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium text-gray-300 mb-1 block">จำนวนรถที่ต้องการ</label>
                    <select className="w-full px-4 py-3 bg-white/10 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                      <option value="">เลือกจำนวนรถ</option>
                      <option value="1-3">1-3 คัน</option>
                      <option value="4-10">4-10 คัน</option>
                      <option value="11-20">11-20 คัน</option>
                      <option value="21+">มากกว่า 20 คัน</option>
                    </select>
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold transition-all duration-300"
                  >
                    รับใบเสนอราคา
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">ประโยชน์ของการเช่ารถสำหรับองค์กร</h2>
            <p className="text-xl text-gray-600">เช่ารถกับเราช่วยเพิ่มประสิทธิภาพและลดต้นทุนการดำเนินงานของธุรกิจคุณ</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="bg-orange-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Fleet Options */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">รถให้เลือกหลากหลายตามความต้องการ</h2>
            <p className="text-xl text-gray-600">เรามีรถหลากหลายรุ่นเพื่อตอบสนองความต้องการเฉพาะของธุรกิจคุณ</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {fleetOptions.map((option, index) => (
              <motion.div
                key={option.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="relative h-64">
                  <img 
                    src={option.image}
                    alt={option.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{option.name}</h3>
                  <p className="text-gray-600 mb-4">{option.description}</p>
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">ตัวอย่างรถในกลุ่ม:</h4>
                    <div className="flex flex-wrap gap-2">
                      {option.examples.map((example, i) => (
                        <span 
                          key={i} 
                          className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm"
                        >
                          {example}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Corporate Packages */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">แพ็คเกจสำหรับองค์กร</h2>
            <p className="text-xl text-gray-600">เลือกแพ็คเกจที่เหมาะสมกับขนาดและความต้องการขององค์กรคุณ</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {corporatePackages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                className={`rounded-2xl shadow-lg overflow-hidden border ${pkg.highlight ? 'bg-orange-50 border-orange-200' : 'bg-white border-gray-100'}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {pkg.highlight && (
                  <div className="bg-orange-600 text-white py-2 text-center text-sm font-bold">
                    แนะนำสำหรับองค์กร
                  </div>
                )}
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.title}</h3>
                  <p className="text-gray-600 mb-6">{pkg.description}</p>
                  
                  <div className={`text-xl font-bold mb-6 ${pkg.highlight ? 'text-orange-600' : 'text-gray-900'}`}>
                    {pkg.price}
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <span className={`flex-shrink-0 h-6 w-6 rounded-full flex items-center justify-center mr-2 ${pkg.highlight ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-600'}`}>
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link
                    to={`/contact?package=${pkg.id}`}
                    className={`block w-full text-center py-3 rounded-lg font-semibold transition-all duration-300 ${
                      pkg.highlight 
                      ? 'bg-orange-600 hover:bg-orange-700 text-white' 
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
                    }`}
                  >
                    ติดต่อสอบถาม
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Benefits Features */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">เช่ารถกับเราเพื่อเพิ่มประสิทธิภาพการดำเนินธุรกิจ</h2>
              <p className="text-xl text-gray-600 mb-8">เราเข้าใจความต้องการขององค์กรธุรกิจเป็นอย่างดี จึงมอบบริการที่ออกแบบมาเพื่อตอบสนองความต้องการเฉพาะของธุรกิจคุณ</p>
              
              <div className="space-y-6">
                <div className="flex">
                  <div className="flex-shrink-0 h-12 w-12 bg-orange-100 rounded-xl flex items-center justify-center mr-4">
                    <FaFileContract className="text-orange-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">สัญญาที่ยืดหยุ่น</h3>
                    <p className="text-gray-600">เลือกระยะเวลาเช่าที่เหมาะสมกับธุรกิจ ตั้งแต่ 1 เดือนถึง 5 ปี พร้อมเงื่อนไขที่ปรับให้เหมาะกับแต่ละองค์กร</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 h-12 w-12 bg-orange-100 rounded-xl flex items-center justify-center mr-4">
                    <FaCar className="text-orange-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">ฟลีทหลากหลาย</h3>
                    <p className="text-gray-600">เลือกจากรถยนต์หลากหลายรุ่นและประเภท ตั้งแต่รถเก๋งสำหรับผู้บริหาร รถอเนกประสงค์ จนถึงรถตู้สำหรับทีมงาน</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 h-12 w-12 bg-orange-100 rounded-xl flex items-center justify-center mr-4">
                    <FaCalendarAlt className="text-orange-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">บริการบำรุงรักษาครบวงจร</h3>
                    <p className="text-gray-600">ไม่ต้องกังวลเรื่องการซ่อมบำรุง การต่อทะเบียน ประกันภัย เราดูแลให้ทั้งหมด</p>
                  </div>
                </div>
                
                <div className="flex">
                  <div className="flex-shrink-0 h-12 w-12 bg-orange-100 rounded-xl flex items-center justify-center mr-4">
                    <FaTags className="text-orange-600 text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">ราคาพิเศษสำหรับองค์กร</h3>
                    <p className="text-gray-600">รับข้อเสนอราคาพิเศษสำหรับการเช่าระยะยาวและการเช่าจำนวนหลายคัน</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-orange-600 transform -rotate-3 rounded-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80"
                alt="Corporate Business Fleet"
                className="relative rounded-3xl shadow-xl transform rotate-3 z-10"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">พร้อมยกระดับการบริหารจัดการยานพาหนะขององค์กรคุณ?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">ติดต่อทีมงานผู้เชี่ยวชาญของเราวันนี้ เพื่อรับคำปรึกษาและข้อเสนอที่เหมาะกับธุรกิจของคุณ</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/contact?type=corporate" 
              className="inline-flex items-center bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 shadow-lg"
            >
              <FaPhoneAlt className="mr-2" />
              ติดต่อเรา
            </Link>
            <Link 
              to="/about" 
              className="inline-flex items-center border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300"
            >
              <FaEnvelope className="mr-2" />
              ดูเพิ่มเติมเกี่ยวกับเรา
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default CorporateRental; 