import { FaSearch, FaCreditCard, FaCar, FaLongArrowAltRight } from 'react-icons/fa';
import { useState, useEffect, useRef } from 'react';

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(1);
  const sectionRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Start the step animation when section is visible
          const interval = setInterval(() => {
            setActiveStep(prev => (prev < 3 ? prev + 1 : 1));
          }, 3000);
          
          return () => clearInterval(interval);
        }
      },
      { threshold: 0.3 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const steps = [
    {
      id: 1,
      title: 'ค้นหาและเลือกรถ',
      description: 'เลือกรถที่คุณต้องการเช่า พร้อมระบุวันที่ เวลา และสถานที่รับส่งรถตามความสะดวกของคุณ',
      icon: <FaSearch className="text-white text-2xl" />,
    },
    {
      id: 2,
      title: 'จองและชำระเงิน',
      description: 'กรอกข้อมูลการจองและชำระเงินออนไลน์อย่างปลอดภัย ด้วยระบบชำระเงินที่เชื่อถือได้',
      icon: <FaCreditCard className="text-white text-2xl" />,
    },
    {
      id: 3,
      title: 'รับรถและเริ่มการเดินทาง',
      description: 'รับรถได้ที่สาขาที่คุณเลือก หรือให้เราจัดส่งรถถึงสถานที่ที่คุณกำหนด เพื่อเริ่มต้นการเดินทางที่สมบูรณ์แบบ',
      icon: <FaCar className="text-white text-2xl" />,
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-orange-50 to-transparent opacity-70"></div>
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-100 rounded-full opacity-30"></div>
      <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-orange-100 rounded-full opacity-20"></div>
      
      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-800 via-gray-900 to-black">
            ขั้นตอนการเช่ารถ
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            เช่ารถกับ <span className="text-orange-600 font-medium">2CARRENT</span> สะดวก รวดเร็ว และง่ายดาย ด้วยขั้นตอนที่เรียบง่าย
          </p>
          <div className="w-24 h-1 mx-auto mt-6 bg-gradient-to-r from-orange-300 to-orange-600 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
          {steps.map((step) => (
            <div 
              key={step.id} 
              className={`transform transition-all duration-700 ${
                activeStep === step.id 
                  ? 'scale-105 z-10' 
                  : 'scale-100 opacity-80'
              }`}
              onMouseEnter={() => setActiveStep(step.id)}
            >
              <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow p-8 h-full border border-gray-100 flex flex-col items-center relative overflow-hidden group">
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 rounded-bl-full -z-10 transition-all duration-300 group-hover:bg-orange-100"></div>
                
                {/* Number badge */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">
                  {step.id}
                </div>
                
                {/* Icon */}
                <div className="mb-6 transform transition-transform duration-500 group-hover:scale-110">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center shadow-lg">
                    {step.icon}
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-center group-hover:text-orange-600 transition-colors duration-300">{step.title}</h3>
                <p className="text-gray-600 text-center leading-relaxed">{step.description}</p>
              </div>
              
              {/* Arrow */}
              {step.id < steps.length && (
                <div className="hidden md:flex absolute top-1/2 -right-6 transform -translate-y-1/2 text-orange-400 z-20">
                  <FaLongArrowAltRight size={24} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center relative z-10">
          <p className="text-xl font-semibold text-gray-800 mb-6">
            เริ่มต้นการเดินทางของคุณกับ 2CARRENT วันนี้
          </p>
          <a 
            href="/cars"
            className="inline-block bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white px-10 py-4 rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-1"
          >
            เลือกรถของคุณ
          </a>
          
          {/* Extra CTA text */}
          <p className="mt-4 text-gray-500 italic">ไม่มีค่าธรรมเนียมในการจอง และยกเลิกฟรี</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;