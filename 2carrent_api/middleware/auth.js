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

        // Check if token exists in access_token table
        const knex = require("../config/knex.config");
        
        // Debug: Check all tokens in database
        const allTokens = await knex.knex("access_token")
            .select('id', 'user_id', 'token', 'update_as')
            .orderBy('update_as', 'desc')
            .limit(5);
        
        console.log('🔍 verifyToken - Tokens in database:', allTokens.length);
        allTokens.forEach((t, i) => {
            console.log(`   ${i + 1}. User ID: ${t.user_id}, Token: ${t.token.substring(0, 20)}..., Created: ${t.update_as}`);
        });
        
        const tokenRecord = await knex.knex("access_token")
            .where({ token: token })
            .first();

        if (!tokenRecord) {
            console.log('❌ verifyToken - Token not found in database');
            console.log('🔍 verifyToken - Looking for token:', token.substring(0, 20) + '...');
            return res.status(401).json({
                success: false,
                message: "โทเค็นไม่ถูกต้องหรือหมดอายุ"
            });
        }

        console.log('✅ verifyToken - Token found in database, user_id:', tokenRecord.user_id);

        // Verify JWT token
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
        console.log('✅ verifyToken - JWT decoded:', decoded);

        // Set user information from database
        const user = await knex.knex("users")
            .where({ id: tokenRecord.user_id })
            .first();

        if (!user) {
            console.log('❌ verifyToken - User not found in database');
            return res.status(401).json({
                success: false,
                message: "ไม่พบข้อมูลผู้ใช้"
            });
        }

        // Set user info in request
        req.user = {
            id: user.id,
            email: user.email,
            role: user.role,
            first_name: user.first_name,
            last_name: user.last_name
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