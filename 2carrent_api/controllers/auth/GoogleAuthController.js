const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const Model = require('../../models/auth/UserModels');
const jwt = require('jsonwebtoken');
const axios = require('axios');
const bcrypt = require('bcryptjs');

exports.googleAuth = async (req, res) => {
    try {
        const { token, userInfo } = req.body;
        
        if (!token || !userInfo) {
            return res.status(400).send({
                status: false,
                msg: 'ข้อมูลไม่ครบถ้วน'
            });
        }

        // Verify Google access token by calling Google API with timeout
        try {
            const response = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                timeout: 10000 // 10 seconds timeout
            });

            const googleUserInfo = response.data;
            
            // Verify that the email matches
            if (googleUserInfo.email !== userInfo.email) {
                return res.status(400).send({
                    status: false,
                    msg: 'อีเมลไม่ตรงกัน'
                });
            }
        } catch (error) {
            console.error('Token verification error:', error.message);
            if (error.code === 'ECONNABORTED') {
                return res.status(408).send({
                    status: false,
                    msg: 'การยืนยันตัวตนใช้เวลานานเกินไป กรุณาลองใหม่อีกครั้ง'
                });
            }
            return res.status(401).send({
                status: false,
                msg: 'ไม่สามารถยืนยันตัวตนได้'
            });
        }

        // Check if user exists
        let user = await Model.findByEmail(userInfo.email);

        if (!user) {
            // Create new user if doesn't exist
            const randomPassword = Math.random().toString(36).slice(-8);
            const hashedPassword = await bcrypt.hash(randomPassword, 12);
            
            const newUser = {
                email: userInfo.email,
                first_name: userInfo.firstName,
                last_name: userInfo.lastName,
                profile_image: userInfo.profileImage,
                password: hashedPassword, // Use hashed password
                is_google_user: 1,
                phone: null // Default phone to null for Google users
            };

            user = await Model.create(newUser);
        }

        // Generate JWT token
        const jwtToken = jwt.sign(
            { 
                id: user.id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        // Save token to access_token table
        const knex = require('../../config/knex.config');
        await knex.knex("access_token").insert({
            user_id: user.id,
            token: jwtToken,
            update_as: new Date()
        });

        res.status(200).send({
            status: true,
            response: {
                token: jwtToken,
                user: {
                    id: user.id,
                    email: user.email,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    profile_image: user.profile_image,
                    role: user.role,
                    phone: user.phone
                }
            }
        });

    } catch (error) {
        console.error('Google auth error:', error.message);
        res.status(500).send({
            status: false,
            msg: 'เกิดข้อผิดพลาดในการยืนยันตัวตนด้วย Google'
        });
    }
}; 