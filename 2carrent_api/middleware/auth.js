const jwt = require('jsonwebtoken');
require('dotenv').config();

const verifyToken = (req, res, next) => {
    try {
        // Get token from header
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "กรุณาเข้าสู่ระบบ"
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        req.user = decoded;
        next();
    } catch (error) {
        console.error(error);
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