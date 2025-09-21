import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const branchLocations = [
  {
    id: 1,
    nameKey: "branches.bangkokDonMueang",
    address: "ถ.วิภาวดีรังสิต แขวงสนามบิน เขตดอนเมือง กรุงเทพมหานคร 10210",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.1234567890123!2d100.5756711!3d13.9288935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2831893b69ff3%3A0x876a39bfb41f700c!2zMiBDYXIgUmVudCBEb25tdWVhbmcg4LiX4Li54LiE4Liy4Lij4LmM4LmA4Lij4LmJ4LiZIOC4lOC4reC4meC5gOC4oeC4t-C4reC4hyDmm7zosLfnp5_ovaY!5e0!3m2!1sth!2sth!4v1748680229878!5m2!1sth!2sth",
    link: "https://maps.app.goo.gl/q9BAYby5JX1e5DiY7"
  },
  {
    id: 2,
    nameKey: "branches.bangkokSuvarnabhumi",
    address: "ถ.บางนา-ตราด แขวงบางนา เขตบางนา กรุงเทพมหานคร 10260",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3876.52531014326!2d100.66350683569911!3d13.686603593515997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d5f09b4f91763%3A0x87a3b1294c61317c!2zMiBDYXIgUmVudGFsIEJhbmdrb2sg4LiX4Li54LiE4Liy4Lij4LmM4Lij4LiW4LmA4LiK4LmI4Liy4LiB4Lij4Li44LiH4LmA4LiX4LieIOabvOiwt-enn-i7ig!5e0!3m2!1sth!2sth!4v1747644766811!5m2!1sth!2sth",
    link: "https://maps.app.goo.gl/rMNwvdyGpYX3VB33A"
  },
  {
    id: 3,
    nameKey: "branches.hatYai",
    address: "46/1 หมู่บ้าน หาดใหญ่ ตำบลควนลัง อำเภอ หาดใหญ่ จังหวัดสงขลา 90110",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d247.5096381469142!2d100.42033351820135!3d6.991110700229886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x304d28f194c8a9b5%3A0x48c795c9077f9af1!2z4Lij4LiW4LmA4LiK4LmI4Liy4Lir4Liy4LiU4LmD4Lir4LiN4LmIIDIgQ2FyIFJlbnRhbA!5e0!3m2!1sth!2sth!4v1747726032358!5m2!1sth!2sth",
    link: "https://maps.app.goo.gl/m1WXajZERAdgtULo7"
  },
  {
    id: 4,
    nameKey: "branches.pattaya",
    address: "123 ถนนพัทยาเหนือ ตำบลนาเกลือ อำเภอบางละมุง จังหวัดชลบุรี 20150",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.1234567890123!2d100.88350683569911!3d12.923603593515997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3102b3b3b3b3b3b3%3A0x87a3b1294c61317c!2zMiBDYXIgUmVudGFsIFBhdHRheWE!5e0!3m2!1sth!2sth!4v1747644766811!5m2!1sth!2sth",
    link: "https://maps.app.goo.gl/pattaya2carrent"
  }
];

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement form submission logic
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
    alert(t('contact.successMessage'));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-8 sm:py-12 pt-16 sm:pt-24 min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 mt-16 sm:mt-20"
    >
      <motion.div
        className="max-w-7xl mx-auto"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <motion.div
          variants={fadeInUp}
          className="text-center mb-8 sm:mb-16"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 text-gray-900 tracking-tight">
            {t('contact.title')}
          </h1>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-16">
          {/* Contact Information */}
          <motion.div
            variants={fadeInUp}
            className="bg-white p-4 sm:p-6 md:p-8 lg:p-10 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-6 sm:mb-8 md:mb-12 text-gray-900 tracking-tight">{t('contact.contactInfo')}</h2>
            <div className="space-y-6 sm:space-y-8 md:space-y-10">
              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-start space-x-4 sm:space-x-6 p-4 sm:p-6 rounded-lg sm:rounded-xl hover:bg-gradient-to-r hover:from-orange-50 hover:to-amber-50 transition-all duration-300"
              >
                <div className="p-2 sm:p-3 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg shadow-lg flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">{t('contact.address')}</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed break-words">{t('contact.addressValue')}</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-start space-x-4 sm:space-x-6 p-4 sm:p-6 rounded-lg sm:rounded-xl hover:bg-gradient-to-r hover:from-orange-50 hover:to-amber-50 transition-all duration-300"
              >
                <div className="p-2 sm:p-3 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg shadow-lg flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">{t('contact.phone')}</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{t('contact.phone1')}</p>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{t('contact.phone2')}</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-start space-x-4 sm:space-x-6 p-4 sm:p-6 rounded-lg sm:rounded-xl hover:bg-gradient-to-r hover:from-orange-50 hover:to-amber-50 transition-all duration-300"
              >
                <div className="p-2 sm:p-3 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg shadow-lg flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">{t('contact.email')}</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{t('contact.emailValue')}</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-start space-x-4 sm:space-x-6 p-4 sm:p-6 rounded-lg sm:rounded-xl hover:bg-gradient-to-r hover:from-orange-50 hover:to-amber-50 transition-all duration-300"
              >
                <div className="p-2 sm:p-3 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg shadow-lg flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">{t('contact.businessHours')}</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{t('contact.weekdays')}</p>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{t('contact.weekends')}</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={fadeInUp}
            className="bg-white p-4 sm:p-6 md:p-8 lg:p-10 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-6 sm:mb-8 md:mb-12 text-gray-900 tracking-tight">{t('contact.sendMessage')}</h2>
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 md:space-y-8">
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="space-y-1 sm:space-y-2"
              >
                <label htmlFor="name" className="block text-base sm:text-lg font-medium text-gray-900">{t('contact.form.fullName')}</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-lg sm:rounded-xl border-gray-200 shadow-sm focus:border-orange-500 focus:ring-orange-500 transition-all duration-300 text-sm sm:text-base md:text-lg py-2 sm:py-3 px-3 sm:px-4"
                  placeholder={t('contact.form.fullNamePlaceholder')}
                />
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="space-y-1 sm:space-y-2"
              >
                <label htmlFor="email" className="block text-base sm:text-lg font-medium text-gray-900">{t('contact.form.email')}</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-lg sm:rounded-xl border-gray-200 shadow-sm focus:border-orange-500 focus:ring-orange-500 transition-all duration-300 text-sm sm:text-base md:text-lg py-2 sm:py-3 px-3 sm:px-4"
                  placeholder={t('contact.form.emailPlaceholder')}
                />
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="space-y-1 sm:space-y-2"
              >
                <label htmlFor="subject" className="block text-base sm:text-lg font-medium text-gray-900">{t('contact.form.subject')}</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="mt-1 block w-full rounded-lg sm:rounded-xl border-gray-200 shadow-sm focus:border-orange-500 focus:ring-orange-500 transition-all duration-300 text-sm sm:text-base md:text-lg py-2 sm:py-3 px-3 sm:px-4"
                  placeholder={t('contact.form.subjectPlaceholder')}
                />
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="space-y-1 sm:space-y-2"
              >
                <label htmlFor="message" className="block text-base sm:text-lg font-medium text-gray-900">{t('contact.form.message')}</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="mt-1 block w-full rounded-lg sm:rounded-xl border-gray-200 shadow-sm focus:border-orange-500 focus:ring-orange-500 transition-all duration-300 text-sm sm:text-base md:text-lg py-2 sm:py-3 px-3 sm:px-4"
                  placeholder={t('contact.form.messagePlaceholder')}
                ></textarea>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white py-3 sm:py-4 px-6 sm:px-8 rounded-lg sm:rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all duration-300 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl"
              >
                {t('contact.form.submit')}
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          variants={fadeInUp}
          className="mt-12 sm:mt-16 md:mt-20 lg:mt-24 space-y-8 sm:space-y-12"
        >
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 tracking-tight mb-3 sm:mb-4">{t('contact.branches.title')}</h2>
            <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
            {branchLocations.map((branch) => (
              <motion.div
                key={branch.id}
                variants={fadeInUp}
                className="bg-white p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100 flex flex-col"
              >
                <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-gray-900">{t(`contact.${branch.nameKey}`)}</h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">{branch.address}</p>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="aspect-w-16 aspect-h-9 w-full overflow-hidden rounded-lg sm:rounded-xl mb-6 sm:mb-8 flex-grow shadow-lg"
                >
                  <iframe
                    src={branch.mapUrl}
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-lg sm:rounded-xl"
                  ></iframe>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="text-center mt-auto"
                >
                  <a
                    href={branch.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block w-full px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg sm:rounded-xl hover:from-orange-600 hover:to-amber-600 transition-all duration-300 shadow-lg hover:shadow-xl text-sm sm:text-base md:text-lg font-semibold"
                  >
                    {t('contact.branches.openInMaps')}
                  </a>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Contact; 