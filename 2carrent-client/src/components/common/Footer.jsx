import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  FaFacebookF,
  FaInstagram,
  FaLine,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCar,
  FaShieldAlt,
  FaHeadset,
  FaArrowUp,
  FaTwitter,
  FaYoutube,
  FaClock,
  FaCreditCard,
  FaTrophy
} from 'react-icons/fa';

const Footer = () => {
  const { t } = useTranslation();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-orange-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-300 rounded-full filter blur-3xl"></div>
      </div>

      {/* Newsletter Section */}
      <div className="relative border-b border-gray-700">
        <div className="max-w-7xl mx-auto py-8 sm:py-12 px-2 sm:px-6 lg:px-8">
          <motion.div
            className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-3xl p-4 sm:p-8 md:p-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-0">
              <div className="mb-4 md:mb-0 md:mr-8 text-center md:text-left">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">{t('footer.newsletter.title')}</h3>
                <p className="text-orange-100 text-base sm:text-lg">{t('footer.newsletter.description')}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                <input
                  type="email"
                  placeholder={t('footer.newsletter.emailPlaceholder')}
                  className="bg-white px-4 sm:px-6 py-2 sm:py-3 rounded-2xl text-gray-900 border-0 focus:ring-2 focus:ring-white min-w-0 sm:min-w-64 text-sm sm:text-base"
                />
                <button className="bg-white text-orange-600 hover:bg-gray-100 px-6 sm:px-8 py-2 sm:py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 text-sm sm:text-base">
                  {t('footer.newsletter.subscribe')}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <motion.div
        className="relative max-w-7xl mx-auto py-10 sm:py-16 px-2 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-12">
          {/* Company Info */}
          <motion.div variants={itemVariants} className="lg:col-span-2 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start mb-4 sm:mb-6">
              <div className="bg-white rounded-xl p-2 shadow-lg">
                <img src="/logo.png" alt="2 Car Rent" className="h-20 sm:h-24 md:h-28 w-auto" />
              </div>
            </div>
            <p className="text-gray-300 mb-4 sm:mb-6 leading-relaxed text-base sm:text-lg">
              {t('footer.company.description')}
            </p>

            {/* Key Features */}
            <div className="mb-4 sm:mb-6 flex justify-center lg:justify-start">
              <div className="inline-flex items-center bg-gradient-to-r from-orange-600/10 to-orange-700/10 px-3 sm:px-4 py-2 rounded-lg border border-orange-500/20 hover:border-orange-500/40 transition-all duration-300 group">
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-1 rounded-md mr-2 sm:mr-3 group-hover:scale-105 transition-transform duration-300">
                  <FaHeadset className="text-white text-base" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-sm sm:text-base font-medium text-orange-400">{t('footer.company.service24h')}</span>
                  <span className="text-xs text-gray-400">{t('footer.company.service24hDesc')}</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-2 sm:mb-4">{t('footer.social.followUs')}</h4>
              <div className="flex justify-center lg:justify-start space-x-2 sm:space-x-3">
                {[{ icon: FaFacebookF, href: 'https://www.facebook.com/profile.php?id=100083026577304&mibextid=LQQJ4d&rdid=PICeurYZye8x9srQ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2FCLbhyFs7QC2aXkbw%2F%3Fmibextid%3DLQQJ4d#', label: 'Facebook' },
                { icon: FaInstagram, href: 'https://www.instagram.com/2carrent/', label: 'Instagram' },
                { icon: FaLine, href: 'https://page.line.me/217nnfht?oat_content=url&openQrModal=true', label: 'LINE' },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    className="bg-gradient-to-r from-orange-600 to-orange-700 p-2 sm:p-3 rounded-full hover:from-orange-700 hover:to-orange-800 transition-all duration-300 group"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <social.icon className="text-white group-hover:scale-110 transition-transform duration-200 text-base sm:text-lg" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              {t('footer.quickLinks.title')}
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { label: t('footer.quickLinks.home'), href: '/' },
                { label: t('footer.quickLinks.allCars'), href: '/cars' },
                { label: t('footer.quickLinks.promotions'), href: '/promotions' },
                { label: t('footer.quickLinks.about'), href: '/about' },
                { label: t('footer.quickLinks.contact'), href: '/contact' },
                { label: t('footer.quickLinks.terms'), href: '/terms' },
                { label: t('footer.quickLinks.privacy'), href: '/privacy' }
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200 flex items-center group justify-center sm:justify-start"
                  >
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 sm:mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Car Types */}
          <motion.div variants={itemVariants} className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              {t('footer.carTypes.title')}
            </h3>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { label: 'Cap', href: '/cars?type=cap', desc: t('footer.carTypes.cap') },
                { label: 'Minivan', href: '/cars?type=minivan', desc: t('footer.carTypes.minivan') },
                { label: '7 Seat', href: '/cars?type=7seat', desc: t('footer.carTypes.sevenSeat') },
                { label: 'Van', href: '/cars?type=van', desc: t('footer.carTypes.van') },
                { label: 'Hatchback', href: '/cars?type=hatchback', desc: t('footer.carTypes.hatchback') },
                { label: 'SUV', href: '/cars?type=suv', desc: t('footer.carTypes.suv') },
                { label: 'Sedan', href: '/cars?type=sedan', desc: t('footer.carTypes.sedan') }
              ].map((type, index) => (
                <li key={index}>
                  <Link
                    to={type.href}
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200 block group"
                  >
                    <div className="flex items-center justify-center sm:justify-start">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 sm:mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                      <div className="text-left">
                        <div className="font-medium">{type.label}</div>
                        <div className="text-xs text-gray-500">{type.desc}</div>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="text-center sm:text-left">
            <h3 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              {t('footer.contact.title')}
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start justify-center sm:justify-start group">
                <div className="bg-orange-600 p-2 rounded-lg mr-3 sm:mr-4 group-hover:bg-orange-700 transition-colors duration-200">
                  <FaPhoneAlt className="text-white text-xs sm:text-sm" />
                </div>
                <div className="text-left">
                  <div className="font-medium">{t('footer.contact.phone')}</div>
                  <a
                    href="tel:081-901-2222"
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200 block text-sm"
                  >
                    081-901-2222
                  </a>
                  <a
                    href="tel:092-253-1507"
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200 block text-sm"
                  >
                    092-253-1507
                  </a>
                </div>
              </li>
              <li className="flex items-start justify-center sm:justify-start group">
                <div className="bg-orange-600 p-2 rounded-lg mr-3 sm:mr-4 group-hover:bg-orange-700 transition-colors duration-200">
                  <FaEnvelope className="text-white text-xs sm:text-sm" />
                </div>
                <div className="text-left">
                  <div className="font-medium">{t('footer.contact.email')}</div>
                  <a
                    href="mailto:Sales@twocarplc.com"
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200 block text-sm"
                  >
                    Sales@twocarplc.com
                  </a>
                </div>
              </li>
              <li className="flex items-start justify-center sm:justify-start group">
                <div className="bg-orange-600 p-2 rounded-lg mr-3 sm:mr-4 group-hover:bg-orange-700 transition-colors duration-200">
                  <FaMapMarkerAlt className="text-white text-xs sm:text-sm" />
                </div>
                <div className="text-left">
                  <div className="font-medium">สำนักงานใหญ่</div>
                  <a
                    href="https://maps.app.goo.gl/your-google-maps-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200 block text-xs sm:text-sm leading-relaxed"
                  >
                    ถ.เฉลิมพระเกียรติ ร.9 แขวงหนองบอน<br />
                    เขตประเวศ กรุงเทพมหานคร 10250<br />
                    (Big C สวนหลวง ร9)
                  </a>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Section */}
      <div className="relative border-t border-gray-700 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-7xl mx-auto py-6 sm:py-8 px-2 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
            <motion.div
              className="text-center md:text-left mb-2 md:mb-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-400 text-xs sm:text-sm">
                &copy; {new Date().getFullYear()} 2CARRENT. {t('footer.bottom.copyright')}
              </p>
            </motion.div>

            <motion.div
              className="flex items-center space-x-4 sm:space-x-6 text-xs sm:text-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Link to="/terms" className="text-gray-400 hover:text-orange-400 transition-colors duration-200">
                {t('footer.bottom.terms')}
              </Link>
              <Link to="/privacy" className="text-gray-400 hover:text-orange-400 transition-colors duration-200">
                {t('footer.bottom.privacy')}
              </Link>
              <Link to="/sitemap" className="text-gray-400 hover:text-orange-400 transition-colors duration-200">
                {t('footer.bottom.sitemap')}
              </Link>
            </motion.div>
          </div>
        </div>
      </div>


    </footer>
  );
};

export default Footer;