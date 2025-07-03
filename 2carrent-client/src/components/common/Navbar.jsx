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
  const { currentUser, logout,user } = useAuth();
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
    { to: '/contact', label: t('nav.contact') }
  ];

  const getCurrentLanguageInfo = () => {
    return languages.find(lang => lang.code === i18n.language) || languages[0];
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
      ? 'bg-white/95 backdrop-blur-md shadow-lg py-2'
      : 'bg-gradient-to-r from-black/90 to-black/80 backdrop-blur-sm py-3'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <FaCar className={`text-2xl transition-transform duration-300 group-hover:scale-110 ${scrolled ? 'text-orange-600' : 'text-orange-500'
              }`} />
            <span className={`text-2xl font-bold tracking-tight ${scrolled ? 'text-orange-600' : 'text-white'
              }`}>
              2CARRENT
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center ${isActive(link.to)
                  ? scrolled
                    ? 'text-orange-600 bg-orange-50'
                    : 'text-orange-400 bg-white/10'
                  : scrolled
                    ? 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                    : 'text-white/90 hover:text-orange-400 hover:bg-white/10'
                  }`}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons and Language Switcher - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="relative language-menu">
              <button
                onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
                className={`flex items-center px-3 py-2 rounded-lg font-medium transition-all duration-200 ${scrolled
                  ? 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                  : 'text-white hover:bg-white/10'
                  }`}
              >
                <FaGlobe className="mr-2 text-lg" />
                <span className="mr-1">{getCurrentLanguageInfo().flag}</span>
                <span className="text-sm">{getCurrentLanguageInfo().name}</span>
                <FaChevronDown className={`ml-2 text-xs transition-transform duration-200 ${languageMenuOpen ? 'transform rotate-180' : ''
                  }`} />
              </button>

              {languageMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-xl shadow-lg py-2 z-10 border border-gray-100">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => handleLanguageChange(language.code)}
                      className={`w-full flex items-center px-4 py-3 text-left transition-colors duration-200 ${i18n.language === language.code
                          ? 'bg-orange-50 text-orange-600'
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
 {/* <div>{user}</div> */}
 {/* sdffffffffffffffffffffffffff */}
            {user ? (
              // <div>{user.email}</div>
              <div className="relative user-menu">
{/* <div>{user.email}</div> */}
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all duration-200 ${scrolled
                    ? 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                    : 'text-white hover:bg-white/10'
                    }`}
                >
                  <FaUserCircle className="mr-2 text-lg" />
                  <span className="max-w-[150px] truncate">
                  {user.email}
                    {/* {currentUser.name || `${currentUser.first_name} ${currentUser.last_name}`} */}
                  </span>
                  {/* <FaChevronDown className={`ml-2 text-xs transition-transform duration-200 ${userMenuOpen ? 'transform rotate-180' : ''
                    }`} /> */}
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg py-2 z-10 border border-gray-100">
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
                  className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all duration-200 ${scrolled
                    ? 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                    : 'text-white hover:bg-white/10'
                    }`}
                >
                  <FaUserCircle className="mr-2" />
                  {t('nav.login')}
                </Link>
                <Link
                  to="/login"
                  state={{ activeTab: 'register' }}
                  className={`px-5 py-2.5 rounded-lg font-medium text-white transition-all duration-200 ${scrolled
                    ? 'bg-orange-600 hover:bg-orange-700 shadow-md hover:shadow-lg'
                    : 'bg-orange-500 hover:bg-orange-600'
                    }`}
                >
                  {t('nav.register')}
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors duration-200 ${scrolled
              ? 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
              : 'text-white hover:bg-white/10'
              }`}
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 ease-in-out ${mobileMenuOpen
        ? 'max-h-[500px] opacity-100'
        : 'max-h-0 opacity-0 pointer-events-none'
        } overflow-hidden bg-white shadow-lg`}>
        <div className="px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center px-4 py-3 rounded-lg text-gray-700 transition-colors duration-200 ${isActive(link.to)
                ? 'bg-orange-50 text-orange-600 font-medium'
                : 'hover:bg-orange-50 hover:text-orange-600'
                }`}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}

          <div className="border-t border-gray-100 my-2"></div>

          {/* Language Switcher - Mobile */}
          <div className="px-4 py-2">
            <div className="text-sm font-medium text-gray-500 mb-2">{t('common.language')} / Language</div>
            <div className="flex space-x-2">
              {languages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => handleLanguageChange(language.code)}
                  className={`flex items-center px-3 py-2 rounded-lg text-sm transition-colors duration-200 ${i18n.language === language.code
                      ? 'bg-orange-100 text-orange-600'
                      : 'bg-gray-100 text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                    }`}
                >
                  <span className="mr-2">{language.flag}</span>
                  <span>{language.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-100 my-2"></div>

          {currentUser ? (
            <>
              <Link
                to="/profile"
                className="flex items-center px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors duration-200"
              >
                <FaUser className="mr-3 text-gray-400" />
                {t('nav.profile')}
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors duration-200"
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
                className="flex items-center px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 rounded-lg transition-colors duration-200"
              >
                <FaUserCircle className="mr-3 text-gray-400" />
                {t('nav.login')}
              </Link>
              <Link
                to="/login"
                state={{ activeTab: 'register' }}
                className="block px-4 py-3 bg-orange-600 text-white hover:bg-orange-700 rounded-lg text-center font-medium transition-colors duration-200 mx-4 mt-2"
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