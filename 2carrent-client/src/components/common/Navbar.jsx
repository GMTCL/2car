import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes, FaUserCircle, FaCar, FaSignOutAlt, FaUser, FaBuilding, FaChevronDown, FaGlobe } from 'react-icons/fa';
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

  // Language options
  const languages = [
    { code: 'th', name: 'ไทย', flag: '🇹🇭' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'zh', name: '中文', flag: '🇨🇳' }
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

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/cars', label: t('nav.cars') },
    { to: '/corporate', label: t('nav.corporate') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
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
      ? 'bg-white/80 backdrop-blur-xl shadow-md py-2 border-b border-orange-100'
      : 'bg-gradient-to-r from-white/60 to-orange-50/60 backdrop-blur-xl py-3 border-b border-transparent'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <FaCar className={`text-2xl transition-transform duration-300 group-hover:scale-110 ${scrolled ? 'text-orange-600' : 'text-orange-500'}`} />
            <span className="text-2xl font-bold tracking-tight bg-gradient-to-r from-orange-500 to-orange-700 bg-clip-text text-transparent group-hover:from-orange-600 group-hover:to-orange-500 transition-all duration-300">
              2CARRENT
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-2 xl:space-x-4">
            {navLinksWithMyBookings.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-xl text-base font-medium transition-all duration-300 flex items-center gap-2 ${isActive(link.to)
                  ? 'text-orange-600 bg-orange-100 shadow-sm'
                  : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                {link.icon && <span className="mr-1 text-lg opacity-70">{link.icon}</span>}
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons and Language Switcher - Desktop */}
          <div className="hidden lg:flex items-center space-x-2 xl:space-x-4">
            {/* Language Switcher */}
            <div className="relative language-menu">
              <button
                onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
                className={`flex items-center px-3 py-2 rounded-xl font-medium transition-all duration-300 border border-transparent hover:border-orange-200 shadow-sm ${scrolled
                  ? 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                  : 'text-orange-600 hover:bg-orange-50'
                  }`}
              >
                <FaGlobe className="mr-2 text-lg" />
                <span className="mr-1">{getCurrentLanguageInfo().flag}</span>
                <span className="text-sm">{getCurrentLanguageInfo().name}</span>
                <FaChevronDown className={`ml-2 text-xs transition-transform duration-200 ${languageMenuOpen ? 'transform rotate-180' : ''}`} />
              </button>

              {languageMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white/95 rounded-2xl shadow-xl py-2 z-10 border border-orange-100 backdrop-blur-xl">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => handleLanguageChange(language.code)}
                      className={`w-full flex items-center px-4 py-3 text-left rounded-xl transition-colors duration-200 ${i18n.language === language.code
                          ? 'bg-orange-100 text-orange-600 font-semibold'
                          : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                        }`}
                    >
                      <span className="mr-3 text-lg">{language.flag}</span>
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
                  className={`flex items-center px-4 py-2 rounded-xl font-medium transition-all duration-300 border border-transparent hover:border-orange-200 shadow-sm ${scrolled
                    ? 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                    : 'text-orange-600 hover:bg-orange-50'
                    }`}
                >
                  <FaUserCircle className="mr-2 text-lg" />
                  <span className="max-w-[150px] truncate">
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
                  className="flex items-center px-4 py-2 rounded-xl font-medium border border-orange-500 text-orange-600 bg-white hover:bg-orange-50 transition-all duration-300 shadow-sm"
                >
                  <FaUserCircle className="mr-2" />
                  {t('nav.login')}
                </Link>
                <Link
                  to="/login"
                  state={{ activeTab: 'register' }}
                  className="px-5 py-2.5 rounded-xl font-medium text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  {t('nav.register')}
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-full transition-all duration-300 border border-orange-100 bg-white/80 shadow-sm ${scrolled
              ? 'text-orange-600 hover:bg-orange-100'
              : 'text-orange-600 hover:bg-orange-100'
              }`}
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 ease-in-out ${mobileMenuOpen
        ? 'max-h-[600px] opacity-100'
        : 'max-h-0 opacity-0 pointer-events-none'
        } overflow-hidden bg-white/95 shadow-xl border-b border-orange-100 backdrop-blur-xl`}>
        <div className="px-4 py-5 space-y-2">
          {navLinksWithMyBookings.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center px-4 py-3 rounded-xl text-gray-700 font-medium transition-all duration-300 ${isActive(link.to)
                ? 'bg-orange-100 text-orange-600 shadow-sm'
                : 'hover:bg-orange-50 hover:text-orange-600'
                }`}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}

          <div className="border-t border-orange-100 my-2"></div>

          {/* Language Switcher - Mobile */}
          <div className="px-4 py-2">
            <div className="text-sm font-medium text-gray-500 mb-2">{t('common.language')} / Language</div>
            <div className="flex space-x-2">
              {languages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleLanguageChange(language.code)}
                  className={`flex items-center px-3 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${i18n.language === language.code
                      ? 'bg-orange-100 text-orange-600 shadow-sm'
                      : 'bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                    }`}
                >
                  <span className="mr-2">{language.flag}</span>
                  <span>{language.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-orange-100 my-2"></div>

          {user ? (
            <>
              <Link
                to="/profile"
                className="flex items-center px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl font-medium transition-all duration-300"
              >
                <FaUser className="mr-3 text-gray-400" />
                {t('nav.profile')}
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-xl font-medium transition-all duration-300"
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
                className="flex items-center px-4 py-3 text-orange-600 border border-orange-500 bg-white hover:bg-orange-50 rounded-xl font-medium transition-all duration-300 shadow-sm"
              >
                <FaUserCircle className="mr-3 text-gray-400" />
                {t('nav.login')}
              </Link>
              <Link
                to="/login"
                state={{ activeTab: 'register' }}
                className="block px-4 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700 rounded-xl text-center font-medium transition-all duration-300 shadow-md mx-4 mt-2"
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