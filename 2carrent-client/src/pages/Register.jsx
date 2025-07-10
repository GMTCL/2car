import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaGoogle, FaFacebook, FaShieldAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { googleAuth } from '../services/api';

const Register = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { setUser } = useAuth();
  const navigate = useNavigate();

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

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      if (!window.google) {
        throw new Error('Google Identity Services not loaded');
      }

      const client = google.accounts.oauth2.initTokenClient({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        scope: 'email profile',
        redirect_uri: window.location.origin, // Add redirect URI for production
        callback: async (response) => {
          if (response.error) {
            throw new Error(response.error);
          }

          try {
            // Get user info
            const userInfo = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
              headers: { Authorization: `Bearer ${response.access_token}` }
            }).then(res => res.json());

            // Send token to backend
            const authResponse = await googleAuth({ 
              token: response.access_token,
              userInfo: userInfo
            });
            
            if (authResponse.data.status) {
              const { token, user } = authResponse.data.response;
              localStorage.setItem('token', token);
              setUser(user);
              navigate('/profile');
            } else {
              setError(authResponse.data.msg || 'เกิดข้อผิดพลาดในการลงทะเบียน');
            }
          } catch (err) {
            console.error('Google auth error:', err);
            setError(err.message || 'เกิดข้อผิดพลาดในการลงทะเบียนด้วย Google');
          } finally {
            setIsLoading(false);
          }
        }
      });

      client.requestAccessToken();
    } catch (err) {
      console.error('Google auth error:', err);
      setError(err.message || 'เกิดข้อผิดพลาดในการลงทะเบียนด้วย Google');
      setIsLoading(false);
    }
  };

  const handleFacebookLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // TODO: Implement Facebook login
      setError('Facebook login ยังไม่พร้อมใช้งาน');
    } catch (err) {
      console.error('Facebook auth error:', err);
      setError('เกิดข้อผิดพลาดในการลงทะเบียนด้วย Facebook');
    } finally {
      setIsLoading(false);
    }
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
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {/* Header */}
        <div className="text-center">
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
              <FaShieldAlt className="text-white text-3xl" />
            </motion.div>
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">สมัครสมาชิก</h1>
          <p className="text-gray-600">ลงทะเบียนเพื่อเริ่มต้นใช้งานและรับสิทธิประโยชน์</p>
        </div>

        {/* Card Content */}
        <motion.div
          className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="space-y-4">
            <motion.button
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 p-3 border border-gray-300 rounded-xl hover:border-red-400 hover:bg-red-50 transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <FaGoogle className="text-red-500 text-2xl" />
              </motion.div>
              <span className="text-gray-700">ลงทะเบียนด้วย Google</span>
            </motion.button>

            <motion.button
              onClick={handleFacebookLogin}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 p-3 border border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all duration-300 group disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <FaFacebook className="text-blue-600 text-2xl" />
              </motion.div>
              <span className="text-gray-700">ลงทะเบียนด้วย Facebook</span>
            </motion.button>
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
              <p className="font-medium">เกิดข้อผิดพลาด</p>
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
                กำลังดำเนินการ...
              </motion.span>
            </motion.div>
          </motion.div>
        )}

        {/* Security Notice */}
        <motion.div
          className="bg-white rounded-xl border border-gray-200 p-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center text-sm text-gray-600">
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
            <span>ข้อมูลของคุณปลอดภัยด้วยการเข้ารหัส SSL 256-bit</span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Register;