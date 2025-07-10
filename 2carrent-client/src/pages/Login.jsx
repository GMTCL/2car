import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import {
  FaShieldAlt,
  FaCheck,
  FaCar,
  FaSignInAlt,
  FaUserPlus,
} from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebookF } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { googleAuth, facebookAuth } from '../services/api';
import FacebookLogin from 'react-facebook-login';

const Login = () => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
  const [error, setError] = useState(null);
  const { login, register, setUser,
    loginFacebook
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const tabRef = useRef(null);
  const [ripple, setRipple] = useState({ show: false, x: 0, y: 0 });
  const hasSetTabFromNav = useRef(false);

  useEffect(() => {
    // Load Google Identity Services
    const loadGoogleScript = () => {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    };

    loadGoogleScript();
  }, []);

  useEffect(() => {
    if (!hasSetTabFromNav.current && location.state?.activeTab) {
      setActiveTab(location.state.activeTab);
      hasSetTabFromNav.current = true;
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);
  const componentClicked = () => {
    console.log('click')
  }
  const responseFacebook = async (response) => {
    const data = await loginFacebook(response)
    if (data) {
      navigate('/profile');
    }




  }
  const handleGoogleLogin = async () => {
    try {
      setError(null);
      setIsLoading(true);

      if (!window.google) {
        throw new Error(t("login.error.googleNotLoaded"));
      }

      const client = google.accounts.oauth2.initTokenClient({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        scope: 'email profile',
        redirect_uri: window.location.origin, // Add redirect URI for production
        callback: async (response) => {
          try {
            if (response.error) {
              throw new Error(response.error);
            }

            // Get user info using the access token
            const userInfo = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
              headers: { Authorization: `Bearer ${response.access_token}` }
            }).then(res => res.json());

            // Send to backend
            const result = await googleAuth({
              token: response.access_token,
              userInfo: {
                email: userInfo.email,
                firstName: userInfo.given_name,
                lastName: userInfo.family_name,
                profileImage: userInfo.picture
              }
            });

            if (result.data.status) {
              // Store token and user data
              localStorage.setItem('token', result.data.response.token);
              setUser(result.data.response.user);
              navigate('/profile');
            } else {
              throw new Error(result.data.msg || t("login.error.googleAuthError"));
            }
          } catch (error) {
            console.error('Google auth error:', error);
            setError(error.response?.data?.msg || error.message || t("login.error.googleAuthError"));
          } finally {
            setIsLoading(false);
          }
        }
      });

      client.requestAccessToken();
    } catch (error) {
      console.error('Google auth error:', error);
      setError(error.message || t("login.error.googleAuthError"));
      setIsLoading(false);
    }
  };





  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  const tabVariants = {
    active: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 17
      }
    },
    inactive: {
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 17
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: {
      scale: 0.98,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  const tabActiveStyle = {
    boxShadow: '0 4px 24px 0 rgba(255,140,0,0.18), 0 1.5px 0 0 #ff9800',
    background: 'linear-gradient(90deg, #ff9800 0%, #ff6600 100%)',
    color: '#fff',
    scale: 1.08
  };

  // Ripple effect handler
  const handleTabClick = (tab, e) => {
    setActiveTab(tab);
    const rect = e.target.getBoundingClientRect();
    setRipple({
      show: true,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setTimeout(() => setRipple({ show: false, x: 0, y: 0 }), 500);
  };



  return (
    <motion.div
      className="min-h-screen bg-gradient-to-br pt-30 pb-20 from-orange-50 via-white to-blue-50 flex items-center justify-center px-4 sm:px-6 lg:px-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="max-w-md w-full space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div
          className="text-center"
          variants={itemVariants}
        >
          <motion.div
            className="flex justify-center mb-6"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <motion.div
              className="bg-gradient-to-r from-orange-500 to-orange-600 p-3 rounded-full"
              animate={{
                boxShadow: [
                  "0 0 0 0 rgba(249, 115, 22, 0.4)",
                  "0 0 0 10px rgba(249, 115, 22, 0)",
                  "0 0 0 0 rgba(249, 115, 22, 0)"
                ]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "loop"
              }}
            >
              <FaCar className="text-white text-3xl" />
            </motion.div>
          </motion.div>
          <motion.h1
            className="text-3xl font-bold text-gray-900 mb-2"
            variants={itemVariants}
          >
            {t(`login.title.${activeTab}`)}
          </motion.h1>
          <motion.p
            className="text-gray-600"
            variants={itemVariants}
          >
            {t(`login.subtitle.${activeTab}`)}
          </motion.p>
        </motion.div>

        {/* Tab Toggle */}
        <motion.div
          className="flex justify-center mb-8"
          variants={itemVariants}
        >
          <motion.div
            className="inline-flex rounded-xl bg-white p-1 shadow-md relative overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            ref={tabRef}
          >
            {/* Ripple effect */}
            {ripple.show && (
              <span
                className="absolute pointer-events-none"
                style={{
                  left: ripple.x - 60,
                  top: ripple.y - 60,
                  width: 120,
                  height: 120,
                  background: 'rgba(255,152,0,0.18)',
                  borderRadius: '50%',
                  transform: 'scale(1)',
                  animation: 'ripple-anim 0.5s linear',
                  zIndex: 1
                }}
              />
            )}
            <motion.button
              onClick={e => handleTabClick('login', e)}
              className={`flex items-center px-6 py-2 rounded-lg transition-all duration-200 relative z-10 ${activeTab === 'login'
                ? 'font-bold' : 'text-gray-600 hover:text-gray-900'}`}
              style={activeTab === 'login' ? tabActiveStyle : {}}
              variants={tabVariants}
              animate={activeTab === 'login' ? "active" : "inactive"}
              whileTap={{ scale: 0.97 }}
            >
              <FaSignInAlt className="mr-2" />
              {t("login.tabs.login")}
            </motion.button>
            <motion.button
              onClick={e => handleTabClick('register', e)}
              className={`flex items-center px-6 py-2 rounded-lg transition-all duration-200 relative z-10 ${activeTab === 'register'
                ? 'font-bold' : 'text-gray-600 hover:text-gray-900'}`}
              style={activeTab === 'register' ? tabActiveStyle : {}}
              variants={tabVariants}
              animate={activeTab === 'register' ? "active" : "inactive"}
              whileTap={{ scale: 0.97 }}
            >
              <FaUserPlus className="mr-2" />
              {t("login.tabs.register")}
            </motion.button>
            <style>{`
              @keyframes ripple-anim {
                0% { transform: scale(0); opacity: 0.7; }
                100% { transform: scale(1.8); opacity: 0; }
              }
            `}</style>
          </motion.div>
        </motion.div>

        {/* Card Content */}
        <motion.div
          className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-8"
          variants={itemVariants}
        >
          <div className="space-y-4">
            <motion.button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 p-3 border border-gray-300 rounded-xl hover:border-red-400 hover:bg-red-50 transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <FcGoogle className="text-2xl" />
              </motion.div>
              <span className="text-gray-700">
                {t(`login.socialLogin.google.${activeTab}`)}
              </span>
            </motion.button>
            <FacebookLogin
              appId="752550677335456"
             

              fields="name,email,picture"
              onClick={componentClicked}
              textButton={t(`login.socialLogin.facebook.${activeTab}`)}
              icon={<FaFacebookF className="text-blue-600 text-xl" />}
              cssClass="w-full flex items-center justify-center gap-3 p-3 border border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed"
              callback={responseFacebook} >
            </FacebookLogin> {/* <motion.button

                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 p-3 border border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <FaFacebookF className="text-blue-600 text-xl" />
                </motion.div>
                <span className="text-gray-700">
                  {t(`login.socialLogin.facebook.${activeTab}`)}
                </span>
              </motion.button> */}
          </div>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 flex items-center"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            <motion.div
              className="bg-red-100 p-1 rounded-full mr-3"
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <FaShieldAlt className="text-red-500 text-sm" />
            </motion.div>
            <div>
              <p className="font-medium">{t("login.error.title")}</p>
              <p className="text-sm">{error}</p>
            </div>
          </motion.div>
        )}

        {/* Loading State */}
        {isLoading && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-6 rounded-xl shadow-xl flex items-center"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <motion.svg
                className="h-6 w-6 text-orange-500"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </motion.svg>
              <motion.span
                className="ml-3 text-gray-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {t("login.loading")}
              </motion.span>
            </motion.div>
          </motion.div>
        )}

        {/* Security Notice */}
        <motion.div
          className="bg-white rounded-xl border border-gray-200 p-4"
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <motion.div
            className="flex items-center text-sm text-gray-600"
            whileHover={{ x: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              <FaShieldAlt className="text-green-500 mr-2" />
            </motion.div>
            <span>{t("login.security.notice")}</span>
          </motion.div>
        </motion.div>

        {/* Benefits */}
        <motion.div
          className="bg-gradient-to-r from-orange-50 to-blue-50 rounded-xl border border-orange-200 p-6"
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <motion.h3
            className="font-semibold text-gray-900 mb-4"
            variants={itemVariants}
          >
            {t("login.benefits.title")}
          </motion.h3>
          <motion.div
            className="space-y-3"
            variants={containerVariants}
          >
            {t("login.benefits.items", { returnObjects: true }).map((benefit, index) => (
              <motion.div
                key={index}
                className="flex items-center text-sm text-gray-700"
                variants={itemVariants}
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <motion.div
                  className="bg-green-100 p-1 rounded-full mr-3"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <FaCheck className="text-green-500 text-xs" />
                </motion.div>
                <span>{benefit}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Login;