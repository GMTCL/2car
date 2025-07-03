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
import { useState, useEffect } from 'react';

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
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <motion.div
            className="bg-gradient-to-r from-orange-600 to-orange-700 rounded-3xl p-8 md:p-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0 md:mr-8">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">{t('footer.newsletter.title')}</h3>
                <p className="text-orange-100 text-lg">{t('footer.newsletter.description')}</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                <input
                  type="email"
                  placeholder={t('footer.newsletter.emailPlaceholder')}
                  className="bg-white px-6 py-3 rounded-2xl text-gray-900 border-0 focus:ring-2 focus:ring-white min-w-0 sm:min-w-64"
                />
                <button className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105">
                  {t('footer.newsletter.subscribe')}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Footer Content */}
      <motion.div
        className="relative max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Company Info */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-2 rounded-lg mr-3">
                <FaCar className="text-white text-xl" />
              </div>
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                2CARRENT
              </h2>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed text-lg">
              {t('footer.company.description')}
            </p>

            {/* Key Features */}
            <div className="mb-6">
              <div className="inline-flex items-center bg-gradient-to-r from-orange-600/10 to-orange-700/10 px-4 py-2.5 rounded-lg border border-orange-500/20 hover:border-orange-500/40 transition-all duration-300 group">
                <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-1.5 rounded-md mr-3 group-hover:scale-105 transition-transform duration-300">
                  <FaHeadset className="text-white text-base" />
                </div>
                <div className="flex flex-col">
                  <span className="text-base font-medium text-orange-400">{t('footer.company.service24h')}</span>
                  <span className="text-xs text-gray-400">{t('footer.company.service24hDesc')}</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="text-lg font-semibold mb-4">{t('footer.social.followUs')}</h4>
              <div className="flex space-x-3">
                {[{ icon: FaFacebookF, href: 'https://www.facebook.com/profile.php?id=100083026577304&mibextid=LQQJ4d&rdid=PICeurYZye8x9srQ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2FCLbhyFs7QC2aXkbw%2F%3Fmibextid%3DLQQJ4d#', label: 'Facebook' },

                { icon: FaInstagram, href: 'https://www.instagram.com/2carrent/', label: 'Instagram' },
                { icon: FaLine, href: 'https://page.line.me/217nnfht?oat_content=url&openQrModal=true', label: 'LINE' },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    className="bg-gradient-to-r from-orange-600 to-orange-700 p-3 rounded-full hover:from-orange-700 hover:to-orange-800 transition-all duration-300 group"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    <social.icon className="text-white group-hover:scale-110 transition-transform duration-200" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              {t('footer.quickLinks.title')}
            </h3>
            <ul className="space-y-3">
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
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Car Types */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              {t('footer.carTypes.title')}
            </h3>
            <ul className="space-y-3">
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
                    <div className="flex items-center">
                      <span className="w-2 h-2 bg-orange-500 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
                      <div>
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
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              {t('footer.contact.title')}
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start group">
                <div className="bg-orange-600 p-2 rounded-lg mr-4 group-hover:bg-orange-700 transition-colors duration-200">
                  <FaPhoneAlt className="text-white text-sm" />
                </div>
                <div>
                  <div className="font-medium">{t('footer.contact.phone')}</div>
                  <a
                    href="tel:099-185-2000"
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200 block"
                  >
                    099-185-2000
                  </a>
                  <a
                    href="tel:092-253-1507"
                    className="text-gray-300 hover:text-orange-400 transition-colors duration-200 block"
                  >
                    092-253-1507
                  </a>
                </div>
              </li>
              <li className="flex items-start group">
                <div className="bg-orange-600 p-2 rounded-lg mr-4
                  group-hover:bg-orange-700
                  transition-colors duration-200">
                  <FaEnvelope className="text-white text-sm" />
                </div>
                <div className="min-w-0">
                  <div className="font-medium">{t('footer.contact.email')}</div>
                  <a
                    href="mailto:twocarrentalthailand@gmail.com"
                    className="block w-full mt-1
                      text-gray-300 hover:text-orange-400
                      transition-colors duration-200
                      whitespace-normal break-all"
                    >
                    twocarrentalthailand@gmail.com
                  </a>
                </div>
              </li>

              <li className="flex items-start group">
                <div className="bg-orange-600 p-2 rounded-lg mr-4 group-hover:bg-orange-700 transition-colors duration-200">
                  <FaMapMarkerAlt className="text-white text-sm" />
                </div>
                <div>
                  <div className="font-medium">{t('footer.contact.headOffice')}</div>
                  <div className="text-gray-300 text-sm leading-relaxed">
                    {t('footer.contact.address')}
                  </div>
                </div>
              </li>

            </ul>

            {/* Payment Methods */}

          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Section */}
      <div className="relative border-t border-gray-700 bg-gradient-to-r from-gray-900 to-black">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div
              className="text-center md:text-left mb-4 md:mb-0"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-gray-400 text-sm">
                &copy; {new Date().getFullYear()} 2CARRENT. {t('footer.bottom.copyright')}
              </p>
              <p className="text-gray-500 text-xs mt-1">
                {t('footer.bottom.developedWith')} ❤️ {t('footer.bottom.forBestExperience')}
              </p>
            </motion.div>

            <motion.div
              className="flex items-center space-x-6 text-sm"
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