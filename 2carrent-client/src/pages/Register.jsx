import { useNavigate } from 'react-router-dom';
import { FaGoogle, FaFacebook } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      const mockGoogleUser = {
        firstName: 'Google',
        lastName: 'User',
        email: 'google.user@gmail.com',
        phone: '0812345678',
        password: 'google123'
      };

      await register(mockGoogleUser);
      navigate('/');
    } catch (err) {
      console.error('Google login error:', err);
    }
  };

  const handleFacebookLogin = async () => {
    try {
      const mockFacebookUser = {
        firstName: 'Facebook',
        lastName: 'User',
        email: 'facebook.user@facebook.com',
        phone: '0898765432',
        password: 'facebook123'
      };

      await register(mockFacebookUser);
      navigate('/');
    } catch (err) {
      console.error('Facebook login error:', err);
    }
  };

  return (
    <div className="max-w-xl mx-auto  p-6 bg-white rounded-lg  shadow-md my-50">
      <h1 className="text-2xl font-bold mb-6 text-center">สมัครสมาชิก</h1>

      <div className="flex flex-col gap-4">
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-md hover:bg-gray-50 transition-colors"
        >
          <FaGoogle className="text-red-500 text-xl" />
          <span className="text-lg">ลงทะเบียนด้วย Google</span>
        </button>

        <button
          type="button"
          onClick={handleFacebookLogin}
          className="flex items-center justify-center gap-2 bg-[#1877F2] text-white py-3 px-4 rounded-md hover:bg-[#166FE5] transition-colors"
        >
          <FaFacebook className="text-xl" />
          <span className="text-lg">ลงทะเบียนด้วย Facebook</span>
        </button>
      </div>
    </div>
  );
};

export default Register;