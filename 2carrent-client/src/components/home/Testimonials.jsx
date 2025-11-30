import { useState, useEffect } from 'react';
import { FaStar } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const Testimonials = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fallback testimonials
  const testimonials = [
    {
      id: 1,
      name: "Siriporn Tanaka",
      rating: 5,
      review: "บริการดีมาก รถสะอาด พนักงานให้บริการดีเยี่ยม จะกลับมาใช้บริการอีกแน่นอน ราคาถูกกว่าที่อื่นด้วย รถทุกคันสภาพดี ไม่เคยผิดหวัง",
      date: "2 สัปดาห์ที่แล้ว"
    },
    {
      id: 2,
      name: "Somchai Jaidee",
      rating: 5,
      review: "เช่ารถไปเที่ยวภูเก็ต รถสภาพดีมาก ขับสบาย ส่งรถตรงเวลา แนะนำเลยครับ คุ้มค่ามาก พนักงานให้คำแนะนำดี",
      date: "1 เดือนที่แล้ว"
    },
    {
      id: 3,
      name: "Wilaiwan Srisuk",
      rating: 5,
      review: "ประทับใจมากค่ะ เอกสารไม่ยุ่งยาก ได้รถเร็ว พนักงานอธิบายละเอียด มืออาชีพมาก บริการหลังการขายดีด้วย",
      date: "3 สัปดาห์ที่แล้ว"
    },
    {
      id: 4,
      name: "Prayuth Wongsiri",
      rating: 4,
      review: "รถสะอาดดี ราคาเหมาะสม บริการโอเค มีให้เลือกหลายรุ่น จะแนะนำเพื่อนมาใช้บริการ ทีมงานใจดี",
      date: "1 สัปดาห์ที่แล้ว"
    },
    {
      id: 5,
      name: "Nipa Rattana",
      rating: 5,
      review: "เช่ารถมาหลายครั้งแล้ว ประทับใจทุกครั้ง รถทุกคันสภาพดี ไม่เคยผิดหวัง ขอบคุณค่ะ บริการรวดเร็ว",
      date: "2 เดือนที่แล้ว"
    },
    {
      id: 6,
      name: "Anucha Khamkong",
      rating: 5,
      review: "บริการรวดเร็ว ทีมงานใจดี รถสะอาดมาก ราคาย่อมเยา คุ้มค่าที่สุดครับ แนะนำเลย พนักงานมืออาชีพ",
      date: "3 สัปดาห์ที่แล้ว"
    }
  ];

  // Function to mask name
  const maskName = (name) => {
    if (name.length <= 4) return name;
    return name.substring(0, 4) + "****";
  };

  const itemsPerPage = 3;
  const maxIndex = Math.max(0, Math.ceil(testimonials.length / itemsPerPage) - 1);

  // Auto slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 4000); // เปลี่ยนทุก 4 วินาที

    return () => clearInterval(interval);
  }, [maxIndex]);

  const visibleTestimonials = testimonials.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage
  );

  return (
    <section className="py-20 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-100 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-50 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            {t('home.sections.testimonials.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('home.sections.testimonials.subtitle')}
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                {/* Rating Stars */}
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, index) => (
                    <FaStar
                      key={index}
                      className={`${
                        index < testimonial.rating
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      } text-lg`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-700 mb-4 line-clamp-4">
                  "{testimonial.review}"
                </p>

                {/* Author Info */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <p className="font-semibold text-gray-900">
                      {maskName(testimonial.name)}
                    </p>
                    <p className="text-sm text-gray-500">{testimonial.date}</p>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          {testimonials.length > itemsPerPage && (
            <div className="flex justify-center mt-8 space-x-2">
              {Array.from({ length: maxIndex + 1 }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-orange-500 scale-125'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
