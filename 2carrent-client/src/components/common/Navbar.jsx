import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaUserCircle, FaCar, FaSignOutAlt, FaUser, FaBuilding, FaChevronDown, FaGlobe, FaTools } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { t, i18n } = useTranslation();

  // Language options with flag images
  const languages = [
    { code: 'th', name: 'ไทย', flag: 'https://flagcdn.com/w40/th.png', flagAlt: 'Thailand' },
    { code: 'en', name: 'English', flag: 'https://flagcdn.com/w40/us.png', flagAlt: 'United States' },
    { code: 'zh', name: '中文', flag: 'https://flagcdn.com/w40/cn.png', flagAlt: 'China' },
    { code: 'ru', name: 'Русский', flag: 'https://flagcdn.com/w40/ru.png', flagAlt: 'Russia' },
    { code: 'ar', name: 'العربية', flag: 'https://flagcdn.com/w40/sa.png', flagAlt: 'Saudi Arabia' }
  ];

  // Add scroll event listener to change navbar style on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) { // ลดระยะการ scroll ลงเพื่อให้ navbar เปลี่ยนเร็วขึ้น
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuOpen && !e.target.closest('.user-menu')) {
        setUserMenuOpen(false);
      }
      if (languageMenuOpen && !e.target.closest('.language-menu')) {
        setLanguageMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [userMenuOpen, languageMenuOpen]);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
    setUserMenuOpen(false);
  };

  const handleLanguageChange = (languageCode) => {
    i18n.changeLanguage(languageCode);
    setLanguageMenuOpen(false);
  };

  const handleCarsClick = (e) => {
    e.preventDefault();
    const message = i18n.language === 'th' 
      ? '🚧 ระบบรถเช่าอยู่ในช่วงพัฒนา กรุณารอสักครู่ 🚧'
      : i18n.language === 'zh'
      ? '🚧 租车系统正在开发中，请稍候 🚧'
      : '🚧 Car rental system is under development. Please wait. 🚧';
    alert(message);
  };

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/cars', label: t('nav.cars'), disabled: true, icon: <FaTools className="mr-1 text-sm" /> },
    { to: '/corporate', label: t('nav.corporate') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
    { to: '/articles', label: t('nav.articles') },
  ];

  // เพิ่มเมนู MyBookings เฉพาะเมื่อ login
  const navLinksWithMyBookings = user
    ? [
        ...navLinks.slice(0, 2),
        { to: '/my-bookings', label: 'การจองของฉัน' },
        ...navLinks.slice(2)
      ]
    : navLinks;

  const getCurrentLanguageInfo = () => {
    return languages.find(lang => lang.code === i18n.language) || languages[0];
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
      ? 'bg-white/80 backdrop-blur-xl shadow-md py-1 border-b border-orange-100'
      : 'bg-gradient-to-r from-white/60 to-orange-50/60 backdrop-blur-xl py-2 border-b border-transparent'
      }`}>
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 xl:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-1 sm:space-x-2 group">
            <img src="/logo.png" alt="2 Car Rent" className="h-14 sm:h-16 md:h-20 w-auto transition-transform duration-300 group-hover:scale-105" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2 xl:space-x-3">
            {navLinksWithMyBookings.map((link) => (
              link.disabled ? (
                <button
                  key={link.to}
                  onClick={handleCarsClick}
                  className="px-4 py-2 rounded-xl text-base font-medium transition-all duration-300 flex items-center gap-2 text-gray-400 bg-gray-100 cursor-not-allowed opacity-60"
                  title={t('nav.underDevelopment')}
                >
                  {link.icon}
                  <span className="whitespace-nowrap">{link.label}</span>
                </button>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 rounded-xl text-base font-medium transition-all duration-300 flex items-center gap-2 ${isActive(link.to)
                    ? 'text-orange-600 bg-orange-100 shadow-sm'
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                  }`}
                >
                  {link.icon && <span className="text-base opacity-70">{link.icon}</span>}
                  <span className="whitespace-nowrap">{link.label}</span>
                </Link>
              )
            ))}
          </div>

          {/* Auth Buttons and Language Switcher - Desktop */}
          <div className="hidden md:flex items-center space-x-2 xl:space-x-3">
            {/* Language Switcher */}
            <div className="relative language-menu">
              <button
                onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
                className={`flex items-center px-3 py-2 rounded-xl font-medium transition-all duration-300 border border-transparent hover:border-orange-200 shadow-sm ${scrolled
                  ? 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                  : 'text-orange-600 hover:bg-orange-50'
                  }`}
              >
                <FaGlobe className="mr-2 text-base" />
                <img src={getCurrentLanguageInfo().flag} alt={getCurrentLanguageInfo().flagAlt} className="w-5 h-4 mr-2 object-cover rounded" />
                <span className="text-sm whitespace-nowrap">{getCurrentLanguageInfo().name}</span>
                <FaChevronDown className={`ml-2 text-sm transition-transform duration-200 ${languageMenuOpen ? 'transform rotate-180' : ''}`} />
              </button>

              {languageMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white/95 rounded-2xl shadow-xl py-2 z-10 border border-orange-100 backdrop-blur-xl">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => handleLanguageChange(language.code)}
                      className={`w-full flex items-center px-4 py-3 text-left rounded-xl transition-colors duration-200 ${i18n.language === language.code
                          ? 'bg-orange-100 text-orange-600 font-semibold'
                          : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                        }`}
                    >
                      <img src={language.flag} alt={language.flagAlt} className="w-6 h-4 mr-3 object-cover rounded shadow-sm" />
                      <span className="text-sm">{language.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {user ? (
              <div className="relative user-menu">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className={`flex items-center px-3 py-2 rounded-xl font-medium transition-all duration-300 border border-transparent hover:border-orange-200 shadow-sm ${scrolled
                    ? 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                    : 'text-orange-600 hover:bg-orange-50'
                    }`}
                >
                  <FaUserCircle className="mr-2 text-base" />
                  <span className="max-w-[150px] truncate text-sm">
                    {user.email}
                  </span>
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white/95 rounded-2xl shadow-xl py-2 z-10 border border-orange-100 backdrop-blur-xl">
                    <Link
                      to="/profile"
                      className="flex items-center px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors duration-200"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <FaUser className="mr-3 text-gray-400" />
                      {t('nav.profile')}
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors duration-200"
                    >
                      <FaSignOutAlt className="mr-3 text-gray-400" />
                      {t('nav.logout')}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  state={{ activeTab: 'login' }}
                  className="flex items-center px-4 py-2 rounded-xl font-medium border border-orange-500 text-orange-600 bg-white hover:bg-orange-50 transition-all duration-300 shadow-sm text-sm"
                >
                  <FaUserCircle className="mr-2 text-base" />
                  <span className="whitespace-nowrap">{t('nav.login')}</span>
                </Link>
                <Link
                  to="/login"
                  state={{ activeTab: 'register' }}
                  className="px-4 py-2 rounded-xl font-medium text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-md hover:shadow-lg transition-all duration-300 text-sm whitespace-nowrap"
                >
                  {t('nav.register')}
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-1.5 sm:p-2 rounded-full transition-all duration-300 border border-orange-100 bg-white/80 shadow-sm ${scrolled
              ? 'text-orange-600 hover:bg-orange-100'
              : 'text-orange-600 hover:bg-orange-100'
              }`}
          >
            {mobileMenuOpen ? <FaTimes size={20} className="sm:w-6 sm:h-6" /> : <FaBars size={20} className="sm:w-6 sm:h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${mobileMenuOpen
        ? 'max-h-[700px] opacity-100'
        : 'max-h-0 opacity-0 pointer-events-none'
        } overflow-hidden bg-white/95 shadow-xl border-b border-orange-100 backdrop-blur-xl`}>
        <div className="px-4 py-4 space-y-2">
          {navLinksWithMyBookings.map((link) => (
            link.disabled ? (
              <button
                key={link.to}
                onClick={handleCarsClick}
                className="w-full flex items-center px-4 py-3 rounded-xl text-gray-400 text-base font-medium transition-all duration-300 bg-gray-100 cursor-not-allowed opacity-60"
                title={t('nav.underDevelopment')}
              >
                {link.icon}
                <span className="ml-3">{link.label}</span>
              </button>
            ) : (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center px-4 py-3 rounded-xl text-gray-700 text-base font-medium transition-all duration-300 ${isActive(link.to)
                  ? 'bg-orange-100 text-orange-600 shadow-sm'
                  : 'hover:bg-orange-50 hover:text-orange-600'
                  }`}
              >
                {link.icon}
                <span className="ml-3">{link.label}</span>
              </Link>
            )
          ))}

          <div className="border-t border-orange-100 my-2"></div>

          {/* Language Switcher - Mobile */}
          <div className="px-4 py-3">
            <div className="text-sm font-medium text-gray-500 mb-3">{t('common.language')} / Language</div>
            <div className="grid grid-cols-3 gap-2">
              {languages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleLanguageChange(language.code)}
                  className={`flex flex-col items-center justify-center px-2 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${i18n.language === language.code
                      ? 'bg-orange-100 text-orange-600 shadow-sm ring-2 ring-orange-400'
                      : 'bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                    }`}
                >
                  <img src={language.flag} alt={language.flagAlt} className="w-12 h-8 mb-2 object-cover rounded shadow-md" />
                  <span className="text-xs">{language.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-orange-100 my-2"></div>

          {user ? (
            <>
              <Link
                to="/profile"
                className="flex items-center px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl text-base font-medium transition-all duration-300"
              >
                <FaUser className="mr-3 text-gray-400" />
                {t('nav.profile')}
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl text-base font-medium transition-all duration-300"
              >
                <FaSignOutAlt className="mr-3 text-gray-400" />
                {t('nav.logout')}
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                state={{ activeTab: 'login' }}
                className="flex items-center px-4 py-3 text-orange-600 border border-orange-500 bg-white hover:bg-orange-50 rounded-xl text-base font-medium transition-all duration-300 shadow-sm mx-4"
              >
                <FaUserCircle className="mr-3 text-gray-400" />
                {t('nav.login')}
              </Link>
              <Link
                to="/login"
                state={{ activeTab: 'register' }}
                className="block px-4 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 rounded-xl text-center text-base font-medium transition-all duration-300 shadow-md mx-4 mt-2"
              >
                {t('nav.register')}
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;