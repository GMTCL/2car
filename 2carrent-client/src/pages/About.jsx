import { FaCarAlt, FaHandshake, FaUserTie, FaTrophy, FaMapMarkerAlt, FaCheck, FaAward, FaGlobe, FaShieldAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const scaleIn = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: { scale: 1, opacity: 1 }
};

const About = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section - Modern Layout */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative bg-gradient-to-br from-gray-900 via-black to-orange-900 text-white overflow-hidden"
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-transparent"></div>

        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-orange-300 rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center px-4 py-2 bg-orange-600/20 backdrop-blur-sm rounded-full border border-orange-500/30 mb-8"
            >
              <FaAward className="text-orange-400 mr-2 text-sm" />
              <span className="text-orange-200 text-sm font-medium">ผู้นำด้านการเช่ารถในประเทศไทย</span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-bold mb-8 leading-tight"
            >
              เกี่ยวกับ <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">2CARRENT</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-gray-300 mb-12 leading-relaxed max-w-3xl"
            >
              เราคือผู้นำในการสร้างประสบการณ์การเช่ารถที่เหนือระดับ ด้วยเทคโนโลยีล้ำสมัย
              การบริการระดับพรีเมี่ยม และความมุ่งมั่นในการมอบความพิเศษให้กับทุกการเดินทาง
            </motion.p>

            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {[
                { number: "10+", text: "ปีประสบการณ์" },
                { number: "500+", text: "รถในบริการ" },
                { number: "50K+", text: "ลูกค้าพึงพอใจ" },
                { number: "24/7", text: "บริการไม่หยุด" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20"
                >
                  <div className="text-3xl font-bold text-orange-400 mb-1">{item.number}</div>
                  <div className="text-sm text-gray-300">{item.text}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Our Story - Premium Layout */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 md:py-32 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1"
            >
              <div className="inline-flex items-center px-4 py-2 bg-orange-50 rounded-full mb-6">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                <span className="text-orange-600 text-sm font-semibold">เรื่องราวของเรา</span>
              </div>

              <h2 className="text-5xl md:text-6xl font-extrabold mb-8 leading-tight">
                จากจุดเริ่มต้น สู่
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-600 to-orange-700 animate-gradient-x">
                  {" "}ความเป็นเลิศ
                </span>
              </h2>

              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  ก่อตั้งขึ้นในปี 2558 ด้วยวิสัยทัศน์ในการปฏิวัติการใช้บริการเช่ารถในประเทศไทย
                  เราเริ่มต้นจากความเชื่อมั่นที่ว่าการเช่ารถควรเป็นประสบการณ์ที่เรียบง่าย
                  สะดวกสบาย และน่าประทับใจ
                </p>

                <p>
                  จากการเริ่มต้นด้วยรถเพียง 10 คัน เราได้เติบโตขึ้นเป็นเครือข่ายที่ครอบคลุม
                  ทั่วประเทศไทย พร้อมกับฟลีตรถยนต์หลากหลายประเภทกว่า 500 คัน
                  ที่ผ่านการคัดสรรอย่างพิถีพิถัน
                </p>

                <p>
                  วันนี้ เรายังคงยึดมั่นในหลักการเดิม นั่นคือการให้บริการที่เหนือความคาดหมาย
                  การสร้างความเชื่อมั่น และการเป็นพาร์ทเนอร์ที่เชื่อถือได้สำหรับทุกการเดินทาง
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <div className="flex items-center">
                  <FaCheck className="text-orange-500 mr-2" />
                  <span className="text-gray-700 font-medium">รถยนต์</span>
                </div>
                <div className="flex items-center">
                  <FaCheck className="text-orange-500 mr-2" />
                  <span className="text-gray-700 font-medium">บริการมืออาชีพ</span>
                </div>
                <div className="flex items-center">
                  <FaCheck className="text-orange-500 mr-2" />
                  <span className="text-gray-700 font-medium">ราคาโปร่งใส</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2 relative"
            >
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1600320254374-ce2d293c324e?auto=format&fit=crop&w=800&h=1000"
                  alt="2CARRENT Office"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">ความมุ่งมั่นของเรา</h3>
                    <p className="text-gray-600">เราไม่หยุดพัฒนาและปรับปรุงบริการ เพื่อมอบประสบการณ์ที่ดีที่สุดให้กับลูกค้าทุกคน</p>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-orange-300 rounded-full opacity-30 animate-pulse delay-1000"></div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Vision and Values - Modern Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 md:py-32 bg-gradient-to-br from-gray-50 to-orange-50/30 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-orange-200 mb-6">
              <FaTrophy className="text-orange-500 mr-2 text-sm" />
              <span className="text-orange-600 text-sm font-semibold">วิสัยทัศน์และค่านิยม</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              พื้นฐานความ<span className="text-orange-600">เป็นเลิศ</span>
            </h2>
            <p className="text-xl text-gray-600 whitespace-nowrap mx-auto leading-relaxed">
              เรามุ่งมั่นในการสร้างมาตรฐานใหม่ของอุตสาหกรรมเช่ารถ
              ด้วยการผสมผสานเทคโนโลยี นวัตกรรม และการบริการระดับพรีเมี่ยม
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: <FaCarAlt />, title: "คุณภาพไร้ข้อจำกัด", content: "รถทุกคันผ่านการตรวจสอบอย่างเข้มงวด พร้อมระบบบำรุงรักษาที่ทันสมัย" },
              { icon: <FaHandshake />, title: "บริการเหนือความคาดหมาย", content: "ทีมงานมืออาชีพพร้อมให้คำปรึกษาและดูแลทุกความต้องการด้วยใจ" },
              { icon: <FaGlobe />, title: "นวัตกรรมอนาคต", content: "เราลงทุนในเทคโนโลยีล่าสุดและพัฒนาระบบอย่างต่อเนื่อง" }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative p-8">
                  <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-4 rounded-2xl w-16 h-16 mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.content}</p>
                  <div className="mt-6 flex items-center text-orange-600 font-semibold">
                    <span className="mr-2">เรียนรู้เพิ่มเติม</span>
                    <div className="w-6 h-6 rounded-full border-2 border-orange-600 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300">
                      <span className="text-xs">→</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Locations - Luxury Layout */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 md:py-32 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-orange-50 rounded-full border border-orange-200 mb-6">
              <FaMapMarkerAlt className="text-orange-500 mr-2 text-sm" />
              <span className="text-orange-600 text-sm font-semibold">สาขาทั่วประเทศ</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              เครือข่าย<span className="text-orange-600">ครอบคลุมทั่วไทย</span>
            </h2>
            <p className="text-xl text-gray-600 whitespace-nowrap mx-auto leading-relaxed">
              พร้อมให้บริการในทุกจังหวัดสำคัญ ด้วยทีมงานท้องถิ่นที่เข้าใจความต้องการเฉพาะของแต่ละพื้นที่
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { 
                title: "สาขาสวนหลวง ร.9", 
                location: "ถ.เฉลิมพระเกียรติ ร.9 แขวงหนองบอน เขตประเวศ กรุงเทพมหานคร 10250 (Big c สวนหลวง ร9)", 
                phone: "099-185-2000, 092-253-1507", 
                hours: "08:00 - 20:00 น. ทุกวัน", 
                tag: "สาขาหลัก", 
                tagColor: "orange" 
              },
              { 
                title: "สาขาสนามบินดอนเมือง", 
                location: "ถ.สนามบินดอนเมือง ตำบลหาดใหญ่ อำเภอหาดใหญ่ จังหวัดสงขลา 94140", 
                phone: "099-185-2000, 092-253-1507", 
                hours: "08:00 - 20:00 น. ทุกวัน", 
                tag: "ยอดนิยม", 
                tagColor: "blue" 
              },
              { 
                title: "สาขาหาดใหญ่", 
                location: "46/1 หมู่บ้าน หาดใหญ่ ตำบลควนลัง อำเภอ หาดใหญ่", 
                phone: "099-185-2000, 092-253-1507", 
                hours: "08:00 - 20:00 น. ทุกวัน", 
                tag: "เปิดใหม่", 
                tagColor: "green" 
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.02 }}
                className="group relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=600&h=400"
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6">
                      <h3 className="font-bold text-xl mb-3 text-gray-900">{item.title}</h3>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-start">
                          <FaMapMarkerAlt className="text-orange-500 mt-1 mr-3 flex-shrink-0" />
                          <p>{item.location}</p>
                        </div>
                        <p className="ml-6"><strong>โทร:</strong> {item.phone}</p>
                        <p className="ml-6"><strong>เปิดบริการ:</strong> {item.hours}</p>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <span className={`px-3 py-1 bg-${item.tagColor}-100 text-${item.tagColor}-600 rounded-full text-xs font-semibold`}>
                          {item.tag}
                        </span>
                        <button className="text-orange-600 hover:text-orange-700 font-semibold text-sm">
                          ดูรายละเอียด →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <FaGlobe className="mr-3" />
              ดูสาขาทั้งหมด
              <div className="ml-3 w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-xs">→</span>
              </div>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative bg-gradient-to-r from-orange-600 to-orange-700 text-white py-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/80 to-transparent"></div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            พร้อมสัมผัสประสบการณ์ที่แตกต่าง?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            เริ่มต้นการเดินทางครั้งถัดไปกับเรา และค้นพบความหมายใหม่ของการเช่ารถที่เหนือระดับ
          </p>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-orange-600 hover:bg-gray-50 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform shadow-lg"
            >
              จองรถเดี๋ยวนี้
            </motion.button>
            <motion.button
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform"
            >
              ติดต่อเรา
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;