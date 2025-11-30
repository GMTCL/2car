const jwt = require('jsonwebtoken');
require('dotenv').config();

const verifyToken = async (req, res, next) => {
    try {
        // Get token from header
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "กรุณาเข้าสู่ระบบ"
            });
        }

        console.log('🔍 verifyToken - Token received:', token.substring(0, 20) + '...');

        // Verify JWT token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        console.log('✅ verifyToken - JWT decoded:', decoded);

        // Set user information from decoded token
        req.user = {
            id: decoded.user.id,
            role: 'admin'
        };

        console.log('✅ verifyToken - User set in request:', req.user);
        next();
    } catch (error) {
        console.error('❌ verifyToken - Error:', error);
        res.status(401).json({
            success: false,
            message: "โทเค็นไม่ถูกต้องหรือหมดอายุ"
        });
    }
};

function generateToken(userId) {
  const payload = {
    user: { id: userId }
  };
  
  return jwt.sign(
    payload,
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '7d' }
  );
}

module.exports = {
  verifyToken,
  generateToken
};